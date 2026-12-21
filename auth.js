/* Sunny Prep — login gate + admin panel (Firebase Auth + Firestore).
 * Access = admin adds the user's email in the Admin panel. Check approval online each session. */
(function () {
  'use strict';
  var CFG = { apiKey: 'AIzaSyB4jQ9YLCwzU-FHi9cfmKLoQZaJBnHyxwc', authDomain: 'neet-pcb-cbt-suite.firebaseapp.com', projectId: 'neet-pcb-cbt-suite', storageBucket: 'neet-pcb-cbt-suite.firebasestorage.app', messagingSenderId: '556358272832', appId: '1:556358272832:web:a159e3a0d213f1bddf5ca5' };
  var ADMIN = 'sunnyjaattttt@gmail.com', KEY = 'sp_auth_v1', SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var auth = null, db = null, gate = null, pill = null, isAdmin = false;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function today() {
    return new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
  }
  function days(n, base) {
    var date = new Date((base || today()) + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + n);
    return date.toISOString().slice(0, 10);
  }
  function active(x) {
    if (!x || x.on !== true) return false;
    if (!Object.prototype.hasOwnProperty.call(x, 'until')) return true;
    if (typeof x.until !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(x.until)) return false;
    var date = new Date(x.until + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && days(0, x.until) === x.until && x.until >= today();
  }
  function clearCache() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function load(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('sdk')); }; document.head.appendChild(s); }); }
  // Show a usable form while Firebase connects, sharing one SDK request
  // between the initial session check and any early login attempt.
  var connecting, loggingOut = false;
  function sdk() {
    if (connecting) return connecting;
    connecting = (async function () {
      if (!window.firebase) await load(SDK + 'firebase-app-compat.js');
      await Promise.all([
        firebase.auth || load(SDK + 'firebase-auth-compat.js'),
        firebase.firestore || load(SDK + 'firebase-firestore-compat.js')
      ]);
      if (!firebase.apps.length) firebase.initializeApp(CFG);
      firebase.auth().onAuthStateChanged(function (u) {
        if (loggingOut) return;
        isAdmin = false;
        if ($('sp-adm')) $('sp-adm').remove();
        if (pill) { pill.remove(); pill = null; }
        if (u) check(u); else { clearCache(); if (!$('ga-e')) loginForm(); }
      });
    })().catch(function (e) { connecting = null; throw e; });
    return connecting;
  }

  /* ---------- UI ---------- */
  var CSS = '#sp-gate{position:fixed;inset:0;z-index:2147483600;background:radial-gradient(ellipse at top,#6b1530 0,#2a0610 70%);color:#fff4dc;display:flex;align-items:center;justify-content:center;padding:18px;font-family:system-ui,sans-serif;overflow:auto}' +
    '#sp-gate .bx{width:min(94vw,400px);background:#3d0b1a;border:1px solid #ffffff22;border-radius:18px;padding:22px}' +
    '#sp-gate h2{margin:0 0 4px;color:#f5b942;font-size:24px;letter-spacing:.05em}#sp-gate p{margin:0 0 12px;color:#d9b9a8;font-size:13px}' +
    '#sp-gate input{width:100%;margin:5px 0;padding:11px 12px;border-radius:10px;border:1px solid #ffffff33;background:#2a0610;color:#fff;font-size:15px}' +
    '#sp-gate button,.sp-ab{padding:10px 16px;border-radius:10px;border:0;font-weight:800;font-size:14px;cursor:pointer;margin:4px 6px 0 0}' +
    '.sp-p{background:#f5b942;color:#2a0610}.sp-s{background:#ffffff1f;color:#fff4dc}.sp-r{background:#dc2626;color:#fff}' +
    '#sp-gate .er{color:#fca5a5;font-size:13px;min-height:18px;margin-top:6px}' +
    '#sp-adm{position:fixed;inset:0;z-index:2147483500;background:#0b1220;color:#fff;overflow:auto;padding:16px;font-family:system-ui,sans-serif}' +
    '#sp-adm .w{max-width:640px;margin:0 auto}#sp-adm h2{margin:0 0 10px;color:#f5b942}#sp-adm h3{margin:18px 0 6px;font-size:15px;color:#fcd34d}' +
    '#sp-adm .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#1e293b;border-radius:10px;padding:9px 11px;margin:5px 0;font-size:14px}#sp-adm .row b{flex:1;min-width:150px;word-break:break-all}' +
    '#sp-adm input{padding:9px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:14px}';
  function ensureCss() { if (document.getElementById('sp-auth-css')) return; var s = document.createElement('style'); s.id = 'sp-auth-css'; s.textContent = CSS; document.head.appendChild(s); }
  function showGate(html) {
    ensureCss(); if (!gate) { gate = document.createElement('div'); gate.id = 'sp-gate'; document.body.appendChild(gate); }
    gate.innerHTML = '<div class="starfield" aria-hidden="true"></div><div class="bx"><div class="orbit-slot" data-scene="signin" aria-hidden="true"></div><div class="launch-nav"><h2>Sunny Prep</h2><button class="motion-toggle" type="button" aria-pressed="true" aria-label="Animations" hidden></button></div>' + html + '</div>';
  }
  function hideGate() { if (gate) { gate.remove(); gate = null; } }
  function $(id) { return document.getElementById(id); }

  function loginForm(msg) {
    showGate('<p>Log in to continue. Access is granted by the admin.</p><input id="ga-e" type="email" placeholder="Email" autocomplete="username"><input id="ga-p" type="password" placeholder="Password (min 6 characters)" autocomplete="current-password"><div><button class="sp-p" id="ga-in">Login</button><button class="sp-s" id="ga-up">Create account</button><button class="sp-s" id="ga-fp">Forgot password</button></div><div class="er" id="ga-er">' + esc(msg || '') + '</div>' +
      '<div class="login-plan"><b>' + esc(Platform.planName) + '</b><button class="sp-s" id="ga-lo">Logout</button></div>');
    $('ga-lo').onclick = logout;
    function creds() { return [$('ga-e').value.trim().toLowerCase(), $('ga-p').value]; }
    function fail(e) { $('ga-er').textContent = nice(e); }
    $('ga-in').onclick = function () { var c = creds(); sdk().then(function () { return firebase.auth().signInWithEmailAndPassword(c[0], c[1]); }).catch(fail); };
    $('ga-up').onclick = function () { var c = creds(); sdk().then(function () { return firebase.auth().createUserWithEmailAndPassword(c[0], c[1]); }).then(function (u) { return u.user.sendEmailVerification(); }).catch(fail); };
    $('ga-fp').onclick = function () { var c = creds(); if (!c[0]) { $('ga-er').textContent = 'Enter your email first.'; return; } sdk().then(function () { return firebase.auth().sendPasswordResetEmail(c[0]); }).then(function () { $('ga-er').textContent = 'Password reset link sent to your email.'; }).catch(fail); };
  }
  function nice(e) {
    var c = (e && e.code) || ''; if (c.indexOf('wrong-password') >= 0 || c.indexOf('invalid-credential') >= 0 || c.indexOf('user-not-found') >= 0) return 'Wrong email or password.';
    if (c.indexOf('email-already') >= 0) return 'This email already has an account — tap Login.'; if (c.indexOf('weak-password') >= 0) return 'Password must be at least 6 characters.';
    if (c.indexOf('invalid-email') >= 0) return 'Enter a valid email.'; if (c.indexOf('network') >= 0 || (e && e.message === 'sdk')) return 'Internet is needed for the first login.'; if (c.indexOf('too-many') >= 0) return 'Too many attempts, try again later.';
    return 'Error: ' + (c || (e && e.message) || 'unknown');
  }
  async function logout() {
    if (loggingOut) return;
    loggingOut = true;
    try {
      await sdk();
      await firebase.auth().signOut();
    } catch (error) {
      loggingOut = false;
      alert('Could not log out. Check your connection and try again.');
      return;
    }
    clearCache();
    Platform.clearPlanOnLogout();
    location.reload();
  }

  /* ---------- access check ---------- */
  function verifyPanel(user) {
    showGate('<p>Please verify your email: <b>' + esc(user.email) + '</b> — a link was sent. Open it, then tap the button below.</p><div><button class="sp-p" id="gv-ok">I have verified</button><button class="sp-s" id="gv-re">Resend link</button><button class="sp-s" id="gv-lo">Logout</button></div><div class="er" id="gv-er"></div>');
    $('gv-ok').onclick = function () { user.reload().then(function () { if (user.emailVerified) check(user); else $('gv-er').textContent = 'Not verified yet. Check your spam folder too.'; }); };
    $('gv-re').onclick = function () { user.sendEmailVerification().then(function () { $('gv-er').textContent = 'Link sent.'; }).catch(function (e) { $('gv-er').textContent = nice(e); }); };
    $('gv-lo').onclick = logout;
  }
  function pendingPanel(user, why) {
    showGate('<p>' + esc(why) + '</p><p><b>' + esc(user.email) + '</b></p><div><button class="sp-p" id="gp-re">Check again</button><button class="sp-s" id="gp-lo">Logout</button></div>');
    $('gp-re').onclick = function () { check(user); }; $('gp-lo').onclick = logout;
  }
  function allow(email) { if (loggingOut) return; isAdmin = email === ADMIN; hideGate(); addPill(); }
  function check(user) {
    function current() { return !loggingOut && firebase.auth().currentUser === user; }
    if (!current()) return;
    showGate('<p>Checking access…</p>');
    var email = (user.email || '').toLowerCase();
    if (!user.emailVerified) return verifyPanel(user);
    if (email === ADMIN) return allow(email);
    db = firebase.firestore();
    db.collection('allowed').doc(email).get({ source: 'server' }).then(function (d) {
      if (!current()) return;
      var x = d.exists && d.data();
      if (active(x)) return allow(email);
      db.collection('requests').doc(email).set({ email: email, at: Date.now() }).catch(function () {
        if (current() && $('gp-re')) pendingPanel(user, 'Request failed. Check your connection and device clock, then retry.');
      });
      clearCache();
      pendingPanel(user, x && x.until && x.until < today() ? 'Your access has expired. Ask the admin to renew it.' : 'You do not have access yet. Ask the admin to approve this email, then tap "Check again".');
    }).catch(function (e) { if (current()) pendingPanel(user, 'Could not check (' + nice(e) + ')'); });
  }

  /* ---------- admin panel ---------- */
  function addPill() {
    ensureCss(); if (pill) pill.remove(); pill = document.createElement('div'); pill.id = 'sp-pill';
    pill.innerHTML = (isAdmin ? '<button id="pl-ad">Admin</button>' : '') + '<button id="pl-lo">Logout</button>';
    $('btn-dark-mode').before(pill); $('pl-lo').onclick = logout; if (isAdmin) $('pl-ad').onclick = openAdmin;
  }
  function openAdmin() {
    ensureCss(); sdk().then(function () {
      db = firebase.firestore(); var el = $('sp-adm'); if (el) el.remove();
      el = document.createElement('div'); el.id = 'sp-adm'; document.body.appendChild(el);
      function render() {
        Promise.all([db.collection('allowed').get(), db.collection('requests').get()]).then(function (r) {
          var h = '<div class="w"><h2>Admin — who can use the app</h2><button class="sp-ab sp-s" id="ad-x">✕ Close</button>';
          h += '<h3>Add a user</h3><div class="row"><input id="ad-e" type="email" placeholder="email" style="flex:1;min-width:160px"><input id="ad-d" type="number" placeholder="days (empty = forever)" style="width:150px"><button class="sp-ab sp-p" id="ad-add">Add</button></div>';
          h += '<h3>Access requests (' + r[1].size + ')</h3>';
          r[1].forEach(function (d) { h += '<div class="row"><b>' + esc(d.id) + '</b><button class="sp-ab sp-p" data-ap="' + esc(d.id) + '">Approve</button><button class="sp-ab sp-s" data-rj="' + esc(d.id) + '">Dismiss</button></div>'; });
          h += '<h3>Approved users (' + r[0].size + ')</h3>';
          r[0].forEach(function (d) { var x = d.data(); h += '<div class="row"><b>' + esc(d.id) + '</b><span>' + (x.until ? 'until ' + esc(x.until) : 'forever') + '</span><button class="sp-ab sp-s" data-ex="' + esc(d.id) + '">+30 days</button><button class="sp-ab sp-r" data-rm="' + esc(d.id) + '">Remove access</button></div>'; });
          h += '<p style="color:#94a3b8;font-size:12px;margin-top:16px">A removed user loses access the next time they open the app online (up to 3 days if offline).</p></div>';
          el.innerHTML = h;
          $('ad-x').onclick = function () { el.remove(); };
          function grant(email, n) { var o = { on: true, at: Date.now() }; if (n) o.until = days(n); return db.collection('allowed').doc(email).set(o).then(function () { return db.collection('requests').doc(email).delete(); }); }
          $('ad-add').onclick = function () { var e = $('ad-e').value.trim().toLowerCase(); if (!e) return; grant(e, +$('ad-d').value || 0).then(render); };
          Array.prototype.forEach.call(el.querySelectorAll('[data-ap]'), function (b) { b.onclick = function () { grant(b.dataset.ap, 0).then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-rj]'), function (b) { b.onclick = function () { db.collection('requests').doc(b.dataset.rj).delete().then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-rm]'), function (b) { b.onclick = function () { if (confirm(b.dataset.rm + ' — remove access?')) db.collection('allowed').doc(b.dataset.rm).delete().then(render); }; });
          Array.prototype.forEach.call(el.querySelectorAll('[data-ex]'), function (b) { b.onclick = function () { db.collection('allowed').doc(b.dataset.ex).get().then(function (d) { var x = d.data() || {}; x.until = days(30, active(x) && x.until || today()); return db.collection('allowed').doc(b.dataset.ex).set(x); }).then(render); }; });
        }).catch(function (e) { el.innerHTML = '<div class="w"><h2>Admin</h2><p>Could not load: ' + esc(nice(e)) + '</p><button class="sp-ab sp-s" id="ad-x">Close</button></div>'; $('ad-x').onclick = function () { el.remove(); }; });
      }
      render();
    }).catch(function (e) { alert(nice(e)); });
  }

  /* ---------- start ---------- */
  function start() {
    ensureCss();
    clearCache();
    loginForm();
    sdk().catch(function () { if ($('ga-er')) $('ga-er').textContent = 'Connect to the internet to verify access.'; });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
