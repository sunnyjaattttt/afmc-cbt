// Run with node --test study.test.cjs. Load only the browser-independent functions.
const test = require('node:test');
const assert = require('node:assert/strict');
const source = require('node:fs').readFileSync(__dirname + '/study.js', 'utf8');
function load(name, env) {
  const start = source.indexOf('function ' + name + '(');
  assert.ok(start >= 0, name);
  return Function(...Object.keys(env), 'return ' + source.slice(start, source.indexOf('\n}', start)+2))(...Object.values(env));
}
const questions = [1,2,3,4].map(n => ({n,a:n,s:'Math',c:'Test',t:'Basics'}));
function stats(responses) {
  return load('computeStats', {state:{responses,timeSpent:{}}})(questions);
}
test('restored string answers and numeric keys agree', () => {
  assert.equal(stats({1:'1',2:3}).score,3);
});
test('null and absent answers are skipped', () => {
  assert.equal(stats({1:null}).missed,4);
  assert.equal(stats({}).accuracy,0);
});
test('subject and total counts agree', () => {
  const s = stats({1:1,2:2,3:4});
  assert.equal(s.score,7);
  assert.equal(s.bySub.Math.correct,2);
  assert.equal(s.attempted,3);
});
test('failed storage warns and keeps responses for retry', () => {
  const suiteState = {tests:{},activeTestId:'demo'};
  const state = {responses:{1:2}};
  let warnings = 0, saved;
  const localStorage = {setItem(){throw Error('quota')}};
  const save = load('saveState',{suiteState,state,localStorage,SUITE_STORAGE_KEY:'test',showToast(){warnings++}});
  save();
  assert.equal(warnings,1);
  localStorage.setItem = (_,v) => saved = JSON.parse(v);
  save();
  assert.deepEqual(saved.tests.demo,state);
});
