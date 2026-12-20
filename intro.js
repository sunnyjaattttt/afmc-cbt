// Shared motion stage for the opening sequence and the test library.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sheet=document.createElement('link');
  sheet.rel='stylesheet';
  sheet.href='studio.css';
  document.head.appendChild(sheet);
  function paused() {
    try { return reduced.matches || localStorage.getItem('afmc_anim_off')==='1'; }
    catch { return reduced.matches; }
  }
  const css = document.createElement('style');
  css.textContent = `
  .orbit-stage{position:relative;isolation:isolate;overflow:hidden;color:#fff;font-family:system-ui,sans-serif;background:radial-gradient(ellipse at 44% 62%,#36236574,transparent 48%),radial-gradient(ellipse at 80% 5%,#133b5359,transparent 55%),#070812}
  .orbit-stage canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
  .orbit-stage button{color:white;font:600 13px system-ui;cursor:pointer;border:1px solid #ffffff45;border-radius:30px;padding:0 18px;background:#101129ba;min-height:44px}
  .orbit-stage button:focus-visible{outline:3px solid #77eeff;outline-offset:2px}
  .orbit-meta{font:600 11px system-ui;letter-spacing:.18em;color:#cbcdf8}
  #sp-intro{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 20% 50%,#10284a8c,transparent 54%),radial-gradient(ellipse at 90% 58%,#521c5b77,transparent 48%),#030512;transition:opacity .32s;touch-action:manipulation;--duration:4.6s}
  #sp-intro .launch-core{display:grid;place-items:center;position:absolute;inset:0;isolation:isolate;animation:launchOut var(--duration) both}
  #sp-intro .pulse{position:absolute;width:min(90vw,96vh);height:auto;overflow:visible;filter:drop-shadow(0 0 7px #50dcff);animation:launchTrace var(--duration) linear both}
  #sp-intro .launch-name{font:950 min(9.2vw,10vh)/1 system-ui;letter-spacing:-.064em;text-align:center;position:relative;padding:.15em;background:linear-gradient(120deg,#bbdfff 8%,white 37%,#8fedff 58%,#ebc4ff 78%,#fff);background-clip:text;color:transparent;animation:launchWord var(--duration) both}
  #sp-intro .launch-caption{position:absolute;top:calc(50% + min(9vw,10vh));font:700 clamp(10px,1.6vmin,16px) system-ui;color:#bdeaff;letter-spacing:.36em;animation:launchCaption var(--duration) both}
  #sp-intro .launch-top{position:absolute;top:8%;color:#cdf1ff;letter-spacing:.32em;font:600 11px system-ui}
  #sp-intro .launch-track{height:2px;width:26%;border-radius:1rem;overflow:hidden;background:#eef2ff26;position:absolute;bottom:9%;left:7%}
  #sp-intro .launch-track:before{content:'';display:block;height:100%;background:linear-gradient(90deg,#6bf9ff,#bea3ff,#ff96e3);transform-origin:left;animation:launchTrack var(--duration) linear both}
  #sp-intro button{position:absolute;right:6%;bottom:calc(9% - 20px);background:#0f1830a6;border-color:#b0deff63}
  #sp-intro .launch-halo{position:absolute;width:min(72vw,74vh);aspect-ratio:1;border-radius:50%;border:1px solid #8ecbff55;box-shadow:0 0 28px #7139f833,inset 0 0 35px #509dff2b;animation:launchHalo var(--duration) both}
  #sp-intro .launch-halo:after,#sp-intro .launch-halo:before{content:'';position:absolute;inset:-6%;border-radius:50%;border:1px dashed #9cbeff72;transform:rotateX(54deg)}
  #sp-intro .launch-halo:after{transform:rotateY(64deg);border:1px solid #e6a9ff73}
  @keyframes launchHalo{0%{opacity:0;transform:scale(.18) rotate(-140deg)}26%{opacity:1}53%{opacity:.48;transform:scale(1.23) rotate(30deg)}90%{opacity:1;transform:scale(.96) rotate(116deg)}100%{opacity:0;transform:scale(2.1) rotate(164deg)}}
  @keyframes launchOut{0%,91%{opacity:1}100%{opacity:0;transform:scale(1.2)}}
  @keyframes launchTrace{0%,25%{opacity:0;stroke-dashoffset:1}33%{opacity:.9}49%{opacity:1;stroke-dashoffset:0}61%,100%{opacity:0;stroke-dashoffset:-1}}
  @keyframes launchWord{0%,44%{transform:perspective(600px) translateZ(-350px) rotateX(65deg);opacity:0;letter-spacing:.1em}61%,85%{transform:none;opacity:1;letter-spacing:-.064em}100%{transform:scale(1.24);opacity:0}}
  @keyframes launchCaption{0%,55%{opacity:0;transform:translateY(14px)}68%,87%{opacity:1;transform:none}100%{opacity:0}}
  @keyframes launchTrack{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  .orbit-deck{display:grid;place-items:center;perspective:900px;transform-style:preserve-3d}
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
      if(worker) worker.postMessage({run:visible && !document.hidden && !paused() && !document.querySelector('#sp-gate,#sp-intro,#sp-home')});
    }
    function stop() {
      worker?.terminate();worker=null;
      observer?.disconnect();resize?.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduced.removeEventListener('change',sync);
    }
    if(window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen) {
      try {
        const cv=document.createElement('canvas');
        host.prepend(cv);
        worker=new Worker('bg-worker.js');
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
    document.addEventListener('sunny-motion',sync);
    return {select,stop,sync};
  }
  window.sunnyStage=stage;
  function play(){
    if(paused() || document.getElementById('sp-intro'))return;
    const host=document.createElement('div');
    host.className='orbit-stage';
    host.id='sp-intro';
    host.innerHTML=`
      <div class="launch-core" aria-hidden="true">
        <div class="launch-halo"></div>
        <svg class="pulse" viewBox="0 0 800 140" fill="none" stroke="#a1f9ff" stroke-linejoin="round" stroke-width="3">
          <path pathLength="1" stroke-dasharray="1 1" d="M0 72H236Q253 72 266 57T298 72H346L368 97L393 5L419 135L443 54L459 72H519Q542 37 565 72H800"/>
        </svg>
        <div class="launch-name">SUNNY PREP</div>
        <div class="launch-caption">NEET &nbsp; / &nbsp; AFMC</div>
      </div>
      <div class="launch-top">✦ &nbsp; P C B &nbsp; / &nbsp; N E E T &nbsp; ✦</div>
      <div class="launch-track"></div><button type="button">Skip intro →</button>`;
    const prior=document.activeElement;
    const stamp=performance.timeOrigin+performance.now(), duration=4600;
    document.body.append(host);
    let worker, done=false;
    function frame(){
      const d=Math.min(devicePixelRatio||1,1.75,1460/Math.max(innerWidth,innerHeight));
      return {width:Math.round(innerWidth*d),height:Math.round(innerHeight*d)};
    }
    function resize(){worker?.postMessage(frame())}
    function end(){
      if(done)return;
      done=true;
      worker?.terminate();
      document.removeEventListener('keydown',key);
      document.removeEventListener('visibilitychange',end);
      reduced.removeEventListener('change',end);
      removeEventListener('resize',resize);
      host.style.opacity='0';
      host.style.pointerEvents='none';
      if(prior?.isConnected && host.contains(document.activeElement))prior.focus({preventScroll:true});
      setTimeout(()=>host.remove(),330);
    }
    function key(e){if(e.key==='Escape')end()}
    host.addEventListener('click',end);
    document.addEventListener('keydown',key);
    reduced.addEventListener('change',end);
    document.addEventListener('visibilitychange',end);
    host.querySelector('button').focus({preventScroll:true});
    setTimeout(end,duration);
    if(window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen){
      try {
        const cv=document.createElement('canvas');
        host.prepend(cv);
        worker=new Worker('intro-worker.js');
        const canvas=cv.transferControlToOffscreen();
        worker.postMessage({...frame(),stamp,duration,canvas},[canvas]);
        addEventListener('resize',resize);
        worker.onerror=()=>worker.terminate();
      } catch {worker?.terminate()}
    }
  }
  window.sunnyLaunch=play;
  try {
    if(sessionStorage.getItem('sp_launch_v2'))return;
    sessionStorage.setItem('sp_launch_v2','1');
  }catch{}
  play();
})();
