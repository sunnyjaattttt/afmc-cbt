// One camera for the whole app. Sprite textures are made once, offline.
'use strict';
const { PI, sin, cos, sqrt, min, max, exp, floor, abs, pow } = Math;
const tau = 2*PI;
const clamp = x => min(1,max(0,x));
const smooth = x => (x=clamp(x),x*x*(3-2*x));
let seed = 416;
function random(){ return (seed=seed*16807%2147483647)/2147483647; }

const colors = ['#338bff','#9955ff','#ff367c','#36e2ff','#ff9844','#28edb2','#f385ff','#ffe4af'];
// A periodic value noise field, folded into fine filaments at multiple scales.
const grid = Float32Array.from({length:4096},random);
function noise(x,y) {
  const i=floor(x), j=floor(y), u=smooth(x-i), v=smooth(y-j);
  const sample=(a,b)=>grid[(a&63)+((b&63)<<6)];
  return (1-v)*((1-u)*sample(i,j)+u*sample(i+1,j))+
              v*((1-u)*sample(i,j+1)+u*sample(i+1,j+1));
}
function veil(size) {
  const map=new Uint8ClampedArray(size*size);
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const x=i/size-.5, y=j/size-.5;
    let u=x*4+2, v=y*4+7;
    const angle=5*noise(u,v)+x*5;
    u+=cos(angle)*.54; v+=sin(angle)*.54;
    let f=0;
    for(let k=0;k<6;k++){
      f+=abs(noise(u,v)-.5)*pow(.74,k);
      const a=u; u=1.8*u-v; v=1.8*v+a;
    }
    const r=clamp(1-4*(x*x+y*y));
    map[j*size+i]=330*pow(r,2)*pow(clamp(1.31-1.42*f),2);
  }
  return map;
}
const cloudMap=veil(144);
function sprite(color, type) {
  const n=type==='cloud'?144:64, c=new OffscreenCanvas(n,n), b=c.getContext('2d');
  if(type==='cloud'){
    const data=b.createImageData(n,n), rgb=parseInt(color.slice(1),16);
    for(let i=0;i<n*n;i++){
      data.data[4*i]=rgb>>16; data.data[4*i+1]=(rgb>>8)&255;
      data.data[4*i+2]=rgb&255; data.data[4*i+3]=cloudMap[i];
    }
    b.putImageData(data,0,0);
  } else {
    const g=b.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'#fff'); g.addColorStop(.09,color+'ef');
    g.addColorStop(.3,color+'60'); g.addColorStop(1,color+'00');
    b.fillStyle=g; b.fillRect(0,0,n,n);
  }
  return c;
}
const haze=colors.map(c=>sprite(c,'cloud')), glow=colors.map(c=>sprite(c,'light'));
const points=Array.from({length:4200},(_,i)=>({
  phase:random(), angle:random()*tau, drift:random(), lane:i%3,
  spread:pow(random(),2.4), light:random(), depth:random()-.5
}));
const palettes=[[3,0,1],[6,2,1],[5,3,0],[4,2,6],[1,6,3],[2,4,7],[3,5,1],[6,1,0],[7,4,2],[0,3,6],[1,2,3]];
let ctx, w, h, mode, hues=palettes[0], running=false, timer, start=performance.now();
let turn=0, target=0, x=0, y=0, px=0, py=0, drift=0, scroll=0, impulse=0;
let launch=0, duration=0, compact=false, quality=1;
function stamp(pic,x,y,size,alpha,rotation=0,aspect=1) {
  if(alpha<.002 || size<.1)return;
  ctx.globalAlpha=min(1,alpha);
  if(rotation || aspect!==1){
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
    ctx.drawImage(pic,-size,-size*aspect,2*size,2*size*aspect);
    ctx.restore();
  } else ctx.drawImage(pic,x-size,y-size,2*size,2*size);
}
function line(x1,y1,x2,y2,color,width,opacity) {
  ctx.globalAlpha=clamp(opacity);ctx.strokeStyle=color;ctx.lineWidth=width;
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
}
function draw(now) {
  const t=(now-start)*.001, intro=mode==='intro', deck=mode==='deck', gate=mode==='gate';
  const p=intro?clamp((performance.timeOrigin+now-launch)/duration):0;
  const notes=mode==='notes', strip=mode==='strip', sky=mode==='sky';
  const ring=gate||intro||notes||mode==='ring';
  const fine=strip||sky, tall=gate && compact;
  const cx=gate?(compact?.5:.277):notes?.5:deck||intro?.5:sky?.65:.817;
  const cy=gate&&compact?.208:deck?.445:notes?.19:.5;
  const unit=intro?min(w,h)*.423:gate?(tall?min(w*.29,h*.145):min(w*.181,h*.315)):
    deck?min(h*.56,w*.43):notes?min(w*.42,h*.29):fine?min(h*.93,w*.31):min(w*.167,h*.47);
  const impact=exp(-pow((p-.49)*14,2));
  const zoom=intro?(.28+.72*smooth(p/.39)+2.8*smooth((p-.8)/.2)):1;
  const flash=intro?impact:pow(clamp(1-(now-impulse)/820),2);
  turn+=(target-turn)*.13; x+=(px-x)*.09; y+=(py-y)*.09; drift+=(scroll-drift)*.1;
  const spin=t*.42+turn*1.43+x*.5+drift*.8;
  const scale=unit*zoom*(1+.08*flash);
  const X=w*cx+unit*x*.098, Y=h*cy+unit*(y*.07+sin(t*.63)*.032);
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<(fine?98:320);i++){
    const m=points[i];
    let u=(m.phase+1+t*.004*(1+m.light)+x*m.depth*.035)%1;
    let v=(m.drift+1-t*.009*(1+m.depth)+drift*.025+y*.025)%1;
    const a=.1+.65*m.light**2*(.6+.4*sin(m.angle+t*1.4));
    const sx=u*w,sy=v*h;
    ctx.fillStyle=i%3?'#ddddff':colors[hues[1]];ctx.globalAlpha=a;
    ctx.fillRect(sx,sy,1+m.light,1+m.light);
    if(i%12===0)stamp(glow[hues[i%3]],sx,sy,6,a);
    if(intro)line(sx,sy,sx+(sx-X)*(.24*impact+.18*p**10),sy+(sy-Y)*(.24*impact+.18*p**10),'#d7eaff',1,a);
  }
  ctx.translate(X,Y);
  ctx.rotate(deck?-.16+.12*sin(spin*.48):ring?-.27+spin*.23:-.32);
  // Rotating halo, plumes twisting around a vertical axis, and a horizontal
  // stream for shallow banners share the same perspective and depth cue.
  const tilt=ring?.64+.24*sin(t*.54+turn*.6)+y*.23:1;
  const count=floor((fine?1100:gate||deck||intro?4100:2450)*quality);
  for(let i=0;i<count;i++){
    const m=points[i], k=m.lane, a=m.angle;
    const s=(m.phase+20+t*.045+drift*.08)%1, v=(s-.5)*2;
    const cloud=i<(fine?30:78);
    const spread=cloud?.14:m.spread*(.49+.16*sin(6*a+spin));
    const color=hues[k];
    let xx,yy,z,fade=1;
    if(ring) {
      const theta=s*tau+spin*.55+k*2.094;
      const wave=theta*3-spin*2+k*2.094+a*.16;
      const rad=.87+.16*sin(wave)+.04*cos(theta*7+spin)+spread*sin(a+spin);
      xx=rad*cos(theta); yy=rad*sin(theta)*tilt;
      z=.48*rad*sin(theta)+.16*cos(wave)+m.depth*spread;
      yy+=.13*cos(wave)+spread*m.depth;
      if(intro){ xx+=.49*sin(theta*2)*(1-zoom); yy+=v*(1-zoom)*3; }
    } else if(fine) {
      const theta=v*5+spin+k*1.9;
      xx=v*2.5; yy=.36*sin(theta)+spread*cos(a);
      z=.34*cos(theta)+spread*m.depth;
      fade=1-abs(v)**3;
    } else {
      const theta=v*4.6-spin*1.7+k*2.094+.22*sin(v*10+spin);
      const radius=.67+.12*sin(v*6+spin+k)+spread*cos(a+spin);
      xx=radius*cos(theta)+.14*sin(v*3+spin);
      yy=v*1.4+spread*sin(a)+.16*cos(theta);
      z=radius*sin(theta)+m.depth*spread;
      fade=1-abs(v)**5;
    }
    const d=3.6/(3.6-z);
    const burst=flash*m.spread;
    const r=scale*d*(1+burst*.82);
    const u=r*xx, b=r*yy, alpha=(.63+.31*z)*fade;
    if(cloud){
      const size=scale*d*(.36+.37*m.light);
      stamp(haze[color],u,b,size,alpha*(deck?.58:.45),a+spin*.41,.8);
      if(i%4===0)stamp(glow[color],u,b,size*1.25,alpha*.23);
    }else{
      const size=max(.74,min(2.55,unit*.0052)*d*(.32+1.25*m.light**4));
      const lum=alpha*(.24+.74*m.light);
      ctx.fillStyle=m.light>.91?'#f3faff':colors[color];ctx.globalAlpha=clamp(lum);
      ctx.fillRect(u,b,size,size);
      if(i%19===0)stamp(glow[color],u,b,size*6,lum*.81);
      if(burst>.12 && i%4===0)line(u,b,u*(1+burst*.14),b*(1+burst*.14),colors[color],size*.6,lum);
    }
  }
  // Fine orbiting glass filaments. Bright knots mark the nearer strand.
  if(!fine) {
    for(let j=0;j<6;j++){
      const col=hues[j%3];
      let last;
      for(let i=0;i<=100;i++){
        const v=i/50-1, a=ring?v*PI+spin:4.9*v-spin*1.6;
        const beta=ring?3*a+j*.11-spin*2:a+j*.15;
        const radius=ring?(.84+.14*sin(beta)+j*.036):.32+.07*cos(7*v+spin);
        const z=ring?.48*sin(a)+.12*cos(beta):radius*sin(beta);
        const d=scale*3.6/(3.6-z);
        const u=d*(ring?radius*cos(a):radius*cos(beta+j%2*PI));
        const b=d*(ring?radius*sin(a)*tilt+.13*cos(beta):1.55*v);
        const strength=(.55+.48*z)*(ring?1:1-v**6);
        if(last)line(last[0],last[1],u,b,j===0?'#f5feff':colors[col],max(.7,unit*.004),strength*(j===0?.97:.48));
        if(j===0&&i%10===0)stamp(glow[col],u,b,unit*.062,strength);
        last=[u,b];
      }
    }
  }
  if(intro&&impact>.01)stamp(glow[7],0,0,unit*3,impact*.84,.27-spin*.23,.05);
}
function frame(){
  if(!running)return;
  const now=performance.now();
  draw(now);
  const cost=performance.now()-now;
  quality=max(.42,min(1,quality+(cost>26?-.06:cost<14?.012:0)));
  timer=setTimeout(frame,max(5,(mode==='sky'?52:33)-cost));
}
self.onmessage=({data:d})=>{
  if(d.canvas)ctx=d.canvas.getContext('2d');
  if(!ctx)return;
  if(d.size){
    [w,h]=d.size;
    if(ctx.canvas.width!==w)ctx.canvas.width=w;
    if(ctx.canvas.height!==h)ctx.canvas.height=h;
    compact=d.compact;
  }
  if(d.mode){ mode=d.mode; launch=d.stamp; duration=d.duration; }
  if(d.tone!==undefined)hues=palettes[d.tone%palettes.length];
  if(d.step!==undefined){target=d.step;impulse=performance.now()}
  if(d.pointer)[px,py]=d.pointer;
  if(d.scroll!==undefined)scroll=d.scroll;
  if(d.run!==undefined){
    clearTimeout(timer);running=d.run;
    if(running)frame();
    else if(d.still) {turn=target;impulse=-1000;draw(performance.now());}
  }
};
