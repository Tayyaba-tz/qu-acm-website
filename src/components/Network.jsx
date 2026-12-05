import {useEffect,useRef} from 'react';
export default function Network(){
 const ref=useRef();
 useEffect(()=>{const c=ref.current,x=c.getContext('2d');let raf,W,H,N=[];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;N=Array.from({length:Math.min(45,W/25|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))};
  const draw=()=>{x.clearRect(0,0,W,H);
   for(const a of N){a.x=(a.x+a.vx+W)%W;a.y=(a.y+a.vy+H)%H;x.fillStyle='rgba(56,189,248,.7)';x.fillRect(a.x,a.y,2,2);
    for(const b of N){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){x.strokeStyle=`rgba(34,211,238,${.18*(1-d/120)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
   if(!still)raf=requestAnimationFrame(draw)};
  size();draw();addEventListener('resize',size);return()=>{cancelAnimationFrame(raf);removeEventListener('resize',size)}},[]);
 return <canvas ref={ref} className="net" aria-hidden="true"/>;
}
