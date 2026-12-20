// Background light contours stay below the UI. Entry effects never hide content
// while waiting for an observer, even if animation is off or a view is very tall.
(() => {
  const root=document.documentElement;
  const $=s=>document.querySelector(s);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const deckMotion=document.createElement('div');
  deckMotion.className='sun-landscape';
  deckMotion.setAttribute('aria-hidden','true');
  function contour(i) {
    const y=188+i*3;
    return '<path d="M-100 '+y+' C210 '+(-140+i*9)+' 348 '+(355-i*6)+' 630 '+(162+i*3)+' S1060 '+(-170+i*12)+' 1470 '+y+'"/>';
  }
  deckMotion.innerHTML=`<svg viewBox="0 0 1360 360" fill="none" preserveAspectRatio="none">
   <defs><linearGradient id="sun-ink"><stop stop-color="#26a5ec"/><stop offset=".37" stop-color="#8273ff"/><stop offset=".7" stop-color="#e384f5"/><stop offset="1" stop-color="#608aff"/></linearGradient></defs>
   <g stroke="url(#sun-ink)" stroke-width="1">${Array.from({length:32},(_,i)=>contour(i)).join('')}</g></svg>`;
  document.body.append(deckMotion);
  const bar=document.createElement('div'), up=document.createElement('button');
  bar.id='fx-bar';
  up.id='fx-up';up.type='button';up.textContent='↑';up.setAttribute('aria-label','Scroll to top');
  up.onclick=()=>scrollTo({top:0,behavior:root.hasAttribute('data-motion-off')?'instant':'smooth'});
  document.body.append(bar,up);
  let queued=false;
  function scroll(){
    if (queued) return;
    queued=true;
    requestAnimationFrame(paintScroll);
  }
  function paintScroll(){
    queued=false;
    const h=root.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+Math.max(0,Math.min(1,h>0?scrollY/h:0))+')';
    up.hidden=scrollY<720 || !!$('#view-cbt:not(.hidden),#view-omr:not(.hidden)');
  }
  addEventListener('scroll',scroll,{passive:true});
  addEventListener('resize',scroll,{passive:true});
  scroll();
  const active=new Set();
  let off=false;
  try{off=localStorage.getItem('afmc_anim_off')==='1'}catch{}
  const toggle=document.createElement('button');
  toggle.id='sun-pause';
  toggle.type='button';
  const replay=document.createElement('button');
  replay.type='button';
  replay.id='sun-replay';
  replay.title='Replay intro';
  replay.setAttribute('aria-label',replay.title);
  replay.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3L17 10L6 17Z" fill="currentColor"/></svg><span>Replay intro</span>';
  replay.onclick=()=>window.sunnyLaunch?.();
  const controls=document.createElement('div');
  controls.className='sun-controls';
  controls.append(replay,toggle);
  $('header>div>div:first-child')?.append(controls);
  function preference() {
    const still=off||reduced.matches;
    root.toggleAttribute('data-motion-off',still);
    toggle.title=still?'Enable animations':'Pause animations';
    toggle.setAttribute('aria-label',toggle.title);
    toggle.hidden=reduced.matches;
    replay.hidden=still;
    toggle.innerHTML=still?'<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3L17 10L6 17Z" fill="currentColor"/></svg>':'<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4V16M14 4V16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
    if(still) active.forEach(a=>a.cancel());
    document.dispatchEvent(new Event('sunny-motion'));
  }
  toggle.onclick=()=>{
    off=!off;
    try{localStorage.setItem('afmc_anim_off',off?'1':'0')}catch{}
    preference();
  };
  reduced.addEventListener('change',preference);
  preference();

  const play=(el,steps,ms,delay=0)=>{
    if(!el || !el.animate || root.hasAttribute('data-motion-off') || document.hidden)return;
    const a=el.animate(steps,{duration:ms,delay,easing:'cubic-bezier(.18,.77,.23,1)',fill:'backwards'});
    active.add(a);
    a.onfinish=a.oncancel=()=>active.delete(a);
  };
  let current;
  const main=$('main');
  function viewChange(){
    const view=main.querySelector(':scope>section[id^="view-"]:not(.hidden)');
    if(!view || current===view)return;
    current=view;
    const exam=['view-cbt','view-omr'].includes(view.id);
    document.body.classList.toggle('sun-paper',exam);
    if(!exam) {
      const scene=view.querySelector('.sun-scene');
      Array.from(view.children).slice(0,4).forEach((card,i)=>{
        if (!card.matches('.hidden,.fixed,#tests-grid,#mistakes-list,#vault-grid,#sp-list'))
          play(card,[{opacity:.68,transform:'translateY(10px)'},{opacity:1,transform:'none'}],260,26*i);
      });
      if(scene)play(scene.querySelector('svg'),[{opacity:.4,transform:'scale(.7) rotate(-18deg)'},{opacity:1,transform:'none'}],550);
    }
    const selected=$('header .nav-scroll .bg-amber-500');
    if(selected){
      const nav=selected.parentNode;
      if(nav.scrollWidth>nav.clientWidth){
        const left=selected.getBoundingClientRect().left-nav.getBoundingClientRect().left;
        if(left<0 || left+selected.offsetWidth>nav.clientWidth)
          nav.scrollLeft+=left-(nav.clientWidth-selected.offsetWidth)/2;
      }
    }
    scroll();
  }
  const watcher=new MutationObserver(viewChange);
  function connect(){
    main.querySelectorAll(':scope>section[id^="view-"]').forEach(el=>watcher.observe(el,{attributes:true,attributeFilter:['class']}));
    viewChange();
  }
  new MutationObserver(connect).observe(main,{childList:true});
  connect();
  // React to question changes only, not the timer or every keystroke.
  const number=$('#cbt-q-num');
  let prev=number?.textContent;
  if(number)new MutationObserver(()=>{
    if(number.textContent===prev)return;
    prev=number.textContent;
    if(current?.id!=='view-cbt')return;
    play(number,[{boxShadow:'0 0 0 1px #61d7ff'},{boxShadow:'0 0 0 10px #61d7ff00'}],480);
    play($('#cbt-q-text'),[{opacity:.64},{opacity:1}],185);
  }).observe(number,{childList:true});
  document.addEventListener('click',e=>{
    const el=e.target.closest('button,summary,.nh');
    if(!el || el.disabled || el.closest('#sp-intro,.sun-controls'))return;
    if(el.closest('#cbt-options,#omr-grid-container')){
      // Selection keeps the original button and its focus.
      requestAnimationFrame(()=>{
        if(!el.isConnected || el.getAttribute('aria-pressed')!=='true')return;
        play(el.firstElementChild || el,[{scale:'.85'},{scale:'1.12'},{scale:'1'}],225);
      });
      return;
    }
    play(el,[{scale:'.97'},{scale:'1'}],200);
  },true);
})();
