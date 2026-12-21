const vm = require('node:vm');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const src = fs.readFileSync('auth.js','utf8');
const session = {};
const ctx = {
  document: {body:null,addEventListener(){}},
  firebase: {auth:()=>session,firestore:()=>db},
  localStorage: {getItem:()=>JSON.stringify({email:'student@example.org',exp:Date.now()+100000})},
  Date: class extends Date { static now(){ return Date.parse('2026-12-31T18:30:00Z'); } }
};
let state, record;
const db = {collection:()=>({doc:()=>({
  get:async options=>{
    assert.equal(options.source,'server');
    if(record instanceof Error) throw record;
    return {exists:true,data:()=>record};
  },
  set:async()=>{}
})})};
vm.runInNewContext(src.replace('  if (document.body) start();',`
  globalThis.api = {active,days,today,check,start};
  ensureCss = function(){};
  sdk = async function(){};
  loginForm = function(){ result('login'); };
  showGate = function(){ result('checking'); };
  pendingPanel = function(){ result('pending'); };
  allow = function(){ result('allowed'); };
  if (document.body) start();`),ctx);
ctx.result = value=>state=value;
const {active,days,today,check,start}=ctx.api;
assert.equal(today(),'2027-01-01');
assert.equal(days(30),'2027-01-31');
for(const x of [{},{on:'true'},{on:false},{on:true,until:'2026-12-31'},{on:true,until:null},{on:true,until:'2027-02-29'}]) assert.equal(active(x),false);
assert.equal(active({on:true,until:today()}),true);
assert.equal(active({on:true}),true);
start();
assert.equal(state,'login');
const user = session.currentUser = {email:'student@example.org',emailVerified:true};
(async()=>{
  for(const [doc,expected] of [[new Error('offline'),'pending'],[{},'pending'],[{on:true},'allowed']]){
    record=doc;
    check(user);
    await new Promise(setImmediate);
    assert.equal(state,expected);
  }
  check(user);
  session.currentUser=null;
  await new Promise(setImmediate);
  assert.equal(state,'checking');
  console.log('Access checks passed');
})();
