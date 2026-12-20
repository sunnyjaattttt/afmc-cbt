// Interactive deck on the library only. No background drawing over exam controls.
(() => {
  const library=document.getElementById('view-tests');
  if(!library || !window.sunnyStage)return;
  const css=document.createElement('style');
  css.textContent=`
    #orbit-library{border-radius:21px;padding:22px;display:grid;grid-template-columns:1fr 1.6fr;align-items:center;gap:16px;touch-action:pan-y pinch-zoom}
    #orbit-library .orbit-deck{min-width:0;cursor:pointer;user-select:none;padding:22px 0}
    #orbit-library .orbit-tile{width:clamp(145px,20vw,245px)}
    #orbit-library .orbit-tile b{font-size:clamp(19px,2.3vw,30px)}
    #orbit-library .orbit-copy{z-index:3}
    #orbit-library .orbit-open{background:#eff4ff;color:#14132b}
    #orbit-library .orbit-nav{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
    #orbit-library .orbit-nav button:not(.orbit-open){width:44px;padding:0;font-size:20px}
    #orbit-library .orbit-head{font:850 clamp(30px,4vw,48px)/1 system-ui;letter-spacing:-.055em;margin:16px 0 22px;color:white}
    @media(max-width:740px){
      #orbit-library{grid-template-columns:100%;text-align:center;padding:20px 10px;gap:0}
      #orbit-library .orbit-deck{grid-row:1;padding:14px 0 22px}
      #orbit-library .orbit-nav{justify-content:center}
      #orbit-library .orbit-head{display:none}
      #orbit-library .orbit-meta{display:block;margin-bottom:12px}
    }`;
  document.head.append(css);
  const host=document.createElement('div');
  host.className='orbit-stage';
  host.id='orbit-library';
  host.innerHTML='<div class="orbit-copy"><span class="orbit-meta">SUNNY PREP / 01</span><div class="orbit-head">Full tests</div><div class="orbit-nav"><button type="button" aria-label="Previous section">←</button><button type="button" class="orbit-open" aria-live="polite"></button><button type="button" aria-label="Next section">→</button></div></div>';
  library.firstElementChild.after(host);
  const motion=window.sunnyStage(host,false);
  const [prev,open,next]=host.querySelectorAll('button');
  let current=0, start=null, swipe=false;
  function show(i){
    current=(i+3)%3;
    motion.select(current);
    const name=['Full tests','Mini test','Analytics'][current];
    host.querySelector('.orbit-meta').textContent='SUNNY PREP / 0'+(current+1);
    host.querySelector('.orbit-head').textContent=name;
    open.textContent='Open '+name.toLowerCase();
  }
  show(0);
  prev.onclick=()=>show(current-1);
  next.onclick=()=>show(current+1);
  open.onclick=()=>{
    if(current)document.getElementById(current===1?'tab-mini':'tab-progress').click();
    else {
      document.querySelector('#sp-kban [data-k="1"]')?.click();
      document.getElementById('test-finder')?.querySelector('button')?.click();
      document.getElementById('sp-kban')?.scrollIntoView({block:'start'});
    }
  };
  const deck=host.querySelector('.orbit-deck');
  deck.onpointerdown=e=>{start=e.clientX;swipe=false;deck.setPointerCapture(e.pointerId)};
  deck.onpointercancel=()=>{start=null};
  deck.onpointerup=e=>{
    if(start===null)return;
    const dx=e.clientX-start;
    start=null;
    if(Math.abs(dx)>35){swipe=true;show(current-Math.sign(dx))}
  };
  deck.onclick=e=>{
    if(swipe)return;
    const rect=deck.getBoundingClientRect();
    const x=e.clientX-rect.left-rect.width/2;
    if(Math.abs(x)>deck.children[current].offsetWidth/2)show(current+Math.sign(x));
    else open.click();
  };
  new MutationObserver(motion.sync).observe(document.body,{childList:true});
})();
/* Motion shared across the library, navigation and study views. */
(() => {
  const root = document.documentElement;
  const head = document.querySelector('body > header');
  if (!head) return;
  const svg = (w,h,body) => 'url("data:image/svg+xml,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" fill="none">'+body+'</svg>'
  )+'")';
  const series = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const wave = svg(720,180,
    '<defs><linearGradient id="g"><stop stop-color="#79dfff"/><stop offset=".32" stop-color="#a994ff"/><stop offset=".66" stop-color="#ff75d0"/><stop offset="1" stop-color="#79dfff"/></linearGradient></defs>'+
    series(27,i=>'<path d="M0 '+(80+i*.7)+' C180 '+(-108+i*12)+' 180 '+(266-i*4)+' 360 '+(82+i*.54)+' S540 '+(268-i*10.6)+' 720 '+(80+i*.7)+'" stroke="url(#g)" stroke-opacity=".65" stroke-width=".9"/>')+
    series(96,i=>'<circle fill="'+(i%3?'#b2dfff':'#fff')+'" cx="'+(i*137%720)+'" cy="'+(90+71*Math.sin(i*18.3))+'" r="'+(.4+i%4*.29)+'"/>'));
  const orbit = svg(320,320,series(45,i=>'<ellipse cx="160" cy="160" rx="'+(142-i*.6)+'" ry="'+(24+i*1.48)+'" transform="rotate('+(i*5)+' 160 160)" stroke="'+['#65f2ff','#c3a5ff','#ff8bd6'][i%3]+'" stroke-width="1.1"/>'));
  const style=document.createElement('style');
  style.textContent=`
    @keyframes sunnyFlow{to{transform:translate3d(-680px,0,0)}}
    @keyframes sunnySpin{to{transform:rotate(360deg)}}
    @keyframes sunnyWash{to{background-position:100% 50%}}
    @keyframes sunnyRise{from{opacity:.45;translate:0 8px}to{opacity:1;translate:0 0}}
    @keyframes sunnyTrace{from{transform:translateX(-110%)}to{transform:translateX(440%)}}
    html body>header,html body #sp-resume,html body #sp-revision,html body #sp-route,html body #sp-kban,html body #sp-home,html body #sp-gate{
      background:radial-gradient(ellipse at 80% 0%,#48217d88,transparent 56%),linear-gradient(120deg,#060b20,#181436 64%,#0a223e)!important;
      color:#fff;border-color:#777de052!important;isolation:isolate}
    body>header{position:sticky;top:0;z-index:30;box-shadow:0 4px 20px #0b0d2622}
    body>header>div:first-child{min-width:0;max-width:100%;box-sizing:border-box;padding:12px 16px;gap:10px}
    body>header>div:first-child>div:nth-child(2){display:flex;flex-wrap:wrap;min-width:0;width:100%;align-items:center;gap:6px}
    html body header .nav-scroll{flex:1 1 0;min-width:0;display:flex;flex-wrap:nowrap!important;overflow-x:auto;gap:4px;background:#060b20dc!important;border:1px solid #b3c9ff38!important;border-radius:14px;padding:4px}
    html body header .nav-scroll button,html body #btn-dark-mode{flex:none;min-height:38px;color:#e8ebff!important;border-radius:10px;padding:0 11px;white-space:nowrap}
    html body #btn-dark-mode{background:#131632!important;border:1px solid #ffffff40}
    html body header .nav-scroll button.bg-amber-500,html body #sp-kban .kseg button.on,html body #sp-resume button{
      background:linear-gradient(110deg,#93eaff,#c2b4ff,#ffd1ed,#a3deff)!important;background-size:240% 100%!important;color:#121432!important;box-shadow:0 0 16px #7763ff55!important;animation:sunnyWash 5s ease-in-out infinite alternate!important}
    html body header #f3-brand,html body #sp-kban h2{font-family:system-ui,sans-serif!important;letter-spacing:-.025em!important;background:linear-gradient(102deg,#fff,#90eaff,#edbcff,#fff)!important;background-size:210% 100%!important;background-clip:text!important;-webkit-background-clip:text!important;color:transparent!important;animation:sunnyWash 6s ease infinite alternate!important}
    html body header p,html body #sp-kban p,html body .sp-panel small{color:#c3ddff!important}
    html body header+div.no-print{background:#141832!important;color:#e5edff!important;border-color:#393967!important;padding:10px 16px;line-height:1.6}
    header+div.no-print>div>div{flex-wrap:wrap}
    html body #btn-reset-all{color:#ffb6ce!important}
    #sp-resume,#sp-revision,#sp-route,#sp-kban,#device-app-bar,#v4-goal-bar>div,#view-tests>div:first-child{position:relative;isolation:isolate;overflow:hidden}
    .sunny-sky{pointer-events:none;position:absolute;inset:0;overflow:hidden;z-index:-1;border-radius:inherit}
    .sunny-sky:before{content:"";position:absolute;inset:0 -680px 0 0;background:${wave} left center/680px 170px repeat-x;animation:sunnyFlow 17s linear infinite;opacity:.76}
    header .sunny-sky{mask-image:linear-gradient(90deg,#0003,#000 58%)}
    #sp-resume .sunny-sky:before,#sp-kban .sunny-sky:before{opacity:.3;animation-duration:24s;animation-direction:reverse}
    #sp-resume .sunny-sky:after,#view-tests>div:first-child .sunny-sky:after,#sp-home .sunny-sky:after,#sp-gate .sunny-sky:after{
      content:"";position:absolute;width:clamp(170px,31vw,340px);aspect-ratio:1;right:-3%;top:50%;translate:0 -50%;background:${orbit} center/contain no-repeat;animation:sunnySpin 24s linear infinite;opacity:.74}
    #sp-resume .sunny-sky{mask-image:linear-gradient(90deg,#0002,#0003 46%,black 86%)}
    #sp-resume progress::-webkit-progress-value{background:linear-gradient(90deg,#70ecff,#c4abff)}
    #sp-resume progress{background:#060a21;accent-color:#82ebff}
    #view-tests>div:first-child .sunny-sky:before,#device-app-bar .sunny-sky:before{opacity:.23}
    #view-tests>div:first-child .sunny-sky:after{opacity:.29;right:-6%}
    html body:not(.dark-mode) #view-tests>div:first-child,html body:not(.dark-mode) #device-app-bar{background:linear-gradient(110deg,#fff,#efefff 65%,#dceaff)!important}
    #view-tests>div:first-child,#device-app-bar,#v4-goal-bar>div{border-radius:18px!important;border:1px solid #889fe446!important}
    #v4-goal-bar>div:after,header+div.no-print:after{content:"";display:block;position:absolute;bottom:0;left:0;height:3px;width:28%;background:linear-gradient(90deg,transparent,#68cfff,#9e75ff,#ff8fd1,transparent);animation:sunnyTrace 6s linear infinite;pointer-events:none}
    #v4-goal-bar>div:nth-child(2):after{animation-delay:-2s}
    #v4-goal-bar>div:nth-child(3):after{animation-delay:-4s}
    header+div.no-print{position:relative;overflow:hidden}
    html body #sp-kban .kseg{background:#070d27!important}
    html body #sp-kban .kseg button:not(.on){color:#e3eaff!important}
    html body #tests-grid.kg .btn-open-cbt{background:linear-gradient(110deg,#34308d,#5a38b7,#154fa1)!important;color:white!important}
    html body #tests-grid.kg>div:before{background:linear-gradient(#70e6ff,#9a81ff,#ff98d3)!important}
    body main .sun-scene h2{animation:sunnyRise .35s ease-out}
    body main button{transition:box-shadow .2s,scale .18s}
    body main button:active{scale:.97}
    #sp-home .sunny-sky,#sp-gate .sunny-sky{opacity:.45}
    @media(max-width:600px){header .sunny-sky{mask-image:linear-gradient(90deg,#0002 26%,#000 96%)}#sp-resume .sunny-sky:after{right:-15%}html body header #f3-brand{font-size:20px!important}html body header .nav-scroll button{padding:0 9px}#device-app-bar,#v4-goal-bar>div{flex-wrap:wrap}}
    html[data-study-still] .sunny-sky:before,html[data-study-still] .sunny-sky:after,html[data-study-still] body header *,html[data-study-still] body header+div:after,html[data-study-still] #v4-goal-bar>div:after{animation-play-state:paused!important}
    @media(prefers-reduced-motion:reduce){html body *,html body *:before,html body *:after,html body header #f3-brand,html body #sp-kban h2,html body header .nav-scroll button.bg-amber-500,html body #sp-kban .kseg button.on,html body #sp-resume button{animation:none!important;transition:none!important}}
    body{margin:0}
    body>header img{width:42px!important;height:42px!important;object-fit:contain;margin-right:8px}
    html body header .nav-scroll button:not(.bg-amber-500),html body #btn-reset-all{background:transparent!important;border:none}
    html body header .nav-scroll button:hover:not(.bg-amber-500){background:#263257!important}
    html body header .nav-scroll button:focus-visible{outline:2px solid #64e4ff;outline-offset:-2px}
    body>header>div:first-child>div:first-child{display:flex;align-items:center}
    body>header p{margin:4px 0 0}
    body>header #header-timer-wrap:not(.hidden){flex-shrink:0}
    @media(max-width:680px){body>header #header-timer-wrap:not(.hidden){flex-basis:100%}body>header img{width:34px!important;height:34px!important}}
    @media print{.sunny-sky{display:none}}
  `;
  style.textContent += `
    #sp-route .sunny-sky,.sun-daily .sunny-sky{opacity:.35}
    html:root[data-motion-off] body *,html:root[data-motion-off] body *::before,html:root[data-motion-off] body *::after,
    html:root[data-motion-off] body header #f3-brand,html:root[data-motion-off] body header .nav-scroll button.bg-amber-500,
    html:root[data-motion-off] body #sp-kban .kseg button.on,html:root[data-motion-off] body #sp-kban h2,html:root[data-motion-off] body #sp-resume button{
      animation:none!important;transition:none!important}
  `;
  document.head.append(style);
  function decorate(el){
    if(!el || el.querySelector(':scope > .sunny-sky'))return;
    const sky=document.createElement('div');
    sky.className='sunny-sky';
    sky.setAttribute('aria-hidden','true');
    el.append(sky);
  }
  function refresh(){
    document.querySelectorAll('body>header,#view-tests>div:first-child,#sp-resume,#device-app-bar,#sp-kban,#sp-gate,#sp-home,#sp-route,#sp-revision,.sun-daily').forEach(decorate);
    const exam=document.querySelector('#view-cbt:not(.hidden),#view-omr:not(.hidden)');
    const notes=document.getElementById('sp-home');
    if(notes && !notes.dataset.watchSky){
      notes.dataset.watchSky='1';
      new MutationObserver(()=>decorate(notes)).observe(notes,{childList:true});
    }
    const banner=document.getElementById('sp-kban');
    if(banner && !banner.dataset.skyWatch){banner.dataset.skyWatch='1';watch.observe(banner,{childList:true})}
    root.toggleAttribute('data-study-still',!!exam || document.hidden || root.hasAttribute("data-motion-off"));
  }
  document.addEventListener('sunny-motion',refresh);
  const watch=new MutationObserver(refresh);
  for(const id of ['view-cbt','view-omr'])watch.observe(document.getElementById(id),{attributes:true,attributeFilter:['class']});
  for(const node of [document.body,document.getElementById('view-tests'),document.getElementById('analysis-content-wrap')])watch.observe(node,{childList:true});
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('DOMContentLoaded',refresh);
  refresh();
})();

