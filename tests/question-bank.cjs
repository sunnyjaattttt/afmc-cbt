// Run from any directory with node tests/question-bank.cjs. No network or credentials.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const {join}=require('node:path');
const load=file=>fs.readFileSync(join(__dirname,'..',file),'utf8');
const study=load('study.js');
const ctx=vm.createContext({});
ctx.window=ctx;
const run=code=>vm.runInContext(code,ctx);
for(const file of ['papers.js','question-text.js','scan-index.js','problem-sets.js','concept-sets.js','practice.js']){
  assert(load('sw.js').includes("'"+file+"'") && load('boot.js').includes("'"+file+"'"));
  run(load(file));
}
run(study.slice(0,study.indexOf('const SUITE_STORAGE_KEY')));
const {TESTS:bank,TEST_IDS:ids,MINI_IDS:mini}=run('({TESTS,TEST_IDS,MINI_IDS})');
assert.equal(ids.length,33);
assert.equal(mini.length,66);
assert.equal(mini.reduce((sum,id)=>sum+bank[id].questions.length,0),4605);
assert(ids.every(id=>!id.includes('PYQ')));
assert(mini.every(id=>id.includes('-PYQ-')));
const pool=run('MINI_POOL');
const aliases=run('MINI_ALIASES');
assert.equal(Object.values(pool).flat().length,4593);
const inPool=key=>{const [tid,n]=key.split('#');return pool[tid].some(q=>q.n===Number(n))};
for(const [alias,key] of aliases){
  assert(!inPool(alias) && inPool(key));
  const [tid,n]=alias.split('#');
  assert(bank[tid].questions.some(q=>q.n===Number(n)));
}
const fresh={...bank};
ctx.SPPractice.revise(fresh,{});
const counts={'PLUS-PART':6,'PLUS-FULL':6,'PRO-FULL':5};
for(const [prefix,n] of Object.entries(counts))assert.equal(ids.filter(id=>id.startsWith(prefix)).length,n);
const original={...bank};
const incomplete={...bank};
const reloaded={...bank};
const state=flags=>Object.fromEntries(ids.map(id=>[id,{...flags}]));
ctx.SPPractice.revise(original,state({submitted:true}));
ctx.SPPractice.revise(incomplete,state({examStarted:true}));
ctx.SPPractice.revise(reloaded,state({edition:1,submitted:true}));
for(const id of ids){
  assert.equal(original[id],bank[id]);
  assert.equal(incomplete[id],bank[id]);
  assert.deepEqual(reloaded[id],fresh[id]);
}
const norm=s=>s.normalize('NFKC').replace(/−/g,'-').replace(/\[[^\]]*(19|20)\d\d[^\]]*\]/g,'').toLowerCase().replace(/[^\p{L}\p{N}+\-=]/gu,'');
const images=new Set(),stems=new Map(),keys=new Map(),refs=new Set(),shapes=new Set();
let additions=0,revised=0;
for(const id of [...mini,...ids]){
  const t=fresh[id];
  const isMini=mini.includes(id);
  if(!isMini){
    assert.equal(t.questions.length,180,id);
    for(const subject of ['Physics','Chemistry','Botany','Zoology'])
      assert.equal(t.questions.filter(q=>q.s===subject).length,45,id+' '+subject);
  }
  if(t.kind){
    assert.equal(new Set(t.questions.map(q=>q.n)).size,180);
    for(const s of ['Physics','Chemistry','Botany','Zoology']){
      const set=t.questions.filter(q=>q.s===s);
      assert.equal(set.length,45,id+' '+s);
      const units=new Set(set.map(q=>q.ref.split('.')[1]));
      if(t.kind==='part')assert.deepEqual([...units],[String(+id.slice(-2))]);
      else assert.equal(units.size,6);
    }
  }
  for(const [index,q] of (isMini?pool[id]:t.questions).entries()){
    const label=id+'#'+q.n;
    const stem=norm(q.q),key=stem+'|'+q.o.map(norm).sort().join('|');
    assert(!keys.has(key),'Duplicate '+label+' and '+keys.get(key));
    if(q.img){
      assert(!images.has(q.img),label+' reuses a question scan');
      images.add(q.img);
    }
    if(!isMini||stem.length>=45)assert(!stems.has(stem),'Stem overlap '+label+' and '+stems.get(stem));
    keys.set(key,label);
    stems.set(stem,label);
    if(!isMini)assert(q.a>=1&&q.a<=4 && q.sc!==false,label);
    if(!q.ref)continue;
    assert(!refs.has(q.ref),label+' duplicate case');
    refs.add(q.ref);
    assert(q.q.trim()&&q.t&&q.c&&q.sol.length>25,label);
    assert(!/NaN|Infinity|undefined|text unavailable|\[object |\.\d{9,}/.test(JSON.stringify(q)),label);
    assert.equal(q.o.length,4);
    assert.equal(new Set(q.o.map(o=>o.normalize('NFKC').replace(/\s+/g,''))).size,4,label);
    assert(q.o.every(o=>o.trim()));
    assert(Number.isInteger(q.a)&&q.a>=1&&q.a<=4);
    if(t.kind){
      additions++;
      assert.equal(q.n,index+1);
    }else revised++;
    if(q.q.includes('Find in order:')){
      // Ignore numbers to catch templates repeated with mere numeric substitutions.
      const shape=q.q.replace(/\d+(\.\d+)?/g,'#');
      assert(!shapes.has(shape),label+' already asked this combination');
      shapes.add(shape);
      const output=q.sol.split('\n').at(-1).slice(0,-1).split(', ').map(e=>e.split(' = ').at(-1));
      assert.equal(q.o[q.a-1],output.join('  |  '),label);
    }
  }
}
assert.equal(additions,3060);
assert.equal(revised,258);
assert.equal(keys.size,10533);
console.log({papers:ids.length,miniChapters:mini.length,additions,revised,distinct:keys.size,quantitative:shapes.size});
