import { useEffect, useRef } from 'react'
// Fixed full-page canvas. Layer 1: ambient drifting dust. Layer 2: large glowing stars that
// emerge from the left and right edges and flow inward; scrolling intensifies the flow.
export default function Sparkles(){
  const ref=useRef(null)
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d');let w,h,raf,last=scrollY,boost=0,t=0,dust=[],side=[]
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    const mob=()=>w<768
    const mkDust=()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.3+.4,vx:(Math.random()-.5)*.2,vy:-Math.random()*.3-.05,a:Math.random()*6,da:.01+Math.random()*.015})
    const mkSide=(left)=>{const reach=mob()?90:Math.min(260,w*.16)
      return{left,x:left?-6:w+6,y:Math.random()*h,r:(mob()?2.2:2.8)+Math.random()*3.2,vx:(.35+Math.random()*.6+boost)*(left?1:-1),vy:-.35-Math.random()*.55-boost*.6,sway:Math.random()*6,reach,life:0}}
    const resize=()=>{w=c.width=innerWidth;h=c.height=innerHeight;dust=Array.from({length:Math.min(55,Math.floor(w/22))},mkDust)}
    resize();addEventListener('resize',resize)
    const star=(px,py,r,o)=>{ // soft glow + 4-point sparkle
      const g=x.createRadialGradient(px,py,0,px,py,r*4);g.addColorStop(0,`rgba(255,226,150,${o})`);g.addColorStop(.35,`rgba(224,176,80,${o*.45})`);g.addColorStop(1,'rgba(201,162,77,0)')
      x.fillStyle=g;x.beginPath();x.arc(px,py,r*4,0,7);x.fill()
      x.fillStyle=`rgba(255,246,214,${o})`;const L=r*3.2;x.beginPath()
      x.moveTo(px,py-L);x.quadraticCurveTo(px,py,px+L,py);x.quadraticCurveTo(px,py,px,py+L);x.quadraticCurveTo(px,py,px-L,py);x.quadraticCurveTo(px,py,px,py-L);x.fill()}
    const draw=()=>{t++
      const s=scrollY,v=Math.min(Math.abs(s-last),60);last=s;boost+=((v/40)-boost)*.08
      x.clearRect(0,0,w,h)
      for(const p of dust){p.x+=p.vx;p.y+=p.vy;p.a+=p.da;if(p.y<-8){p.y=h+8;p.x=Math.random()*w}
        x.fillStyle=`rgba(224,190,110,${Math.abs(Math.sin(p.a))*.8})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
      const rate=(mob()?.06:.11)+boost*.15,cap=mob()?22:46
      if(side.length<cap){if(Math.random()<rate)side.push(mkSide(true));if(Math.random()<rate)side.push(mkSide(false))}
      side=side.filter(p=>{p.life++;p.x+=p.vx+Math.sin(p.life*.03+p.sway)*.3;p.y+=p.vy
        const d=p.left?p.x:w-p.x,f=Math.max(0,1-d/p.reach)  // fades as it flows inward
        const o=Math.min(1,p.life/25)*(.25+.75*f)*(.65+.35*Math.sin(p.life*.12+p.sway))
        if(f>0&&p.y>-20)star(p.x,p.y,p.r,Math.max(0,o));return f>0&&p.y>-20})
      raf=requestAnimationFrame(draw)}
    if(!reduce)draw()
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',resize)}
  },[])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[20]"/>
}
