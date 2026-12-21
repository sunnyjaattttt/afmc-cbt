// Sunny Prep – motion artwork for each learning activity.
(() => {
  'use strict';
  // All shapes are decorative. Neither the timers nor the illustrations read exam data.
  const mark = document.currentScript?.src?.endsWith('/scenes.js') ?
    new URL('icon-192.png?v=2', document.currentScript.src).href : 'icon-192.png?v=2';
  const ink='#11193c', snow='#f4fcff';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const place=(x,y,content,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${content}</g>`;
  const motion=(name,content,time=0)=>`<g class="sc-${name}" style="animation-delay:${time}s">${content}</g>`;
  const disc=(r,fill='url(#art-night)',stroke='url(#art-edge)',sw=2)=>`<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const panel=(x,y,w,h,r=9,fill='url(#art-night)',stroke='url(#art-edge)',sw=2)=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const line=(d,color=snow,width=3,extra='')=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" ${extra}/>`;
  const stroke=(d,color,width,delay=0)=>line(d,color,width,`pathLength="1" class="sc-ink" style="animation-delay:${delay}s"`);
  const shape=(d,color,stroke='none',sw=1)=>`<path d="${d}" fill="${color}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const star=(x,y,r=8,delay=0)=>place(x,y,motion('spark',
    shape(`M0 -${r} Q1 -1 ${r} 0 Q1 1 0 ${r} Q-1 1 -${r} 0 Q-1 -1 0 -${r}`,snow),delay));
  const ticks=(r,n=36)=>repeat(n,i=>place(0,0,line(`M0 -${r}v${i%3?3:6}`,i%3?'#8ba7df':snow,i%3?1.3:2.3),i*360/n));
  const check=(x,y,r=21)=>place(x,y,disc(r,'url(#art-mint)','#d7ffff',1.4)+
    `<g transform="scale(${r/24})">${stroke('M-11 0l8 8L12 -9','#073b55',5,-1)}</g>`);
  const halo=(x,y,r=78,color='url(#art-glow)')=>place(x,y,disc(r,color,'none'));
  const edge='url(#art-edge)',bright='url(#art-bright)',paper='url(#art-paper)',violet='url(#art-violet)',mint='url(#art-mint)',gold='url(#art-gold)',rose='url(#art-rose)';
  const defs=()=>{
    const palettes={
      edge:['#f4ffff','#72ddff','#8978ed','#ffb0ff'],
      bright:['#d5ffff','#63e6ff','#4279ff','#6440db'],
      night:['#394d8b','#162858','#101638','#39216e'],
      paper:['#fff','#dffaff','#bfcafa','#8b86fc'],
      violet:['#ffc2ff','#be86ff','#8d50eb','#4b2baf'],
      mint:['#ebffeb','#72ffe6','#14cdd2','#149cbd'],
      rose:['#ffe1ca','#ff978f','#ff5392','#b21d76'],
      gold:['#fff7cb','#ffd47c','#ff9850','#f5597d']
    };
    return '<defs>'+Object.entries(palettes).map(([name,colors])=>
      `<linearGradient id="art-${name}" x2="65%" y2="100%">${colors.map((color,i)=>`<stop offset="${i/3}" stop-color="${color}"/>`).join('')}</linearGradient>`).join('')+
      ['#4d8dff','#ff588a','#44ffe9','#b367ff'].map((color,i)=>`<radialGradient id="art-${['glow','warm','cool','lilac'][i]}"><stop stop-color="${color}" stop-opacity=".64"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`).join('')+
      '</defs>';
  };
  const symbols={
    pro:'M6 4h12v17H6z M9 3h6v3H9z M9 13l2 2 4-5',
    plus:'M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',
    mini:'M14 2L4 14h7l-1 8 10-13h-7z',
    notes:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    mistakes:'M4 11a8 8 0 1 1 2 7 M4 5v6h6 M9 13l2 2 5-6',
    analytics:'M4 20v-6m5 6V9m6 11v-7m5 7V6M3 9l6-5 6 4 6-6',
    vault:'M4 4h16v16H4z M12 8a4 4 0 1 0 .1 0 M12 12l2-3',
    english:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 10a7 7 0 0 0 14 0 M12 17v5 M9 22h6',
    planner:'M3 6h18v15H3z M7 3v6m10-6v6 M3 11h18 M9 16l2 2 4-4',
    target:'M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12L21 3M17 3h4v4',
    revise:'M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6M21 14a9 9 0 0 1-16 4l-2-3m0 6v-6h6',
    review:'M6 3h12v9a6 6 0 0 1-12 0zM6 6H2q0 6 4 6M18 6h4q0 6-4 6M12 18v3m-4 0h8',
    strategy:'M12 3a9 9 0 1 0 .01 0 M17 7l-3 7-7 3 3-7z',
    focus:'M6 3h12M6 21h12M7 3q0 7 5 9-5 2-5 9M17 3q0 7-5 9 5 2 5 9',
    cbt:'M12 2l9 4v5q0 6-9 11-9-5-9-11V6zM8 12l3 3 5-6',
    Chemistry:'M9 3h6m-5 0v7L4 20q0 1 2 1h12q2 0 2-1L14 10V3 M8 14h8',
    Physics:'M3 12c0-9 18 9 18 0S3 21 3 12z M12 3c-9 0 9 18 0 18S21 3 12 3z',
    Zoology:'M7 2c0 10 10 10 10 20M17 2C17 12 7 12 7 22M7 4h10M8 20h8M9 8h6M9 16h6',
    Botany:'M20 3C13 6 1 3 5 18Q21 23 20 3M3 21l13-13M9 15v-4m3 1h4',
    formula:'M20 7V4H5l8 8-8 8h15v-3'
  };
  const glyph=(name,x,y,size,color=snow)=>place(x,y,`<g transform="scale(${size/24}) translate(-12 -12)">${line(symbols[name]||symbols.notes,color,1.85)}</g>`);
  const badge=(name,x,y,size,color,angle=0,delay=-1)=>place(x,y,motion('float',
    panel(-size/2,-size/2,size,size,size*.29,'url(#art-night)',color,1.6)+glyph(name,0,0,size*.64,color),delay),angle);

  function mistakes(){
    const cross = disc(46,rose,'#ffb4c1',2)+disc(39,'#811440','#ffadbe',1.7)+
      line('M-14 -14L14 14M14 -14L-14 14',rose,11)+line('M-14 -16L14 12M14 -16L-14 12','#ffe0de',4);
    const correct = disc(49,mint,'#b9ffff',2)+disc(42,'#08445a','#57f8df',2)+
      line('M-21 0L-6 15L23 -15','#087c80',12)+stroke('M-21 -3L-6 12L23 -18','#a2ffea',10,-.85);
    return halo(105,94,96,'url(#art-warm)')+halo(323,87,98,'url(#art-cool)')+
      line('M124 56Q196 -11 284 47','#988cc0',2,'stroke-dasharray="3 8"')+
      line('M300 124Q221 194 142 138','#647cb1',2,'stroke-dasharray="3 8"')+
      place(104,93,motion('float',cross,-.6),-9)+place(326,86,motion('float',correct,-2),5)+
      place(215,90,motion('turn',
        line('M-28 4A28 28 0 0 1 17 -23L25 -15M25 -32v17H8',edge,5)+
        line('M28 -4A28 28 0 0 1 -17 23L-25 15M-25 32v-17h17',edge,5)))+
      motion('transfer',halo(143,42,22,'url(#art-cool)')+place(143,42,disc(4,snow,'none')))+
      star(63,46,9)+star(368,120,10,-1);
  }

  function notes(subject){
    const leaf=shape('M0 0Q43 -31 111 -18L115 67Q53 55 0 82Z',paper,snow,1.5)+
      repeat(4,i=>line(`M15 ${9+i*14}Q50 ${-8+i*14} ${i===3?68:96} ${-4+i*14}`,i===0?'#6262ce':'#7587c2',i===0?5:2.7));
    const book=shape('M-126 -13Q-53 -25 0 5Q54 -25 126 -13L137 79Q52 64 0 96Q-52 64 -137 79Z',bright,'#7ff3ff',2.4)+
      line('M-128 69Q-49 59 0 88Q48 60 128 69',snow,3)+
      `<g transform="scale(-1 1)">${leaf}</g>`+leaf+
      shape('M75 -21L92 -20L94 19L85 13L77 21Z',rose)+
      motion('leaf',shape('M0 0Q35 -57 97 -45L104 37Q47 31 0 82Z',paper,snow,2)+
        repeat(4,i=>line(`M14 ${i*15}Q43 ${-31+i*15} 83 ${-30+i*15}`,'#8995d0',3)))+
      line('M0 2V81','#7980c9',2);
    return halo(215,96,128,'url(#art-lilac)')+
      badge('notes',62,68,37,'#b3ceff',-15,-2)+
      badge(symbols[subject]?subject:'formula',216,35,44,'#a6ffff',-6)+
      badge('revise',364,58,34,'#ffbded',14,0)+
      place(216,67,book)+star(124,29,10,-.62)+star(315,44,8)+star(362,129,9,-1);
  }

  function analytics(){
    const trend='M66 113L133 72L192 91L258 41L302 58L360 17';
    return halo(200,111,135)+
      repeat(4,i=>line(`M56 ${40+i*35}H374`,'#859bd247',1.2,'stroke-dasharray="3 5"'))+
      [27,57,39,83,61,96].map((h,i)=>place(82+i*52,151,
        motion('grow',panel(-13,-h,27,h,5,[bright,violet,mint][i%3],'none')+
          line(`M-9 ${-h+5}h17`,snow,2),-.3*i))).join('')+
      line('M49 152H388',edge,2)+line(trend,'#6978b4',3)+stroke(trend,'#b1fff5',4,-.6)+
      [[66,113],[133,72],[192,91],[258,41],[302,58],[360,17]].map(([x,y])=>place(x,y,disc(4,snow,'#48f8ec'))).join('')+
      place(360,17,motion('ping',disc(12,'none','#5bffdd')))+star(360,17,10,-.75);
  }

  function pro(){
    const list=panel(-70,-62,144,134,13,violet,edge)+panel(-73,-67,143,133,12,paper,snow)+
      panel(-27,-74,54,17,6,bright,snow)+line('M-51 -39H1','#394490',6)+line('M13 -39h32','#7d8ede',6)+
      repeat(3,i=>place(-44,-12+i*26,
        panel(-9,-9,18,18,5,'#eaffff','#689dde',1.5)+line('M22 -4h65M22 4h46','#667abb',3)+
        stroke('M-5 -1l5 5L9 -7','#064eba',3.8,-1.3+i*.48)));
    const pen=shape('M-8 27L0 48L8 27Z',paper,snow)+panel(-8,-56,16,86,5,bright,snow,1.7)+
      panel(-8,-45,16,7,1,gold,'none')+line('M0 45v4',snow,3)+line('M-4 -29v45','#95ffff',2);
    return halo(210,100,136)+place(206,91,list,-9)+
      place(294,85,motion('write',pen),37)+badge('focus',80,111,48,'#a9edff',-11)+
      star(110,39,9)+star(335,115,12,-1);
  }

  function plus(){
    const page=(icon,fill)=>panel(-59,-48,118,96,13,fill,edge)+panel(-52,-41,104,82,9,'#0e143aab','#a8daff7d',1)+
      glyph(icon,0,-6,49)+line('M-26 26H26','#ffffffac',3);
    return halo(213,96,126,'url(#art-lilac)')+
      place(124,101,motion('fan',page('Chemistry',violet),-2),-17)+
      place(308,101,motion('fan',page('Botany',mint)),17)+
      place(216,80,motion('float',page('plus',bright)))+check(266,113,19)+star(79,40)+star(337,37,11,-1.2);
  }

  function mini(){
    const bolt=shape('M8 -31L-22 5H-5L-9 32L23 -8H6Z',gold,'#ffffaa',1.6);
    return halo(227,94,108,'url(#art-warm)')+
      repeat(6,i=>place(48+i%3*27,54+i*17,motion('dash',line('M0 0h74',i%2?'#ffae68':'#fb8fff',i%2?3:2),-i*.23)))+
      place(222,96,panel(-15,-86,30,12,4,gold,snow,1)+panel(-7,-74,14,11,2,paper,'none')+
        place(49,-52,panel(-9,-6,18,14,4,rose,snow,1),40)+disc(66,edge,'#ffd3d3')+disc(59,ink,'#8edaff')+
        ticks(54)+motion('second',line('M0 0V-40','#ff9682',3)+place(0,-47,disc(5,'#ffbd64',snow,1)))+
        motion('pulse',bolt))+star(321,56,11)+star(307,131,6,-1);
  }


  function english(){
    const sound=repeat(2,side=>repeat(10,i=>place(216+(2*side-1)*(70+i*12),97,
      motion('beat',panel(-3,-(10+(i*13)%30),6,20+2*((i*13)%30),3,i%2?mint:violet,'none'),-i*.17))));
    const bubble=shape('M-33 -22h66q7 0 7 7v28q0 7-7 7H-7l-13 11v-11h-13q-7 0-7-7v-28q0-7 7-7Z','url(#art-night)',edge,2);
    return halo(216,84,108,'url(#art-lilac)')+sound+
      place(216,80,panel(-28,-58,56,95,28,violet,snow)+
        repeat(4,i=>line(`M-26 ${i*11-30}h11m30 0h11`,'#4c459d',4))+
        line('M-43 2V9a43 43 0 0 0 86 0V2M0 52v21M-27 74H27',edge,8))+
      place(119,38,motion('float',bubble+line('M-11 10L0 -12L11 10M-6 2H6',snow,4)),-8)+
      place(317,50,motion('float',bubble+repeat(3,i=>place(14*i-14,0,disc(4,snow,'none'))),-2),9)+star(156,132);
  }

  function vault(){
    const dial=disc(45,bright,edge)+disc(39,ink,edge)+ticks(34,24)+disc(23,violet,edge)+
      motion('unlock',repeat(3,i=>place(0,0,line('M0 -7V-22',snow,6),i*120))+disc(9,bright,snow)+
        shape('M-5 -33L0 -26L5 -33Z',snow));
    return halo(216,90,132)+place(216,91,
      panel(-93,-69,186,143,22,violet,'#8566cc')+panel(-96,-74,187,143,22,edge,'#d6f8ff')+
      panel(-86,-64,167,123,15)+panel(-72,-53,138,102,13,'#0e173d','#6e7ec9',1.6)+
      repeat(2,i=>panel(-90,i*57-44,17,26,5,paper,snow,1))+dial+
      repeat(3,i=>place(58,12*i-14,motion('spark',disc(3,'#66ffed','none'),-.4*i))))+
      badge('notes',78,65,42,'#9ffff5',-12)+badge('formula',345,111,44,'#f6c1ff',15,-2.5)+star(316,29,10);
  }
  function planner(){
    return halo(214,81,123)+place(210,90,
      panel(-91,-53,182,124,15,violet,edge)+panel(-91,-61,182,124,15,paper,snow)+
      shape('M-91 -31v-14q0-16 16-16H75q16 0 16 16v14Z',bright)+
      repeat(3,i=>panel(i*59-64,-73,10,28,5,'#a3ecff',ink,3))+
      repeat(15,i=>panel(-71+(i%5)*31,-17+Math.floor(i/5)*25,18,15,4,i===7?'#6a4acf':'#6876ad7d','none'))+
      motion('ping',disc(16,'none','#7f3fef',3))+
      stroke('M-5 14L-1 19L8 9',snow,3,-2),-5)+
      place(299,119,motion('float',disc(39,ink,edge,4)+ticks(33,12)+line('M0 0l13 9','#81fff7',4)+
        motion('second',line('M0 0V-23',snow,4))+disc(4,'#e5fdff','none')))+star(98,52,11);
  }

  function focus(){
    const glass=shape('M-45 -60Q-47 -22 -11 -4Q-4 0 -11 5Q-47 25 -45 60H45Q47 25 11 5Q4 0 11 -4Q47 -22 45 -60Z','url(#art-night)',edge,3)+
      motion('sand',shape('M-35 -43H35Q33 -25 0 -6Q-33 -25 -35 -43',gold))+
      line('M0 -9v47','#ffd483',2,'stroke-dasharray="1 5" class="sc-flow"')+
      motion('pile',shape('M-38 55Q-8 23 0 28Q16 30 38 55Z',gold))+
      repeat(2,i=>panel(-58,-71+i*130,116,12,6,bright,snow,1));
    return halo(216,90,106)+place(216,90,motion('pulse',disc(82,'none','#85befa65'))+motion('flip',glass))+
      star(115,81,10)+star(315,54,13,-1.3)+star(293,138,7);
  }

  function strategy(){
    return halo(213,90,111)+place(216,90,
      repeat(8,i=>place(0,0,shape('M-5 -60L0 -86L5 -60Z',i%2?violet:gold),45*i))+
      disc(71,gold,snow)+disc(64,ink,edge)+ticks(58,48)+disc(42,'none','#93dcff5c')+
      motion('needle',shape('M0 -56L15 0H-15Z',rose)+shape('M0 -56V0H-15Z','#ffe1c9')+
        shape('M0 56L15 0H-15Z',bright)+shape('M0 56V0H-15Z',snow)+disc(8,gold,snow)))+
      star(101,52,11)+star(327,103,13,-1);
  }
  function route(){
    const track='M71 136Q154 125 132 88Q117 51 196 78T296 57L343 27';
    return halo(203,87,150)+shape('M46 47L160 23L274 48L384 23L372 131L269 156L151 131L39 155Z','url(#art-night)',edge,2)+
      line('M160 24L151 131M274 48L269 156','#888de574',2)+
      line(track,'#b7c5f346',4)+stroke(track,'#a4ffe5',4,-.9)+
      place(71,136,disc(7,mint,snow))+place(203,80,disc(6,bright,snow))+
      place(342,28,motion('float',line('M0 -13V33',snow,3)+shape('M2 -13L36 -2L2 9Z',rose)))+star(108,67,8);
  }


  function target(){
    return halo(211,94,103)+place(204,97,disc(74,bright,edge)+disc(61,ink,snow)+
      disc(46,violet,edge)+disc(33,ink,snow)+disc(17,rose,snow)+motion('ping',disc(28,'none','#ffa0ae'))+
      motion('aim',line('M0 0L101 -71',snow,5)+shape('M79 -56l7 -24 31 -4-9 16 18 0-22 15Z',mint,snow)+
        shape('M0 0L12 -20L24 -4Z',gold,snow)))+star(307,117,11);
  }
  function revise(){
    const card=panel(-63,-46,126,92,11,paper,snow)+line('M-37 19H37M-27 29H27','#6f75a9',3);
    return halo(217,93,127)+place(216,90,
      place(-9,7,card,-11)+motion('float',card+glyph('notes',0,-12,42,ink))+
      motion('turn',repeat(2,i=>place(0,0,line('M-98 0Q-85 -91 11 -79',edge,5)+shape('M27 -77L3 -90L0 -68Z',mint),i*180))));
  }
  function formula(subject){
    const keys=['Physics','Chemistry','Botany','Zoology'];
    const display=keys.includes(subject)?subject:'formula';
    return halo(215,90,102,'url(#art-cool)')+place(216,90,
      motion('turn',repeat(3,i=>place(0,0,
        '<ellipse rx="111" ry="36" fill="none" stroke="url(#art-edge)" stroke-width="1.7"/>'+
        place(109,1,disc(6,i%2?mint:gold,snow,1)),i*60)))+
      disc(44,'url(#art-night)',edge)+glyph(display,0,0,53))+
      badge('Chemistry',75,113,38,'#8beefc',-9)+badge('Botany',353,59,38,'#8dfad4',15,-2);
  }
  function ready(){
    return halo(216,90,112)+place(216,88,
      shape('M0 -71L66 -48Q68 47 0 77Q-68 47 -66 -48Z',bright,edge,2)+
      shape('M0 -58L54 -39Q53 35 0 63Q-53 35 -54 -39Z','url(#art-night)',snow,2)+
      stroke('M-27 1L-6 21L29 -19','#7effe3',10,-1.5))+
      repeat(2,i=>place(216,83,motion('pulse',
        repeat(3,j=>line('M'+(79-j*3)+' '+(j*13-10)+'h'+(57-j*13),edge,6))),180*i));
  }
  function cbt(){
    // Unnumbered focus reticle. It stays independent of the exam clock and answers.
    return halo(216,90,108)+place(216,90,disc(65,ink,edge)+
      motion('sweep',disc(77,'none','#a0eaff',3).replace('<circle','<circle stroke-dasharray="24 97"'))+
      ticks(58,32)+glyph('target',0,0,82,'#99fff7'))+
      repeat(2,i=>place(216,90,repeat(3,j=>line('M'+(104+22*j)+' -16l12 16-12 16',edge,4)),180*i));
  }
  function review(){
    const wreath=repeat(2,i=>place(216,92,`<g transform="scale(${i?-1:1},1)">`+
      line('M-52 61Q-113 27 -96 -34',gold,3)+repeat(5,j=>place(-91,0,shape('M-7 39Q-23 18 -21 4Q-4 18 -7 39',gold),0)
        .replace('translate(-91 0)',`rotate(${j*12-20}) translate(-91 0)`))+'</g>'));
    return halo(216,88,107,'url(#art-warm)')+wreath+place(216,87,motion('float',
      line('M-52 -32H-79Q-80 14 -31 13M52 -32H79Q80 14 31 13',gold,8)+
      panel(-9,20,18,40,4,gold,'none')+panel(-38,55,76,13,5,gold,snow,1)+
      shape('M-56 -50H56Q51 26 0 35Q-51 26 -56 -50Z',gold,'#fff6d7',2)+
      shape('M0 -33L6 -20L22 -19L11 -8L14 8L0 0L-14 8L-11 -8L-22 -19L-6 -20Z','#fff9de')))+
      star(132,30,10)+star(291,27,13,-1);
  }
  function opening(){
    return halo(216,90,132)+place(216,90,motion('sweep',disc(77,'none',edge,2)+place(0,-77,disc(5,mint,snow)))+
      '<clipPath id="art-mark"><rect x="-57" y="-57" width="114" height="114" rx="28"/></clipPath>'+
      `<image clip-path="url(#art-mark)" x="-57" y="-57" width="114" height="114" href="${mark}"/>`+
      panel(-57,-57,114,114,28,'none',edge,1.5)+star(39,-35,14));
  }
  function signin(){
    return halo(216,91,119,'url(#art-lilac)')+place(216,103,
      motion('lift',line('M-34 -24V-43a34 34 0 0 1 68 0v18',edge,11))+
      panel(-56,-31,112,90,19,violet,edge)+panel(-50,-25,100,78,15)+
      disc(11,paper,'none')+shape('M-4 6L-8 31H8L4 6Z',paper))+
      badge('notes',101,80,42,'#a4ffee',-15)+badge('cbt',325,95,42,'#ecc0ff',14,-2)+star(263,51);
  }

  const scenes={opening,signin,pro,plus,mini,mistakes,notes,analytics,english,planner,revise,formula,
    focus,vault,strategy,route,ready,cbt,review,target};
  let serial=0;
  const current=new WeakMap();
  function mount(slot){
    const {scene,subject}=slot.dataset;
    const key=scene+'-'+subject;
    if(current.get(slot)===key || !Object.hasOwn(scenes,scene))return;
    current.set(slot,key);
    const id='sunny-art-'+(++serial)+'-';
    const artwork=defs()+scenes[scene](subject);
    slot.innerHTML='<svg class="study-illustration" viewBox="0 0 432 180" focusable="false" fill="none" stroke-linecap="round" stroke-linejoin="round">'+
      artwork.replaceAll('art-',id)+'</svg>';
  }
  // Echo the open module in the masthead and at the foot of shorter screens.
  const emblems={tests:'pro',progress:'analytics',analysis:'review',prep:'revise',spoken:'english',route:'strategy'};
  function accents(){
    const view=document.body.dataset.view;
    if(!view)return;
    const selected=document.getElementById('view-'+view)?.querySelector('.orbit-banner .orbit-slot')?.dataset.scene;
    const name=emblems[selected]||selected||emblems[view]||view;
    if(!Object.hasOwn(symbols,name))return;
    for(const el of document.querySelectorAll('.particle-stream>.nucleus')){
      if(el.dataset.emblem===name)continue;
      el.dataset.emblem=name;
      el.innerHTML='<svg viewBox="0 0 24 24" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+line(symbols[name],'currentColor',1.9)+'</svg>';
    }
  }
  window.StudyScenes={mount,accents};
})();
