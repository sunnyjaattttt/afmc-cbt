/* Sunny Prep brand, study reminders and card highlights. */
(function () {
  'use strict';
  var st = document.createElement('style');
  st.textContent =
    '@keyframes f3Foil{0%{background-position:0 50%}100%{background-position:300% 50%}}@keyframes f3Gloss{0%{transform:translateX(-140%) skewX(-22deg)}100%{transform:translateX(320%) skewX(-22deg)}}@keyframes f3Blink{50%{opacity:0}}' +
    /* 1 gold foil title */
    '#hdr-test-title,#hdr-test-badge{display:none!important}#f3-brand{font-weight:900;font-size:clamp(20px,5.4vw,30px);letter-spacing:.14em;line-height:1.1;background:linear-gradient(100deg,#b8862b 0%,#fff3c4 22%,#d4a037 40%,#fff8dc 55%,#b8862b 75%,#f6d36b 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:f3Foil 6s linear infinite;filter:drop-shadow(0 1px 0 #00000066)}' +
    'header h2{background:linear-gradient(100deg,#b8862b 0%,#fff3c4 22%,#d4a037 40%,#fff8dc 55%,#b8862b 75%,#f6d36b 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:f3Foil 6s linear infinite;filter:drop-shadow(0 1px 0 #00000055)}' +
    /* 2 frosted glass cards (tests view only) */
    '#view-tests #tests-grid>div{background:linear-gradient(145deg,#ffffffee,#fff8e6cc)!important;border:1px solid #ffffffaa!important;box-shadow:0 8px 28px #4a0b1526,inset 0 1px 0 #fff,inset 0 -1px 0 #4a0b1514!important;transition:transform .2s,box-shadow .2s}' +
    '#view-tests #tests-grid>div:hover,#view-tests #tests-grid>div:active{transform:translateY(-3px);box-shadow:0 16px 36px #4a0b1540,inset 0 1px 0 #fff!important}' +
    /* 4 study reminder */
    '#f3-tw{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:76vw}' +
    /* 5 glossy buttons */
    '.btn-open-cbt,.btn-open-omr,.btn-open-ana{position:relative;overflow:hidden}.btn-open-cbt:after{content:"";position:absolute;top:0;left:0;width:30%;height:100%;pointer-events:none;background:linear-gradient(90deg,transparent,#ffffff66,transparent);transform:translateX(-140%) skewX(-22deg)}' +
    '.btn-open-cbt:hover:after,.btn-open-cbt:active:after,.btn-open-cbt:focus:after{animation:f3Gloss .7s ease-out}';
  document.head.appendChild(st);

  function brand() { var t = document.getElementById('hdr-test-title'); if (!t || document.getElementById('f3-brand')) return !!t; var b = document.createElement('div'); b.id = 'f3-brand'; b.textContent = '✦ SUNNY PREP ✦'; t.parentNode.parentNode.insertBefore(b, t.parentNode); return true; }
  brand();
  /* Rotate study reminders without laying out every character. */
  var LINES = ['NEET • AFMC • Mission 700+', 'Roz ka 1% better — 700+ yahin se banta hai.', 'Aaj ka pasina, kal ki AFMC seat.', 'Mehnat chhupti nahi — result bolega.', 'Jo aaj padhega, wahi kal white coat pehnega.'];
  function typer() {
    var p = Array.prototype.filter.call(document.querySelectorAll('header p'), function (x) { return /AFMC Pune Edition/.test(x.textContent) || x.id === 'f3-tw'; })[0];
    if (!p) return;
    p.id='f3-tw';
    p.textContent=LINES[0];
    let index=0;
    setInterval(function(){
      if (document.hidden || document.getElementById('sp-gate') || document.getElementById('sp-home') ||
          document.documentElement.hasAttribute('data-motion-off') || document.body.classList.contains('sun-paper')) return;
      index=(index+1)%LINES.length;
      p.textContent=LINES[index];
      p.animate?.([{opacity:.4},{opacity:1}],{duration:320});
    },8500);
  }
  typer();
})();
