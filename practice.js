// Stable paper compiler. An item is addressed by subject, block, family and variant.
// Keep version 1 immutable for saved attempts. The source files contain no random draws.
window.SPPractice = (() => {
  const subjects=['Physics','Chemistry','Botany','Zoology'];
  const blocks=subjects.map(()=>Array.from({length:6},()=>[]));
  const series=['PLUS-PART','PLUS-FULL','PRO-FULL'];
  const idFor=(seriesId,n)=>series[seriesId]+'-'+String(n).padStart(2,'0');
  const ids=series.flatMap((_,i)=>Array.from({length:i===2?5:6},(_,n)=>idFor(i,n+1)));
  function permute(list,seed){
    list=list.slice();
    for(let i=list.length-1;i>0;i--){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const j=Math.floor(seed*(i+1)/4294967296);
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  const positions=[[0,1],[2,3],[1,4],[0,2,4],[1,2],[0,3],[2,4],[0,1,3],[3,4],[0,2],[1,3],[0,4],[1,2,4],[0,1,2],[1,3,4],[0,2,3],[2,3,4],[0,3,4],[0,1,4],[1,2,3]];
  const fmt=n=>String(Number(n.toPrecision(5))).replace('e+',' × 10^').replace('e-',' × 10^−');
  const database=(s,unit,c,t,build)=>{
    const families=blocks[s][unit-1], family=families.length;
    families.push(v=>{
      const seed=(s+1)*1234567+unit*65353+family*911+v*14869;
      const [q,options,sol]=build(v,seed);
      const o=permute(options,Math.imul(seed,731791));
      return {s:subjects[s],c,t,q,o,a:o.indexOf(options[0])+1,sol,ref:[s,unit,family,v].join('.')};
    });
  };
  // Each case supplies five possible observables with their units and derivation.
  // Each variant has a different measurement set and a different combination of targets.
  function problem(s,unit,c,t,caseFor){
    const family=blocks[s][unit-1].length;
    database(s,unit,c,t,(v,seed)=>{
      const k=2+((7*v+3*family+unit)%19);
      const [stem,method,outputs]=caseFor(k);
      const names=Object.keys(outputs);
      const order=permute(positions,(family+1)*11291+unit*311)[v];
      const ask=order.map(i=>names[i]);
      const correct=ask.map(name=>outputs[name]);
      const wrong=correct.map((x,i)=>x===0?1:x*[2,0.5,1.5,0.75,1.25,2/3][(seed+5*i)%6]);
      const masks=ask.length===2?[0,1,2,3]:[0,3,5,6];
      const opts=masks.map(mask=>correct.map((x,i)=>fmt(mask&(1<<i)?wrong[i]:x)).join('  |  '));
      const result=ask.map((x,i)=>x+' = '+fmt(correct[i])).join(', ');
      return [stem+'\nFind in order: '+ask.join('  |  ')+'. Choose the nearest values.',opts,method+'\n'+result+'.'];
    });
  }
  // One-to-one associations within a specific chapter. Keep the answer visible
  // only in the solution. Rows are used in different reasoning tasks, not re-ordered copies.
  function concepts(s,unit,chapter,topic,source){
    const entries=source.split(';').map(pair=>pair.trim().split('~'));
    const family=blocks[s][unit-1].length;
    database(s,unit,chapter,topic,(v,seed)=>{
      const deck=permute(entries,unit*437+family*7549+s*10333);
      const N=deck.length;
      const mode=(v+family+unit+s)%7, offset=Math.floor(v/7);
      const at=i=>deck[(i+offset)%N];
      const pair=(a,b)=>a+' — '+b;
      const label=i=>'ABCD'[i];
      const indices=[0,1,2,3];
      const report=rows=>rows.map(([a,b])=>pair(a,b)).join('. ')+'.';
      const order=permute(indices,seed*97);
      if(mode===0){
        const [a,b]=at(0),reverse=offset%2===1;
        const others=permute(deck.filter(row=>row!==at(0)),seed).slice(0,3);
        const opts=[at(0),...others].map(row=>row[reverse?0:1]);
        return [reverse?'Which term fits this description in '+topic+'?\n'+b:'In the context of '+topic+', which observation or property identifies '+a+'?',opts,
          pair(a,b)+'. Compare with '+report(others.slice(0,2))];
      }
      if(mode===1){
        const [a,b]=at(0),[x,y]=at(2);
        const [,z]=at(4),[,w]=at(5);
        return ['Two labels are missing from a chart on '+topic+'. Identify A and B, respectively.\nA. '+b+'\nB. '+y,
          [[a,x],[x,a],[a,at(5)[0]],[at(4)[0],x]].map(row=>row.join('  |  ')),
          report([at(0),at(2)])+' The other clues would be “'+z+'” and “'+w+'”.'];
      }
      if(mode===2){
        const rows=[at(0),at(1),at(3),at(5)];
        const codes=indices.map(i=>String(i+1));
        const answer=indices.map(i=>codes[order.indexOf(i)]);
        const patterns=[[0,1,2,3],[1,0,3,2],[2,3,0,1],[3,2,1,0]];
        const choices=patterns.map(p=>p.map((j,i)=>label(i)+'–'+answer[j]).join(', '));
        return ['Match the entries for '+topic+'.\n'+rows.map(([a],i)=>label(i)+'. '+a).join('   ')+'\n'+order.map((j,i)=>(i+1)+'. '+rows[j][1]).join('\n'),choices,report(rows)];
      }
      if(mode===4){
        const rows=[at(1),at(3),at(5),at(6)];
        const entries=order.map((j,i)=>label(i)+'. '+pair(rows[j][0],rows[[1,0,2,3][j]][1]));
        const choices=[[0,1],[1,2],[2,3],[0,3]].map(ab=>ab.map(j=>label(order.indexOf(j))).sort().join(' and '));
        return ['In this list on '+topic+', two descriptions have been interchanged. Which two labels must be swapped to repair the list?\n'+entries.join('\n'),
          choices,report(rows)];
      }
      if(mode===5){
        const rows=[at(1),at(2),at(3),at(5)];
        const lines=order.map((j,i)=>label(i)+'. '+pair(rows[j][0],j<2?rows[j][1]:at(j===2?4:6)[1]));
        const choices=[[0,1],[1,3],[2,3],[0,2]].map(ab=>ab.map(j=>label(order.indexOf(j))).sort().join(' and ')+' only');
        return ['Which entries in these notes on '+topic+' are accurate?\n'+lines.join('\n'),choices,
          'Check each entry independently. '+report(rows)];
      }
      if(mode===6){
        const rows=[at(0),at(3),at(6)];
        const answers=[[0,1,2],[2,0,1],[1,2,0],[1,0,2]].map(seq=>seq.map(i=>rows[i][0]).join('  |  '));
        return ['Identify the three terms in the given order.\n'+rows.map((r,i)=>(i+1)+'. '+r[1]).join('\n'),answers,report(rows)];
      }
      const rows=[at(0),at(1),at(2),at(4)];
      const odd=offset%2===0;
      const lines=rows.map(([a,b],i)=>pair(a,((i===0)===odd)?at(i===0?3:([0,1,2,4][i]+1))[1]:b));
      return ['Review the entries for '+topic+'. Which single entry is '+(odd?'incorrect':'correct')+'?\n'+order.map((j,i)=>label(i)+'. '+lines[j]).join('\n'),
        indices.map(j=>'Entry '+label(order.indexOf(j))), 'Correct associations: '+report(rows)];
    });
  }
  window.SPProblems(problem);
  window.SPConcepts(concepts);
  function item(s,u,index){
    const families=blocks[s][u];
    const v=Math.floor(index/families.length), family=index%families.length;
    return families[family](v);
  }
  const papers=ids.map((id,i)=>{
    const part=i<6, plus=i<12, no=String((i%6)+1).padStart(2,'0');
    const title=part?'Plus Part Test '+no:plus?'Plus Full Test '+no:'Pro Test '+(i+5);
    const test={id,title,ready:true,kind:part?'part':'full',date:part?'Part syllabus':'Full syllabus',chapters:{},questions:[]};
    for(let s=0;s<4;s++){
      const qs=[];
      for(let j=0;j<45;j++){
        // Full tests draw from all six blocks. A block gets 82 or 83 additional items.
        const serial=(i-6)*45+j;
        const u=part?i:serial%6;
        qs.push(item(s,u,part?j:45+Math.floor(serial/6)));
      }
      test.chapters[subjects[s]]=[...new Set(qs.map(q=>q.c))];
      for(const q of permute(qs,8219*(i+2)+s*3929)){
        q.n=test.questions.length+1;
        test.questions.push(q);
      }
    }
    return test;
  });
  // Reserve variants after the last full test for replacing legacy overlaps.
  function replacement(s,u,serial,n){
    return {...item(subjects.indexOf(s),u,128+serial),n};
  }
  // Original position, one-based block, reserve index in subject/block, optional subject.
  // Includes repeated scans, similar OCR transcriptions and empty slots. Paper 14
  // had a 46/44 split. Move the duplicated genetics question to Human Genetics.
  // Slots are fixed independently of the user's history. Never renumber a saved exam.
  const updates={
    "FTS-01": [
      [8,1,1],[75,6,6],[88,6,0],[89,6,1],[90,6,2],[91,6,0],[92,6,1],[93,6,2],
      [94,6,3],[95,6,4],[96,6,5],[97,6,6],[98,6,7],[99,6,8],[100,6,9],[101,6,10],
      [102,6,11],[103,6,12],[104,6,13],[105,6,14],[106,6,15],[107,6,16],[108,6,17],[109,6,18],
      [110,6,19],[111,6,20],[112,6,21],[113,6,22],[114,6,23],[115,6,24],[116,6,25],[117,6,26],
      [118,6,27],[119,6,28],[120,6,29],[121,6,30],[122,6,31],[123,6,32],[124,6,33],[125,6,34],
      [132,6,45],[134,6,46],[179,1,0],[180,1,1]
    ],
    "FTS-02": [
      [64,6,3],[71,5,1],[89,6,7],[169,6,10]
    ],
    "FTS-03": [
      [178,2,11]
    ],
    "FTS-04": [
      [109,4,0]
    ],
    "FTS-06": [
      [84,2,0],[142,4,9]
    ],
    "FTS-07": [
      [23,5,1],[26,5,2],[27,5,0],[73,1,1],[157,5,0],[162,5,10]
    ],
    "FTS-08": [
      [79,4,0],[132,1,9]
    ],
    "FTS-09": [
      [52,2,1],[57,2,2],[70,4,10],[96,2,5],[125,4,1]
    ],
    "FTS-10": [
      [15,1,2],[21,2,0],[25,1,3],[27,3,0],[38,3,1],[39,2,1],[52,6,4],[53,1,2],
      [57,4,4],[63,3,1],[66,1,0],[69,4,5],[72,5,2],[73,6,8],[78,4,6],[81,3,2],
      [82,6,9],[91,4,13],[92,4,14],[93,4,2],[94,1,0],[95,4,15],[96,5,10],[97,6,40],
      [98,6,41],[99,1,1],[101,2,6],[102,6,35],[103,2,7],[104,6,42],[105,5,11],[106,2,0],
      [107,3,0],[108,1,2],[109,3,3],[110,3,4],[111,2,8],[112,5,12],[114,5,13],[115,4,16],
      [119,5,14],[120,4,17],[122,3,5],[123,6,43],[125,4,18],[126,4,19],[129,4,3],[130,1,3],
      [131,1,7],[133,4,20],[134,5,15],[137,1,4],[139,3,2],[150,6,3],[151,4,1],[155,2,2],
      [157,1,5],[159,2,3],[164,2,4],[165,2,0],[167,1,6],[168,2,5],[169,3,3],[170,5,1],
      [171,6,0],[172,4,2],[176,5,2]
    ],
    "FTS-11": [
      [8,1,4],[104,3,6],[124,2,10],[126,1,10]
    ],
    "FTS-12": [
      [46,1,3],[70,4,7],[75,6,10],[106,3,7],[107,1,8],[108,4,21],[119,2,1],[127,3,8],
      [149,3,4],[167,2,6]
    ],
    "FTS-13": [
      [25,6,0],[126,1,4],[129,1,5],[140,1,12],[167,5,16],[171,5,5]
    ],
    "FTS-14": [
      [10,1,7],[11,2,2],[18,1,8],[20,3,2],[28,1,0],[32,1,9],[38,3,3],[39,2,3],
      [40,2,4],[46,5,0],[47,4,8],[48,3,0],[49,4,1],[50,6,5],[51,6,11],[52,6,12],
      [57,1,4],[60,4,9],[61,3,4],[62,6,13],[65,2,3],[69,3,5],[70,2,4],[71,5,3],
      [72,5,4],[73,4,2],[74,5,5],[78,4,3],[91,4,4],[92,3,1],[95,6,36],[96,4,5],
      [98,3,2],[99,6,44],[100,5,0],[101,6,4],[102,4,6],[103,2,2],[104,4,7],[105,4,8],
      [106,6,1],[107,5,1],[108,6,2],[109,1,6],[110,4,9],[111,4,22],[112,4,10],[113,6,37],
      [114,5,2],[115,5,3],[116,5,4],[117,2,9],[118,2,3],[119,4,11],[120,6,5],[122,4,23],
      [123,6,6],[124,5,5],[125,5,6],[126,4,24],[127,3,9],[128,2,4],[129,4,12],[131,2,1],
      [132,6,38],[133,6,7],[134,3,5],[135,4,4],[137,3,10],[138,5,7],[139,1,3],[140,6,39],
      [141,4,5],[142,1,2],[144,4,6],[146,2,8],[147,6,8],[148,4,7],[150,3,0],[151,2,9],
      [152,5,6],[153,1,7],[154,3,6],[155,4,8],[156,5,17],[157,5,7],[158,4,0],[160,5,18],
      [161,1,8],[162,2,10],[163,1,9],[164,1,10],[165,5,8],[166,5,8],[167,5,9],[169,3,1],
      [170,5,9,"Zoology"],[171,1,11],[176,6,9]
    ],
    "PRENEET-01": [
      [3,1,5],[29,1,6],[139,4,3],[150,2,7],[155,5,3],[175,5,4]
    ],
    "PRENEET-02": [
      [85,3,3]
    ]
  };
  function revise(tests,attempts){
    for(const [id,slots] of Object.entries(updates)){
      const old=tests[id],st=attempts[id];
      if(st && !st.edition && (st.submitted||st.examStarted||Object.keys(st.responses||{}).length))continue;
      const questions=old.questions.slice();
      for(const [n,unit,slot,subject] of slots){
        const i=questions.findIndex(row=>row.n===n);
        questions[i]=replacement(subject||questions[i].s,unit-1,slot,n);
      }
      const chapters=Object.fromEntries(subjects.map(s=>[s,
        [...new Set(questions.filter(q=>q.s===s).map(q=>q.c).filter(Boolean))]
      ]));
      tests[id]={...old,edition:1,questions,chapters};
      if(st)st.edition=1;
    }
  }
  return {papers,revise};
})();
