// Shared motion stage for the opening sequence and the test library.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const css = document.createElement('style');
  css.textContent = `
  .orbit-stage{position:relative;isolation:isolate;overflow:hidden;color:#fff;font-family:system-ui,sans-serif;background:radial-gradient(ellipse at 44% 62%,#36236574,transparent 48%),radial-gradient(ellipse at 80% 5%,#133b5359,transparent 55%),#070812}
  .orbit-stage canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
  .orbit-stage button{color:white;font:600 13px system-ui;cursor:pointer;border:1px solid #ffffff45;border-radius:30px;padding:0 18px;background:#101129ba;min-height:44px}
  .orbit-stage button:focus-visible{outline:3px solid #77eeff;outline-offset:2px}
  .orbit-meta{font:600 11px system-ui;letter-spacing:.18em;color:#cbcdf8}
  #sp-intro{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;transition:opacity .35s;perspective:900px}
  #sp-intro .orbit-word{text-align:center;animation:wordIn 4.8s both}
  .orbit-word b{display:block;font:950 clamp(40px,10vw,144px)/.96 system-ui;letter-spacing:-.075em;background:linear-gradient(115deg,#fff 24%,#a8eeff 46%,#bdabff 65%,#ffbfe7);background-clip:text;color:transparent}
  #sp-intro button{position:absolute;right:6%;bottom:8%}
  #sp-intro .orbit-meta{position:absolute;top:8%}
  #sp-intro:after{content:'';position:absolute;bottom:0;left:0;height:3px;width:100%;background:linear-gradient(90deg,#70ebff,#b89bff,#ff8ac2);transform-origin:left;animation:orbitLine 4.8s linear}
  @keyframes orbitLine{from{transform:scaleX(0)}}
  @keyframes wordIn{0%{opacity:0;transform:translateZ(-450px) rotateY(-60deg)}22%,52%{opacity:1;transform:none}68%,100%{opacity:0;transform:translateZ(430px) rotateY(28deg)}}
  .orbit-deck{display:grid;place-items:center;perspective:900px;transform-style:preserve-3d}
  #sp-intro .orbit-deck{position:absolute;inset:0;pointer-events:none;animation:deckIn 4.8s both}
  @keyframes deckIn{0%,50%{opacity:0;transform:translateZ(-650px) rotateY(72deg)}70%,95%{opacity:1;transform:none}100%{opacity:0;transform:translateZ(240px)}}
  .orbit-tile{grid-area:1/1;position:relative;overflow:hidden;box-sizing:border-box;width:clamp(158px,29vw,290px);aspect-ratio:1.42;border-radius:16px;border:1px solid #ffffff52;background:radial-gradient(ellipse at 88% 70%,var(--light),transparent 73%),linear-gradient(140deg,#23233be8,#0a0a1de3);box-shadow:0 14px 40px #0006,inset 0 0 24px #ffffff0d;transform:translateX(calc(var(--side)*91%)) rotateY(calc(var(--side)*-46deg)) scale(var(--scale));transition:transform .75s cubic-bezier(.2,.8,.2,1),opacity .6s;opacity:var(--scale);display:flex;align-items:end;padding:0 0 7% 7%}
  .orbit-tile svg{position:absolute;right:-12%;top:-24%;width:96%;transform:rotate(-20deg);opacity:.78}
  .orbit-tile b{font:800 clamp(19px,3vw,35px)/1 system-ui;letter-spacing:-.05em;text-shadow:0 2px 14px #000;z-index:1}
  .orbit-tile i{position:absolute;left:9%;top:12%;font:11px monospace;letter-spacing:.15em}
  #sp-gate{background:radial-gradient(ellipse at 20% 10%,#253360,transparent 49%),radial-gradient(ellipse at 85% 90%,#491a52,transparent 50%),#080916!important}
  #sp-gate>div:first-child{background:#111329ee!important;border:1px solid #b5bfff44!important;box-shadow:0 26px 90px #0008}
  @media(prefers-reduced-motion:reduce){.orbit-tile{transition:none}}
  `;
  document.head.append(css);
  function stage(host, intro) {
    const deck=document.createElement('div');
    deck.className='orbit-deck';
    deck.setAttribute('aria-hidden','true');
    const tiles=['Full tests','Mini test','Analytics'].map((name,i)=>{
      const tile=document.createElement('div');
      tile.className='orbit-tile';
      tile.style.setProperty('--light',['#2751e1','#b52375','#027e92'][i]);
      const lines=Array.from({length:22},(_,j)=>
        '<ellipse cx="90" cy="90" rx="74" ry="'+(12+j*1.5)+'" transform="rotate('+(j*[7,3,12][i])+' 90 90)"/>').join('');
      tile.innerHTML='<i>0'+(i+1)+'</i><svg viewBox="0 0 180 180" fill="none" stroke="#fff" stroke-width=".55">'+lines+'</svg><b>'+name+'</b>';
      deck.append(tile);
      return tile;
    });
    host.append(deck);
    function select(index) {
      tiles.forEach((tile,i)=>{
        const side=(i-index+4)%3-1;
        tile.style.setProperty('--side',side);
        tile.style.setProperty('--scale',side?'.72':'1');
        tile.style.zIndex=side?'1':'2';
      });
    }
    select(0);
    let worker, observer, resize, visible=false;
    function sync() {
      if(worker) worker.postMessage({run:visible && !document.hidden && !reduced.matches && (intro || !document.getElementById('sp-gate'))});
    }
    function stop() {
      worker?.terminate();worker=null;
      observer?.disconnect();resize?.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduced.removeEventListener('change',sync);
    }
    if(!reduced.matches && window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen) {
      try {
        const cv=document.createElement('canvas');
        host.prepend(cv);
        worker=new Worker('bg-worker.js?v=orbit1');
        worker.onerror=stop;
        const off=cv.transferControlToOffscreen();
        worker.postMessage({canvas:off,intro},[off]);
        resize=new ResizeObserver(()=>{
          const d=Math.min(devicePixelRatio,1.6,1500/Math.max(1,host.clientWidth));
          worker?.postMessage({width:Math.round(host.clientWidth*d),height:Math.round(host.clientHeight*d)});
        });
        resize.observe(host);
        observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
        observer.observe(host);
        document.addEventListener('visibilitychange',sync);
        reduced.addEventListener('change',sync);
        host.addEventListener('pointermove',e=>worker?.postMessage({x:(e.clientX-host.getBoundingClientRect().left)/host.clientWidth-.5}));
      } catch {stop()}
    }
    return {select,stop,sync};
  }
  window.sunnyStage=stage;
  if(reduced.matches) return;
  try {if(sessionStorage.getItem('sp_intro_done')) return} catch {}
  const host=document.createElement('div');
  host.id='sp-intro';
  host.className='orbit-stage';
  host.innerHTML='<span class="orbit-meta">NEET &nbsp; / &nbsp; AFMC</span><div class="orbit-word"><b>SUNNY PREP</b></div><button type="button">Skip intro →</button>';
  document.body.append(host);
  let motion, done=false;
  function finish(){
    if(done)return;
    done=true;
    motion?.stop();
    document.removeEventListener('keydown',key);
    try {sessionStorage.setItem('sp_intro_done','1')}catch{}
    host.style.opacity='0';
    host.style.pointerEvents='none';
    setTimeout(()=>host.remove(),360);
  }
  function key(e){if(e.key==='Escape')finish()}
  host.addEventListener('click',finish);
  host.querySelector('button').focus({preventScroll:true});
  document.addEventListener('keydown',key);
  setTimeout(finish,4800);
  motion=stage(host,true);
  setTimeout(()=>motion.select(1),3450);
  setTimeout(()=>motion.select(2),4090);
})();