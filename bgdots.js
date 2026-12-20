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
    #sp-resume .sunny-sky:after,#view-tests>div:first-child .sunny-sky:after{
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
    document.querySelectorAll('body>header,#view-tests>div:first-child,#sp-resume,#device-app-bar,#sp-kban,#sp-route,#sp-revision,.sun-daily').forEach(decorate);
    const exam=document.querySelector('#view-cbt:not(.hidden),#view-omr:not(.hidden)');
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


// The section picker uses the same navigation handlers as the header. The
// active face stays readable while adjacent panels move around a cylinder.
(() => {
  const $ = selector => document.querySelector(selector);
  const root=document.documentElement;
  const still=()=>root.hasAttribute('data-motion-off');
  const items=[
    ['Full tests','FTS & Pre-NEET','fts','#82ceff','#4564ff','M5 3h10l4 4v14H5ZM14 3v5h5M8 12h8M8 16h6'],
    ['Chapter PYQs','Practice by topic','pyq','#ffb6de','#df337d','M12 6Q8 2 2 4v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15'],
    ['Mini-Test','Quick practice','mini','#69fbea','#008bb2','M14 2 4 14h7l-1 8 10-13h-7Z'],
    ['Short Notes','Chapter revision','notes','#ffd58f','#f14d65','M5 4h14v17H5ZM8 2v4m8-4v4M9 11h6m-6 4h4'],
    ['Analytics','Scores & accuracy','progress','#d4acff','#6e42e4','M3 20h18M5 16v-5m7 5V7m7 9V3'],
    ['Mistakes','Review & retry','mistakes','#ffae99','#d64375','M4 10a8 8 0 1 1 1 7M3 5v6h6m3-4v6m0 3v.4'],
    ['Revision Vault','Formulas & facts','vault','#8affdf','#116dd3','M12 2 2 7l10 5 10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5'],
    ['English','Speaking practice','spoken','#f9abff','#792fcb','M5 10v4m4-9v14m4-16v18m4-14v10m4-7v4'],
    ['Prep Tools','Plan & revise','prep','#ffda8d','#c14223','M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M16 8l-2 6-6 2 2-6Z'],
    ['Quick OMR','Answer sheet','omr','#a9cdff','#5652dc','M3 4h18v16H3ZM6 9h2m3 0h2m3 0h2M6 15h2m3 0h2m3 0h2']
  ];
  const library=$('#view-tests');
  const host=document.createElement('section');
  host.id='orbit-library';
  host.setAttribute('aria-label','Study sections');
  host.setAttribute('aria-roledescription','carousel');
  host.innerHTML=`<div class="orbit-info"><span>Sunny Prep</span><span class="orbit-index" role="status" aria-live="polite"></span></div>
    <div class="orbit-deck" aria-hidden="true"></div>
    <div class="orbit-nav">
      <button type="button" aria-label="Previous section">←</button>
      <button class="orbit-open" type="button" aria-live="polite"></button>
      <button type="button" aria-label="Next section">→</button>
    </div>`;
  library.firstElementChild.after(host);
  const deck=host.querySelector('.orbit-deck');
  const [prev,open,next]=host.querySelectorAll('button');
  // A full-window viewer uses the same deck and gestures. In the signed-out
  // preview it contains only public section names, never study content.
  const viewer=document.createElement('dialog');
  viewer.id='orbit-viewer';
  viewer.setAttribute('aria-label','Explore Sunny Prep');
  const expand=document.createElement('button');
  expand.type='button';
  expand.className='orbit-expand';
  expand.textContent='Expand ↗';
  host.querySelector('.orbit-info').append(expand);
  const explore=document.createElement('button');
  explore.type='button';
  explore.id='orbit-explore';
  explore.textContent='Explore sections ↗';
  const anchor=document.createComment('Study carousel');
  host.before(anchor);
  document.body.append(viewer);
  let preview=false;
  function gateButton(){
    const gate=$('#sp-gate');
    if(!gate && preview && viewer.open)viewer.close();
    if(gate&&!gate.contains(explore))gate.append(explore);
  }
  const gateWatch=new MutationObserver(gateButton);
  function watchGate(){
    gateWatch.disconnect();
    if($('#sp-gate'))gateWatch.observe($('#sp-gate'),{childList:true});
    gateButton();
  }
  new MutationObserver(watchGate).observe(document.body,{childList:true});
  watchGate();
  function present(publicOnly){
    preview=publicOnly;
    viewer.append(host);
    expand.textContent='Close ×';
    expand.setAttribute('aria-label','Close');
    viewer.showModal();
    select(position);
    next.focus({preventScroll:true});
    document.dispatchEvent(new Event('orbit-viewer'));
  }
  function restore(){
    if(host.parentNode!==viewer)return;
    anchor.after(host);
    expand.textContent='Expand ↗';
    expand.setAttribute('aria-label','Expand');
    preview=false;
    select(position);
    document.dispatchEvent(new Event('orbit-viewer'));
  }
  function closeViewer(){
    viewer.close();
    restore();
  }
  viewer.addEventListener('close',()=>{ if(!viewer.open)restore() });
  explore.onclick=()=>present(true);
  expand.onclick=()=>viewer.open?closeViewer():present(false);
  const number=n=>String(n+1).padStart(2,'0');
  const faces=items.map(([title,sub,key,a,b,path],i)=>{
    const card=document.createElement('div');
    card.className='orbit-face';
    card.style.setProperty('--ink',a);
    card.style.setProperty('--tint',b);
    card.innerHTML=`<div class="orbit-glass"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45"><path d="${path}"/></svg><b>${title}</b><small>${sub}</small></div>`;
    deck.append(card);
    return card;
  });
  let position=0, current=0, drag=null, lastWheel=-500;
  const wrap=n=>(n%items.length+items.length)%items.length;
  function pose(at){
    faces.forEach((card,i)=>{
      // Choose the shortest arc, including across the last/first boundary.
      const delta=wrap(i-at+items.length/2)-items.length/2;
      const dist=Math.abs(delta);
      card.style.visibility=dist>2.6?'hidden':'visible';
      card.style.transform='translateZ(calc(-1 * var(--radius))) rotateY('+(delta*46)+'deg) translateZ(var(--radius)) translateY('+(delta*5)+'%)';
      card.style.opacity=String(Math.max(0,Math.min(1,1.64-dist*.86)));
      card.style.zIndex=String(Math.round(100-20*dist));
    });
  }
  function select(n) {
    position=n;
    current=wrap(n);
    pose(position);
    host.style.setProperty('--accent',items[current][3]);
    host.style.setProperty('--edge',items[current][4]);
    host.querySelector('.orbit-index').textContent=number(current)+' / '+items.length;
    open.textContent=preview?'Back to login':'Open '+items[current][0];
    open.setAttribute('aria-label',open.textContent);
    host.querySelector('.orbit-index').setAttribute('aria-label',items[current][0]+', '+(current+1)+' of '+items.length);
    host.dispatchEvent(new CustomEvent('orbit-change',{detail:{tone:current,step:position}}));
  }
  select(0);
  prev.onclick=()=>select(position-1);
  next.onclick=()=>select(position+1);
  host.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    e.stopPropagation();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();select(position+(e.key==='ArrowRight'?1:-1));
    }
  };
  open.onclick=()=>{
    if(preview){closeViewer();return}
    if(viewer.open)closeViewer();
    const key=items[current][2];
    if(key==='fts'||key==='pyq'){
      const banner=$('#sp-kban');
      banner?.querySelector('[data-k="'+(key==='fts'?1:0)+'"]')?.click();
      $('#test-finder button')?.click();
      (banner||$('#tests-grid'))?.scrollIntoView({block:'start',behavior:still()?'instant':'smooth'});
    }else{
      const tab=$('#tab-'+key);
      if(tab)tab.click();
      else if(key==='notes')window.spOpenHome?.();
    }
  };
  deck.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,width:faces[current].offsetWidth};
    deck.setPointerCapture(e.pointerId);
  };
  function distance(e){
    const x=e.clientX-drag.x,y=e.clientY-drag.y;
    return viewer.open&&Math.abs(y)>Math.abs(x)?y:x;
  }
  deck.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId||still())return;
    const dx=distance(e);
    if(Math.abs(dx)<5)return;
    deck.classList.add('orbit-drag');
    pose(position-Math.max(-1,Math.min(1,dx/drag.width)));
  };
  function release(e){
    if(!drag||drag.id!==e.pointerId)return;
    const {x,y,width}=drag;
    const dx=distance(e);
    drag=null;
    deck.classList.remove('orbit-drag');
    if(e.type!=='pointerup'||Math.abs(e.clientY-y)>Math.max(15,Math.abs(dx)))return pose(position);
    if(Math.abs(dx)>Math.min(width*.2,42))return select(position-Math.sign(dx));
    pose(position);
    if(Math.abs(dx)>9)return;
    const r=faces[current].getBoundingClientRect();
    if(x<r.left||x>r.right)select(position+(x<r.left?-1:1));
    else if(y>=r.top && y<=r.bottom) open.click();
  }
  deck.onpointercancel=deck.onpointerup=deck.onlostpointercapture=release;
  host.addEventListener('wheel',e=>{
    const delta=e.shiftKey||(viewer.open&&Math.abs(e.deltaY)>Math.abs(e.deltaX))?e.deltaY:e.deltaX;
    if(e.ctrlKey||Math.abs(delta)<6||(!viewer.open&&!e.shiftKey&&Math.abs(delta)<Math.abs(e.deltaY)))return;
    e.preventDefault();
    if(e.timeStamp-lastWheel>530){
      select(position+Math.sign(delta));
      lastWheel=e.timeStamp;
    }
  },{passive:false});
})();

// Move the same offscreen surface between the foreground scene, the sticky
// header and full-screen overlays. Only one particle simulation runs at a time.
(() => {
  const root=document.documentElement, main=document.querySelector('main');
  const $=s=>document.querySelector(s);
  const header=$('body>header'), deck=$('#orbit-library');
  const still=()=>root.hasAttribute('data-motion-off');
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const tones={tests:0,mini:2,notes:3,progress:4,mistakes:5,vault:6,spoken:7,prep:8,omr:9,analysis:10,cbt:0};
  const ink=['#85cfff','#ff94cd','#67eede','#ffbf8b','#c5a2ff','#ff99a6','#65e6ff','#e48cff','#ffbd70','#99b4ff','#ffa3eb'];
  const canvas=document.createElement('canvas');
  canvas.className='sun-cloud';
  canvas.setAttribute('aria-hidden','true');
  let worker, target, mode, tone, step=0, deckTone=0, deckStep=0, lastView;
  let timer=0, lastRect, previous='', frozen;
  function send(message){worker?.postMessage(message)}
  function fallback(){
    worker?.terminate();worker=null;
    canvas.remove();root.classList.remove('sun-canvas');
  }
  if(window.Worker && canvas.transferControlToOffscreen){
    try{
      worker=new Worker('bg-worker.js');
      worker.onerror=fallback;
      const off=canvas.transferControlToOffscreen();
      worker.postMessage({canvas:off},[off]);
      root.classList.add('sun-canvas');
    } catch {fallback()}
  }
  const animations=new Set();
  function play(el,keyframes,duration,delay=0){
    if(!el?.animate || still() || document.hidden)return;
    const motion=el.animate(keyframes,{duration,delay,easing:'cubic-bezier(.2,.79,.19,1)',fill:'backwards'});
    animations.add(motion);
    motion.onfinish=motion.oncancel=()=>animations.delete(motion);
  }
  function schedule(){
    if(!timer)timer=requestAnimationFrame(update);
  }
  const sizeWatch=new ResizeObserver(schedule);
  new ResizeObserver(()=>root.style.setProperty('--sun-header',header.offsetHeight+'px')).observe(header);
  const overlays=new MutationObserver(schedule);
  function syncOverlays(){
    overlays.disconnect();
    for(const el of document.querySelectorAll('#sp-gate,#sp-home'))
      overlays.observe(el,{childList:true});
    schedule();
  }
  const pause=document.createElement('button');
  pause.type='button';
  pause.className='sun-still';
  pause.onclick=()=>$('#sun-pause')?.click();
  function pauseLabel(){
    pause.hidden=calm.matches;
    pause.textContent=still()?'▶':'Ⅱ';
    pause.setAttribute('aria-label',still()?'Enable animations':'Pause animations');
    pause.title=pause.getAttribute('aria-label');
  }
  pauseLabel();
  function visible(el){
    if(!el)return false;
    const r=el.getBoundingClientRect();
    return r.bottom>header.offsetHeight+20 && r.top<innerHeight-18 && r.width>0;
  }
  function update(){
    timer=0;
    if(document.hidden || $('#sp-intro')){
      send({run:false});frozen=true;
      return;
    }
    const gate=$('#sp-gate'),notes=$('#sp-home');
    const view=main.querySelector(':scope>section[id^="view-"]:not(.hidden)');
    const fullscreen=$('#orbit-viewer[open]');
    const key=fullscreen?'orbit':gate?'gate':notes?'notes':view?.id.slice(5)||'tests';
    const exam=key==='cbt'||key==='omr';
    const scene=view?.querySelector('.sun-scene');
    let next=header, shape='sky', hue=tones[key]??10;
    if(fullscreen){next=deck;shape='deck';hue=deckTone}
    else if(gate||notes){
      next=gate||notes;
      shape=key;
      if(!next.contains(pause))next.append(pause);
      if(notes){
        const subject=notes.querySelector('.ch.on')?.dataset.f;
        hue=({Physics:0,Chemistry:3,Zoology:1,Botany:2})[subject]??10;
      }
    }else if(key==='tests' && visible(deck)){
      next=deck;shape='deck';hue=deckTone;
    }else if(visible(scene)){
      next=scene;shape=['mini','mistakes','analysis','prep'].includes(key)?'ring':'plume';
    }else{
      const region=view?.querySelector('#sp-route,#sp-revision,.sun-daily,#sp-resume');
      const banner=key==='tests'?$('#sp-kban'):null;
      if(visible(banner)){ next=banner;shape='strip';hue=banner.querySelector('[data-k="0"].on')?1:0; }
      else if(visible(region)){next=region;shape='strip'}
    }
    const changed=key!==lastView;
    if(changed && !['gate','orbit','notes'].includes(key) && !exam && view){
      const cards=Array.from(view.children).filter(el=>!el.matches('.hidden,.fixed,.sun-scene,#orbit-library')&&!el.querySelector('.sun-scene'));
      cards.slice(0,4).forEach((card,i)=>play(card,[
        {transform:'perspective(1100px) rotateY(-5deg) translateZ(-45px)',opacity:.64},
        {transform:'none',opacity:1}
      ],430,i*48));
    }
    if(changed){
      if(!exam){
        const surface=fullscreen?deck:gate?.querySelector('.bx')||notes?.querySelector('.w')||scene||deck;
        if(surface&&surface.offsetWidth)play(surface,[
          {transform:'perspective(1200px) translate3d(0,12px,-95px) rotateX(7deg) rotateY(-7deg)',opacity:.45},
          {transform:'none',opacity:1}
        ],610);
      }
      lastView=key;
      step++;
    }
    const replace=next!==target||mode!==shape||tone!==hue||changed;
    if(replace) {
      mode=shape;tone=hue;
      root.style.setProperty('--sun-tone',ink[hue]);
      if(next!==target){
        sizeWatch.disconnect();
        target=next;
        sizeWatch.observe(target);
      }
    }
    if(!worker)return;
    const reattach=canvas.parentNode!==target;
    if(reattach)target.append(canvas);
    const width=canvas.clientWidth, height=canvas.clientHeight;
    if(!width||!height){send({run:false});frozen=true;return}
    const d=Math.min(devicePixelRatio||1,1.55,1430/Math.max(width,height),Math.sqrt(1100000/(width*height)));
    const size=[Math.max(1,Math.round(width*d)),Math.max(1,Math.round(height*d))];
    const run=!still() && !(exam&&shape==='sky'&&document.body.classList.contains('exam-locked'));
    const compact=innerWidth<=760;
    const signature=[size,compact,run,mode,tone,mode==='deck'?deckStep:step].join('/');
    if(signature!==previous || reattach || frozen || replace){
      previous=signature;frozen=false;
      send({size,compact,mode,tone,step:mode==='deck'?deckStep:step,run,still:!run});
    }
    lastRect=canvas.getBoundingClientRect();
    if(run)send({scroll:(mode==='notes'?target.scrollTop:scrollY)/Math.max(1,innerHeight)});
  }
  document.addEventListener('orbit-viewer',schedule);
  deck.addEventListener('orbit-change',({detail})=>{
    deckTone=detail.tone;deckStep=detail.step;schedule();
  });
  const watchViews=new MutationObserver(schedule);
  function sections(){
    watchViews.disconnect();
    main.querySelectorAll(':scope>section[id^="view-"],#analysis-locked-gate,#mini-active-area,#sp-kban').forEach(el=>
      watchViews.observe(el,{attributes:true,attributeFilter:['class'],childList:true}));
    watchViews.observe(document.body,{attributes:true,attributeFilter:['class']});
    schedule();
  }
  new MutationObserver(sections).observe(main,{childList:true});
  new MutationObserver(syncOverlays).observe(document.body,{childList:true});
  syncOverlays();sections();
  document.addEventListener('DOMContentLoaded',sections);
  document.addEventListener('sunny-motion',()=>{
    if(still())animations.forEach(a=>a.cancel());
    pauseLabel();schedule();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){send({run:false});frozen=true}
    else schedule();
  });
  addEventListener('pageshow',schedule);
  addEventListener('resize',schedule,{passive:true});
  document.addEventListener('scroll',schedule,{passive:true,capture:true});
  let pointerTime=-100;
  document.addEventListener('pointermove',e=>{
    if(!worker||still()||!lastRect||e.timeStamp-pointerTime<30)return;
    pointerTime=e.timeStamp;
    const x=Math.max(-1,Math.min(1,(e.clientX-lastRect.left)/lastRect.width*2-1));
    const y=Math.max(-1,Math.min(1,(e.clientY-lastRect.top)/lastRect.height*2-1));
    send({pointer:[x,y]});
    if(mode==='deck'&&e.pointerType==='mouse'){
      deck.style.setProperty('--yaw',x*7+'deg');
      deck.style.setProperty('--pitch',y*-5+'deg');
    }
  },{passive:true});
  deck.addEventListener('pointerleave',()=>{
    deck.style.removeProperty('--yaw');deck.style.removeProperty('--pitch');
    send({pointer:[0,0]});
  });
  // Reveal individual cards on approach; never mask content that hasn't
  // intersected and never animate the question/answer controls while scrolling.
  if('IntersectionObserver' in window){
    const arrivals=new IntersectionObserver(entries=>{
      for(const {target:el,isIntersecting} of entries){
        if(!isIntersecting)continue;
        arrivals.unobserve(el);
        if(!el.isConnected||$('#sp-gate,#sp-intro'))continue;
        play(el,[{transform:'perspective(960px) translateY(15px) rotateX(-9deg) scale(.975)',opacity:.68},
          {transform:'none',opacity:1}],470);
      }
    },{rootMargin:'0px 0px 15px'});
    const lists=new MutationObserver(changes=>{
      for(const {target,addedNodes,removedNodes} of changes){
        for(const el of removedNodes)if(el.nodeType===1)arrivals.unobserve(el);
        for(const el of addedNodes)if(el.nodeType===1&&el.matches('div:not(.hidden)'))arrivals.observe(el);
      }
    });
    for(const list of document.querySelectorAll('#tests-grid,#vault-grid,#mistakes-list,#sp-list,#prep-body,#progress-kpis,#v4-goal-bar')){
      lists.observe(list,{childList:true});
      for(const el of list.children)arrivals.observe(el);
    }
    for(const el of document.querySelectorAll('#sp-resume,#device-app-bar,#sp-kban,#orbit-library'))arrivals.observe(el);
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('button,summary,.nh');
    if(!el||still()||el.disabled)return;
    if(el.matches('#sp-home .ch,#sp-kban button,#prep-sub button,#sp-home .nh,.sun-daily button')){
      send({step:++step});
      schedule();
    }
    if(el.matches('.cbt-sub-tab,#btn-save-next,#btn-save-mark,#btn-mark-next,.mini-opt')){
      play($('#sp-route progress')||el,[{filter:'brightness(1.6)'},{filter:'none'}],330);
    }
  },true);
})();
