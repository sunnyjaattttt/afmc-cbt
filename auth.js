/* Sunny Prep — login gate + admin panel (Firebase Auth + Firestore).
 * Access = admin adds the user's email in the Admin panel. Offline: last approval is remembered for 3 days. */
(function () {
  'use strict';
  var CFG = { apiKey: 'AIzaSyB4jQ9YLCwzU-FHi9cfmKLoQZaJBnHyxwc', authDomain: 'neet-pcb-cbt-suite.firebaseapp.com', projectId: 'neet-pcb-cbt-suite', storageBucket: 'neet-pcb-cbt-suite.firebasestorage.app', messagingSenderId: '556358272832', appId: '1:556358272832:web:a159e3a0d213f1bddf5ca5' };
  var ADMIN = 'sunnyjaattttt@gmail.com', KEY = 'sp_auth_v1', CACHE_MS = 3 * 86400000, SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var auth = null, db = null, gate = null, pill = null, isAdmin = false;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function cached() { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c && c.exp > Date.now()) return c; } catch (e) {} return null; }
  function setCache(email) { try { localStorage.setItem(KEY, JSON.stringify({ email: email, exp: Date.now() + CACHE_MS })); } catch (e) {} }
  function clearCache() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function load(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('sdk')); }; document.head.appendChild(s); }); }
  function sdk() {
    if (window.firebase && window.firebase.apps && window.firebase.apps.length) return Promise.resolve();
    return (window.firebase ? Promise.resolve() : load(SDK + 'firebase-app-compat.js').then(function () { return load(SDK + 'firebase-auth-compat.js'); }).then(function () { return load(SDK + 'firebase-firestore-compat.js'); }))
      .then(function () { if (!firebase.apps.length) firebase.initializeApp(CFG); });
  }

  /* ---------- UI ---------- */
  var CSS = '#sp-gate{position:fixed;inset:0;z-index:2147483600;background:radial-gradient(ellipse at top,#6b1530 0,#2a0610 70%);color:#fff4dc;display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,sans-serif;overflow:auto}' +
    '#sp-gate .bx{width:min(94vw,400px);background:#3d0b1a;border:1px solid #ffffff22;border-radius:18px;padding:22px}' +
    '#sp-gate h2{margin:0 0 4px;color:#f5b942;font-size:24px;letter-spacing:.05em}#sp-gate p{margin:0 0 12px;color:#d9b9a8;font-size:13px}' +
    '#sp-gate input{width:100%;margin:5px 0;padding:11px 12px;border-radius:10px;border:1px solid #ffffff33;background:#2a0610;color:#fff;font-size:15px}' +
    '#sp-gate button,.sp-ab{padding:10px 16px;border-radius:10px;border:0;font-weight:800;font-size:14px;cursor:pointer;margin:4px 6px 0 0}' +
    '.sp-p{background:#f5b942;color:#2a0610}.sp-s{background:#ffffff1f;color:#fff4dc}.sp-r{background:#dc2626;color:#fff}' +
    '#sp-gate .er{color:#fca5a5;font-size:13px;min-height:18px;margin-top:6px}' +
    '#sp-pill{position:fixed;left:8px;bottom:8px;z-index:9500;display:flex;gap:6px;opacity:.55}#sp-pill button{padding:6px 10px;border-radius:99px;border:1px solid #0003;background:#fff;font-size:12px;font-weight:700}' +
    '#sp-adm{position:fixed;inset:0;z-index:2147483500;background:#0b1220;color:#fff;overflow:auto;padding:16px;font-family:system-ui,sans-serif}' +
    '#sp-adm .w{max-width:640px;margin:0 auto}#sp-adm h2{margin:0 0 10px;color:#f5b942}#sp-adm h3{margin:18px 0 6px;font-size:15px;color:#fcd34d}' +
    '#sp-adm .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#1e293b;border-radius:10px;padding:9px 11px;margin:5px 0;font-size:14px}#sp-adm .row b{flex:1;min-width:150px;word-break:break-all}' +
    '#sp-adm input{padding:9px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:14px}';
  function ensureCss() { if (document.getElementById('sp-auth-css')) return; var s = document.createElement('style'); s.id = 'sp-auth-css'; s.textContent = CSS; document.head.appendChild(s); }
  function showGate(html) {
    ensureCss(); if (!gate) { gate = document.createElement('div'); gate.id = 'sp-gate'; document.body.appendChild(gate); }
    gate.innerHTML = '<div class="bx"><h2>SUNNY PREP</h2>' + html + '</div>';
  }
  function hideGate() { if (gate) { gate.remove(); gate = null; } }
  function $(id) { return document.getElementById(id); }

  function loginForm(msg) {
    showGate('<p>Login karo. Access admin deta hai.</p><input id="ga-e" type="email" placeholder="Email" autocomplete="username"><input id="ga-p" type="password" placeholder="Password (kam se kam 6 akshar)" autocomplete="current-password"><div><button class="sp-p" id="ga-in">Login</button><button class="sp-s" id="ga-up">Naya account</button><button class="sp-s" id="ga-fp">Password bhool gaye</button></div><div class="er" id="ga-er">' + esc(msg || '') + '</div>');
    function creds() { return [$('ga-e').value.trim().toLowerCase(), $('ga-p').value]; }
    function fail(e) { $('ga-er').textContent = nice(e); }
    $('ga-in').onclick = function () { var c = creds(); sdk().then(function () { return firebase.auth().signInWithEmailAndPassword(c[0], c[1]); }).catch(fail); };
    $('ga-up').onclick = function () { var c = creds(); sdk().then(function () { return firebase.auth().createUserWithEmailAndPassword(c[0], c[1]); }).then(function (u) { return u.user.sendEmailVerification(); }).catch(fail); };
    $('ga-fp').onclick = function () { var c = creds(); if (!c[0]) { $('ga-er').textContent = 'Pehle email likho.'; return; } sdk().then(function () { return firebase.auth().sendPasswordResetEmail(c[0]); }).then(function () { $('ga-er').textContent = 'Reset link email par bhej diya.'; }).catch(fail); };
  }
  function nice(e) {
    var c = (e && e.code) || ''; if (c.indexOf('wrong-password') >= 0 || c.indexOf('invalid-credential') >= 0 || c.indexOf('user-not-found') >= 0) return 'Email ya password galat hai.';
    if (c.indexOf('email-already') >= 0) return 'Ye email pehle se hai — Login dabao.'; if (c.indexOf('weak-password') >= 0) return 'Password kam se kam 6 akshar ka rakho.';
    if (c.indexOf('invalid-email') >= 0) return 'Email sahi likho.'; if (c.indexOf('network') >= 0 || (e && e.message === 'sdk')) return 'Internet chahiye (pehli baar login ke liye).'; if (c.indexOf('too-many') >= 0) return 'Bahut koshish ho gayi, thodi der baad try karo.';
    return 'Error: ' + (c || (e && e.message) || 'unknown');
  }
  function logout() { clearCache(); try { if (window.firebase && firebase.apps.length) firebase.auth().signOut(); } catch (e) {} location.reload(); }

  /* ---------- access check ---------- */
  function verifyPanel(user) {
    showGate('<p>Email verify karo: <b>' + esc(user.email) + '</b> par link bheja hai. Link dabao, phir niche button dabao.</p><div><button class="sp-p" id="gv-ok">Maine verify kar liya</button><button class="sp-s" id="gv-re">Link dobara bhejo</button><button class="sp-s" id="gv-lo">Logout</button></div><div class="er" id="gv-er"></div>');
    $('gv-ok').onclick = function () { user.reload().then(function () { if (user.emailVerified) check(user); else $('gv-er').textContent = 'Abhi verify nahi hua. Spam folder bhi dekho.'; }); };
    $('gv-re').onclick = function () { user.sendEmailVerification().then(function () { $('gv-er').textContent = 'Link bhej diya.'; }).catch(function (e) { $('gv-er').textContent = nice(e); }); };
    $('gv-lo').onclick = logout;
  }
  function pendingPanel(user, why) {
    showGate('<p>' + esc(why) + '</p><p><b>' + esc(user.email) + '</b></p><div><button class="sp-p" id="gp-re">Dobara check karo</button><button class="sp-s" id="gp-lo">Logout</button></div>');
    $('gp-re').onclick = function () { check(user); }; $('gp-lo').onclick = logout;
  }
  function allow(email) { setCache(email); isAdmin = email === ADMIN; hideGate(); addPill(); }
  function check(user) {
    var email = (user.email || '').toLowerCase();
    if (!user.emailVerified) return verifyPanel(user);
    if (email === ADMIN) return allow(email);
    db = firebase.firestore();
    db.collection('allowed').doc(email).get().then(function (d) {
      var x = d.exists && d.data();
      if (x && x.on !== false && (!x.until || x.until >= today())) return allow(email);
      db.collection('requests').doc(email).set({ email: email, at: Date.now() }).catch(function () {});
      clearCache();
      pendingPanel(user, x && x.until && x.until < today() ? 'Tumhara access khatam ho gaya. Admin se renew karwao.' : 'Access abhi nahi mila. Admin ko bolo ki is email ko approve kare, phir "Dobara check karo" dabao.');
    }).catch(function (e) { if (cached()) { hideGate(); } else pendingPanel(user, 'Check nahi ho paya (' + nice(e) + ')'); });
  }

  /* ---------- admin panel ---------- */
  function addPill() {
    ensureCss(); if (pill) pill.remove(); pill = document.createElement('div'); pill.id = 'sp-pill';
    pill.innerHTML = (isAdmin ? '<button id="pl-ad">⚙ Admin</button>' : '') + '<button id="pl-lo">⏻ Logout</button>';
    document.body.appendChild(pill); $('pl-lo').onclick = logout; if (isAdmin) $('pl-ad').onclick = openAdmin;
  }
  function openAdmin() {
    ensureCss(); sdk().then(function () {
      db = firebase.firestore(); var el = $('sp-adm'); if (el) el.remove();
      el = document.createElement('div'); el.id = 'sp-adm'; document.body.appendChild(el);
      function render() {
        Promise.all([db.collection('allowed').get(), db.collection('requests').get()]).then(function (r) {
          var h = '<div class="w"><h2>Admin — kaun use kar sakta hai</h2><button class="sp-ab sp-s" id="ad-x">✕ Band karo</button>';
          h += '<h3>Naya user jodo</h3><div class="row"><input id="ad-e" type="email" placeholder="email" style="flex:1;min-width:160px"><input id="ad-d" type="number" placeholder="din (khali = hamesha)" style="width:150px"><button class="sp-ab sp-p" id="ad-add">Add</button></div>';
          h += '<h3>Access maang rahe (' + r[1].size + ')</h3>';
          r[1].forEach(function (d) { h += '<div class="row"><b>' + esc(d.id) + '</b><button class="sp-ab sp-p" data-ap="' + esc(d.id) + '">Approve</button><button class="sp-ab sp-s" data-rj="' + esc(d.id) + '">Hatao</button></div>'; });
          h += '<h3>Approved users (' + r[0].size + ')</h3>';
          r[0].forEach(function (d) { var x = d.data(); h += '<div class="row"><b>' + esc(d.id) + '</b><span>' + (x.until ? 'tak ' + esc(x.until) : 'hamesha') + '</span><button class="sp-ab sp-s" data-ex="' + esc(d.id) + '">+30 din</button><button class="sp-ab sp-r" data-rm="' + esc(d.id) + '">Access band</button></div>'; });
          h += '<p style="color:#94a3b8;font-size:12px;margin-top:16px">Hatane par user ka access uske agle online khulne par band hota hai (offline me max 3 din).</p></div>';
          el.innerHTML = h;
          $('ad-x').onclick = function () { el.remove(); };
          function days(n) { if (!n) return ''; var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
          function grant(email, n) { var o = { on: true, at: Date.now() }; if (n) o.until = days(n); return db.collection('allowed').doc(email).set(o).then(function () { return db.collection('requests').doc(email).delete(); }); }
          $('ad-add').onclick = function () { var e = $('ad-e').value.trim().toLowerCase(); if (!e) return; grant(e, +$('ad-d').value || 0).then(render); };
          Array.prototype.forEach.call(el.querySelectorAll('[data-ap]'), function (b) { b.onclick = function () { grant(b.dataset.ap, 0).then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-rj]'), function (b) { b.onclick = function () { db.collection('requests').doc(b.dataset.rj).delete().then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-rm]'), function (b) { b.onclick = function () { if (confirm(b.dataset.rm + ' ka access band karein?')) db.collection('allowed').doc(b.dataset.rm).delete().then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-ex]'), function (b) { b.onclick = function () { db.collection('allowed').doc(b.dataset.ex).get().then(function (d) { var x = d.data() || {}, base = x.until && x.until > today() ? new Date(x.until) : new Date(); base.setDate(base.getDate() + 30); x.until = base.getFullYear() + '-' + ('0' + (base.getMonth() + 1)).slice(-2) + '-' + ('0' + base.getDate()).slice(-2); return db.collection('allowed').doc(b.dataset.ex).set(x); }).then(render); }; });
        }).catch(function (e) { el.innerHTML = '<div class="w"><h2>Admin</h2><p>Load nahi hua: ' + esc(nice(e)) + '</p><button class="sp-ab sp-s" id="ad-x">Band</button></div>'; $('ad-x').onclick = function () { el.remove(); }; });
      }
      render();
    }).catch(function (e) { alert(nice(e)); });
  }

  /* ---------- start ---------- */
  function start() {
    ensureCss();
    var c = cached();
    if (c) { isAdmin = c.email === ADMIN; addPill(); }
    else showGate('<p>Check ho raha hai…</p>');
    sdk().then(function () {
      firebase.auth().onAuthStateChanged(function (u) {
        if (u) check(u); else { clearCache(); if (pill) { pill.remove(); pill = null; } loginForm(); }
      });
    }).catch(function () { if (!cached()) loginForm('Internet chahiye (pehli baar login ke liye).'); });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
