// Device-only operation. A verified backup doubles as a permanent migration marker.
const attemptRecovery=store=>{
  const marker='afmc_attempt_archive_v1';
  const keys=['fts_suite_14_state_v2','pcb_mini_tracker_v1','afmc_mini_history_v2','afmc_retry_v2','afmc_cbt_mastered_mistakes_v1','afmc_cbt_confidence_v1'];
  const snapshot=()=>Object.fromEntries(keys.map(k=>[k,store.getItem(k)]));
  const archive=()=>JSON.parse(store.getItem(marker)||'null');
  function preview(){
    const backup=archive();
    const before=snapshot();
    const after=backup?.values||Object.fromEntries(keys.map(k=>[k,null]));
    return {before,after,restore:!!backup};
  }
  function apply(plan){
    if(JSON.stringify(preview())!==JSON.stringify(plan))throw Error('Data changed. Preview again.');
    if(!plan.restore){
      const raw=JSON.stringify({version:1,at:Date.now(),values:plan.before});
      store.setItem(marker,raw);
      if(store.getItem(marker)!==raw)throw Error('Backup verification failed.');
    }
    const write=values=>keys.forEach(k=>values[k]===null?store.removeItem(k):store.setItem(k,values[k]));
    try{write(plan.after)}
    catch(error){write(plan.before);throw error}
  }
  return {preview,apply,archive};
};
document.addEventListener('sunny-ready',()=>{
  if(Platform.plan!=='commander')return;
  const api=attemptRecovery(localStorage);
  const open=document.createElement('button');
  open.textContent='Attempt recovery';open.className='border rounded-lg p-2';
  document.getElementById('device-app-bar').append(open);
  open.onclick=()=>{
    if(!Platform.can('tests'))return;
    const plan=api.preview(),action=plan.restore?'Restore':'Reset';
    const dialog=document.createElement('dialog');
    dialog.className='attempt-dialog';
    dialog.innerHTML='<h2>'+action+' attempts on this browser</h2><p>Close all other study tabs first. Changes affect everyone using this browser profile. Authentication, questions, personal notes, bookmarked revision schedules and English learning stay intact.</p><p>'+
      (plan.restore?'Restoring replaces newer attempts. Download the current data first.':'A local backup will be saved before this one-time reset.')+
      '</p><details><summary>Inspect exact values before and after</summary><pre></pre></details><button>Download current data</button><label>Type '+action+' to confirm<input autocomplete="off"></label><button disabled>'+action+'</button><button>Cancel</button><output role="alert"></output>';
    dialog.querySelector('pre').textContent=JSON.stringify(plan,null,2);
    const [download,submit,cancel]=dialog.querySelectorAll('button');
    const input=dialog.querySelector('input');
    let exported=false;
    input.oninput=()=>submit.disabled=input.value!==action||(!exported&&plan.restore);
    download.onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify(plan.before)],{type:'application/json'}));
      a.download='attempts-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      exported=true;input.oninput();
    };
    cancel.onclick=()=>dialog.close();
    dialog.onclose=()=>dialog.remove();
    submit.onclick=()=>{
      if(submit.disabled||!Platform.can('tests'))return;
      submit.disabled=true;
      try{api.apply(plan);location.reload()}catch(error){dialog.querySelector('output').textContent=error.message+' Check available storage and reopen this preview.'}
    };
    document.body.append(dialog);dialog.showModal();
  };
});
