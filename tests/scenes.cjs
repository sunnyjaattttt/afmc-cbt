// Run with node tests/scenes.cjs. No external packages or student data.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/../' + file,'utf8');
const window = {};
vm.runInNewContext(read('scenes.js'),{window, document:{}});
const gallery = read('tests/scenes.html');
const ids = new Set();
const artwork = new Set();
const css=read('scenes.css');
const slot = {dataset:{}};
for(const [,scene] of gallery.matchAll(/\['([a-z]+)','[^']+'\]/g)){
  slot.innerHTML='';
  slot.dataset.scene=scene;
  window.StudyScenes.mount(slot);
  const svg=slot.innerHTML;
  assert.match(svg, /^<svg class="study-illustration"/,scene);
  assert.doesNotMatch(svg,/undefined|NaN|\bnull\b/);
  const unique=svg.replace(/sunny-art-\d+-/g,'local-');
  assert(!artwork.has(unique),'duplicate illustration '+scene);
  artwork.add(unique);
  for(const [,id] of svg.matchAll(/id="([^"]+)"/g)){
    assert(!ids.has(id),'duplicate SVG id '+id);
    ids.add(id);
  }
  for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert(svg.includes('id="'+id+'"'),'missing '+id);
  const motions=[...svg.matchAll(/class="(sc-[a-z]+)"/g)];
  assert(motions.length>0,scene);
  for(const [,cls] of motions)assert(css.includes('.'+cls),cls);
}
assert.equal(artwork.size,20);
slot.dataset.scene='notes';
slot.dataset.subject='Physics';
window.StudyScenes.mount(slot);
const a=slot.innerHTML;
slot.dataset.subject='Botany';
window.StudyScenes.mount(slot);
assert.notEqual(a.replace(/sunny-art-\d+/g,''),slot.innerHTML.replace(/sunny-art-\d+/g,''));
const manifest=JSON.parse(read('manifest.json'));
assert(manifest.icons.some(x=>x.purpose==='maskable'));
for(const icon of [...manifest.icons,...manifest.shortcuts.flatMap(s=>s.icons),{src:'favicon.png',sizes:'48x48'}]){
  const png=fs.readFileSync(__dirname+'/../'+icon.src.split('?')[0]);
  assert.equal(png.toString('ascii',1,4),'PNG');
  assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes);
}
console.log('20 distinct motion scenes, SVG palettes and references, subject changes and app icons passed.');
