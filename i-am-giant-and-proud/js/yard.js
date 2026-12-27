// 出擊坪使用低解析度畫布。遠景只在切換站點或改變寬度時重畫。
window.openYard = (host, station, height, compact=false) => {
 const canvas=host.querySelector('canvas'), ctx=canvas.getContext('2d')
 const scene=document.createElement('canvas'), p=scene.getContext('2d')
 const hues=[31,48,17,184,87,203,352,35,117,144,212,42,25,174,50,211,13,39,10,326,98,21,191,268,22,210,6,153]
 const hue=hues[station], light=(l,s=72,a=1)=>'hsla('+hue+','+s+'%,'+l+'%,'+a+')'
 host.style.setProperty('--lamp',light(71))
 let width,H,cx,y,seed,embers=[],raf,time=0,last=0,active=false,visible=false
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,color){p.fillStyle=color;p.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
 function line(x,y,u,v,w,color){p.beginPath();p.strokeStyle=color;p.lineWidth=w;p.moveTo(x,y);p.lineTo(u,v);p.stroke()}
 function poly(points,color){p.fillStyle=color;p.beginPath();for(const [x,y] of points)p.lineTo(x,y);p.closePath();p.fill()}
 function truss(x,y,w,h,c){
  rect(x,y,4,h,c);rect(x+w,y,4,h,c)
  for(let i=0;i<h;i+=w*1.5){line(x,y+i,x+w,y+i+w*1.5,3,c);line(x+w,y+i,x,y+i+w*1.5,2,c);rect(x-4,y+i,w+12,3,c)}
 }
 function build(){
  seed=station+347
  const mobile=host.clientWidth<680&&!compact
  H=canvas.height=scene.height=compact?175:320
  width=canvas.width=scene.width=Math.round(H*host.clientWidth/Math.max(1,host.clientHeight))
  cx=Math.round(width*(mobile?.55:compact?.81:.715));y=H*.845
  let glow=p.createRadialGradient(cx,H*.54,5,cx,H*.55,H*1.06)
  glow.addColorStop(0,light(85,99));glow.addColorStop(.34,light(62,86));glow.addColorStop(.68,light(25,44));glow.addColorStop(1,'#101519');rect(0,0,width,H,glow)
  // Layers of rectilinear clouds, distant slag heaps and refinery blocks.
  for(let i=0;i<165;i++)rect(rand()*width,rand()*y,rand()*94,rand()*6,rand()<.55?'#fffce412':'#160f170c')
  for(let j=0;j<3;j++){
   let dark=light(43-j*12,42-j*8),h=0
   for(let x=0;x<width;x+=5){
    h=Math.min(35,Math.max(-15,h+rand()*12-6))
    let top=y-89+j*31-h-16*Math.sin((x+station*32)/49+j)
    rect(x,top,5,H,dark)
   }
   for(let i=0;i<width/13;i++){
    let x=Math.floor(rand()*width),w=6+rand()*31,z=y-15-rand()*65+j*10
    if(i%3===0){rect(x,z-36,5,45,dark);rect(x-1,z-35,7,2,light(68));rect(x+1,z-38,2,2,'#ffe392')}
    rect(x,z,w,92,dark);rect(x+2,z-4,w*.6,6,dark)
    if(j)for(let l=2;l<w-3;l+=4)for(let b=3;b<50;b+=6)if(rand()<.24)rect(x+l,z+b,2,1,light(78,95,.72))
   }
  }
  // Stations open onto flooded docks, cliffside quarries or furnace shafts.
  const water=[1,8,13,17,22].includes(station),foundry=[0,3,12,16,18,20,21,26].includes(station)
  if(water){
   rect(0,y-59,width,59,light(30,38))
   for(let i=0;i<width;i++)rect(rand()*width,y-57+rand()*49,3+rand()*25,1,light(63+rand()*29,74,rand()*.65))
  }else if(foundry){
   for(let x=0;x<width;x+=71){
    let z=y-H*(.21+rand()*.33)
    rect(x,z,18,y-z,light(14,20));rect(x-3,z,24,4,'#282524')
    for(let i=0;i<3;i++){rect(x+3+i*5,z+9,2,10,light(71,97));rect(x+3+i*5,z+32,2,45,light(54,93,.53))}
    for(let i=0;i<7;i++)rect(x+rand()*6+i*2,z-i*6-8,13+i*2,9,light(19,26,.28))
   }
  }else{
   for(let i=0;i<width/23;i++){
    let x=rand()*width,z=y-H*(.14+rand()*.44)
    for(let j=0;j<8;j++){rect(x-j*3,z+j*11,15+j*6,11,light(19-j,23));rect(x-j*3,z+j*11,6,11,light(39-j*2,47))}
   }
  }
  const iron='#171b1e',black='#101417'
  for(let x of [cx-H*.53, cx+H*.46]){
   const z=H*(.12+rand()*.24)
   truss(x,z,12,H,iron);rect(x-4,z-2,24,6,iron);rect(x+3,z-5,4,3,'#ffe2ae')
   const dir=x<cx?1:-1
   rect(x-32,z+7,81,4,iron);line(x+5,z-11,x+5+dir*41,z+8,1,iron);line(x+5,z-11,x+5-dir*22,z+7,1,iron)
   line(x+5,z-12,x+5,z+6,2,iron);rect(x+dir*33,z+9,1,29,iron);rect(x+dir*33-2,z+37,5,6,iron)
  }
  for(let x of [cx-H*.67,cx+H*.61,0]){
   truss(x,0,26,H,black);rect(x+4,0,6,H,iron);rect(x-5,H*.4,40,9,black)
   for(let i=0;i<4;i++)rect(x+10,H*.41+i*6,3,4,light(73,95))
  }
  for(let i=0;i<4;i++){
   p.beginPath();p.moveTo(0,9+i*10);p.quadraticCurveTo(cx-H*.39,H*(.36+i*.09),cx-H*.24,-20)
   p.strokeStyle=black;p.lineWidth=1+i%2;p.stroke()
   p.beginPath();p.moveTo(cx+H*.29,0);p.quadraticCurveTo(cx+H*.52,H*(.22+i*.08),width,i*16);p.stroke()
  }
  rect(0,0,width,9,black)
  for(let x=0;x<width;x+=46){line(x,0,x+22,18,5,black);line(x+22,18,x+46,0,5,black)}
  rect(0,16,width,4,black)
  for(let x of [cx-H*.43,cx+H*.35]){
   rect(x-7,17,44,9,black);rect(x-2,25,34,2,light(72));for(let i=0;i<3;i++)rect(x+i*11,24,9,3,'#fff7cd')
   poly([[x,27],[x+30,27],[x+90,y],[x-60,y]],'#fff4cd15')
  }
  // Runway with embossed seams, edge lighting and a chamfered lift.
  rect(0,y-17,width,H,'#16191b')
  for(let x=0;x<width;x+=26){rect(x,y-18,18,2,light(72,99));rect(x,y-16,24,4,'#353637')}
  for(let x=-width;x<width*2;x+=29)line(x,y-14,x+(x-cx)*.85,H,2,'#090e12')
  const radius=H*(.57+station%4*.022)
  function lift(dy,r,fill){
   poly([[-.67,-.11],[.67,-.11],[1,-.01],[1,.032],[.62,.103],[-.62,.103],[-1,.032],[-1,-.01]].map(([a,b])=>[cx+a*r,y+b*H+dy]),fill)
  }
  lift(15,radius,black);lift(10,radius,light(33,48));lift(8,radius,'#1c2124');lift(2,radius,light(78,87));lift(0,radius,light(33,16));lift(0,radius*.87,light(60,60));lift(0,radius*.85,light(25,17));lift(0,radius*.68,light(29,16))
  for(let i=-3;i<=3;i++)line(cx+i*radius*.17,y-H*.1,cx+i*radius*.22,y+H*.1,1,'#0003')
  if(station%3===1)for(let i=0;i<4;i++)lift(-i,radius*(.74-.085*i),i%2?light(23,22):light(51,54))
  if(station%3===2)for(let x=-.6;x<.65;x+=.1)line(cx+radius*x,y+H*.09,cx+radius*(x+.03),y+H*.065,3,light(68,70))
  for(let i=-2;i<=2;i++){rect(cx+i*radius*.27-13,y+H*.103+4,26,6,'#0a1011');rect(cx+i*radius*.27-11,y+H*.103+5,22,3,light(77,99))}
  for(let x=0;x<width;x+=98){rect(x,H-9,94,7,'#25282b');rect(x+4,H-6,2,2,'#555658')}
  for(let i=0;i<width*H/28;i++)rect(rand()*width,rand()*H,rand()*3,1,rand()<.5?'#070a0d0e':'#ffffff0a')
  embers=Array.from({length:compact?0:76},()=>[rand()*width,rand()*H,2+rand()*10,rand()*6])
  paint()
 }
 function paint(){
  ctx.drawImage(scene,0,0)
  if(!compact){
   // A travelling hoist on the upper gantry, behind the featured model.
   const x=Math.round(cx-H*(.36+.08*Math.cos(time*.39+station)))
   const drop=Math.round(H*(.13+.035*Math.sin(time*.77)))
   ctx.fillStyle='#15191b';ctx.fillRect(x-13,17,26,8)
   ctx.fillRect(x-4,23,1,drop);ctx.fillRect(x+3,23,1,drop)
   ctx.fillRect(x-7,23+drop,14,7);ctx.fillRect(x,30+drop,2,6)
   ctx.fillRect(x-4,35+drop,6,2);ctx.fillRect(x-4,33+drop,2,2)
   ctx.fillStyle=light(73,98)
   for(let k=0;k<3;k++)ctx.fillRect(x-5+k*4,24+drop,2,4)
   ctx.fillStyle=light(78,99,.7+.3*Math.sin(time*3))
   ctx.fillRect(x-9,20,5,2)
   for(let j=0;j<7;j++){
    let x0=Math.round(cx+(j-3)*H*.155)
    ctx.fillStyle=light(80,95,.36+.35*Math.sin(time*3-j))
    ctx.fillRect(x0,y+H*.103+5,8,3)
   }
  }
  for(const [x,z,s,w] of embers){
   let b=H-((z+time*s*1.7)%H)
   ctx.fillStyle=light(75,100,.55+.39*Math.sin(time+w))
   ctx.fillRect(Math.round(x+Math.sin(time*.7+w)*9),Math.round(b),s>9?2:1,s>8?3:1)
  }
 }
 function loop(t){if(t-last>48){time+=Math.min(100,t-last)/1000;last=t;paint()}raf=requestAnimationFrame(loop)}
 function sync(){cancelAnimationFrame(raf);if(active&&visible&&!compact)raf=requestAnimationFrame(loop)}
 const ro=new ResizeObserver(build),io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
 ro.observe(host);io.observe(host);build()
 const giant=host.querySelector('.giant'),mark=host.querySelector('.measure')
 function measure(){
  if(!mark||!giant.naturalWidth)return
  const h=Math.min(giant.clientHeight,giant.clientWidth*giant.naturalHeight/giant.naturalWidth)
  mark.style.setProperty('--block',h/height+'px')
 }
 giant.onload=measure
 const size=new ResizeObserver(measure);size.observe(giant)
 return {play(on){active=on;sync()},close(){size.disconnect();io.disconnect();ro.disconnect();cancelAnimationFrame(raf)}}
}
