(() => {
  const key='afmc_sessions_v1', minute=60000;
  const read=()=>JSON.parse(localStorage.getItem(key)||'{"history":[]}');
  const save=data=>localStorage.setItem(key,JSON.stringify(data));
  const day=t=>new Date(t+330*minute).toISOString().slice(0,10);
  const hosts=()=>document.querySelectorAll('.focus-center');
  let interval,wake,context,noise,last=0;
  window.focusRunning=()=>!!read().run;
  const audio=()=>{
    if (!context && window.AudioContext) context=new AudioContext();
    context?.resume().catch(()=>{});
  };
  function sound(run) {
    noise?.stop();noise=null;
    if (!context || !run?.ambient || run.rest || document.hidden || !Platform.can('prep')) return;
    const buffer=context.createBuffer(1,context.sampleRate*3,context.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=1;i<samples.length;i++)samples[i]=samples[i-1]*.98+(Math.random()-.5)*.008;
    noise=context.createBufferSource();noise.buffer=buffer;noise.loop=true;
    noise.connect(context.destination);noise.start();
  }
  async function lock(){
    try {
      if (!wake && !document.hidden && navigator.wakeLock && read().run?.awake) {
        wake=await navigator.wakeLock.request('screen');
        wake.addEventListener('release',()=>wake=null);
        if(!read().run)wake.release();
      }
    } catch {}
  }
  function finish(data,stop=false){
    const r=data.run;
    if(!r)return;
    data.history.push({...r,state:stop?'ended':'elapsed',end:Math.min(Date.now(),r.until)});
    data.run=null;
    if(!stop && (r.rest||r.round<r.cycles)){
      const rest=!r.rest, duration=rest?(r.round%4===0?r.long:r.pause):r.study;
      data.run={...r,rest,round:r.round+Number(r.rest),start:r.until,until:r.until+duration*minute,duration,actual:0};
    }
  }
  function refresh(){
    clearInterval(interval);
    const data=read();
    hosts().forEach(h=>render(h,data));
    sound(data.run);
    if(data.run){lock();interval=setInterval(tick,1000);tick()}
    else {wake?.release();wake=null}
  }
  function tick(){
    const data=read(),r=data.run,now=Date.now();
    if(!r)return refresh();
    if(now>=r.until){
      while(data.run && now>=data.run.until)finish(data);
      save(data);last=0;
      const msg=data.run?(data.run.rest?'Take a break':'Next study session'):'Session complete. Take a break.';
      if(Platform.can('prep')){
        if(r.chime && context){
          const tone=context.createOscillator(),gain=context.createGain();
          gain.gain.value=.035;tone.connect(gain);gain.connect(context.destination);tone.start();tone.stop(context.currentTime+.35);
        }
        try{if(r.notify && Notification.permission==='granted')new Notification(msg)}catch{}
      }
      refresh();hosts().forEach(h=>h.querySelector('output').textContent=msg);return;
    }
    const shown=!document.hidden && [...hosts()].some(h=>h.getClientRects?.().length);
    if(shown && last>=r.start && now>last && now-last<2000){
      r.actual+=now-last;save(data);
    }
    last=shown?now:0;
    if(!Platform.can('prep') && noise)sound(null);
    const s=Math.ceil((r.until-now)/1000);
    hosts().forEach(h=>{
      const face=h.querySelector('time');if(!face)return;
      face.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
      face.style.setProperty('--left',100*(r.until-now)/(r.duration*minute)+'%');
    });
  }
  function render(h,{run,history,prefs={}}){
    const today=day(Date.now()),week=day(Date.now()-6*86400000);
    const rows=history.filter(x=>!x.rest);
    const total=d=>Math.floor(rows.reduce((n,x)=>n+(day(x.start)>=d?x.actual:0),0)/minute);
    h.innerHTML='<div class="orbit-slot" data-scene="focus" aria-hidden="true"></div><h3>Focus & Pomodoro</h3><output role="status"></output>'+
      (run?'<p></p><time></time><button data-end>End session</button>':
      '<form><label>Preset<select name="preset">'+['15/5','25/5','45/10','50/10','60/10','90/15','Custom'].map(x=>'<option value="'+x+'">'+x+'</option>').join('')+'</select></label>'+
      [['study','Study minutes',25,240],['pause','Break minutes',5,60],['long','Every fourth break',15,90],['cycles','Cycles',1,12]].map(([name,label,value,max])=>'<label>'+label+'<input name="'+name+'" type="number" required min="1" max="'+max+'" value="'+value+'"></label>').join('')+
      '<label>Subject<select name="subject"><option value="Physics">Physics</option><option value="Chemistry">Chemistry</option><option value="Botany">Botany</option><option value="Zoology">Zoology</option><option value="English">English</option><option value="Other">Other</option></select></label><label>Task<select name="task"><option value="Practice">Practice</option><option value="Read">Read</option><option value="Revise">Revise</option></select></label><label>Intention<input maxlength="120" name="goal" placeholder="Review friction problems"></label>'+
      [['ambient','Soft noise'],['chime','Chime'],['notify','Notify'],['awake','Keep screen awake']].map(([n,l])=>'<label><input type="checkbox" name="'+n+'" '+(prefs[n]?'checked':'')+'>'+l+'</label>').join('')+
      '<button>Start session</button></form>')+
      '<button data-screen>Fullscreen</button><details><summary>Visible study minutes · Today '+total(today)+' · Last 7 days '+total(week)+'</summary>Completed intervals by start date (IST). Background time is excluded. Alerts depend on browser support.</details>';
    const one=s=>h.querySelector(s);
    rows.slice(-30).reverse().forEach(x=>{
      const line=document.createElement('p');line.textContent=day(x.start)+' · '+x.subject+' · '+x.task+' · '+Math.floor(x.actual/minute)+' min · '+x.state;one('details').append(line);
    });
    one('[data-screen]').hidden=!h.requestFullscreen;
    one('[data-screen]').onclick=()=> (document.fullscreenElement?document.exitFullscreen():h.requestFullscreen()).catch(()=>one('output').textContent='Fullscreen unavailable');
    if(run){
      one('p').textContent=(run.rest?'Break':run.subject+' · '+run.task+' · '+run.goal)+' · '+run.round+'/'+run.cycles;
      one('[data-end]').onclick=()=>{const data=read();finish(data,true);save(data);refresh()};
      return;
    }
    const field=n=>one('[name="'+n+'"]');
    field('preset').value='25/5';
    field('preset').onchange=()=>{
      const [study,pause]=field('preset').value.split('/');
      if(pause){field('study').value=study;field('pause').value=pause}
    };
    for(const name of ['study','pause'])field(name).oninput=()=>field('preset').value='Custom';
    one('form').onsubmit=e=>{
      e.preventDefault();
      const data=read();if(data.run)return refresh();
      if(JSON.parse(localStorage.getItem('afmc_study_v1')||'{}')?.run){one('output').textContent='End the Stats stopwatch first.';return}
      const start=Date.now(),study=+field('study').value;
      data.prefs=Object.fromEntries(['ambient','chime','notify','awake'].map(n=>[n,field(n).checked]));
      if(data.prefs.ambient||data.prefs.chime)audio();
      if(data.prefs.notify&&window.Notification)Notification.requestPermission().catch(()=>{});
      data.run={...data.prefs,id:crypto.randomUUID(),start,until:start+study*minute,duration:study,actual:0,state:'running',study,rest:false,round:1,
        cycles:+field('cycles').value,pause:+field('pause').value,long:+field('long').value,subject:field('subject').value,task:field('task').value,goal:field('goal').value};
      save(data);last=0;refresh();
    };
  }
  window.focusCenter=host=>{
    host.innerHTML='<section class="focus-center"></section>';render(host.firstElementChild,read());
  };
  document.addEventListener('visibilitychange',()=>{last=0;if(read().run){tick();sound(read().run);lock()}});
  window.addEventListener('storage',e=>{if(e.key===key)refresh()});
  document.addEventListener('sunny-ready',()=>{
    if(Platform.plan!=='commander')return;
    const bar=document.getElementById('pomo-bar');
    focusCenter(bar);
    const guide=document.createElement('details');
    guide.id='strategy-guide';
    guide.innerHTML='<summary>AFMC strategy · Independent study advice</summary><div data-scene="strategy" class="orbit-slot" aria-hidden="true"></div>';
    for(const [title,tip] of [
      ['Roadmap','Take a baseline paper. Pick two weak chapters per week and retest them on Sunday.'],
      ['Subjects','Draw force diagrams in Physics, balance equations in Chemistry and recall Biology diagrams from memory.'],
      ['Revision','Close the book, explain each concept and check missing points the next day.'],
      ['Mocks','Use one uninterrupted sitting. Review guessed answers as well as errors.'],
      ['Timing','Record time per subject. Practise a second pass for questions that stalled the first.'],
      ['Interview','Prepare a real example of teamwork. Explain your role and what you would change.'],
      ['Communication','Record a one-minute explanation. Listen for vague examples and try again.'],
      ['Exam day','Check the current official instructions, permitted documents and route before departure.'],
      ['Pitfalls','Avoid collecting new resources instead of revisiting unresolved mistakes.'],
      ['Study habits','Alternate demanding practice with short breaks and plan a realistic stopping time.']
    ])guide.innerHTML+='<p><b>'+title+'</b> · '+tip+'</p>';
    bar.after(guide);refresh();
  });
})();
