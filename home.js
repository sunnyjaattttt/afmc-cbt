/* Sunny Prep — Home screen (3 big cards) + Short Notes (user's own notes). */
(function () {
  'use strict';
  var NK = 'afmc_snotes_v1', SUBJ = ['Physics', 'Chemistry', 'Zoology', 'Botany', 'Other'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function loadN() { try { var a = JSON.parse(localStorage.getItem(NK) || '[]') || []; a.forEach(function (n) { if (n.s === 'Biology') n.s = 'Zoology'; }); return a; } catch (e) { return []; } }
  function saveN(a) { try { localStorage.setItem(NK, JSON.stringify(a)); } catch (e) {} }
  var ov = null, fsub = 'All', q = '', openIds = {}, mmPref = {};
  function inl(x) { return esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`(.+?)`/g, '<code style="background:#ffffff1a;padding:0 4px;border-radius:4px">$1</code>'); }
  function md(src) {
    var L = String(src || '').split('\n'), o = '', i = 0;
    while (i < L.length) {
      var l = L[i];
      if (/^\s*\|/.test(l)) {
        var rows = []; while (i < L.length && /^\s*\|/.test(L[i])) { if (!/^\s*\|[\s:\-|]+\|\s*$/.test(L[i])) rows.push(L[i].trim().replace(/^\||\|$/g, '').split('|')); i++; }
        o += '<div style="overflow-x:auto;margin:8px 0"><table style="border-collapse:collapse;font-size:13px;min-width:100%">' + rows.map(function (r, ri) { return '<tr>' + r.map(function (c) { return (ri === 0 ? '<th style="background:#ffffff22;' : '<td style="') + 'border:1px solid #ffffff2a;padding:5px 8px;text-align:left">' + inl(c.trim()) + (ri === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') + '</table></div>'; continue;
      }
      i++;
      if (/^\s*$/.test(l)) { o += '<div style="height:6px"></div>'; continue; }
      if (/^\s*---+\s*$/.test(l)) { o += '<hr style="border:0;border-top:1px solid #ffffff2a;margin:10px 0">'; continue; }
      var h3 = l.match(/^###\s+(.*)/); if (h3) { o += '<div style="font-weight:900;color:#fcd34d;margin:12px 0 4px;font-size:16px">' + inl(h3[1]) + '</div>'; continue; }
      var b = l.match(/^(\s*)[*\-]\s+(.*)/); if (b) { o += '<div style="padding-left:' + (Math.floor(b[1].length / 2) * 16 + 4) + 'px;text-indent:-12px;margin-left:12px">• ' + inl(b[2]) + '</div>'; continue; }
      var n = l.match(/^(\s*)(\d+)\.\s+(.*)/); if (n) { o += '<div style="padding-left:' + (Math.floor(n[1].length / 2) * 16 + 4) + 'px;margin-left:16px;text-indent:-16px">' + n[2] + '. ' + inl(n[3]) + '</div>'; continue; }
      o += '<div>' + inl(l) + '</div>';
    }
    return o;
  }
  // Keep built-in revision text in the bundled data. Existing empty rows are
  // resolved at read time, including when a device's storage quota is full.
  const guides = new Map((window.SP_NOTES_SEED || [])
    .filter(n => n.check && n.b)
    .map(n => [n.id,n]));
  function withGuide(n) {
    const guide = guides.get(n.id);
    if (!guide || n.s !== guide.s || n.t !== guide.t) return n;
    if ((n.b || '').trim() && n.b !== guide.b) return n;
    return Object.assign({},n,{b:guide.b, practice:guide.check});
  }
  // The diagrams share a fixed coordinate space. The vertical coordinate
  // increases downwards and captions also carry the relationship in text.
  const figures = {
    phy02: ['Velocity (m/s)', 'Time (s)', 'The shaded area is ½ × 4 × 20 = 40 m.',
      '<path d="M38 25L228 111H38Z" fill="#51dddd22"/><path d="M38 25L228 111"/><text x="14" y="29">20</text><text x="224" y="126">4</text><text x="84" y="91">40 m</text>'],
    phy03: ['Height', 'Horizontal distance', 'At the highest point, horizontal velocity remains u cosθ.',
      '<path d="M38 111Q154 -51 270 111"/><path class="guide-aux" d="M154 30V111M38 30H154"/><path d="M154 30h60m-7 -5 7 5 -7 5"/><text x="179" y="21">u cosθ</text><text x="19" y="34">H</text><text x="268" y="126">R</text>'],
    phy04: ['Friction magnitude', 'Applied force', 'Static friction follows the push until the limiting value. The lower line shows sliding.',
      '<path d="M38 111L155 31M155 60H273"/><path class="guide-aux" d="M38 31H155V111M38 60H155"/><text x="165" y="29">μₛN</text><text x="204" y="78">μₖN</text><text x="51" y="91">Static</text>'],
    phy05: ['Applied force', 'Extension', 'Slow stretch of an ideal spring. The triangular area gives the work done.',
      '<path d="M38 111L243 27V111Z" fill="#51dddd22" stroke="none"/><path d="M38 111L243 27"/><path class="guide-aux" d="M243 111V27H38"/><text x="12" y="30">kx</text><text x="240" y="125">x</text><text x="150" y="87">½kx²</text>'],
    phy08: ['Stress', 'Strain', 'The straight region has slope Y. Beyond it, stress is no longer proportional to strain.',
      '<path d="M38 111L140 53Q150 47 169 47T226 31T270 29"/><path class="guide-aux" d="M140 53V111M38 53H140"/><text x="70" y="39">Linear</text>'],
    phy10: ['Temperature', 'Heat supplied', 'At constant pressure, melting and boiling absorb heat while temperature stays fixed.',
      '<path d="M38 111L80 83H127L172 39H235L270 21"/><text x="71" y="73">Melting</text><text x="183" y="30">Boiling</text>'],
    phy11: ['Pressure', 'Volume', 'From the same initial state, reversible adiabatic expansion drops below the isotherm.',
      '<path d="M52 23C88 74 178 85 269 94"/><path d="M52 23C88 94 178 99 269 106" class="guide-alt"/><text x="142" y="53">Isothermal</text><text x="66" y="102" fill="#ffb6dd">Adiabatic</text>'],
    phy13: ['Energy', 'Displacement', 'At x = 0, all energy is kinetic. At ±A, all energy is potential.',
      '<path d="M43 24Q157 198 271 24"/><path d="M43 111Q157 -63 271 111" class="guide-alt"/><path class="guide-aux" d="M43 24H271M157 24V111"/><text x="94" y="95">U</text><text x="180" y="46" fill="#ffb6dd">K</text><text x="38" y="126">−A</text><text x="153" y="126">0</text><text x="257" y="126">+A</text>'],
    phy14: ['Standing wave', 'Position', 'Second harmonic of a fixed string. Neighbouring nodes are half a wavelength apart.',
      '<path d="M38 65Q96 -10 154 65T270 65"/><path class="guide-alt" d="M38 65Q96 140 154 65T270 65"/><path class="guide-aux" d="M38 65H270"/><circle cx="38" cy="65" r="3"/><circle cx="154" cy="65" r="3"/><circle cx="270" cy="65" r="3"/><text x="44" y="56">N</text><text x="151" y="53">N</text><text x="256" y="56">N</text><text x="92" y="20">A</text><text x="208" y="20">A</text>'],
    phy17: ['Voltage (V)', 'Current (A)', 'For an ohmic wire the slope is ΔV/ΔI = 6/2 = 3 Ω.',
      '<path d="M38 111L245 21"/><path class="guide-aux" d="M222 111V31H38"/><text x="22" y="35">6</text><text x="218" y="126">2</text><text x="154" y="82">3 Ω</text>'],
    phy21: ['RMS current', 'Frequency', 'Series resonance at f₀. Current peaks and net reactance is zero.',
      '<path d="M38 111C97 104 121 98 141 45S167 84 195 94T270 105"/><path class="guide-aux" d="M151 29V111"/><text x="146" y="125">f₀</text><text x="177" y="31">Z = R</text>'],
    phy23: ['Deviation', 'Incidence', 'A prism gives minimum deviation for a symmetric ray path with i = e.',
      '<path d="M66 27Q160 163 254 27"/><path class="guide-aux" d="M38 95H160V111"/><text x="65" y="85">δ min</text><text x="152" y="126">i = e</text>'],
    phy25: ['Stopping potential', 'Frequency', 'Emission starts at the threshold f₀. The line above threshold has slope h/e.',
      '<path d="M108 111L265 25"/><path class="guide-aux" d="M175 74H248V35"/><text x="103" y="126">f₀</text><text x="194" y="93">h/e</text>']
  };
  function physicsFigure(id) {
    if (!figures[id]) return '';
    const [y,x,caption,drawing] = figures[id];
    return '<figure class="phy-graph"><svg aria-hidden="true" viewBox="0 0 300 148" fill="none" stroke="#76ebff" stroke-width="2.2" stroke-linejoin="round">' +
      '<path d="M38 20V111H285" stroke="#a3b4d4" stroke-width="1.1"/><text x="8" y="13">'+esc(y)+'</text><text text-anchor="end" x="288" y="142">'+esc(x)+'</text>'+ drawing +
      '</svg><figcaption>'+esc(caption)+'</figcaption></figure>';
  }
  function revisionHtml(n, mindMap) {
    const guide=guides.get(n.id);
    if (!guide || n.s!==guide.s || n.t!==guide.t || n.b!==guide.b) return mindMap ? mmHtml(n) : md(n.b);
    const blocks = n.b.split('\n### ');
    let out = '<div class="phy-sheet">';
    if (mindMap) out+=mmHtml(n);
    else {
      out+='<p class="phy-recall">'+inl(blocks.shift())+'</p>';
      blocks.forEach((block,i)=>{
        const [label,...body]=block.split('\n');
        const tone=label==='Common mistake'?' trap':label==='Worked example'?' worked':'';
        out+='<section class="phy-section'+tone+'"><h3>'+esc(label)+'</h3>'+md(body.join('\n'))+'</section>';
        if(i===0)out+=physicsFigure(n.id);
      });
    }
    return out+'<div class="phy-practice"><h3>Try it yourself</h3><p>'+inl(guide.check[0])+'</p>'+
      '<details><summary><span>Show answer</span><span>Hide answer</span></summary><p>'+inl(guide.check[1])+'</p></details></div></div>';
  }

  function seed() {
    try {
      var S = window.SP_NOTES_SEED || [], a = loadN(), have = {}, add = [];
      a.forEach(function (n) { have[n.id] = 1; });
      var done = {}; try { done = JSON.parse(localStorage.getItem('afmc_snotes_seeded') || '{}'); } catch (e) {}
      S.forEach(function (n) { if (!have[n.id] && !done[n.id]) { add.push(guides.has(n.id) ? {at:0, id:n.id, t:n.t, s:n.s, b:""} : Object.assign({ at: 0 }, n)); done[n.id] = 1; } });
      if (add.length) { saveN(add.concat(a)); localStorage.setItem('afmc_snotes_seeded', JSON.stringify(done)); }
    } catch (e) {}
  }


  var CSS = '#sp-home{position:fixed;inset:0;z-index:2147483000;overflow:auto;background:radial-gradient(ellipse at top,#6b1530 0,#2a0610 72%);color:#fff4dc;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:22px 16px 60px}' +
    '#sp-home .w{max-width:760px;margin:0 auto;position:relative;z-index:1}#sp-home h1{margin:6px 0 2px;text-align:center;color:#f5b942;font-size:clamp(30px,8vw,48px);letter-spacing:.07em;font-weight:900}' +
    '#sp-home .sub{text-align:center;color:#d9b9a8;margin:0 0 22px;font-size:15px}' +
    '#sp-home .hc{display:block;width:100%;text-align:left;border:0;border-radius:20px;padding:20px 20px;margin:12px 0;color:#fff;cursor:pointer;box-shadow:0 10px 26px #0006;transition:transform .15s}#sp-home .hc:active{transform:scale(.98)}' +
    '#sp-home .hc b{display:block;font-size:clamp(22px,6vw,32px);font-weight:900;letter-spacing:.02em}#sp-home .hc span{display:block;margin-top:4px;font-size:clamp(13px,3.6vw,16px);opacity:.92}' +
    '#sp-home .c1{background:linear-gradient(135deg,#1d4ed8,#0ea5e9)}#sp-home .c2{background:linear-gradient(135deg,#b45309,#f5b942);color:#2a0610}#sp-home .c3{background:linear-gradient(135deg,#047857,#34d399)}' +
    '#sp-home .tag{display:inline-block;padding:2px 9px;border-radius:99px;background:#2a0610;color:#f5b942;font-size:11px;font-weight:800;margin-left:8px;vertical-align:middle}' +
    '#sp-home .sk{display:block;margin:18px auto 0;background:none;border:0;color:#d9b9a8;text-decoration:underline;font-size:13px}' +
    '#sp-home .bt{padding:9px 14px;border-radius:10px;border:0;font-weight:800;font-size:14px;cursor:pointer;margin:3px 6px 3px 0}.p{background:#f5b942;color:#2a0610}.s{background:#ffffff22;color:#fff4dc}.r{background:#dc2626;color:#fff}' +
    '#sp-home input,#sp-home textarea,#sp-home select{width:100%;margin:5px 0;padding:10px 12px;border-radius:10px;border:1px solid #ffffff33;background:#2a0610;color:#fff;font-size:15px;font-family:inherit}' +
    '#sp-home .nt{background:#3d0b1a;border:1px solid #ffffff1f;border-radius:14px;padding:12px 14px;margin:8px 0}#sp-home .nt h4{margin:0;font-size:17px;color:#fcd34d}#sp-home .nt pre{white-space:pre-wrap;word-break:break-word;font-family:inherit;margin:8px 0 0;font-size:15px;line-height:1.55}' +
    '#sp-home .ch{display:inline-block;padding:6px 13px;border-radius:99px;background:#ffffff1a;color:#fff4dc;font-size:13px;font-weight:700;margin:3px 5px 3px 0;border:0}#sp-home .ch.on{background:#f5b942;color:#2a0610}' +
    '#sp-homebtn{position:fixed;left:8px;bottom:40px;z-index:9400;padding:6px 11px;border-radius:99px;border:1px solid #0003;background:#fff;font-size:12px;font-weight:800;opacity:.6}';

  CSS += '@keyframes hmUp{from{opacity:0;transform:translateY(26px) scale(.96)}to{opacity:1;transform:none}}' +
    '@keyframes hmShine{0%{transform:translateX(-120%) skewX(-20deg)}60%,100%{transform:translateX(260%) skewX(-20deg)}}' +
    '@keyframes hmFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}' +
    '@keyframes hmGrad{0%{background-position:0 50%}100%{background-position:200% 50%}}' +
    '@keyframes hmPulse{0%,100%{box-shadow:0 10px 26px #0006,0 0 0 0 #f5b94255}50%{box-shadow:0 10px 26px #0006,0 0 0 10px #f5b94200}}' +
    '#sp-home{background:radial-gradient(ellipse at 20% 0,#8a1a3a 0,transparent 55%),radial-gradient(ellipse at 90% 100%,#4a1070 0,transparent 55%),linear-gradient(#2a0610,#150208)!important}' +
    '#sp-home .orb{position:fixed;border-radius:50%;filter:blur(40px);opacity:.35;pointer-events:none;animation:hmFloat 7s ease-in-out infinite}' +
    '#sp-home h1{background:linear-gradient(90deg,#f5b942,#fff2c2,#f5b942,#ff9d5c,#f5b942);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:hmGrad 5s linear infinite;text-shadow:none}' +
    '#sp-home .hello{text-align:center;font-size:15px;color:#ffd9a8;margin:0;font-weight:700}' +
    '#sp-home .stats{display:flex;gap:8px;margin:0 0 14px}#sp-home .stat{flex:1;text-align:center;padding:10px 4px;border-radius:14px;background:#ffffff12;border:1px solid #ffffff22;backdrop-filter:blur(6px)}' +
    '#sp-home .stat b{display:block;font-size:clamp(17px,5vw,24px);color:#fcd34d;font-weight:900}#sp-home .stat i{font-style:normal;font-size:11px;opacity:.8;letter-spacing:.06em;text-transform:uppercase}' +
    '#sp-home .hc{position:relative;overflow:hidden;border:1px solid #ffffff33!important;animation:hmUp .6s cubic-bezier(.2,.9,.3,1) both}' +
    '#sp-home .hc.c1{animation-delay:.1s}#sp-home .hc.c2{animation-delay:.22s,0s;animation-name:hmUp,hmPulse;animation-duration:.6s,2.6s;animation-iteration-count:1,infinite}#sp-home .hc.c3{animation-delay:.34s}' +
    '#sp-home .hc:after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;background:linear-gradient(90deg,transparent,#ffffff55,transparent);animation:hmShine 4.5s ease-in-out infinite}' +
    '#sp-home .hc.c2:after{animation-delay:1.2s}#sp-home .hc.c3:after{animation-delay:2.4s}' +
    '#sp-home .hc span.ic{display:block;margin:0;font-size:54px;position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:54px;opacity:.22}' +
    '#sp-home .quote{text-align:center;margin:22px 8px 0;font-size:13px;color:#d9b9a8;font-style:italic;line-height:1.5}' +
    '#sp-home .nt{animation:hmUp .4s both}';

  /* Mind-map view: headings / bullets / tables of a note -> colourful collapsible tree */
  var MC = ['#f59e0b', '#38bdf8', '#34d399', '#f472b6', '#a78bfa', '#fb923c'];
  function tree(src) {
    var root = { t: '', c: [], d: -1 }, st = [root], L = String(src || '').split('\n');
    L.forEach(function (l) {
      if (/^\s*$/.test(l) || /^\s*---+\s*$/.test(l) || /^\s*\|[\s:\-|]+\|\s*$/.test(l)) return;
      var d, t, h = l.match(/^###\s+(.*)/), b = l.match(/^(\s*)[*\-]\s+(.*)/), n = l.match(/^(\s*)(\d+)\.\s+(.*)/);
      if (h) { d = 0; t = h[1]; } else if (b) { d = 1 + Math.floor(b[1].length / 2); t = b[2]; } else if (n) { d = 1 + Math.floor(n[1].length / 2); t = n[2] + '. ' + n[3]; }
      else if (/^\s*\|/.test(l)) { d = 1; t = l.trim().replace(/^\||\|$/g, '').split('|').map(function (x) { return x.trim(); }).join(' • '); } else { d = 1; t = l.trim(); }
      var nd = { t: t, c: [], d: d };
      while (st.length > 1 && st[st.length - 1].d >= d) st.pop();
      st[st.length - 1].c.push(nd); st.push(nd);
    });
    return root;
  }
  function nodeHtml(n, i, top) {
    var col = MC[i % MC.length], kids = n.c.map(function (k, j) { return nodeHtml(k, top ? i : i, false); }).join('');
    return '<div class="mmn" style="--mc:' + col + '"><div class="mmt' + (n.c.length ? ' has' : '') + '">' + (n.c.length ? '<u>▾</u>' : '') + inl(n.t) + '</div>' + (kids ? '<div class="mmk">' + kids + '</div>' : '') + '</div>';
  }
  function mmHtml(n) {
    var r = tree(n.b), kids = r.c.map(function (k, i) { return nodeHtml(k, i, true); }).join('');
    return '<div class="mm"><div class="mmroot">🧠 ' + esc(n.t || 'Untitled') + '</div><div class="mmk0">' + kids + '</div></div>';
  }
  CSS += '#sp-home .nh{cursor:pointer;display:block;position:relative;padding-right:28px}#sp-home .nh b{font-size:17px;color:#fcd34d}#sp-home .nh .ar{position:absolute;right:2px;top:50%;transform:translateY(-50%);text-decoration:none;font-size:20px;color:#fcd34d}.mm{margin-top:10px;padding:10px 4px}.mmroot{display:inline-block;padding:10px 16px;border-radius:99px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;font-weight:900;font-size:16px;box-shadow:0 6px 18px #0006;margin-bottom:6px}' +
    '.mmk0{border-left:3px solid #ffffff30;margin-left:18px;padding-left:12px}.mmk{border-left:2px solid var(--mc);margin-left:10px;padding-left:12px}' +
    '.mmn{margin:6px 0}.mmt{display:inline-block;padding:5px 11px;border-radius:12px;background:#ffffff14;border:1px solid var(--mc);font-size:14px;line-height:1.4;position:relative}' +
    '.mmt.has{background:var(--mc);color:#1a0508;font-weight:800;cursor:pointer}.mmt.has b{color:#1a0508}.mmt u{text-decoration:none;margin-right:5px;display:inline-block;transition:transform .2s}' +
    '.mmn.cl>.mmk{display:none}.mmn.cl>.mmt u{transform:rotate(-90deg)}.mmt:before{content:"";position:absolute;left:-14px;top:50%;width:12px;border-top:2px solid var(--mc)}';
  function css() { try { kStyle(); } catch (e) {} if (document.getElementById('sp-home-css')) return; var s = document.createElement('style'); s.id = 'sp-home-css'; s.textContent = CSS; document.head.appendChild(s); }
  function close() { cancelAnimationFrame(fxRaf); if (ov) { ov.remove(); ov = null; } }
  function go(v) { close(); try { window.switchView(v); window.scrollTo(0, 0); } catch (e) {} }


  /* extra FX: gold sparks canvas, count-up, ripple+haptic, tilt */
  var fxRaf = 0;
  function sparks() {
    var c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0'; ov.insertBefore(c, ov.firstChild);
    var W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d'), P = [];
    function mk(f) { return { x: Math.random() * W, y: f ? Math.random() * H : H + 10, r: Math.random() * 2 + .6, v: Math.random() * .7 + .25, a: Math.random() * .6 + .3, w: Math.random() * 6 }; }
    for (var i = 0; i < 46; i++) P.push(mk(true));
    var t = 0;
    (function L() {
      if (!ov || !c.isConnected) return; t++;
      x.clearRect(0, 0, W, H);
      P.forEach(function (q, i) { q.y -= q.v; q.x += Math.sin((t + q.w * 40) / 50) * .35; if (q.y < -10) P[i] = mk(false); x.globalAlpha = q.a * (.5 + .5 * Math.sin(t / 15 + q.w)); x.fillStyle = '#fcd34d'; x.shadowColor = '#f5b942'; x.shadowBlur = 8; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.3); x.fill(); });
      fxRaf = requestAnimationFrame(L);
    })();
  }
  function countUp() {
    Array.prototype.forEach.call(ov.querySelectorAll('.stat b'), function (b) {
      var m = b.textContent.match(/^(\D*)(\d+)(.*)$/); if (!m) return; var to = +m[2], n = 0, st = Math.max(1, Math.ceil(to / 30));
      if (to < 2) return; var iv = setInterval(function () { n = Math.min(to, n + st); b.textContent = m[1] + n + m[3]; if (n >= to) clearInterval(iv); }, 22);
    });
  }
  function tapFx() {
    Array.prototype.forEach.call(ov.querySelectorAll('.hc'), function (b) {
      b.addEventListener('pointerdown', function (e) {
        try { navigator.vibrate && navigator.vibrate(12); } catch (x) {}
        var r = b.getBoundingClientRect(), d = document.createElement('i'), sz = Math.max(r.width, r.height) * 1.6;
        d.style.cssText = 'position:absolute;border-radius:50%;pointer-events:none;background:#ffffff66;width:' + sz + 'px;height:' + sz + 'px;left:' + (e.clientX - r.left - sz / 2) + 'px;top:' + (e.clientY - r.top - sz / 2) + 'px;transform:scale(0);opacity:1;transition:transform .55s,opacity .55s';
        b.appendChild(d); requestAnimationFrame(function () { d.style.transform = 'scale(1)'; d.style.opacity = '0'; }); setTimeout(function () { d.remove(); }, 600);
      });
      b.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var r = b.getBoundingClientRect(); b.style.transform = 'perspective(700px) rotateX(' + (-((e.clientY - r.top) / r.height - .5) * 8) + 'deg) rotateY(' + (((e.clientX - r.left) / r.width - .5) * 10) + 'deg)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }
  var QUOTES = ['Roz ka 1% better — 700+ yahin se banta hai.', 'Aaj ka pasina, kal ki AFMC seat.', 'Jo aaj padhega, wahi kal white coat pehnega.', 'Mehnat chhupti nahi — result bolega.', 'Ek aur test, ek aur step AFMC ke paas.'];
  function txt(id, d) { var e = document.getElementById(id); return e && e.textContent.trim() || d; }
  function homeView() {
    var hr = new Date().getHours(), gr = hr < 5 ? '🌙 Raat ko bhi mehnat?' : hr < 12 ? '🌅 Good morning, Sunny' : hr < 17 ? '☀️ Good afternoon, Sunny' : hr < 21 ? '🌇 Good evening, Sunny' : '🌙 Late night grind, Sunny';
    var done = 0; try { var ss = window.suiteState; if (ss && ss.tests) Object.keys(ss.tests).forEach(function (k) { if (ss.tests[k] && ss.tests[k].submitted) done++; }); } catch (e) {}
    var qt = QUOTES[new Date().getDate() % QUOTES.length];
    ov.innerHTML = '<div class="orb" style="width:220px;height:220px;background:#f5b942;left:-70px;top:12%"></div><div class="orb" style="width:260px;height:260px;background:#7c3aed;right:-90px;bottom:8%;animation-delay:-3s"></div>' +
      '<div class="w"><p class="hello">' + gr + '</p><h1>SUNNY PREP</h1><p class="sub">Aaj kya karna hai?</p>' +
      '<div class="stats"><div class="stat"><b>' + esc(txt('v4-countdown-val', '—')) + '</b><i>NEET me</i></div><div class="stat"><b>' + esc(txt('v4-streak-val', '1 Day 🔥')) + '</b><i>Streak</i></div><div class="stat"><b>' + done + '</b><i>Tests done</i></div></div>' +
      '<button class="hc c1" id="hm-n"><span class="ic">📘</span><b>📘 NORMAL</b><span>Practice, Planner, Timers, English, Revise</span></button>' +
      '<button class="hc c2" id="hm-k"><span class="ic">💎</span><b>💎 KHAJANA <i class="tag" style="font-style:normal">PRO</i></b><span>Full Tests — FTS aur Pre-NEET, asli CBT exam mode</span></button>' +
      '<button class="hc c3" id="hm-s"><span class="ic">📝</span><b>📝 SHORT NOTES</b><span>Apne khud ke chhote notes — subject ke hisaab se</span></button>' +
      '<p class="quote">“' + qt + '”</p>' +
      '<button class="sk" id="hm-x">Seedha app kholo →</button></div>';
    ov.scrollTop = 0; try { sparks(); countUp(); tapFx(); } catch (e) {}
    document.getElementById('hm-n').onclick = function () { setK(false); go('prep'); };
    document.getElementById('hm-k').onclick = function () { setK(true); try { var a = window.suiteState && window.suiteState.activeTestId; if (a && !/^(FTS|PRENEET)-/i.test(a) && window.selectTest) window.selectTest('FTS-01', 'tests'); } catch (e) {} go('tests'); try { window.renderTestsDashboard(); } catch (e) {} };
    document.getElementById('hm-s').onclick = function () { notesView(); };
    document.getElementById('hm-x').onclick = function () { setK(false); go('cbt'); };
  }


  /* Khajana mode: Tests tab shows only FTS / Pre-NEET full tests, with a banner. */
  function kMode() { try { return sessionStorage.getItem('sp_mode') !== 'n'; } catch (e) { return false; } }
  function setK(v) { try { sessionStorage.setItem('sp_mode', v ? 'k' : 'n'); } catch (e) {} }
  var kcss = '#sp-kban{margin:0 0 14px;border-radius:18px;padding:18px 18px 16px;color:#fff;background:radial-gradient(120% 140% at 0% 0%,#7a1530 0%,#3a0812 55%,#1b0408 100%);border:1px solid #fcd34d55;box-shadow:0 10px 30px #4a0b1566,inset 0 1px 0 #ffffff22;position:relative;overflow:hidden}' +
    '#sp-kban:before{content:"";position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#fcd34d55,transparent 70%)}' +
    '#sp-kban h2{margin:0;font-size:clamp(20px,5vw,26px);font-weight:900;letter-spacing:.5px;color:#fcd34d}' +
    '#sp-kban p{margin:4px 0 12px;font-size:13px;opacity:.85}' +
    '#sp-kban .kr{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '#sp-kban .kp{padding:4px 11px;border-radius:99px;background:#ffffff18;border:1px solid #ffffff2a;font-size:12px;font-weight:800}' +
    '#sp-kban .kseg{display:flex;gap:6px;margin:0 0 14px;padding:4px;border-radius:14px;background:#00000040;position:relative;z-index:1}#sp-kban .kseg button{flex:1;padding:10px 6px;border-radius:11px;border:0;background:transparent;color:#ffe9b8;font-weight:900;font-size:14px;transition:.2s}#sp-kban .kseg button small{display:block;font-size:10px;opacity:.75;font-weight:700}#sp-kban .kseg button.on{background:linear-gradient(135deg,#fcd34d,#f59e0b);color:#3a0812;box-shadow:0 4px 14px #f59e0b66}' +
    '#tests-grid.kg>div{border-radius:18px!important;border:1px solid #fcd34d88!important;box-shadow:0 6px 18px #4a0b1522!important;background:linear-gradient(180deg,#fff,#fff8e8)!important;transition:transform .15s}' +
    '#tests-grid.kg>div:active{transform:scale(.985)}' +
    '@keyframes hmGrad{0%{background-position:0 50%}100%{background-position:200% 50%}}@keyframes kIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes kSh{0%{transform:translateX(-130%) skewX(-20deg)}55%,100%{transform:translateX(280%) skewX(-20deg)}}' +
    '#tests-grid.kg>div{position:relative;overflow:hidden;animation:kIn .5s both}#tests-grid.kg>div:nth-child(2){animation-delay:.05s}#tests-grid.kg>div:nth-child(3){animation-delay:.1s}#tests-grid.kg>div:nth-child(4){animation-delay:.15s}#tests-grid.kg>div:nth-child(n+5){animation-delay:.2s}' +
    '#tests-grid.kg>div:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(#fcd34d,#b45309)}' +
        '#tests-grid.kg .btn-open-cbt{background:linear-gradient(135deg,#7a1530,#3a0812)!important;box-shadow:0 4px 12px #4a0b1555;font-size:13px!important;padding:11px 12px!important;border-radius:12px!important}' +
    '#sp-kban{animation:kIn .5s both}#sp-kban h2{background:linear-gradient(90deg,#fcd34d,#fff6d0,#fcd34d);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:hmGrad 4s linear infinite}' +
    '.nav-scroll{flex-wrap:nowrap!important;max-width:100%}.nav-scroll button{flex:0 0 auto;padding-left:7px!important;padding-right:7px!important}' +
    'body{padding-bottom:84px}';
  function kStyle() { if (document.getElementById('sp-k-css')) return; var st = document.createElement('style'); st.id = 'sp-k-css'; st.textContent = kcss; document.head.appendChild(st); }
  function isFts(c) { var m = c.querySelector('span'); return m && /^(FTS|PRENEET)-/i.test((m.textContent || '').trim()); }
  function testFinder(grid, pro, total) {
    var bar = document.getElementById('test-finder');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'test-finder';
      bar.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px';
      bar.innerHTML = '<input type="search" aria-label="Search tests by paper or topic" placeholder="Search paper or topic…" style="flex:1 1 200px;min-width:0;padding:12px;border:1px solid #94a3b8;border-radius:12px;background:white;color:#24121a;font-size:16px">' +
        '<output aria-live="polite" style="font-size:14px;font-weight:600"></output>' +
        '<button type="button" style="padding:12px;color:white;background:#721932;border-radius:12px">Clear</button>';
      grid.parentNode.insertBefore(bar, grid);
    }
    var input = bar.querySelector('input');
    if (bar.dataset.mode !== String(pro)) input.value = '';
    bar.dataset.mode = String(pro);
    function normalize(value) {
      return value.toLowerCase().replace(/[\s-]+/g, '');
    }
    function filter() {
      var term = normalize(input.value), count = 0;
      Array.prototype.forEach.call(grid.children, function (card) {
        if (!card.searchText) card.searchText = normalize(card.textContent);
        var match = !!isFts(card) === pro && card.searchText.includes(term);
        if ((card.style.display === 'none') === match) card.style.display = match ? '' : 'none';
        if (match) count++;
      });
      bar.querySelector('output').textContent = count ? count + ' of ' + total : 'No matching tests';
    }
    input.oninput = filter;
    bar.querySelector('button').onclick = function () { input.value = ''; filter(); input.focus(); };
    filter();
  }
  function applyK() {
    var g = document.getElementById('tests-grid'); if (!g) return;
    kStyle();
    var on = kMode(), n = 0;
    if (g.dataset.pro === String(on) && !g.querySelector('div[data-card-key]:not([data-tagged])')) {
      var search = document.querySelector('#test-finder input');
      if (search) search.oninput();
      return;
    }
    g.dataset.pro = String(on);
    Array.prototype.forEach.call(g.children, function (c) {
      if (!c.querySelector('.rb')) { var rb = document.createElement('i'); rb.className = 'rb'; c.appendChild(rb); }
      c.dataset.tagged = '1';
      c.querySelector('.rb').textContent = on ? 'PRO' : 'PLUS';
      var ok = on ? isFts(c) : !isFts(c); c.style.display = ok ? '' : 'none'; if (ok) n++;
    });
    g.classList.toggle('kg', on);
    var full = on ? n : g.children.length - n;
    var summary = document.querySelector('#view-tests > div:first-child');
    if (summary && full) {
      document.title = 'Sunny Prep | NEET 2026 • ' + full + ' full tests';
      summary.querySelector('h2').textContent = 'NEET 2026 • Test library';
      summary.querySelector('p').textContent = 'Full tests include 180 questions each. Switch to Plus for chapter-wise PYQs.';
      summary.querySelector('span').textContent = full + ' full tests • ' + (g.children.length - full) + ' practice tests';
    }
    var b = document.getElementById('sp-kban');
    if (!b) { b = document.createElement('div'); b.id = 'sp-kban'; g.parentNode.insertBefore(b, g); }
    b.innerHTML = '<div class="kseg"><button data-k="1" class="' + (on ? 'on' : '') + '">💎 Pro <small>FTS</small></button><button data-k="0" class="' + (on ? '' : 'on') + '">📘 Plus <small>PYQ</small></button></div>' +
      (on ? '<h2>💎 PRO TESTS</h2><p>Sirf full-length FTS & Pre-NEET tests — asli NTA CBT exam mode, +4 / −1.</p><div class="kr"><span class="kp">' + n + ' Full Tests</span><span class="kp">180 Qs each</span><span class="kp">Official solutions</span></div>'
        : '<h2>📘 PLUS TESTS</h2><p>Chapter-wise PYQ practice tests.</p><div class="kr"><span class="kp">' + n + ' Tests</span></div>');
    testFinder(g, on, n);
    Array.prototype.forEach.call(b.querySelectorAll('[data-k]'), function (x) { x.onclick = function () { setK(x.getAttribute('data-k') === '1'); applyK(); }; });
  }
  function hookRender() {
    if (typeof window.renderTestsDashboard !== 'function' || window.renderTestsDashboard.__k) return;
    var o = window.renderTestsDashboard;
    window.renderTestsDashboard = function () { var r = o.apply(this, arguments); try { applyK(); } catch (e) {} return r; };
    window.renderTestsDashboard.__k = 1;
  }
  hookRender(); kStyle();

  function notesView(editId) {
    var all = loadN().map(withGuide), list = all.filter(n => fsub === 'All' || n.s === fsub);
    var h = '<div class="w"><button class="bt s" id="nt-back">← Back</button><h1 style="font-size:clamp(24px,6vw,36px)">📝 Short Notes</h1><p class="sub">Chapter dabao, notes khul jayenge.</p>';
    h += '<div>' + ['All'].concat(SUBJ).map(function (s) { return '<button class="ch' + (s === fsub ? ' on' : '') + '" data-f="' + s + '">' + s + '</button>'; }).join('') + '</div>';
    h += '<input id="nt-q" placeholder="Search notes…" value="' + esc(q) + '">';
    if (fsub === 'Physics') h += '<div class="phy-index"><span>'+list.length+(list.length === 1 ? ' chapter' : ' chapters')+(list.length ? ' · Tap a chapter to revise' : '')+'</span><a href="https://neet.nta.nic.in/document/syllabus-for-neet-ug-2026-examination/" target="_blank" rel="noopener noreferrer">NEET UG 2026 syllabus</a></div>';
    var ed = editId ? all.filter(function (n) { return n.id === editId; })[0] : null;
    if (editId === 'new' || ed) {
      ed = ed || { s: fsub === 'All' ? 'Physics' : fsub, t: '', b: '' };
      h += '<div class="nt"><select id="nt-s">' + SUBJ.map(function (s) { return '<option' + (s === ed.s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><input id="nt-t" placeholder="Title (chapter / topic)" value="' + esc(ed.t) + '"><textarea id="nt-b" rows="8" placeholder="Apne notes yahan likho…">' + esc(ed.b) + '</textarea><button class="bt p" id="nt-save">Save</button><button class="bt s" id="nt-cancel">Cancel</button></div>';
    }
    if (!editId) h += '<div class="nt" id="nt-empty" hidden style="text-align:center">No chapters match your search.</div>';
    list = list.map(function (n, i) { return [n, i]; }).sort(function (a, b) { return (SUBJ.indexOf(a[0].s) < 0 ? 9 : SUBJ.indexOf(a[0].s)) - (SUBJ.indexOf(b[0].s) < 0 ? 9 : SUBJ.indexOf(b[0].s)) || a[1] - b[1]; }).map(function (x) { return x[0]; });
    function chapter(n) {
      var isOpen = !!openIds[n.id], mmOn = isOpen && (mmPref[n.id] != null ? mmPref[n.id] : n.s === 'Botany');
      return '<div class="nh" role="button" tabindex="0" aria-expanded="' + isOpen + '" data-x="' + esc(n.id) + '"><span style="font-size:11px;color:#d9b9a8;display:block">' + esc(n.s) + '</span><b>' + esc(n.t || 'Untitled') + '</b><u class="ar">' + (isOpen ? '▾' : '▸') + '</u></div>' +
        (isOpen ? '<div class="nb" data-mm="' + (mmOn ? 1 : 0) + '" style="margin-top:8px;font-size:15px;line-height:1.55">' + (!(n.b || '').trim() ? '<i style="opacity:.7">Abhi khali hai — Edit dabake apne notes likho.</i>' : revisionHtml(n, mmOn)) + '</div><button class="bt p" data-m="' + esc(n.id) + '">' + (mmOn ? '📄 Normal view' : '🧠 Mind map') + '</button>' : '');
    }
    list.forEach(n => { h += '<div class="nt" data-chapter>' + chapter(n) + '</div>'; });

    ov.innerHTML = h + '</div>';
    document.getElementById('nt-back').onclick = close;
    var nn = document.getElementById('nt-new'); if (nn) nn.onclick = function () { notesView('new'); };
    // Keep the input, scroll position and other open notes intact while the
    // user types. Each row owns the two actions that can change its content.
    const rows = Array.from(ov.querySelectorAll('[data-chapter]'));
    const searchable = list.map(n => [n.t,n.b,...(n.practice || [])].join(' ').toLowerCase());
    function filterNotes() {
      const term = q.trim().toLowerCase();
      let count = 0;
      rows.forEach((row,i) => {
        const show = searchable[i].includes(term);
        if (row.hidden === show) row.hidden = !show;
        if (show) count++;
      });
      const empty = ov.querySelector('#nt-empty');
      if (empty) empty.hidden = !!count;
      const label = ov.querySelector('.phy-index span');
      if (label) label.textContent = count + (count === 1 ? ' chapter' : ' chapters') + (count ? ' · Tap a chapter to revise' : '');
    }
    filterNotes();
    document.getElementById('nt-q').oninput = e => { q = e.target.value; filterNotes(); };
    ov.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => { fsub = b.dataset.f; notesView(); }; });
    rows.forEach((row,i) => {
      const n = list[i];
      row.onclick = e => {
        const head = e.target.closest('[data-x]');
        const flip = e.target.closest('[data-m]');
        const branch = e.target.closest('.mmt.has');
        if (branch) return branch.parentNode.classList.toggle('cl');
        if (head) openIds[n.id] = !openIds[n.id];
        else if (flip) mmPref[n.id] = row.querySelector('.nb').dataset.mm !== '1';
        else return;
        const focused = row.contains(document.activeElement);
        row.innerHTML = chapter(n);
        if (focused) row.querySelector(head ? '[data-x]' : '[data-m]').focus({preventScroll:true});
      };
      row.onkeydown = e => {
        if (e.target.matches('[data-x]') && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          e.target.click();
        }
      };
    });
    Array.prototype.forEach.call(ov.querySelectorAll('[data-e]'), function (b) { b.onclick = function () { notesView(b.dataset.e); }; });
    Array.prototype.forEach.call(ov.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { if (confirm('Ye note delete karein?')) { saveN(loadN().filter(function (n) { return n.id !== b.dataset.d; })); notesView(); } }; });
    if (document.getElementById('nt-save')) {
      document.getElementById('nt-cancel').onclick = function () { notesView(); };
      document.getElementById('nt-save').onclick = function () {
        var a = loadN(), o = { s: document.getElementById('nt-s').value, t: document.getElementById('nt-t').value.trim(), b: document.getElementById('nt-b').value, at: Date.now() };
        if (!o.t && !o.b.trim()) { notesView(); return; }
        if (ed && ed.id) { a = a.map(function (n) { return n.id === ed.id ? Object.assign({}, n, o) : n; }); } else { o.id = 'n' + Date.now(); a.unshift(o); }
        saveN(a); notesView();
      };
    }
  }

  function open() { css(); seed(); close(); ov = document.createElement('div'); ov.id = 'sp-home'; document.body.appendChild(ov); notesView(); }
  window.spOpenHome = open;
  function addTab() {
    if (document.getElementById('tab-notes')) return true;
    var m = document.getElementById('tab-mini'); if (!m) return false;
    var t = m.cloneNode(false); t.id = 'tab-notes'; t.textContent = 'Short Notes'; t.onclick = open;
    m.parentNode.insertBefore(t, m.nextSibling); return true;
  }
  function boot() { css(); addTab(); var h = document.getElementById('sp-homebtn'); if (h) h.remove(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* Dashboard, CBT navigation and post-submit revision priorities */
(function () {
  const byId = id => document.getElementById(id);
  const style = document.createElement('style');
  style.textContent = `
    .sp-panel{box-sizing:border-box;background:linear-gradient(115deg,#300e20,#721934);color:#fff;border-radius:18px;padding:18px;display:grid;gap:12px;min-width:0;box-shadow:0 6px 20px #35091b18;font-size:14px;line-height:1.5}
    .sp-panel strong{font-size:19px;line-height:1.3;color:#fff;overflow-wrap:anywhere}
    .sp-panel small{font-size:11px;letter-spacing:.14em;font-weight:800;color:#ffdb88}
    .sp-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
    .sp-panel button{background:#ffe1a0;color:#381124;font-weight:700;min-height:44px;padding:8px 16px;border-radius:12px}
    .sp-panel button:disabled{opacity:.6;cursor:default}
    .sp-panel progress{width:100%;height:8px;border:none;border-radius:6px;overflow:hidden;accent-color:#ffcf78}
    .sp-panel progress::-webkit-progress-bar{background:#ffffff30}
    .sp-panel progress::-webkit-progress-value{background:#ffcf78}
    #sp-route{padding:12px 16px;gap:8px;margin:8px 0}
    #sp-route button{flex:1;font-size:13px;padding:6px 10px}
    #sp-route button+button{background:#fff;color:#521632}
    #sp-revision .sp-row{border-top:1px solid #ffffff33;padding-top:10px;overflow-wrap:anywhere}
    #view-tests #tests-grid>div{border-radius:18px;box-shadow:0 4px 16px #30091b10}
    #test-finder input:focus,.sp-panel button:focus-visible,#view-cbt button:focus-visible{outline:3px solid #3396ef;outline-offset:2px}
    body.dark-mode #test-finder input{background:#151f31!important;color:white!important}
    #cbt-options>label,#cbt-options>button,#view-cbt .cbt-sub-tab,#tests-grid button{min-height:44px}
    #view-cbt .cbt-sub-tab{flex:1}
    @media(max-width:600px){
      #tests-grid{grid-template-columns:minmax(0,1fr)!important}
      #cbt-subject-tabs{display:grid;width:100%;grid-template-columns:repeat(2,minmax(0,1fr))}
      #view-cbt :is(#btn-save-next,#btn-save-mark,#btn-clear,#btn-mark-next,#btn-prev,#btn-next-nav){min-height:44px;flex:1 1 42%;padding:8px;font-size:12px}
      #test-finder input{flex-basis:100%!important}
      .sp-panel{padding:14px}
    }
    @media(prefers-reduced-motion:reduce){#view-tests *,#view-cbt *{animation:none!important;transition:none!important}}
  `;
  document.head.appendChild(style);
  function panel(id, target, markup) {
    const el = document.createElement('div');
    el.id = id;
    el.className = 'sp-panel';
    el.innerHTML = markup;
    target.before(el);
    return el;
  }
  function dashboard() {
    const t = activeTest();
    const qs = activeQuestions();
    const done = qs.filter(q => state.responses[q.n] !== undefined).length;
    const box = byId('sp-resume') || panel('sp-resume', byId('device-app-bar'),
      '<small>ACTIVE PAPER</small><strong></strong><progress aria-label="Questions answered"></progress><div class="sp-row"><span></span><button type="button"></button></div>');
    box.querySelector('strong').textContent = t.title;
    const meter = box.querySelector('progress');
    meter.max = qs.length || 1;
    meter.value = done;
    box.querySelector('span').textContent = done + ' / ' + qs.length + ' answered';
    const btn = box.querySelector('button');
    btn.textContent = state.submitted ? 'View report' : done ? 'Resume exam' : 'Open exam';
    btn.onclick = () => switchView(state.submitted ? 'analysis' : 'cbt');
  }
  function route() {
    const box = byId('sp-route') || panel('sp-route', byId('cbt-subject-tabs').parentElement,
      '<div class="sp-row"><b></b><span></span></div><progress aria-label="Paper progress"></progress><div class="sp-row"><button type="button">Next unanswered</button><button type="button">Next flagged</button></div>');
    box.hidden = !!state.submitted;
    box.style.display = state.submitted ? 'none' : 'grid';
    if (state.submitted) return;
    const qs = activeQuestions();
    const pending = q => state.responses[q.n] === undefined;
    const flagged = q => ['marked','answered-marked'].includes(state.status[q.n]);
    const done = qs.length - qs.filter(pending).length;
    box.querySelector('b').textContent = done + ' / ' + qs.length + ' answered';
    box.querySelector('span').textContent = qs.filter(flagged).length + ' flagged';
    const meter = box.querySelector('progress');
    meter.max = qs.length || 1;
    meter.value = done;
    const i = qs.findIndex(q => q.n === state.currentQ);
    const rest = qs.slice(i + 1).concat(qs.slice(0, i));
    box.querySelectorAll('button').forEach((btn, index) => {
      const next = rest.find(index ? flagged : pending);
      btn.disabled = !next;
      btn.onclick = () => { if (next && !state.submitted) goToQuestion(next.n); };
    });
  }
  function revision() {
    byId('sp-revision')?.remove();
    if (!state.submitted) return;
    const stats = computeStats(getScopeQuestions());
    const loss = x => 5 * x.incorrect + 4 * x.missed;
    const chapters = Object.values(stats.byCh).filter(loss).sort((a,b) => loss(b)-loss(a)).slice(0,3);
    const box = panel('sp-revision', byId('analysis-content-wrap').firstElementChild,
      '<small>REVISION PLAN</small><strong></strong><span></span>');
    box.querySelector('strong').textContent = chapters.length ? 'Chapters to revisit first' : stats.total ? 'All answers correct' : 'No questions in this scope';
    box.querySelector('span').textContent = (stats.attempted ? Math.round(100*stats.correct/stats.attempted) + '% accuracy' : 'No attempts') +
      ' · ' + stats.incorrect + ' wrong · ' + stats.missed + ' skipped';
    chapters.forEach(x => {
      const row = document.createElement('div');
      row.className = 'sp-row';
      const label = document.createElement('b');
      label.textContent = x.sub + ' · ' + x.name;
      row.append(label, x.incorrect + ' wrong · ' + x.missed + ' skipped · ' + loss(x) + ' marks below maximum');
      box.append(row);
    });
    if (chapters.length) box.append('Gap to full marks = 5 per wrong answer + 4 per skipped question.');
  }
  function boot() {
    if (typeof activeQuestions !== 'function' || typeof state === 'undefined') return;
    document.addEventListener('sunny-dashboard',dashboard);
    for (const [id, update] of [['cnt-answered',route],['kpi-score',revision]]) {
      const el = byId(id);
      if (el) new MutationObserver(update).observe(el,{childList:true});
    }

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

