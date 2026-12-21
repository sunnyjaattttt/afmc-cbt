// The plan selector owns the one canvas. Study panels use visible SVG artwork.
(() => {
  'use strict';
  const {sin, cos, PI, max, min, abs} = Math;
  const clamp = v => min(1,max(0,v));
  const ease = v => (v=clamp(v),v*v*(3-2*v));
  const TAU=2*PI;
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false;
  try { paused=localStorage.getItem('sunny_motion_v1')==='off' } catch {}
  const still=()=>paused || reduced.matches;
  const deck=document.createElement('div');
  deck.id='orbit-player';
  deck.setAttribute('aria-hidden','true');
  const paths=[
    '<ellipse rx="19" ry="7"/><ellipse rx="19" ry="7" transform="rotate(60)"/><ellipse rx="19" ry="7" transform="rotate(-60)"/><circle r="2" fill="currentColor"/>',
    '<path d="M-6-16H6M-4-16V-5L-15 12Q-17 16-12 16H12Q17 16 15 12L4-5V-16M-8 2Q-4 0 0 2T8 2"/><circle cx="5" cy="9" r="1.5"/><circle cx="-3" cy="6" r="1"/>',
    '<path d="M-9-17C-9 1 9-1 9 17M9-17C9 1-9-1-9 17M-8-13H8M-6-8H6M-6 8H6M-8 13H8" transform="rotate(34)"/>',
    '<path d="M0-18L15-12V0Q14 11 0 18Q-14 11-15 0V-12Z M-12 0H-6L-3-6L2 7L6 0H12"/>'
  ];
  const names=['Physics','Chemistry','Biology','AFMC'];
  const tones=['blue','rose','aqua','amber'];
  deck.innerHTML='<div class="vapour"></div><canvas></canvas><div class="prisms">'+
    names.map((label,i)=>'<div class="prism '+tones[i]+'"><svg viewBox="-21 -21 42 42">'+paths[i]+'</svg><span>'+label+'</span></div>').join('')+'</div>';
  const canvas=deck.querySelector('canvas');
  const small=innerWidth<680 || navigator.hardwareConcurrency<=4;
  canvas.width=small?540:864;
  canvas.height=canvas.width*5/12;
  const g=canvas.getContext('2d');
  const ink=['#a3fcff','#ffd5f5','#aa99ff','#ffe6b8'];
  // Project a rotating double helix and a refractive ring onto a 720 × 300 stage.
  // The same parametric curves drive the particles and the backbone.
  const helix=(y,t)=>y*.038+t*1.3;
  let seed=361;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const dust=Array.from({length:small?430:840},(_,i)=>({
    y:random()*360, phase:random()*TAU, speed:9+random()*22,
    side:i%2*2-1, spread:random()**2, size:.5+random()**4*1.8
  }));
  function grains(t,burst){
    const r=1+burst*2;
    for(const p of dust){
      const y=180-(p.y+t*p.speed)%360;
      const a=helix(y,t)+p.phase*.12;
      const width=58+p.spread*215;
      const x=p.side*width*cos(a*.6+p.phase*.42)+sin(y*.055+t)*14;
      const alpha=clamp((165-abs(y))*.03)*(.52+.44*sin(p.phase*3+t*1.8));
      g.fillStyle=ink[Math.floor(p.phase*2) & 3];
      g.globalAlpha=alpha;
      g.fillRect(x*r,y+p.side*p.spread*22*sin(t*2+p.phase),p.size,p.size);
    }
  }
  function backbone(t,opacity){
    if(!opacity)return;
    const shade=g.createLinearGradient(0,-150,0,150);
    for(const [stop,color] of [[0,'#fff0'],[.13,'#c3ecff'],[.42,'#fd9bfa'],[.65,'#9690ff'],[.86,'#ffe2fc'],[1,'#fff0']])shade.addColorStop(stop,color);
    g.strokeStyle=shade;
    g.lineCap='round';
    for(let k=-9;k<=9;k++){
      const y=k*17,a=helix(y,t),x=cos(a)*46,z=sin(a)*6;
      g.globalAlpha=opacity*.65;
      g.beginPath();g.moveTo(-x,y-z);g.lineTo(x,y+z);g.lineWidth=2;g.stroke();
      for(const s of [-1,1]){
        g.fillStyle=ink[s===1?0:1];
        g.globalAlpha=opacity*clamp((152-abs(y))/35);
        g.beginPath();g.arc(s*x,y+s*z,3+s*sin(a)*1.3,0,TAU);g.fill();
      }
    }
    for(const s of [-1,1]){
      for(let strand=-5;strand<=5;strand++){
        g.globalAlpha=opacity*(strand===0?.94:.3);
        g.lineWidth=strand===0?3:.8;
        g.beginPath();
        for(let y=-156;y<=156;y+=3){
          const a=helix(y,t)+strand*.042;
          g.lineTo(s*(46+strand*1.6)*cos(a),y+s*6*sin(a));
        }
        g.stroke();
      }
    }
  }
  function glass(t,R,phase,alpha){
    if(alpha<.01)return;
    g.save();
    g.rotate(.21*sin(phase+t*.7)+phase*.34);
    const spin=cos(t*1.85+phase), rx=R*(.12+.88*abs(spin));
    const sheen=g.createLinearGradient(-rx,-R,rx,R);
    ['#f7fcff','#a89bf6','#80edff','#fcfaff','#bf7df4','#ffacbb','#e7f7ff'].forEach((c,i)=>sheen.addColorStop(i/6,c));
    g.strokeStyle=sheen;
    for(let j=-7;j<=7;j++){
      const k=j/7,q=Math.sqrt(1-k*k);
      const edge=abs(j)===7;
      g.lineWidth=edge?1.4:1.9;
      g.globalAlpha=alpha*(edge?.95:.11+.4*abs(sin(k*3.4+t))**10);
      g.beginPath();
      g.ellipse(q*R*.067*sin(t*1.85+phase),0,rx+k*.085*R,R+k*.085*R,0,0,TAU);
      g.stroke();
    }
    g.globalAlpha=alpha;
    g.fillStyle='#fff';
    g.beginPath();g.arc(rx*cos(t*2),R*sin(t*2),2.5,0,TAU);g.fill();
    g.restore();
  }
  function paint(time){
    if(!g)return;
    const scale=canvas.width/720;
    g.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
    g.clearRect(-360,-150,720,300);
    g.globalCompositeOperation='lighter';
    const burst=ease((time-.42)*2.7)*(1-ease((time-.83)*1.15));
    const intro=1-ease((time-.96)/1.05);
    grains(time,burst);
    backbone(time,.92*(1-intro));
    glass(time,109+27*burst,0,.55+.45*intro);
    glass(time,52+78*(1-intro),2.2,.34+.65*intro);
    g.globalAlpha=1;
  }
  // Moving the player never changes the size or the focus order of a study panel.
  const slots=new Set();
  let host=null,frame=0,last=0,due=0,clock=0,step=1000/(small?24:30);
  function loop(now){
    frame=0;
    if(!host||document.hidden||still())return;
    if(now>=due-1){
      const start=performance.now();
      clock+=min(90,now-last)/1000;
      last=now;
      due=max(now+step/2,due+step);
      paint(clock);
      if(performance.now()-start>13)step=min(1000/16,step+3);
    }
    frame=requestAnimationFrame(loop);
  }
  function run(){
    cancelAnimationFrame(frame);
    if(!host||document.hidden)return;
    if(still()){paint(clock||3);return}
    last=performance.now();due=last+step;
    paint(clock);
    if(g)frame=requestAnimationFrame(loop);
  }
  function chooseHost(){
    let chosen=null, best=-1;
    const overlay=document.querySelector('#plans[open], #sp-gate, #sp-home, #lockdown-start-overlay:not(.hidden)');
    const scope=document.fullscreenElement||document;
    for(const slot of slots){
      const visible=slot.isConnected && scope.contains(slot) && (!overlay||overlay.contains(slot));
      if(slot.dataset.scene){
        if(visible)window.StudyScenes?.mount(slot);
        slot.classList.toggle('art-live',visible);
        continue;
      }
      if(!visible)continue;
      const priority=Number(slot.dataset.priority||0);
      if(priority>best){chosen=slot;best=priority}
    }
    if(chosen===host)return;
    host=chosen;
    if(host){
      deck.style.setProperty('--phase',(-clock%12)+'s');
      deck.classList.toggle('opening',!!host.closest('#plans') && clock<.1 && !still());
      host.appendChild(deck);
    }else deck.remove();
    run();
  }
  function toggleLabel(el){
    el.hidden=false;
    el.setAttribute('aria-pressed',String(!still()));
    el.title=still()?'Play animation':'Pause animation';
    el.disabled=reduced.matches;
    if(el.disabled)el.title='Reduced motion is on in device settings';
    el.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20"><path d="'+(still()?'M5 3L17 10L5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z')+'"/></svg>';
  }
  function sync(){
    root.dataset.motion=still()?'still':'playing';
    root.classList.toggle('motion-hidden',document.hidden);
    document.querySelectorAll('.motion-toggle').forEach(toggleLabel);
    if(still())deck.classList.remove('opening');
    run();
  }
  document.addEventListener('click',e=>{
    if(!e.target.closest('.motion-toggle'))return;
    paused=!paused;
    try{localStorage.setItem('sunny_motion_v1',paused?'off':'on')}catch{}
    sync();
  });
  reduced.addEventListener?.('change',sync);
  document.addEventListener('visibilitychange',()=>{root.classList.toggle('motion-hidden',document.hidden);run()});
  document.addEventListener('fullscreenchange',chooseHost);
  // No viewport polling or separate render loops for lists of papers and notes.
  const panels=[
    '.choices article','#sp-gate .bx','#tests-grid>[data-paper]','#device-app-bar',
    '#test-finder','#sp-kban','#view-cbt .bg-white.rounded-xl','#analysis-content-wrap .rounded-xl',
    '.vault-card','.focus-center','#strategy-guide','#strategy-guide>p',
    '.academic','.metrics>div','.nt[data-chapter]','.phy-section','.study-deck .card-face',
    '#sp-list>.border','#sp-x .bg-white.border','#prep-body .rounded-lg.border',
    '#mini-progress-bar','#mini-setup-card','#mini-active-area .rounded-xl','#mini-result-card',
    '#view-vault>.bg-white','#view-prep>.bg-white','#view-spoken>.bg-white',
    '#confirm-modal>div','#nta-instructions-overlay>div','#lockdown-start-overlay>div',
    '#lockdown-violation-overlay>div','#sp-adm .w','.attempt-dialog'
  ].join(',');
  const observed=panels+',.orbit-slot,.motion-toggle,.particle-stream';
  const observer=new IntersectionObserver(entries=>{
    let update=false;
    for(const item of entries){
      const el=item.target;
      if(el.classList.contains('orbit-slot')){
        if(item.isIntersecting)slots.add(el);
        else {slots.delete(el);el.classList.remove('art-live')}
        update=true;
      }else if(el.classList.contains('particle-stream')){
        el.classList.toggle('stream-live',item.isIntersecting);
      }else el.classList.toggle('stardust',item.isIntersecting);
    }
    if(update)chooseHost();
  });
  function visit(el,add){
    if(el.classList.contains('motion-toggle')){
      if(add)toggleLabel(el);
    }else if(add){observer.observe(el);el.dataset.orbitObserved='';}
    else{
      if(el.isConnected)return;
      observer.unobserve(el);
      delete el.dataset.orbitObserved;
      slots.delete(el);
    }
  }
  function scan(el,add){
    if(el.nodeType!==1 || el===deck || el.tagName==='svg')return;
    const target=add?observed:'[data-orbit-observed]';
    if(el.matches(target))visit(el,add);
    if(el.childElementCount)el.querySelectorAll(target).forEach(child=>visit(child,add));
  }
  const watch=new MutationObserver(records=>{
    let changed=false,refreshEmblems=false;
    for(const record of records){
      if(record.type==='attributes'){
        changed=true;
        if(record.attributeName==='data-view'||record.attributeName==='data-scene')refreshEmblems=true;
        continue;
      }
      if(record.target.closest?.('#palette-grid,#cbt-options,.motion-toggle,#orbit-player'))continue;
      for(const el of record.removedNodes)if(el.nodeType===1 && el!==deck){scan(el,false);changed=true}
      for(const el of record.addedNodes)if(el.nodeType===1 && el!==deck){scan(el,true);changed=true}
    }
    if(refreshEmblems)window.StudyScenes?.accents();
    if(changed)chooseHost();
  });
  window.StudyScenes?.accents();
  scan(document.body,true);
  watch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-view','data-scene','data-subject']});
  const lock=document.getElementById('lockdown-start-overlay');
  if(lock)watch.observe(lock,{attributes:true,attributeFilter:['class']});
  sync();
})();
