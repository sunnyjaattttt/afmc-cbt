// Exercise the live GitHub Pages prefix and the root Workers installation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = path => fs.readFileSync(require('node:path').join(__dirname,'..',path),'utf8');
const version = read('index.html').match(/data-release="(\d+)"/)[1];
const update = read('update.html');
assert(update.includes('data-release="'+version+'"'));
const name = 'afmc-neet-cbt-16-v'+version;
assert(read('sw.js').includes(name));
const origin='https://test.invalid';
async function checkCache(path) {
  const scope=origin+path, handlers={}, storage=new Map(), network=[];
  const self={registration:{scope},location:{origin},clients:{claim(){}},skipWaiting(){},
    addEventListener(type,handler){handlers[type]=handler}};
  const caches={
    keys:async()=>[...storage.keys()],
    async open(key){
      if(!storage.has(key))storage.set(key,new Map());
      const cache=storage.get(key);
      return {match:async url=>cache.get(url)?.clone(),put:async(url,res)=>cache.set(url,res)};
    }
  };
  const old=await caches.open('afmc-neet-cbt-16-v61-static');
  await old.put(scope+'index.html',new Response('Old test library'));
  let stale=true;
  async function fetch(url) {
    assert(url.startsWith(scope));
    network.push(url);
    const file=new URL(url).pathname.slice(path.length);
    assert.equal(new URL(url).searchParams.get('release'),version);
    if(!file && stale)return new Response('Old test library');
    const content=read(file||'index.html');
    return new Response(content);
  }
  vm.runInNewContext(read('sw.js'),{self,caches,fetch,URL,Response});
  const dispatch=(type,args={})=>new Promise((resolve,reject)=>{
    handlers[type]({waitUntil:resolve,respondWith:resolve,...args});
  });
  await assert.rejects(dispatch('install'),/matching app version/);
  stale=false;
  await dispatch('install');
  await dispatch('activate');
  const n=network.length;
  for (const [request,file] of [['','index.html'],['?release='+version,'index.html'],
      ['index.html?source=pwa','index.html'],['study.js?release='+version,'study.js'],['boot.js','boot.js']]) {
    const res=await dispatch('fetch',{request:{method:'GET',mode:'navigate',url:scope+request}});
    assert.equal(await res.text(),read(file));
  }
  assert.equal(network.length,n);
  let intercepted=false;
  handlers.fetch({request:{method:'GET',mode:'navigate',url:scope+'update.html'},respondWith(){intercepted=true}});
  assert(!intercepted);
  let info;
  await dispatch('message',{data:{type:'GET_CACHE_INFO'},ports:[{postMessage(msg){info=msg}}]});
  assert.equal(info.version,name);
}
async function checkUpgrade(initial) {
  const requests=[],events={},routes=[];
  const reg={addEventListener(){},update(){}};
  const worker=v=>({state:'activated',postMessage(msg,[port]){
    assert.equal(msg.type,'GET_CACHE_INFO');
    port.postMessage({version:'afmc-neet-cbt-16-v'+v});
  }});
  reg.active=worker(61);
  const sw={controller:initial?worker(initial):null,addEventListener(type,cb){events[type]=cb},register:async url=>{requests.push(url);return reg}};
  const run=update.split('<script>')[1].split('</script>')[0];
  await vm.runInNewContext(run,{navigator:{serviceWorker:sw},document:{documentElement:{dataset:{release:version}}},
    location:{replace:url=>routes.push(url)},setTimeout(){},clearTimeout(){},MessageChannel});
  await new Promise(resolve=>setImmediate(resolve));
  if (!initial) {
    assert.deepEqual(requests,[]);
    assert.deepEqual(routes,['./?release='+version]);
    return;
  }
  assert.deepEqual(requests,['./sw.js']);
  if (initial===version) {
    await new Promise(resolve=>setTimeout(resolve,20));
    assert.deepEqual(routes,['./?release='+version]);
    return;
  }
  assert.deepEqual(routes,[]);
  sw.controller=worker(version);
  events.controllerchange();
  await new Promise(resolve=>setTimeout(resolve,20));
  assert.deepEqual(routes,['./?release='+version]);
}
(async()=>{
  await checkCache('/afmc-cbt/');
  await checkCache('/');
  await checkUpgrade(null);
  await checkUpgrade('61');
  await checkUpgrade(version);
  console.log('Release '+version+' passed for Pages and Workers, stale shell rejection and v61 upgrade.');
})().catch(error=>{console.error(error);process.exitCode=1});
