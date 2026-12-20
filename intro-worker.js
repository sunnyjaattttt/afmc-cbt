// A spinning double helix closes into a toroidal light field. All coordinates are
// projected from 3D in the worker so that parsing the papers can't stall the scene.
'use strict';
const TAU = Math.PI * 2;
const {sin,cos,pow,min,max} = Math;
const blend = (a,b,k) => a+(b-a)*k;
function ease(x,a,b) {
  const f = min(1,max(0,(x-a)/(b-a)));
  return f*f*(3-2*f);
}
let g, width, height, stamp, handle, duration;
const colors = ['#49dfff','#a887ff','#ff65c7','#97ffec'];
const motes = [];
let seed=317;
function rand() { seed=seed*16807%2147483647; return seed/2147483647; }
for(let i=0;i<750;i++) motes.push([rand()*TAU,rand(),rand(),rand()]);
function line(x,y,xx,yy,color,a,w) {
  g.globalAlpha=a;
  g.strokeStyle=color;
  g.lineWidth=w;
  g.beginPath(); g.moveTo(x,y); g.lineTo(xx,yy); g.stroke();
}
function glow(x,y,r,k,a) {
  g.globalAlpha=a;
  g.drawImage(lights[k],x-r,y-r,2*r,2*r);
}
const lights=colors.map(c=>{
  const bitmap=new OffscreenCanvas(80,80), b=bitmap.getContext('2d');
  const grad=b.createRadialGradient(40,40,0,40,40,40);
  for(const [at,ink] of [[0,'#fff'],[.06,'#ffffffee'],[.16,c+'ba'],[.4,c+'3f'],[1,c+'00']]) grad.addColorStop(at,ink);
  b.fillStyle=grad; b.fillRect(0,0,80,80);
  return bitmap;
});
function frame(){
  const t=(performance.timeOrigin+performance.now()-stamp)/duration;
  if(t>1.05)return;
  const unit=min(width,height), shape=ease(t,.28,.64), dive=ease(t,.81,1);
  const burst=pow(1-ease(t,0,.26),2);
  const pulse=Math.exp(-pow((t-.555)/.095,2));
  const tilt=blend(-.84+.25*sin(t*7), .18*cos(t*6),shape);
  const scale=unit*(1+burst*1.1+dive*2);
  g.setTransform(1,0,0,1,0,0);
  g.clearRect(0,0,width,height);
  g.translate(width/2,height*.49);
  g.globalCompositeOperation='lighter';
  // The stars race past the camera at entry and exit.
  for(let i=0;i<motes.length;i++){
    const [p,z,m,f]=motes[i];
    const angle=p+t*(.22+f*.17), d=(z+.22*t+.36*shape+.48*dive)%1;
    const r=unit*(.09+1.55*d*d);
    const x=r*cos(angle), y=r*sin(angle);
    const len=.002+.12*(burst+pulse+dive);
    line(x,y,x*(1+len),y*(1+len),colors[i%4],m*(.12+.62*d),max(.7,unit*.002*f));
    if(i%17===0)glow(x,y,unit*.013,i%4,.56);
  }
  g.rotate(tilt);
  // Strands keep their position along the same parametric curve as it bends.
  const N = width<1050?160:220;
  function project(u,phase){
    const p=TAU*u;
    const a=p*2.55-t*12+phase;
    const b=p+t*3.8;
    const helixX=(u-.5)*1.42;
    const radius=.156+.013*sin(p*4+t*10);
    const twist=3*p-t*9+phase;
    const ring=.395+.057*cos(twist)+.018*sin(5*b);
    const x=blend(helixX,ring*cos(b),shape);
    const y=blend(radius*sin(a),ring*sin(b)*(.85+.1*sin(7*t)),shape);
    const z=blend(radius*cos(a),.114*sin(twist)+.09*cos(b),shape);
    const depth=2.2/(2.2-z);
    return [scale*depth*x,scale*depth*y,depth,.5+z*1.9];
  }
  for(let side=0;side<2;side++){
    const k=side*2, color=colors[k];
    for(let strand=0;strand<8;strand++){
      let last=null;
      for(let i=0;i<=N;i++){
        const u=i/N;
        const pt=project(u,side*Math.PI+strand*(.055+shape*.063));
        const [x,y,d,l]=pt;
        if(last)line(last[0],last[1],x,y,strand%3===1?colors[1]:color,
          strand===0?.26+.57*l:.09+.28*l,unit*(strand===0?.0024:.0012)*d);
        if(!strand && i%(N/40|0)===0){
          if(!side && shape<.98){
            const q=project(u,Math.PI);
            const midX=(x+q[0])/2, midY=(y+q[1])/2;
            line(x,y,midX,midY,color,.52*(1-shape),unit*.0026);
            line(midX,midY,q[0],q[1],colors[2],.52*(1-shape),unit*.0026);
          }
          glow(x,y,unit*(.014+.022*l),k,.8);
        }
        last=pt;
      }
    }
  }
  // Lens flare follows the energy release, far behind the wordmark.
  g.rotate(-tilt);
  if(pulse>.005){
    g.scale(1,.06);glow(0,0,unit*1.5,1,pulse*.84);
    g.scale(1,1/.06);glow(0,0,unit*.53,0,pulse*.56);
  }
  handle=setTimeout(frame,28);
}
onmessage=({data})=>{
  if(data.canvas) {
    g=data.canvas.getContext('2d');
    stamp=data.stamp; duration=data.duration;
  }
  if(!g)return;
  clearTimeout(handle);
  width=g.canvas.width=data.width; height=g.canvas.height=data.height;
  frame();
};
