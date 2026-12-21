// Run with node tests/plans.cjs. No Firebase account or test data required.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const source = file => readFileSync(require('node:path').join(__dirname,'..',file),'utf8');
const platform = source('platform.js'), auth = source('auth.js');
const PLAN = 'afmc_plan_selection_v1', AUTH = 'sp_auth_v1', TESTS = 'fts_suite_14_state_v2';
function storage() {
  const items = new Map();
  return {getItem:k=>items.get(k)??null, setItem:(k,v)=>items.set(k,String(v)), removeItem:k=>items.delete(k)};
}
function open(localStorage, sessionStorage=storage()) {
  const ids = {}, scripts = [], messages = [];
  let reloads = 0;
  const element = () => ({
    classList:{add(){},contains(){return false}},
    set innerHTML(html) {
      this.html = html;
      for(const [,id] of html.matchAll(/ id="([^"]+)"/g)) ids[id] = element();
    },
    append(el){if(el.id)ids[el.id]=el; if(el.src)scripts.push(el.src)},
    appendChild(el){this.append(el)}, before(el){this.append(el)},
    remove(){delete ids[this.id]}, showModal(){}, close(){}, setAttribute(){},
    querySelector(){return {focus(){}}}
  });
  ids['target-date']={getAttribute:()=>'2027-05-02T00:00:00+05:30'};
  ids['btn-dark-mode']=element();
  const document = {hidden:true, addEventListener(){}, body:element(),head:element(),createElement:element,getElementById:id=>ids[id]};
  const service = {onAuthStateChanged(cb){this.notify=cb},signOut(){this.notify(null)}};
  const ctx = vm.createContext({localStorage, sessionStorage, document, setInterval(){}, addEventListener(){},
    location:{reload(){reloads++}},alert:m=>messages.push(m),firebase:{apps:[{}],auth:()=>service,firestore(){}}});
  ctx.window=ctx;
  vm.runInContext(platform,ctx);
  return {ids, scripts, messages, service, get reloads(){return reloads},
    get choice(){return vm.runInContext('Platform.plan',ctx)},
    allows:id=>vm.runInContext('Platform.allows('+JSON.stringify(id)+')',ctx),
    choose:plan=>ids.plans.onclick({target:{closest:()=>({dataset:{plan}})}}),
    async loginGate(){assert.deepEqual(scripts,['auth.js']);vm.runInContext(auth,ctx);await new Promise(setImmediate)}
  };
}

(async()=>{
  for(const [id,oldPrice,newPrice] of [
    ['commander','24,000','2,400'],['warrior','12,000','1,200'],['cadet','8,000','800']
  ]) {
    const data=storage(), first=open(data);
    const card=first.ids.plans.html.split('<article class="'+id+'"')[1].split('</article>')[0];
    assert(card.includes('₹'+oldPrice+'</s>') && card.includes('₹'+newPrice+'</b>') && card.includes('90% OFF'));
    assert.equal(first.scripts.length,0);
    first.choose(id);
    assert.equal(data.getItem(PLAN),id);
    const visitor=open(data);
    assert(!visitor.ids.plans);
    await visitor.loginGate();
    visitor.service.notify(null); // A cold start isn't an explicit logout.
    assert.equal(data.getItem(PLAN),id);
    data.setItem(AUTH,JSON.stringify({email:'student@example.test',exp:Date.now()+60000}));
    data.setItem(TESTS,'{"tests":{"FTS-01":{"submitted":true}}}');
    const signedIn=open(data);
    assert.equal(signedIn.choice,id);
    for(const paper of ['PLUS-PART-01','PLUS-FULL-06'])assert.equal(signedIn.allows(paper),id!=='warrior');
    for(const paper of ['FTS-01','PRO-FULL-05'])assert.equal(signedIn.allows(paper),id!=='cadet');
    for(const paper of ['PHY-PYQ-01','BIO-PYQ-XI-14','unknown'])assert(!signedIn.allows(paper));
    assert(!signedIn.ids.plans);
    await signedIn.loginGate();
    assert(signedIn.ids['pl-lo']);
    assert(!signedIn.ids['sp-gate']);
    let finish;
    signedIn.service.signOut=()=>new Promise(resolve=>{finish=resolve});
    const logout=signedIn.ids['pl-lo'].onclick();
    await new Promise(setImmediate);
    assert.equal(signedIn.reloads,0);
    assert.equal(data.getItem(PLAN),id);
    finish();
    await logout;
    assert.equal(signedIn.reloads,1);
    assert.equal(data.getItem(PLAN),null);
    assert.equal(data.getItem(AUTH),null);
    assert.equal(data.getItem(TESTS),'{"tests":{"FTS-01":{"submitted":true}}}');
    assert(open(data).ids.plans);
  }
  const data=storage();
  data.setItem(PLAN,'unknown');
  const stale=open(data);
  open(data).choose('cadet');
  stale.choose('warrior');
  assert.equal(data.getItem(PLAN),'cadet');
  const visitor=open(data);
  await visitor.loginGate();
  visitor.service.signOut=()=>Promise.reject(new Error('offline'));
  await visitor.ids['ga-lo'].onclick();
  assert.equal(data.getItem(PLAN),'cadet');
  assert.equal(visitor.messages.length,1);
  assert.equal(visitor.reloads,0);
  visitor.service.signOut=()=>visitor.service.notify(null);
  await visitor.ids['ga-lo'].onclick();
  assert(open(data).ids.plans);
  data.setItem(TESTS,JSON.stringify({activeTestId:'FTS-01',tests:{'FTS-01':{examStarted:true}}}));
  assert(!open(data).ids.plans);
  data.removeItem(TESTS);
  const tab=storage();
  data.setItem=()=>{throw new Error('storage full')};
  open(data,tab).choose('warrior');
  assert.equal(open(data,tab).choice,'warrior');
  console.log('Plan prices, selection, reload, logout, retry, recovery and storage fallback passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
