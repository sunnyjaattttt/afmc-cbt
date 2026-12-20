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