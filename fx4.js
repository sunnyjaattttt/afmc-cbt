// Each learning view gets a different piece of locally generated SVG artwork.
// Art is outside all controls and doesn't depend on a remote image or font.
(() => {
  'use strict';
  const one = s => document.querySelector(s);
  const series = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const ring = (r,stroke,extra='') => '<circle cx="120" cy="88" r="'+r+'" stroke="'+stroke+'" '+extra+'/>';
  const art = {
    mini: () => series(3, i=>`
      <g transform="rotate(${i*60-18} 120 88)">
        <ellipse cx="120" cy="88" rx="92" ry="31" stroke="url(#s-mini)" stroke-width="1.8"/>
        <ellipse class="sun-travel" cx="120" cy="88" rx="92" ry="31" stroke="white" stroke-width="4" pathLength="100" stroke-dasharray="1 99" style="animation-delay:-${i*1.3}s"/>
      </g>`) + '<circle class="sun-core" cx="120" cy="88" r="19" fill="url(#gem-mini)"/>',
    progress: () => series(6, i=>{
      const y=[108,83,92,62,70,38][i], x=38+i*28;
      return `<g class="sun-bar" style="animation-delay:${i*.08}s">
        <path d="M${x} 136 V${y}l10 -5 10 5V136l-10 5Z" stroke="url(#s-progress)" fill="url(#glass-progress)"/>
        <path d="M${x} ${y}l10 5 10 -5m-10 5V141" stroke="#bbfaff" opacity=".68"/></g>`;
    }) + '<path class="sun-travel" d="M27 109L73 61L106 75L136 41L163 50L204 12" stroke="#d0ffff" stroke-width="2" pathLength="100" stroke-dasharray="26 74"/>',
    mistakes:()=>series(5,i=>ring(15+i*14,'url(#s-mistakes)','stroke-width="1.6" '+(i%2?'stroke-dasharray="3 5"':'')))+
      '<g class="sun-dial"><path d="M120 88L120 17A71 71 0 0 1 187 64Z" fill="url(#glass-mistakes)"/><path d="M120 88L120 17" stroke="#fff"/><circle cx="120" cy="17" r="3.5" fill="white"/></g>'+
      '<path d="M28 88H212M120 8V168" stroke="#ffffff40"/><circle cx="120" cy="88" r="7" fill="url(#gem-mistakes)"/>',
    vault:()=>series(4,i=>`<g class="sun-folio" style="animation-delay:-${i*.6}s" transform="translate(0 ${-i*20})">
      <path d="M120 78L202 117 120 156 38 117Z" fill="url(#glass-vault)" stroke="url(#s-vault)" stroke-width="1.5"/>
      <path d="M38 117v6l82 39 82-39v-6" stroke="#a2edff80"/></g>`),
    spoken:()=>series(32,i=>{
      const len=9+43*Math.pow(Math.sin(i*.21),2)*(1.25-.5*Math.cos(i*.91));
      return `<path class="sun-sound" style="animation-delay:-${i*.11}s" d="M${27+i*6} ${88-len}v${len*2}" stroke="url(#s-spoken)" stroke-width="3.4"/>`;
    }),
    prep:()=>ring(70,'url(#s-prep)','stroke-dasharray="1 5" stroke-width="4"')+ring(58,'#ffffff60')+
      '<g class="sun-compass"><path d="M120 18L141 88 120 158 99 88Z" stroke="white" fill="url(#glass-prep)"/><path d="M120 18L141 88H99Z" fill="url(#s-prep)"/><circle cx="120" cy="88" r="6" fill="#0c1545" stroke="#eef"/></g>',
    omr:()=>series(4,i=>series(6,j=>`<circle cx="${48+j*28}" cy="${44+i*28}" r="9" stroke="url(#s-omr)" fill="${(i*3+1)%5===j?'url(#gem-omr)':'none'}"/>`))+
      '<path d="M25 88H211" class="sun-scan" stroke="#97faff" stroke-width="2"/>',
    analysis:()=>ring(62,'url(#s-analysis)','stroke-width="3"')+ring(71,'#beffff','stroke-dasharray="1 6"')+
      '<path d="M90 80h60v46H90zm10 0V68a20 20 0 0 1 40 0V80" fill="url(#glass-analysis)" stroke="white" stroke-width="2"/><circle cx="120" cy="101" r="5" fill="white"/>'
  };
  function pictogram(key,a,b) {
    return `<svg viewBox="0 0 240 176" aria-hidden="true" class="sun-art" fill="none" stroke-linecap="round">
    <defs>
      <linearGradient id="s-${key}" gradientUnits="userSpaceOnUse" x1="35" y1="140" x2="170" y2="12"><stop stop-color="${a}"/><stop offset=".5" stop-color="#f3faff"/><stop offset="1" stop-color="${b}"/></linearGradient>
      <linearGradient id="glass-${key}" x2=".48" y2="1"><stop stop-color="${a}" stop-opacity=".87"/><stop offset="1" stop-color="${b}" stop-opacity=".24"/></linearGradient>
      <radialGradient id="gem-${key}" cx=".32" cy=".25" r=".82"><stop stop-color="white"/><stop offset=".35" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>
    </defs>
    ${series(32,i=>`<circle cx="${(i*143)%231+3}" cy="${(i*37)%155+10}" r="${i%3*.45+.3}" fill="#ffffff75"/>`)}
    <g class="sun-float">${art[key]()}</g></svg>`;
  }
  const views = {
    progress:['Performance analytics','Review your scores, accuracy and time per question.','#67efff','#9b82ff'],
    mini:['Mini-Test','Choose a subject or chapter. Unseen PYQs come first.','#8ff9ff','#fa78cc'],
    mistakes:['Mistake Notebook','Review wrong and skipped questions from submitted tests.','#ffb6c9','#9775fc'],
    vault:['Revision Vault','Browse formulas, reaction trends and NCERT highlights.','#73ffdc','#4c9cff'],
    prep:['Prep Tools',null,'#ffcb8c','#ff7fc7'],
    spoken:['Spoken English',null,'#87fcf5','#938aff'],
    omr:[null,null,'#8edcff','#cf95ff'],
    analysis:[null,null,'#ddd4ff','#9b8bff']
  };
  function decorate(){
    for(const [id,[name,info,a,b]] of Object.entries(views)){
      const h=one('#view-'+id+' h2');
      if(!h)continue;
      const el = ['spoken','prep','analysis'].includes(id) ? h.parentElement : h.parentElement.parentElement;
      if(el.classList.contains('sun-scene'))continue;
      if(name)h.textContent=name;
      if(info)el.querySelector('p').textContent=info;
      el.style.setProperty('--ice',a);
      el.style.setProperty('--flare',b);
      el.classList.add('sun-scene');
      el.insertAdjacentHTML('beforeend',pictogram(id,a,b));
    }
  }
  function setup(){
    decorate();
    one('#btn-daily-mini')?.parentElement.classList.add('sun-daily');
    const chart=one('#canvas-score-trend');
    if(chart)chart.insertAdjacentHTML('afterend',`
      <div class="sun-wait"><span class="sun-planet" aria-hidden="true"></span>
      <strong>Ready for your first score</strong><span>Submit a test to see your score trend.</span></div>`);
    // Only a real empty table activates the decorative state. Never draw simulated results.
    const table=one('#progress-table-body');
    if(table && chart){
      const update=()=>chart.parentElement.classList.toggle('sun-empty',!!table.querySelector('td[colspan="7"]'));
      new MutationObserver(update).observe(table,{childList:true});
      update();
    }
    const tests=one('#tab-tests');
    if(tests)tests.textContent='Tests';
    function decorateNotes(notes) {
      const h=notes.querySelector('h1');
      if(h && !h.classList.contains('sun-book-title')){
        h.classList.add('sun-book-title');
        h.innerHTML='<svg aria-hidden="true" viewBox="0 0 56 48" fill="none" stroke="#94ebff" stroke-width="1.8" stroke-linejoin="round"><path fill="#343c8b" d="M28 13Q17 5 3 7V37Q17 35 28 42Q38 35 53 37V7Q39 6 28 13ZM28 13V42"/><path class="sun-page" fill="#a497ff" d="M28 13Q37 5 48 2V32L28 42Z"/><path d="M9 16L22 19M9 23L22 26"/></svg> Short Notes';
        notes.querySelectorAll('.nh').forEach(el=>{
          el.setAttribute('role','button'); el.tabIndex=0;
          el.setAttribute('aria-expanded',String(!!el.nextElementSibling?.classList.contains('nb')));
          el.onkeydown=e=>{if(e.key==='Enter' || e.key===' '){e.preventDefault();const key=el.dataset.x;el.click();Array.from(notes.querySelectorAll('.nh')).find(n=>n.dataset.x===key)?.focus({preventScroll:true})}};
        });
      }
    }
    const notesObserver=new MutationObserver(()=>{
      const notes=one('#sp-home');
      document.body.classList.toggle('sun-notes',!!notes);
      if(notes && !notes.dataset.studio) {
        notes.dataset.studio='1';
        decorateNotes(notes);
        new MutationObserver(()=>decorateNotes(notes)).observe(notes,{childList:true});
      }
    });
    notesObserver.observe(document.body,{childList:true});
    // The prep view is registered after the built-in views.
    const main=one('main');
    if(main)new MutationObserver(decorate).observe(main,{childList:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
