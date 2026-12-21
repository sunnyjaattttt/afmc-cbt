// A row references one immutable bank question. Missing timestamps stay unknown.
(() => {
  const byId=id=>document.getElementById(id);
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{showToast('Device storage is full. Export your progress.');return false}};
  const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const day=86400000;
  const date=t=>t?new Date(t+19800000).toISOString().slice(0,10):'Undated';
  const round=n=>Number.isFinite(n)?String(Math.round(n*10)/10):'—';
  const pct=n=>Number.isFinite(n)?round(n)+'%':'—';
  const duration=s=>s==null?'—':Math.floor(s/60)+'m '+Math.round(s%60)+'s';
  const group=(rows,field)=>{const map=new Map();for(const r of rows){if(!map.has(r[field]))map.set(r[field],[]);map.get(r[field]).push(r)}return [...map]};
  const options=arr=>arr.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
  const miniKey='afmc_mini_history_v2',logKey='afmc_retry_v2';
  const key=(id,n)=>id+'__Q'+n;
  window.recordMini=(items,answers,start)=>{
    const history=read(miniKey,[]);
    history.push({id:crypto.randomUUID(),at:Date.now(),start,rows:items.map(({tid,q},i)=>[tid,q.n,answers[i]??null])});
    save(miniKey,history);
  };
  function records(){
    const rows=[],confidence=read('afmc_cbt_confidence_v1',{});
    function add(tid,q,response,at,id,type,label,seconds){
      if(!q)return;
      const uid=key(tid,q.n);
      const result=![1,2,3,4].includes(+q.a)?'Unkeyed':response==null?'Skipped':+response===+q.a?'Correct':'Incorrect';
      rows.push({tid,q,uid,response,at,id,type,label,seconds,result,subject:q.s,chapter:q.c||'Unspecified',topic:q.t||q.c||'Unspecified',confidence:type==='Mini'?null:confidence[uid]});
    }
    for(const tid of TEST_IDS.filter(Platform.allows)){
      const st=suiteState.tests[tid];
      if(!st?.submitted)continue;
      for(const q of TESTS[tid].questions)add(tid,q,st.responses?.[q.n],st.submittedAt||null,tid,Platform.pro(tid)?'Pro':'Plus',Platform.title(tid),st.timeSpent?.[q.n]??null);
    }
    if(Platform.can('mini'))for(const [i,test] of read(miniKey,[]).entries()){
      for(const [tid,n,response] of test.rows)add(tid,TESTS[tid]?.questions.find(q=>q.n===n),response,test.at,test.id,'Mini','Mini '+(i+1),null);
    }
    return rows.sort((a,b)=>(a.at||0)-(b.at||0));
  }
  function stats(rows){
    let c=0,w=0,skip=0,timed=0,seconds=0,all=0;
    for(const r of rows){
      if(r.seconds!=null)all+=r.seconds;
      if(r.result==='Skipped'){skip++;continue}
      if(r.result==='Unkeyed')continue;
      if(r.result==='Correct')c++;else w++;
      if(r.seconds!=null){timed++;seconds+=r.seconds}
    }
    const n=c+w,marks=c*4-w,max=(n+skip)*4;
    return {c,w,skip,n,marks,max,lost:max-marks,accuracy:n?100*c/n:null,speed:timed?seconds/timed:null,all};
  }
  const tile=(label,value)=>'<div><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>';
  const panel=(title,body)=>'<section class="academic"><h3>'+esc(title)+'</h3>'+body+'</section>';
  function bars(data){
    const max=Math.max(1,...data.map(d=>Math.abs(d[1]||0)));
    return data.map(([name,v,unit=''])=>'<div class="measure"><span>'+esc(name)+'</span><meter min="0" max="'+max+'" value="'+Math.abs(v||0)+'"></meter><b>'+round(v)+(v==null?'':unit)+'</b></div>').join('');
  }
  function line(data){
    if(data.length<2)return '<p>Complete two dated tests to see a trend.</p>';
    const lo=Math.min(0,...data.map(d=>d[1])),hi=Math.max(1,...data.map(d=>d[1]));
    const pts=data.map((d,i)=>[8+344*i/(data.length-1),102-92*(d[1]-lo)/(hi-lo)]);
    return '<svg viewBox="0 0 360 112" class="trend" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="2" points="'+pts.join(' ')+'"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="currentColor"/>').join('')+'</svg><details><summary>View values</summary>'+bars(data)+'</details>';
  }
  function filters(root,rows){
    root.innerHTML='<div class="academic filters">'+[['subject','Subject'],['chapter','Chapter'],['type','Test type']].map(([k,n])=>'<label>'+n+'<select name="'+k+'"><option value="">All</option>'+options(group(rows,k).map(d=>d[0]))+'</select></label>').join('')+'</div><div class="output"></div>';
    const controls=root.firstElementChild;
    const review=root.id==='view-mistakes';
    root.insertAdjacentHTML('afterbegin','<div class="orbit-banner"><div><h2>'+(review?'Mistakes':'Analytics')+'</h2><p>'+(review?'Revisit skipped and incorrect answers.':'Explore your submitted tests.')+'</p></div><div class="orbit-slot" data-scene="' + (review ? 'mistakes' : 'analytics') + '" aria-hidden="true"></div></div>');
    return {controls,out:root.lastElementChild,filtered:()=>rows.filter(r=>Array.from(controls.querySelectorAll('select[name]')).every(el=>!el.value||r[el.name]===el.value))};
  }
  function analytics(){
    const root=byId('view-progress'),rows=records();
    const {controls,out,filtered}=filters(root,rows);
    controls.insertAdjacentHTML('afterbegin','<label>Period<select id="period"><option value="">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="custom">Custom</option></select></label><label hidden>From<input type="date" id="from"></label><label hidden>To<input type="date" id="to"></label>');
    function draw(){
      const period=byId('period').value;
      for(const id of ['from','to'])byId(id).parentElement.hidden=period!=='custom';
      const selected=filtered().filter(r=>!period||r.at&&(period==='custom'?date(r.at)>=(byId('from').value||'')&&date(r.at)<=(byId('to').value||'9999'):date(r.at)>=date(Date.now()-(+period-1)*day)));
      if(!selected.length){out.innerHTML=panel('No matching results','Submit a test or broaden your filters. Older undated tests appear under All time.');return}
      const tests=group(selected,'id').map(([id,r])=>({id,rows:r,label:r[0].label+' · '+date(r[0].at),at:r[0].at,...stats(r)}));
      const dated=tests.filter(t=>t.at),last=dated.at(-1),s=stats(selected);
      const marks=tests.map(t=>t.marks);
      const subjects=group(selected,'subject').map(([name,r])=>({name,r,...stats(r)}));
      const chapters=group(selected,'chapter').map(([name,r])=>({name,r,...stats(r)})).sort((a,b)=>b.lost-a.lost);
      const mistakes=selected.filter(r=>r.result==='Incorrect');
      const history=read(logKey,{});
      const reviewed=new Set(mistakes.filter(r=>history[r.uid]?.attempts?.length).map(r=>r.uid));
      let html=panel('Performance overview','<div class="metrics">'+[
        ['Latest dated score',last?last.marks+' / '+last.max:'—'],['Best raw score',Math.max(...marks)],['Mean raw score',round(marks.reduce((a,b)=>a+b,0)/tests.length)],['Accuracy',pct(s.accuracy)],['Tests',tests.length],['Attempted',s.n],['Recorded question time',selected.some(r=>r.seconds!=null)?duration(s.all):'—'],['Negative marks',-s.w],['Mean timed answer',s.speed==null?'—':round(s.speed)+'s'],['Change in score share',dated.length>1&&last.max&&dated[0].max?round(100*(last.marks/last.max-dated[0].marks/dated[0].max))+' pp':'—']
      ].map(pair=>tile(...pair)).join('')+'</div><p>Raw scores use the selected questions. Paper lengths vary. Undated attempts are excluded from trends. Unkeyed items are excluded from marks. Mini tests have no recorded per-question time.</p>');
      html+='<div class="paired">'+panel('Marks over time',line(dated.map(t=>[t.label,t.marks])))+panel('Accuracy over time',line(dated.filter(t=>t.n).map(t=>[t.label,t.accuracy,'%'])))+
      panel('Subject accuracy',bars(subjects.map(t=>[t.name,t.accuracy,'%'])))+panel('Time by subject',bars(subjects.map(t=>[t.name,t.r.some(r=>r.seconds!=null)?t.all/60:null,' min'])))+
      panel('Question distribution',bars([['Correct',s.c],['Incorrect',s.w],['Skipped',s.skip],['Unkeyed',selected.length-s.n-s.skip]]))+
      panel('Revision coverage',bars([['Retried',reviewed.size],['Not retried',new Set(mistakes.map(r=>r.uid)).size-reviewed.size]]))+
      panel('Frequent errors',bars(group(mistakes,'topic').map(([n,r])=>[n,r.length]).sort((a,b)=>b[1]-a[1]).slice(0,8))||'No incorrect answers.')+
      panel('Chapter accuracy','<div class="heat">'+chapters.map(c=>'<button data-ch="'+esc(c.name)+'" class="'+(!c.n?'':c.accuracy<60?'weak':c.accuracy>=80?'strong':'')+'">'+esc(c.name)+' · '+pct(c.accuracy)+'</button>').join('')+'</div>')+'</div>';
      html+=panel('Subject report',subjects.map(t=>{
        const seq=group(t.r.filter(r=>r.at),'id').map(([,r])=>stats(r).accuracy).filter(v=>v!=null);
        const ch=group(t.r,'chapter').map(([n,r])=>({n,...{value:stats(r)}})).filter(c=>c.value.n>=3).sort((a,b)=>a.value.accuracy-b.value.accuracy);
        return '<h4>'+esc(t.name)+'</h4><p>'+t.marks+' / '+t.max+' marks · '+t.lost+' lost · '+pct(t.accuracy)+' accuracy · '+round(t.speed)+' s per timed answer · '+(seq.length>1?round(seq.at(-1)-seq[0])+' pp change':'Need two dated attempts')+'</p><p>'+esc(ch.length>1?'Highest accuracy in '+ch.at(-1).n+' · Lowest in '+ch[0].n:'Need three answers in each of two chapters to compare.')+'</p>';
      }).join(''));
      const action=chapters.filter(c=>c.n>=3&&c.lost).slice(0,3).map(c=>'Review '+c.name+' next. You lost '+c.lost+' marks from '+c.w+' incorrect and '+c.skip+' skipped.');
      for(const [reason,list] of [
        ['Review fast errors under half your mean time',mistakes.filter(r=>r.seconds!=null&&r.seconds<s.speed/2)],
        ['Practise correct answers taking over twice your mean time',selected.filter(r=>r.result==='Correct'&&s.speed&&r.seconds>2*s.speed)],
        ['Revisit low-confidence guesses',selected.filter(r=>r.confidence==='guess')],
        ['Plan a second pass for skipped questions',selected.filter(r=>r.result==='Skipped')]]){
        if(list.length){const [name,items]=group(list,'topic').sort((a,b)=>b[1].length-a[1].length)[0];action.push(reason+' — '+name+' ('+items.length+').')}
      }
      html+=panel('Next steps',action.map(a=>'<p>'+esc(a)+'</p>').join('')||'No clear revision priority yet. Answer at least three questions in a chapter.');
      html+=panel('Compare attempts',tests.length<2?'Submit another test to compare.':'<div class="filters">'+['A','B'].map(l=>'<label>Test '+l+'<select id="compare'+l+'">'+tests.map((t,i)=>'<option value="'+i+'">'+esc(t.label)+'</option>').join('')+'</select></label>').join('')+'</div><div id="difference"></div>');
      out.innerHTML=html;
      out.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{controls.querySelector('[name=chapter]').value=b.dataset.ch;draw()});
      if(tests.length>1){
        byId('compareB').value=String(tests.length-1);
        const compare=()=>{
          const a=tests[byId('compareA').value],b=tests[byId('compareB').value];
          const delta=(a,b)=>a==null||b==null?'—':round(b-a);
          byId('difference').textContent=a===b?'Select two different attempts.':'B minus A · '+(b.marks-a.marks)+' marks · '+delta(a.accuracy,b.accuracy)+' percentage points · '+delta(a.speed,b.speed)+' seconds per answer. '+subjects.map(t=>t.name+' '+delta(stats(a.rows.filter(r=>r.subject===t.name)).accuracy,stats(b.rows.filter(r=>r.subject===t.name)).accuracy)+' pp').join(' · ');
        };
        byId('compareA').onchange=byId('compareB').onchange=compare;compare();
      }
    }
    controls.onchange=draw;draw();
  }
  function mistakes(){
    const rows=records().filter(r=>r.result==='Incorrect'||r.result==='Skipped');
    const root=byId('view-mistakes');
    const {controls,out,filtered}=filters(root,rows);
    const log=read(logKey,{}),old=read('afmc_cbt_mastered_mistakes_v1',[]);
    function detail(uid){
      return log[uid]??={attempts:[],category:'Unclassified',mastered:old.includes(uid),interval:3};
    }
    const categories=['Unclassified','Conceptual mistake','Calculation mistake','Careless mistake','Misinterpretation','Time management','Guessing'];
    controls.insertAdjacentHTML('beforeend','<label>Search<input type="search" id="error-search"></label><label>Review<select id="error-filter">'+options(['Open','Incorrect','Skipped','Due today','Overdue','Repeated','Bookmarked','Mastered','All'])+'</select></label><label>Reason<select id="reason">'+options(['All',...categories])+'</select></label><button id="random-retry">Shuffle</button><button id="retry-all">Retry all</button>');
    let queue=[],index=0;
    function build(){
      const query=byId('error-search').value.trim().toLowerCase(),filter=byId('error-filter').value;
      const today=date(Date.now());
      queue=group(filtered(),'uid').map(([uid,history])=>{
        const d=detail(uid),r=history.at(-1);
        const wrong=history.filter(x=>x.result==='Incorrect').length+d.attempts.filter(a=>!a.ok).length;
        return {uid,d,r,history,wrong};
      }).filter(({d,r,wrong,history})=>{
        if(![r.q.q,r.subject,r.chapter,r.topic,d.note].join(' ').toLowerCase().includes(query))return false;
        if(byId('reason').value!=='All'&&byId('reason').value!==d.category)return false;
        return {'Open':!d.mastered,'Mastered':d.mastered,'Repeated':wrong>1,'Due today':!d.mastered&&(!d.due||date(d.due)===today),'Overdue':!d.mastered&&d.due&&date(d.due)<today,'Bookmarked':d.star,'All':true,'Incorrect':history.some(x=>x.result==='Incorrect'),'Skipped':history.some(x=>x.result==='Skipped')}[filter];
      }).sort((a,b)=>b.wrong-a.wrong);
      index=0;draw();
    }
    function draw(){
      if(!queue.length){out.innerHTML=panel('No questions here',rows.length?'Change a filter to review other questions.':'Incorrect and skipped answers will appear after you submit a test.');return}
      const {uid,d,r,history,wrong}=queue[index],q=r.q;
      const persist=()=>save(logKey,log);
      out.innerHTML=panel('Review '+(index+1)+' of '+queue.length,
        '<p>'+esc([r.label,r.subject,r.chapter,'Q'+q.n].join(' · '))+'</p><h4>'+esc(q.q)+'</h4>'+window.SPText.scan(q)+
        '<div class="responses">'+q.o.map((o,i)=>'<button data-answer="'+(i+1)+'">'+(i+1)+'. '+esc(o)+'</button>').join('')+'</div><div id="feedback" role="status"></div><div class="filters"><button id="prior">Previous</button><button id="next-error">Next</button><button id="bookmark">'+(d.star?'Remove bookmark':'Bookmark')+'</button><button id="master">'+(d.mastered?'Restore':'Mark as mastered')+'</button></div>')+
        panel('Revision history','<div class="filters"><label>Category<select id="category">'+options(categories)+'</select></label><label>Review in days<select id="interval">'+options([1,3,7,14,30])+'</select></label><button id="schedule">Schedule</button></div><label>Personal notes<textarea id="memo">'+esc(d.note)+'</textarea></label><p id="due">Next review · '+(d.due?date(d.due):'Today')+'</p><p>'+wrong+' wrong attempts</p>'+history.map(a=>'<p>'+esc(a.label)+' · '+date(a.at)+' · '+(a.response?'Selected '+Number(a.response):'Skipped')+'</p>').join('')+bars([['Correct retries',d.attempts.filter(a=>a.ok).length],['Incorrect retries',d.attempts.filter(a=>!a.ok).length]])+d.attempts.map(a=>'<p>'+date(a.at)+' · '+a.choice+' · '+(a.ok?'Correct':'Incorrect')+'</p>').join(''));
      byId('category').value=d.category;byId('interval').value=String(d.interval);
      byId('memo').oninput=e=>{d.note=e.target.value;persist()};
      byId('category').onchange=e=>{d.category=e.target.value;persist()};
      byId('interval').onchange=e=>{d.interval=Number(e.target.value);persist()};
      byId('schedule').onclick=()=>{d.due=Date.now()+day*d.interval;persist();draw()};
      byId('bookmark').onclick=()=>{d.star=!d.star;persist();draw()};
      byId('master').onclick=()=>{d.mastered=!d.mastered;persist();build()};
      byId('prior').onclick=()=>{index=(index+queue.length-1)%queue.length;draw()};
      byId('next-error').onclick=()=>{index=(index+1)%queue.length;draw()};
      const buttons=out.querySelectorAll('[data-answer]');
      buttons.forEach(b=>b.onclick=()=>{
        const choice=Number(b.dataset.answer),ok=choice===Number(q.a);
        d.attempts.push({at:Date.now(),choice,ok});
        if(!ok)d.mastered=false;
        d.due=Date.now()+d.interval*day;persist();
        buttons.forEach(btn=>{btn.disabled=true;btn.classList.toggle('strong',+btn.dataset.answer===+q.a)});
        byId('feedback').innerHTML='<b>'+(ok?'Correct':'Review option '+q.a)+'</b><p>'+esc(q.sol)+'</p>'+(q.simg?'<sunny-scan data-ref="'+esc(q.simg)+'"></sunny-scan>':'');
        byId('due').textContent='Next review · '+date(d.due);
      });
    }
    controls.onchange=build;byId('error-search').oninput=build;
    byId('random-retry').onclick=()=>{for(let i=queue.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[queue[i],queue[k]]=[queue[k],queue[i]]}index=0;draw()};
    byId('retry-all').onclick=()=>{byId('error-filter').value='All';build()};
    build();
  }
  window.studyInsights={analytics,mistakes,records,stats};
})();
