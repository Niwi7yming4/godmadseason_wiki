// E1. The scene and the particle layer share the same viewport.
window.Salvage=(()=>{
 const root='launch/waste/',still=k=>root+k+'.webp'
 const sets={
 "iron": "維修機庫",
 "snow": "維修機庫",
 "villager": "維修機庫",
 "zombie": "維修機庫",
 "cow": "維修機庫",
 "sheep": "維修機庫",
 "chicken": "維修機庫",
 "bee": "維修機庫",
 "guardian": "外海平台",
 "slime": "維修機庫",
 "spider": "維修機庫",
 "skeleton": "維修機庫",
 "xingtian": "熔爐裂谷",
 "cthulhu": "外海平台",
 "ophanim": "外海平台",
 "steam_rat": "崩塌街區",
 "apartment": "崩塌街區",
 "chicken_don": "崩塌街區",
 "basalt_colossus": "熔爐裂谷",
 "kunge": "崩塌街區",
 "creeper_reactor": "熔爐裂谷",
 "piglin_shogun": "熔爐裂谷",
 "sculk_titan": "外海平台",
 "amethyst_croc": "崩塌街區",
 "copper_scorpion": "崩塌街區",
 "chicken_warrior": "崩塌街區",
 "chicken_berserk": "崩塌街區",
 "chicken_doctor": "崩塌街區"
}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const sprite=(name,alt='')=>'<img class="pixel" src="'+still(name)+'" alt="'+alt+'">'
 function bay(k,name){
  return '<div class="bay panorama '+k+'"><img class="world" fetchpriority="high" src="'+still(k)+'" alt="'+sets[k]+'的'+name+'，腳邊有一位玩家"><canvas aria-hidden="true"></canvas><img class="giant" hidden alt="'+name+'"></div>'
 }
 // Rasterize local CJK type on a fixed grid. Etch two-toned edge pixels before integral enlargement.
 function stamp(el){
  if(!el||el.querySelector('canvas'))return
  const lines=el.innerHTML.split(/<br\s*\/?>/i).map(t=>t.replace(/<[^>]*>/g,'').trim())
  if(lines.length===1&&lines[0].length>12)return
  const hand=matchMedia('(max-width:679px)').matches
  const isHero=el.closest('#platform'),file=el.closest('.identity')
  const size=isHero?(hand?Math.min(36,Math.floor((el.clientWidth-5)/lines.join('').length)-2):48):file?Math.min(27,Math.floor((el.clientWidth-(hand?72:10))/(hand?1:2)/lines[0].length)-2):32
  if(hand&&isHero)lines.splice(0,lines.length,lines.join(''))
  const width=Math.max(...lines.map(l=>l.length))*(size+2)+4,high=lines.length*(size+4)+3
  let c=document.createElement('canvas');c.width=width;c.height=high;c.setAttribute('aria-hidden','true')
  const ctx=c.getContext('2d',{willReadFrequently:true})
  ctx.textAlign='left';ctx.font='700 '+size+'px "Microsoft JhengHei",sans-serif';ctx.textBaseline='middle'
  ctx.fillStyle='#fff'
  lines.forEach((t,j)=>[...t].forEach((ch,i)=>{
   let y=j*(size+4)+size*.54+1;ctx.fillText(ch,i*(size+2)+1,y)
  }))
  const pixels=ctx.getImageData(0,0,width,high).data
  ctx.clearRect(0,0,width,high)
  const ink=(x,y)=>x>=0&&x<width&&y>=0&&y<high&&pixels[4*(y*width+x)+3]>145
  for(let layer=0;layer<3;layer++)for(let y=0;y<high;y++)for(let x=0;x<width;x++){
   if(!ink(x,y))continue
   let amber=lines.length>1&&y>size+2||hand&&isHero&&lines[0].length>4&&x>=(size+2)*(lines[0].length===6?3:4)
   if(layer===0){ctx.fillStyle='#151514';ctx.fillRect(x-1,y-1,3,5);continue}
   if(layer===1){ctx.fillStyle=amber?'#884117':'#7c6550';ctx.fillRect(x,y,1,ink(x,y+2)?1:2);continue}
   let salt=(x*133+y*43+x*y*13)%89
   ctx.fillStyle=!ink(x,y-1)?(amber?'#ffe694':'#fffce8'):salt<3?(amber?'#cd7f23':'#c6b69b'):!ink(x,y+1)?(amber?'#ed9f2e':'#d5c7ac'):(amber?'#ffca4b':'#fff2d6')
   ctx.fillRect(x,y,1,1)
  }
  let scale=hand?1:2
  scale=Math.max(1,Math.min(scale,Math.floor(el.clientWidth/width)))
  c.style.width=width*scale+'px';c.style.height=high*scale+'px'
  const s=document.createElement('span');s.innerHTML=el.innerHTML;s.className='visually'
  el.replaceChildren(s,c)
 }
 function label(){
  const el=document.querySelector('.brief h1,.identity h1,.training>div h1,.depot .banner h1,.depot .dossier h1')
  if(el&&(!el.closest('.fileHead')||el.closest('.fileHead').querySelector('.panorama'))){
   let span=el.querySelector('.visually')
   if(span)el.innerHTML=span.innerHTML
   stamp(el)
  }
 }
 window.addEventListener('resize',label)
 function animate(host,compact){
  let canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d'),frame,prev=0,t=0,visible=false,run=true,dx=0,dy=0
  const aquatic=host.matches('.cthulhu,.sculk_titan,.ophanim,.guardian'),anchor=host.parentElement
  const particles=Array.from({length:compact?50:110},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
  function draw(now){
   if(now-prev>=40){
    t+=Math.min(70,now-prev)/1000;prev=now
    const {width:w,height:h}=canvas
    ctx.clearRect(0,0,w,h)
    for(let [x,y,j,k] of particles){
     let hot=j<.55
     let u=(x*w+12*Math.sin(j*38+t*.55)+t*4*k)%w
     let v=(y*h+t*(hot?-1:1)*(5+15*k)%h+h)%h
     let s=k>.89?2:1
     ctx.globalAlpha=.56+.32*Math.sin(t*2+x*23)
     ctx.fillStyle=hot?(aquatic?'#bafeff':'#ffd28a'):'#fff3d4'
     ctx.fillRect(Math.floor(u),Math.floor(v),s,s)
     if(hot){ctx.globalAlpha=.26;ctx.fillStyle=aquatic?'#32bbff':'#ff6411';ctx.fillRect(Math.floor(u)-1,Math.floor(v)-1,s+2,s+2)}
    }
    host.style.setProperty('--panX',(dx+Math.sin(t*.4)*2).toFixed(1)+'px')
    host.style.setProperty('--panY',dy.toFixed(1)+'px')
   }
   frame=requestAnimationFrame(draw)
  }
  function sync(){
   cancelAnimationFrame(frame)
   if(visible&&run&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(draw)
   else if(reduced.matches){ctx.clearRect(0,0,canvas.width,canvas.height);dx=dy=0;host.removeAttribute('style')}
  }
  function pointer(e){
   if(!run||reduced.matches||e.pointerType==='touch')return
   const b=anchor.getBoundingClientRect()
   dx=((e.clientX-b.x)/b.width-.5)*-13;dy=((e.clientY-b.y)/b.height-.5)*-8
  }
  const center=()=>{dx=dy=0}
  const resize=new ResizeObserver(()=>{canvas.width=Math.ceil(host.offsetWidth/2);canvas.height=Math.ceil(host.offsetHeight/2)})
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
  resize.observe(host);io.observe(host)
  anchor.addEventListener('pointermove',pointer);anchor.addEventListener('pointerleave',center)
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync)
  label()
  return {play(on){run=on;sync()},close(){cancelAnimationFrame(frame);resize.disconnect();io.disconnect();anchor.removeEventListener('pointermove',pointer);anchor.removeEventListener('pointerleave',center);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)}}
 }
 const ingredients={iron_block:'iso-iron',poppy:'poppy',blast_furnace:'iso-furnace',redstone_block:'iso-red',nether_star:'nether_star'}
 function craft(core){
  return '<div class="assembly salvage"><div class="crafting"><div class="workTitle">'+sprite('iso-bench')+'工作台</div><div class="mcGrid">'+core.pattern.join('').split('').map((ch,i)=>{
   let [id,name]=core.keys[ch]
   return '<a href="#recipes?q='+encodeURIComponent(name)+'" aria-label="'+name+'" style="--i:'+i+'" data-name="'+name+'">'+sprite(ingredients[id])+'</a>'
  }).join('')+'</div><div class="result"><i></i><a href="#recipes/iron_mecha_core" data-name="'+core.n+'" aria-label="'+core.n+'"><img src="launch/units/iron_mecha_core.webp" alt=""></a></div></div></div>'
 }
 function decorate(){
  const body=document.body
  body.classList.toggle('waste',!!document.querySelector('.runway,.training,.fileHead .panorama'))
  if(!body.classList.contains('waste'))return
  const a=document.querySelector('.badge')
  if(a)a.innerHTML='<img alt="" src="launch/units/iron_mecha_core.webp">'
  const h=document.querySelector('.identity h1')
  if(h){
   const bars=document.querySelectorAll('.readout span')
   bars[1].insertAdjacentHTML('afterbegin',sprite('heart'));bars[2].insertAdjacentHTML('afterbegin',sprite(bars[2].textContent.includes('能量')?'iso-red':'armor'))
   const weak=Array.from(document.querySelectorAll('.paper>h2')).find(el=>el.textContent.startsWith('弱點'))
   if(weak)weak.insertAdjacentHTML('afterbegin',sprite('nether_star'))
  }
  label()
 }
 return {sets,bay,animate,label,decorate,craft,ingredients,still,sprite}
})()
const originalYard=window.openYard
window.openYard=(host,index,height,compact=false)=>host.classList.contains('panorama')?Salvage.animate(host,compact):originalYard(host,index,height,compact)
