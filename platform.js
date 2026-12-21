const Platform = (() => {
  // Countdown to the beginning of the chosen day in India. No assumed exam start time.
  const neetTarget = Date.parse(document.getElementById('target-date').getAttribute('datetime'));
  const remaining = (now=Date.now()) => Math.max(0,Math.ceil((neetTarget-now)/1000));
  const plans = {
    commander: ['Commander','Complete preparation','All 33 papers, PYQ mini tests, revision and interview practice.',
      ['Pro Tests','Plus Tests','Mini Tests','Analytics','Mistakes','English Learning','Short Notes','Prep & Focus','Vault & Strategy'],24000,2400],
    warrior: ['Warrior','Full-paper practice','21 Pro papers and chapter-wise PYQ mini tests.',
      ['Pro Tests','Mini Tests','Analytics','Mistakes'],12000,1200],
    cadet: ['Cadet','Advanced practice','6 part tests and 6 full-syllabus papers for NEET.',
      ['Plus Tests','Analytics','Mistakes'],8000,800]
  };
  const $ = id => document.getElementById(id);
  const get = key => {try{return localStorage.getItem(key)}catch{return null}};
  const key='afmc_plan_selection_v1';
  function savedPlan(){
    const id=get(key);
    if(Object.hasOwn(plans,id))return id;
    try{
      const fallback=sessionStorage.getItem(key);
      if(Object.hasOwn(plans,fallback))return fallback;
    }catch{}
    return null;
  }
  function clearPlanOnLogout(){
    try{sessionStorage.removeItem(key)}catch{}
    try{localStorage.removeItem(key)}catch{}
  }
  const previous=savedPlan();
  let selected=previous || 'commander';
  const rupees=value=>'₹'+value.toLocaleString('en-IN');
  function price(original,current){
    const discount=Math.round((original-current)*100/original);
    return `<div class="plan-price" role="group" aria-label="Price in Indian rupees">
      <s><span>Original price </span>${rupees(original)}</s>
      <b><span>Discounted price </span>${rupees(current)}</b>
      <small>${discount}% OFF</small>
    </div>`;
  }
  let saved;
  try{saved=JSON.parse(get('fts_suite_14_state_v2'))}catch{}
  const running=saved?.tests?.[saved.activeTestId];
  const recovering=running?.examStarted && !running.submitted;
  const pro=id=>/^(FTS|PRENEET|PRO-FULL)-/.test(id);
  const allows=id=>pro(id)?plans[selected][3].includes('Pro Tests'):
    /^PLUS-(PART|FULL)-/.test(id)&&plans[selected][3].includes('Plus Tests');
  const routes={tests:'Tests',mini:'Mini Tests',progress:'Analytics',mistakes:'Mistakes',spoken:'English Learning',vault:'Vault & Strategy',notes:'Short Notes',prep:'Prep & Focus'};
  function can(view){
    if(state.examStarted&&!state.submitted)return view==='cbt';
    if(view==='cbt'||view==='analysis')return allows(activeTest().id)||
      (view==='analysis' && recovering && state.submitted && saved.activeTestId===activeTest().id);
    return view==='tests'||plans[selected][3].includes(routes[view]);
  }
  function title(id){
    if(TESTS[id]?.kind)return TESTS[id].title;
    return pro(id)?'Pro Test '+String(TEST_IDS.filter(pro).indexOf(id)+1).padStart(2,'0'):
      Object.values(TESTS[id].chapters||{}).flat().join(' · ')||'Plus Test';
  }
  // First visits can arrive with cached scripts from a previous Pages deployment.
  const release=document.documentElement?.dataset?.release;
  const asset=path=>release ? path+'?release='+release : path;
  function start(){
    const auth=document.createElement('script');
    auth.src=asset('auth.js');
    auth.onload=()=>{const boot=document.createElement('script');boot.src=asset('boot.js');boot.onerror=fail;document.body.append(boot)};
    auth.onerror=fail;
    function fail(){$('study-opening').innerHTML='<span>Connection interrupted</span><button onclick="location.reload()">Retry</button>'}
    document.body.append(auth);
  }
  function choose(){
    const dialog=document.createElement('dialog');
    dialog.id='plans';
    dialog.setAttribute('aria-labelledby','plan-heading');
    // Keep the introduction in view even when the first button is below the fold.
    dialog.setAttribute('autofocus','');
    const icons=['M3 6l5 5 4-8 4 8 5-5-2 12H5z M6 21h12','M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6','M2 6q5-3 10 0 5-3 10 0v14q-5-3-10 0-5-3-10 0z M12 6v14'];
    dialog.innerHTML=`
      <div class="starfield" aria-hidden="true"></div>
      <div class="plan-inner">
        <div class="launch-nav">
          <div class="wordmark"><img class="sunny-mark" width="40" height="40" src="icon-192.png?v=2" alt=""> Sunny Prep</div>
          <button class="motion-toggle" type="button" aria-pressed="true" aria-label="Animations" hidden></button>
        </div>
        <div class="launch">
          <div>
            <div class="eyebrow">NEET 2027 &nbsp; / &nbsp; AFMC</div>
            <h1 id="plan-heading">Choose your <em>study plan</em></h1>
            <p>Log out to change plans. Your progress stays on this device.</p>
          </div>
          <div class="orbit-slot" aria-hidden="true"></div>
        </div>
        <div class="choices">`+
      Object.entries(plans).map(([id,[name,lead,description,modules,original,current]],i)=>
      `<article class="${id}"><header><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg><small>0${i+1} / 03</small></header>
      <h2>AFMC ${name}</h2><strong>${lead}</strong><p>${description}</p>
      ${price(original,current)}
      <ul>${modules.map(m=>'<li>'+m+'</li>').join('')}</ul>
      <button data-plan="${id}">Choose ${name} <span aria-hidden="true">→</span></button></article>`).join('')+'</div></div>';
    dialog.oncancel=e=>e.preventDefault();
    dialog.onclick=e=>{
      const id=e.target.closest('button')?.dataset.plan;
      if(!Object.hasOwn(plans,id))return;
      // A second tab may have made the choice while this dialog was open.
      selected=savedPlan() || id;
      try{localStorage.setItem(key,selected)}catch{
        try{sessionStorage.setItem(key,selected)}catch{}
      }
      dialog.close();dialog.remove();start();
    };
    document.body.append(dialog);dialog.showModal();
    dialog.scrollTop=0;
  }
  function setup(){
    const nav=document.querySelector('.nav-scroll');
    for(const b of nav.querySelectorAll('button')){
      const id=b.id.slice(4);
      if(!routes[id]||!(id==='tests'||plans[selected][3].includes(routes[id])))b.remove();
      else b.textContent=id==='tests'&&selected!=='commander'?plans[selected][3][0]:routes[id];
    }
    if (selected!=='commander')nav.append($('tab-mistakes'));
    document.body.dataset.plan=selected;
    document.querySelector('header h1').parentElement.parentElement.innerHTML='<strong>Sunny Prep</strong><p>AFMC '+plans[selected][0]+'</p><span hidden id="hdr-test-title"></span><span hidden id="hdr-test-badge"></span>';
    if(!recovering)suiteState.view='tests';
  }
  if(get('afmc_cbt_dark_v1')!=='0')document.body.classList.add('dark-mode');
  window.addEventListener('storage',event=>{
    if(event.key===key && !document.body.classList.contains('exam-locked'))location.reload();
  });
  if(previous || recovering)start();
  else choose();
  return {asset,can,allows,setup,title,pro,remaining,clearPlanOnLogout,
    get plan(){return selected},get planName(){return 'AFMC '+plans[selected][0]}};
})();

(() => {
  const digits=document.getElementById('digits');
  const milestone=document.getElementById('milestone');
  function render(){
    if(document.hidden)return;
    const seconds=Platform.remaining();
    const days=Math.floor(seconds/86400);
    const pad=n=>String(n).padStart(2,'0');
    const time=[Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(pad).join(':');
    digits.textContent=seconds?days+'d '+time:'Target reached';
    const message=!seconds?'Review your study plan':days>60?'Build chapter coverage':days>14?'Schedule timed mocks and corrections':days>2?'Review flagged questions':'Keep revision light and plan rest';
    if(milestone.textContent!==message)milestone.textContent=message;
  }
  render();
  setInterval(()=>{if(!document.hidden && digits.offsetWidth)render()},1000);
  document.addEventListener('visibilitychange',render);
  document.addEventListener('sunny-dashboard',render);
})();
