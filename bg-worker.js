// Project a twisting particle ribbon into a perspective camera.
'use strict';
let canvas, ctx, width, height, timer, intro, start, pointer = 0, aim = 0;
const tau = 2*Math.PI;
const points = Array.from({length:2400}, (_,i) => [
  Math.random()*tau, (Math.random()-.5)**3*1.8, Math.random(), i%3
]);
const ink = ['#9a72ff','#49deff','#ff62bd','#ffe4be'];
function draw() {
  const t = (performance.now()-start)/1000;
  const burst = intro ? Math.max(0, 1-t/1.35)**3 : 0;
  pointer += (aim-pointer)*.08;
  ctx.clearRect(0,0,width,height);
  ctx.globalCompositeOperation='lighter';
  const size = Math.min(width*.49,height*.62);
  const spin = t*.44+pointer*.7+burst*2;
  for (const [phase,spread,brightness,lane] of points) {
    const a = phase + spin + lane*2.094;
    const b = 3*a - spin*2 + lane*2.094;
    const r = .79 + .24*Math.cos(b) + spread;
    const z = r*Math.sin(a)*.72 + .23*Math.sin(b);
    const scale = size*3/(3-z)*(1+burst*3);
    const x = width*.5 + scale*(r*Math.cos(a) + .14*Math.sin(b));
    const y = height*.5 + scale*(r*Math.sin(a)*.68 + .34*Math.sin(b) + pointer*.18*Math.cos(a));
    const dot = Math.max(1.15,(.0015+brightness*.004)*scale);
    ctx.fillStyle = ink[brightness>.94 ? 3 : lane];
    ctx.globalAlpha = .62+.28*z;
    ctx.fillRect(x,y,dot,dot);
    if(brightness>.86) {
      ctx.globalAlpha= .085;
      ctx.fillRect(x-dot*2,y-dot*2,5*dot,5*dot);
    }
  }
  timer=setTimeout(draw,33);
}
onmessage = ({data:d}) => {
  if (d.canvas) {
    canvas=d.canvas;
    ctx=canvas.getContext('2d');
    intro=d.intro;
    start=performance.now();
  }
  if(d.width) {
    canvas.width=width=d.width;
    canvas.height=height=d.height;
  }
  if(d.x!==undefined) aim=d.x;
  if(d.run!==undefined) {
    clearTimeout(timer);
    if(d.run) draw();
  }
};