// Synthetic surface samples, in metres. The cab faces negative X.
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),points=[];
let seed=16;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,z,w,d,h,c,step=.056){
 const mid=[x,y,z],size=[w,d,h];
 for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
 const u=(axis+1)%3,v=(axis+2)%3;
 for(let a=0;a<size[u];a+=step)for(let b=0;b<size[v];b+=step){
 const p=mid.slice();p[axis]+=sign*size[axis]/2;
 p[u]+=a-size[u]/2+rand()*.028;p[v]+=b-size[v]/2+rand()*.028;
 points.push([...p,c,axis===2?.68:axis===1?.91:1])
 }}
}
const ink='#171e20',red='#f34a07',grey='#797e79',light='#fcfaf4';
box(0,0,.82,9.4,1.92,.6,ink);box(1.48,0,2.29,7.05,2.54,2.55,red,.073);
for(let i=-2;i<=5;i+=.24)for(const s of [-1,1])box(i,s*1.29,2.3,.042,.035,2.49,red,.048)
for(const s of [-1,1]){
 for(const z of [1.09,3.57])box(1.46,1.3*s,z,7.14,.06,.085,ink);
 box(-3.68,s*1.42,2.32,.26,.16,.4,ink);
 box(-2.59,s*1.19,1.8,.28,.1,2.4,light);
 box(-.99,s*1.08,.65,1.38,.38,.6,grey);
 for(const x of [-3.4,1.8,3.12,4.44]){
 for(let j=0;j<1450;j++){
 let t=rand()*6.284,r=j<720?.607:Math.sqrt(rand())*.61;
 points.push([x+Math.cos(t)*r,s*(j<720?1+rand()*.39:1.39),.61+Math.sin(t)*r,r<.24?grey:r<.32?light:ink,1])
 }
 }}
box(-3.62,0,1.36,2.46,2.52,1.25,light,.041);
box(-3.56,0,2.42,2.23,2.4,1,ink,.043);
box(-3.48,0,3.03,2.18,2.56,.29,grey);
box(-3.38,0,3.29,1.83,2.34,.25,light);
box(-4.86,0,1.29,.12,1.78,1.01,ink,.035);
for(let z=.98;z<1.75;z+=.16)box(-4.94,0,z,.03,1.68,.042,grey);
box(-4.88,0,.69,.26,2.51,.29,ink);
for(const s of [-1,1]){
 box(-4.88,s*1.05,1.02,.12,.37,.19,red,.03);
 box(-4.44,s*1.23,2.38,.11,.12,1.1,light);
 box(-3,s*1.23,2.38,.49,.1,1.1,grey);
}
const original=.68;let angle=original;
function draw(){
 let k=canvas.clientWidth/640,scale=k*Math.min(devicePixelRatio,2);
 canvas.width=640*scale;canvas.height=460*scale;ctx.scale(scale,scale);
 const C=Math.cos(angle),S=Math.sin(angle);
 const project=(x,y,z)=>[320+52*(x*C+y*S),312+22*(-x*S+y*C)-47*z];
 function line(a,b,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...project(...a));ctx.lineTo(...project(...b));ctx.stroke()}
 for(let i=-13;i<=13;i++){
 line([i,-14,0],[i,14,0],'#d9dad1',.75);line([-14,i,0],[14,i,0],'#d9dad1',.75)}
 let g=ctx.createRadialGradient(320,255,130,320,255,325);g.addColorStop(0,'#faf9f500');g.addColorStop(1,'#faf9f5');ctx.fillStyle=g;ctx.fillRect(0,0,640,460);
 const a=5.23,b=1.6,h=3.8;
 for(let s of [-1,1]){
 for(let z of [0,h]){
 line([-a,s*b,z],[a,s*b,z],'#ed632a99');line([s*a,-b,z],[s*a,b,z],'#ed632a99')}
 for(let t of [-1,1])line([s*a,t*b,0],[s*a,t*b,h],'#ed632a99')}
 const pixels=points.map(([x,y,z,c,v])=>[...project(x,y,z),-x*S+y*C+.46*z,c,v]).sort((p,q)=>p[2]-q[2]);
 for(const [x,y,,c,v] of pixels){ctx.globalAlpha=v;ctx.fillStyle=c;ctx.fillRect(x-1,y-1,c===red?2:2.45,c===red?2:2.45)}
 ctx.globalAlpha=1;ctx.fillStyle=red;
 for(let x of [-a,a])for(let y of [-b,b])for(let z of [0,h]){
 const [u,v]=project(x,y,z);ctx.fillRect(u-2.5,v-2.5,5,5)}
}
let start,frame;
function render(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle+=(e.clientX-start)*.009;start=e.clientX;render()}};
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.15:.15;render()}};
document.querySelector('#reset').onclick=()=>{angle=original;render()};
new ResizeObserver(render).observe(canvas);
