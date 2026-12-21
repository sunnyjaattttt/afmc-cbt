window.studyCards=function(list,mode,items,query,speak,legacy){
  const key='afmc_deck_v1_'+mode;
  const data=JSON.parse(localStorage.getItem(key)||'{"cards":{}}');
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{showToast('Storage full. Progress not saved.')}};
  const id=row=>JSON.stringify(row.slice(0,2));
  const all=[...new Map(items.map(r=>[id(r),r])).values()].filter(row=>row.join(' ').toLowerCase().includes(query));
  list._stopPaging?.();
  list.innerHTML='<section class="study-deck"><nav><select aria-label="Filter cards"><option value="All">All</option><option value="Learned">Learned</option><option value="Revision">Revision</option><option value="Due">Due</option><option value="Saved">Saved</option></select><button>Shuffle</button><button>List view</button></nav><output></output><button class="card-face"></button><p aria-live="polite"></p><footer><button>Previous</button><button>Pronounce</button><button>Bookmark</button><button>Next</button><button>Clear status</button></footer><div></div></section>';
  const root=list.firstChild,filter=root.querySelector('select');
  const [shuffle,toggle,face,prev,listen,bookmark,next,clear]=root.querySelectorAll('button');
  let rows,index,shown=false,start,swiped=false;
  function build(){
    rows=all.filter(row=>{
      const x=data.cards[id(row)]||{};
      return filter.value==='All'||filter.value===x.status||(filter.value==='Due'&&x.due<=Date.now())||(filter.value==='Saved'&&x.saved);
    });
    index=Math.max(0,rows.findIndex(r=>id(r)===data.current));draw();
  }
  function draw(){
    const row=rows[index];
    root.querySelector('footer').hidden=face.hidden=!row;
    root.querySelector('p').textContent='';
    root.querySelector('output').textContent=row?(index+1)+' / '+rows.length+' · '+all.filter(r=>data.cards[id(r)]?.status==='Learned').length+' learned of '+all.length:'No matching cards. Try another filter.';
    if(!row)return;
    data.current=id(row);save();
    const x=data.cards[data.current]||{};
    face.lang=shown?'en':'hi';
    face.textContent=shown?row[0]+(row[2]?'\n'+row[2]:''):row[1];
    face.dataset.status=x.status||'';
    bookmark.textContent=x.saved?'Remove bookmark':'Bookmark';
    root.querySelector('p').textContent=(x.status||'New')+' · '+(!shown?'Tap to reveal':x.status==='Learned'?'Tap for revision':'Tap to mark learned')+(x.due?' · Review '+new Date(x.due).toLocaleDateString():'');
  }
  function edit(delta){
    data.cards[data.current]={...data.cards[data.current],...delta};save();draw();
  }
  function step(n){if(!rows.length)return;index=(index+n+rows.length)%rows.length;shown=false;draw()}
  face.onclick=()=>{
    if(swiped){swiped=false;return}
    if(!shown){shown=true;draw();return}
    const learned=data.cards[data.current]?.status!=='Learned';
    edit({status:learned?'Learned':'Revision',due:Date.now()+(learned?7:1)*86400000});
  };
  face.ontouchstart=e=>{start=e.touches[0].clientX;swiped=false};
  face.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60){swiped=true;step(dx<0?1:-1);setTimeout(()=>swiped=false,350)}};
  prev.onclick=()=>step(-1);next.onclick=()=>step(1);
  listen.onclick=()=>speak(rows[index][0]);
  clear.onclick=()=>edit({status:null,due:undefined});
  bookmark.onclick=()=>edit({saved:!data.cards[data.current]?.saved});
  shuffle.onclick=()=>{for(let i=rows.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[rows[i],rows[j]]=[rows[j],rows[i]]}index=0;step(0)};
  filter.onchange=()=>{shown=false;build()};
  toggle.onclick=()=>{
    const panel=root.lastChild;
    if(panel.childElementCount){panel._stopPaging?.();panel.replaceChildren();toggle.textContent='List view'}
    else {renderBatches(panel,rows,r=>legacy(r));toggle.textContent='Hide list'}
  };
  build();
};
