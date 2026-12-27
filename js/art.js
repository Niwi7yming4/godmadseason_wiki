/* Pixel chapter headings from 祟界 and a seeded, resolution-independent shrine panorama. */
(() => {
'use strict'
const root=document.documentElement
const clip=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),PI=Math.PI,cos=Math.cos,sin=Math.sin,deg=PI/180
const seed=x=>()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}
const board=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const theme={gleam:true,moon:'#ffcf91'}
const glyphs=window.gmsLetters
for (const key of Object.keys(glyphs)){
 const [seq,n,col,b,encoded]=glyphs[key],bytes=atob(encoded)
 let data='',part=0,count=0
 for(let i=0;i<bytes.length;i++){
   part=(part<<8)|bytes.charCodeAt(i);count+=8
   while(count>=b){
     count-=b
     data+=String.fromCharCode((part>>count)&((1<<b)-1))
   }
 }
 glyphs[key]=[seq,n,col,data]
}
// All non-ASCII Wiki text has a second, compact 16px master, independent of installed fonts.
// Only plate new glyphs when a heading actually asks for one. Keep fine counters clear.
const [runes,packed]=window.gmsRunes||["",""],cells=atob(packed),painted=new Map()
function carve(ch){
 const at=runes.indexOf(ch)
 if(at<0)return null
 if(painted.has(ch))return painted.get(ch)
 const mask=new Uint8Array(576),pixels=new Array(576)
 for(let row=0;row<16;row++){
   const p=at*32+row*2,word=cells.charCodeAt(p)*256+cells.charCodeAt(p+1)
   for(let col=0;col<16;col++)if(word&(32768>>col))mask[100+row*24+col]=1
 }
 for(let j=0;j<576;j++){
   if(mask[j]){
     const y=(j/24)|0
     pixels[j]=!mask[j-24]?[255,237,167,255]:y<10?[255,211,133,255]:y<15?[238,171,86,255]:[216,129,67,255]
   }else if(mask[j-24]||mask[j-25])pixels[j]=[84,40,45,255]
 }
 painted.set(ch,pixels)
 return pixels
}
function brush(c,str,mode,vert=false,frame=0){
 const [alphabet,n,pal,bits]=glyphs[mode],cover=mode==='g'||mode==='t',p=cover?4:1,step=mode==='p'?16:18
 const letters=Array.from(str),u=vert?1:letters.length,v=vert?letters.length:1
 c.width=(18+step*(u-1))*p;c.height=(18+step*(v-1))*p
 const g=c.getContext('2d'),out=g.createImageData(c.width,c.height),rng=seed(9843)
 const dust=Array.from({length:64},()=>rng())
 const native=[]
 letters.forEach((ch,k)=>{
  const glyph=alphabet.indexOf(ch)
  const fallback=glyph<0?carve(ch):null
  if(glyph<0&&!fallback){native.push([k,ch]);return}
  const f=mode==='g'?clip(frame-k*2,0,3):0,ix=(glyph*n+f)*576
  for(let j=0;j<576;j++){
   const col=fallback?fallback[j]:pal[bits.charCodeAt(ix+j)]
   if(!col||!col[3])continue
   const x=j%24,y=(j/24)|0,offX=(x-3+(vert?0:k*step))*p,offY=(y-3+(vert?k*step:0))*p
   for(let yy=0;yy<p;yy++)for(let xx=0;xx<p;xx++){
    let X=offX+xx,Y=offY+yy
    if(X<0||Y<0||X>=c.width||Y>=c.height)continue
    const i=(Y*c.width+X)*4
    let [r,gn,b,a]=col
    if(mode==='n'){r=255;gn=227;b=178}
    if(cover){
     const glint=theme.gleam?Math.max(0,1-Math.abs((vert?Y:X)+.35*(vert?X:Y)-frame*20)/16):0
     const gr=dust[(Y+X*3)%64]*5+rng()*4-4,e=(yy===0?13:yy===3?-18:0)+(xx===0?8:0),z=glint*46+gr+e
     if(col[0]>90){r=Math.min(255,r*1.05+z);gn=gn+z+8;b=b+z+12}
     else{r=76;gn=36;b=31}
    }
    out.data[i]=r;out.data[i+1]=gn;out.data[i+2]=b;out.data[i+3]=a
   }
  }
 })
 g.putImageData(out,0,0)
 if(native.length){
   g.font=(16*p)+'px "GMS Print", "Microsoft JhengHei", sans-serif'
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffdc96'
   for(const [k,ch] of native)g.fillText(ch,(9+(vert?0:k*step))*p,(9+(vert?k*step:0))*p,16*p)
 }
}
function title(target,mode='t'){
 if(!target||target.querySelector('canvas'))return
 if(window.GmsLang?.en&&!target.hasAttribute("data-original")&&GmsLang.tr(target.textContent)!==target.textContent){
  target.textContent=GmsLang.tr(target.textContent);return
 }
 const str=target.textContent.trim().replace(/[、・]/g,'')
 if(!str||![...str].every(ch=>glyphs[mode][0].includes(ch)||runes.includes(ch)))return
 const mark=board(1,1),label=document.createElement('span')
 label.className='book-sr';label.textContent=target.textContent
 mark.setAttribute('aria-hidden','true')
 // Keep real text visible if the browser discards a canvas under memory pressure.
 const paint=()=>brush(mark,str,mode,false,32)
 mark.addEventListener("contextlost",e=>{
   e.preventDefault()
   label.classList.remove("book-sr");mark.style.display="none"
 })
 mark.addEventListener("contextrestored",()=>{
   paint()
   mark.style.removeProperty("display");label.classList.add("book-sr")
 })
 paint()
 target.classList.add('book-ink')
 target.style.setProperty('--letters',str.length)
 target.replaceChildren(label,mark)
}
function paper(){
 const c=board(326,368),g=c.getContext('2d'),rng=seed(437)
 g.fillStyle='#f2e3c1';g.fillRect(0,0,c.width,c.height)
 for(let i=0;i<30000;i++){
  const x=rng()*c.width,y=rng()*c.height,w=rng()**4
  g.fillStyle=rng()<.57?'#8754210e':'#fff6cc45';g.fillRect(x,y,1+w*4,.7)
 }
 for(let i=0;i<70;i++){
  const x=rng()*326,y=rng()*368,d=20+rng()*88,grad=g.createRadialGradient(x,y,0,x,y,d)
  grad.addColorStop(0,'#ab5d220e');grad.addColorStop(1,'#bf7f2800');g.fillStyle=grad;g.fillRect(x-d,y-d,2*d,2*d)
 }
 root.style.setProperty('--vellum','url('+c.toDataURL('image/jpeg',.86)+')')
}
paper()
function glow(g,x,y,r,hue,k=.5){
 if(r<.5)return
 const a=g.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,hue);a.addColorStop(1,hue.slice(0,7)+'00')
 g.save();g.globalAlpha=k;g.globalCompositeOperation='lighter';g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2);g.restore()
}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function line(g,x,y,x1,y1,c,width=1){
 const n=Math.ceil(Math.max(Math.abs(x1-x),Math.abs(y1-y)))
 g.fillStyle=c
 for(let i=0;i<=n;i++)g.fillRect(Math.round(x+i/(n||1)*(x1-x)),Math.round(y+i/(n||1)*(y1-y)),width,width)
}
function shoji(g,x,y,r,pale){
 const bright=pale?'#56d4e4':'#f58344',ink=pale?'#125170':'#7a2633'
 glow(g,x,y,r*4,bright,.3);glow(g,x,y,r*1.9,bright,.33)
 box(g,x-r*.73,y-r*1.27,r*1.46,r*2.53,'#210e20')
 box(g,x-r,y-r*.97,2*r,2*r,ink);box(g,x-r*.77,y-r*1.03,1.54*r,2.15*r,bright)
 box(g,x-r*.42,y-r,r*.84,2*r,pale?'#c6ffef':'#ffe59d')
 for(let i=-2;i<=2;i++)box(g,x-r,y+r*.36*i,2*r,1,ink+'a8')
 box(g,x-r*.62,y+r*1.13,1.24*r,r*.35,'#301122');box(g,x-r*.4,y+r*1.4,r*.8,1,'#d1894c')
 box(g,x-1,y+r*1.47,2,r*.62,bright);box(g,x-1,y+r*2.15,2,3,'#6b2030')
}
// Banners share one horizon. The ink, silhouettes and lighting follow the chapter.
function chapterSky(c,W,H,chapter){
 const theme={
  weapons:"blade",executions:"blade",equipment:"blade",entities:"pass",world:"pass",advancements:"pass",
  scrolls:"ink",search:"ink",recipes:"pond",items:"pond",symbionts:"pond",vfx:"shower"
 }[chapter]
 if(!theme)return false
 const g=c.getContext('2d'),rng=seed([...chapter].reduce((a,x)=>a*7+x.charCodeAt(0),27))
 c.width=W;c.height=H
 const [sky,low,glint,mid,shade,near,haze]={
  blade:['#190d20','#e24d26','#ffca70','#a22b27','#511328','#1f0d1b','#ff7b34'],
  pass:['#0b1533','#558aa8','#bff5dd','#30608a','#183f5d','#090f24','#5cdae3'],
  ink:['#382337','#df8950','#ffecac','#954837','#4e2833','#1a1324','#ffc985'],
  pond:['#0c122b','#427379','#d3ffb9','#3d535e','#162a42','#0a1225','#95ff9e'],
  shower:['#130f26','#b45f89','#d6f4ff','#723960','#381f50','#0d1124','#83d4ff']
 }[theme]
 const gradient=g.createLinearGradient(0,0,0,H*.73)
 gradient.addColorStop(0,sky);gradient.addColorStop(.79,low);gradient.addColorStop(1,glint)
 g.fillStyle=gradient;g.fillRect(0,0,W,H)
 const x0=W*.762,y0=H*.46,r=H*(theme==='ink'?.42:.32)
 function disc(x,y,r,col){
  for(let i=-Math.floor(r);i<=r;i++){
   const w=Math.sqrt(r*r-i*i)
   box(g,x-w,y+i,w*2+1,1,col)
  }
 }
 glow(g,x0,y0,r*2.5,haze,.44)
 for(let j=0;j<710;j++)box(g,rng()*W,rng()*H*.62,rng()<.1?2:1,1,glint+'94')
 disc(x0,y0,r,glint)
 if(theme==='blade'||theme==='pond'||theme==='shower'){
  disc(x0-1,y0+1,r-4,mid);disc(x0,y0,r-8,shade);glow(g,x0,y0,r,haze,.45)
 }
 for(let i=0;i<32;i++){
  const x=30+rng()*W,y=H*(.13+rng()*.47)
  for(let j=0;j<4;j++)box(g,x-rng()*75,y+3*j,25+rng()*90,j===0?1:2,j===0?glint+'77':shade+'54')
 }
 for(let j=0;j<3;j++){
  const tone=[mid,shade,near][j],phase=rng()*8
  let n=0
  for(let x=0;x<W;x++){
   n=n*.96+rng()*3.4-1.72
   const y=H*(.54+.108*j+.09*sin(x*.016+phase)+.031*sin(x*.054-j))+n
   box(g,x,y,1,H-y,tone)
   if(theme==='pass'||theme==='ink'){
    if(rng()<.055){
     const h=10+rng()*(13+j*10)
     for(let f=0;f<8;f++)box(g,x-f,y-h+f*h*.115,1+f*2,h*.24,tone)
    }
   }
   if(rng()<.15)box(g,x,y,2+rng()*4,1,glint+'66')
  }
 }
 if(theme==='blade'){
  // A field of iron. The spine, guard, grip wrap and pommel all follow the blade angle.
  function blade(x,y,len,tilt){
    const at=(a,b)=>[x+a*cos(tilt)-b*sin(tilt),y-b*cos(tilt)-a*sin(tilt)]
    const stroke=(a,b,c,d,color,w=1)=>line(g,...at(a,b),...at(c,d),color,w)
    const w=len/27
    stroke(-w/2,0,-w/2,len*.7,near,w+2);stroke(w/2,0,w/2,len*.7,glint)
    stroke(-w*2,.71*len,w*2,.71*len,near,4);stroke(-w*2,.71*len+1,w*2,.71*len+1,haze,1)
    stroke(-1,.72*len,-1,len,near,4)
    for(let i=1;i<6;i++)stroke(-1,len*(.71+.041*i),2,len*(.72+.041*i),mid)
    stroke(-2,len,2,len,glint,2)
  }
  function flag(x,h,sgn){
    const y=H-h
    box(g,x,y,4,h,near);box(g,x,y,1,h,mid)
    for(let i=0;i<h*.43;i+=2){
      const v=5+sin(i*.1)*5-i*.095
      box(g,x-i*sgn,y+v+8,2,h*(.4-i/h*.22)+rng()*4,shade)
      box(g,x-i*sgn,y+v+10,2,2,haze)
      if(i%6===0)box(g,x-i*sgn,y+v+13,2,h*.36+rng()*24,shade)
    }
    const u=x-sgn*h*.15
    disc(u,y+h*.2+8,h*.073,glint);disc(u-2,y+h*.2+5,h*.066,shade)
  }
  flag(386,170,-1);flag(990,179,1);flag(508,110,1)
  for(let i=0;i<32;i++)blade(rng()*W,H*(.78+rng()*.37),30+rng()*55,rng()*.89-.4)
  blade(618,219,156,.38);blade(914,249,151,-.47);blade(527,225,130,-.7)
  for(let j=0;j<200;j++){
    const x=rng()*W,y=rng()*H
    line(g,x,y,x+2+rng()*5,y-2,haze);if(j%4===0)glow(g,x,y,9,haze,.69)
  }
 }else if(theme==='pass'){
  // Straw rope and folded ritual streamers frame a mountain path.
  for(let x=0;x<W;x++){
    const y=15+sin((x+25)*PI/550)*27
    box(g,x,y,1,6,near);box(g,x,y+1,1,2,x%5<3?'#ffbf70':'#9a523a')
    if(x%63===0){
      for(let j=0;j<4;j++){
        const xx=x+(j%2)*6,yy=y+6+j*7
        box(g,xx,yy,7,8,j%2?'#9fced5':'#ffe8c8');box(g,xx,yy+7,12,2,'#837f87')
      }
    }
    if(x%185===0){box(g,x,y,2,53,near);shoji(g,x,y+60,9,true)}
  }
  for(let i=0;i<15;i++){
    const x=430+rng()*W*.57,y=100+rng()*90
    box(g,x,y,2,3,glint);glow(g,x,y,9,haze,.7)
  }
 }else if(theme==='ink'){
  for(let x=0;x<W;x+=82){
    box(g,x,0,2,H,'#472723aa');box(g,x+3,0,1,H,glint+'7a')
    for(let i=0;i<82;i++)box(g,x+i,0,1,H,'rgba(31,12,23,'+((i%164)/400)+')')
  }
  for(let i=0;i<7;i++){
   const x=525+65*i,y=50+50*sin(i*.6+.39),s=7+rng()*11
   for(let j=0;j<2;j++)for(let k=-s;k<s;k++)box(g,x+k,y-Math.abs(sin(k*.1))*s*.69+j,2,2,near)
  }
  for(const x of [422,469,925,979,1020]){
    const f=rng()*.36-.18
    for(let i=0;i<11;i++){
      line(g,x+f*i*23,i*23,x+f*(i+1)*23,i*23+20,near,6)
      if(rng()<.52)for(let j=0;j<7;j++){
        const u=x+f*i*23,v=i*23,a=rng()*6,L=17+rng()*36
        for(let k=0;k<L;k++)box(g,u+k*cos(a),v+k*sin(a)+k*k*.009,2,1+5*sin(PI*k/L),near)
      }
    }
  }
 }else if(theme==='pond'){
  box(g,0,168,W,62,shade)
  for(let j=0;j<490;j++)box(g,rng()*W,169+rng()*61,rng()*47,1,j%5?near:low)
  for(let j=0;j<7;j++){
    const x=[258,484,548,606,909,983,1045][j],y=120+rng()*80
    line(g,x,y,x-24,246,near,4)
    for(let i=-5;i<=5;i++){
      const len=14+rng()*20
      for(let k=0;k<len;k++){
        const z=k/len,t=Math.round(len*.23*sin(z*PI)),a=x+z*len*i*.22
        box(g,a-t,y-k*(1-.126*Math.abs(i)),t*2+1,2,i%2?'#993052':'#b9475c')
        box(g,a-t,y-k*(1-.126*Math.abs(i)),2,1,'#ffb57d')
      }
    }
    glow(g,x,y-14,43,'#ff5656',.48)
  }
  for(let j=0;j<54;j++){
    const x=rng()*W,y=rng()*H
    box(g,x,y,2,2,glint);glow(g,x,y,9,haze,.83)
  }
 }else{
  for(let i=0;i<39;i++){
    const x=rng()*W,y=rng()*H*.84
    line(g,x,y,x+25+rng()*73,y-23-rng()*22,glint+'9f');glow(g,x,y,17,haze,.58);disc(x,y,2,'#fff7b6')
  }
 }
 return true
}
function landscape(back,W,H,compact=false,cfg={}){
 if(cfg.banner&&chapterSky(back,W,H,cfg.chapter))return
 const bg=back.getContext('2d')
 back.width=W;back.height=H
 const g=bg,rand=seed(99149),sea=H*.721,focus=cfg.banner?.761:cfg.read?(compact?.48:.23):compact?.606:.679
 const mx=focus*W,my=H*(cfg.read&&compact?.47:.376),radius=Math.min(H*.31,W*.288)
 const sky=g.createLinearGradient(0,0,0,sea)
 for(const [y,c] of [[0,'#090f21'],[.22,'#252344'],[.46,'#623957'],[.7,'#bc5942'],[1,'#ffa35e']])sky.addColorStop(y,c)
 g.fillStyle=sky;g.fillRect(0,0,W,H)
 glow(g,mx,my,radius*1.7,'#eb5a31',.46)
 for(let i=0;i<W*.88;i++){
  const x=rand()*W,y=rand()*H*.48
  box(g,x,y,rand()>.92?2:1,1,rand()>.6?'#ffeaaaac':'#b79cdb6e')
 }
 for(let side=0;side<2;side++){
  for(let n=0;n<25;n++){
   const x=(side?W:0)+(side?-1:1)*W*.48*rand(),y=(.07+rand()*.46)*H,d=rand()*W*.16
   for(let i=0;i<8;i++){
    const l=rand()*d
    box(g,x-l/2+rand()*25,y+i*2,l,rand()*3+1,i===7?'#ff966639':'#30223e61')
   }
  }
 }
 const moon=g.createLinearGradient(0,my-radius,0,my+radius)
 moon.addColorStop(0,'#fff3ce');moon.addColorStop(.53,theme.moon);moon.addColorStop(1,'#ff8951')
 g.fillStyle=moon
 for(let y=-Math.floor(radius);y<=radius;y+=2){
  const len=Math.floor(Math.sqrt(radius*radius-y*y))
  g.fillRect(Math.round(mx-len),Math.round(my+y),2*len,3)
 }
 for(let i=0;i<radius*13;i++){
  const x=(rand()*2-1)*radius,y=(rand()*2-1)*radius
  if(x*x+y*y>radius*radius*.984)continue
  box(g,mx+x,my+y,rand()*5+1,rand()*2+1,rand()>.3?'#ee8a4630':'#fff4bab0')
 }
 for(let i=0;i<14;i++){
  const y=my+radius*(rand()*2-.91),x=mx+(i%2===0?-1:1)*radius*(.74+rand()*.9)
  for(let k=0;k<6;k++)box(g,x-radius*rand()*.85,y+k*2,rand()*radius*1.34,rand()*3+.8,['#ea7d4d8a','#863b4585','#ffc583bc','#fee89cb5'][k%4])
 }
 for(let n=0;n<3;n++){
  const pal=['#944956','#613755','#392c4a'],a=rand()*8
  let wobble=0
  for(let x=0;x<W;x+=3){
   wobble=wobble*.83+(rand()-.44)*3.9
   const y=H*(.475+n*.052+.052*sin(x*.019+a)+.019*cos(.058*x)+.019*cos(.119*x+n))+wobble
   box(g,x,y,4,sea-y+1,pal[n])
  }
 }
 function roof(x,y,len,h,colour,light){
  for(let i=-len;i<=len;i++){
   const r=Math.abs(i)/len,yy=Math.round(y+h*(r*.94-.275*r**7))
   box(g,x+i,yy,1,Math.max(3,y+h-yy),colour)
   box(g,x+i,yy,1,1,light)
   if(i%6===0)box(g,x+i,y+h,1,2,light)
   if(i%4===0&&Math.abs(i)<len*.9)box(g,x+i,yy+2,1,2,'#5b3141')
  }
 }
 const house=(x,b,w,h,c)=>{
  box(g,x-w*.5,b-h,w,h,c)
  box(g,x-w*.52,b-h+1,w*1.04,3,'#50243b')
  for(let i=x-w*.4;i<x+w*.43;i+=4)if(rand()>.36)box(g,i,b-h+7,2,rand()*4+3,rand()>.55?'#fa9a52':'#8d4542')
  roof(x,b-h-w*.29,w*.65,w*.3,c,'#c76444')
 }
 for(let x=-30;x<W+30;x+=18+rand()*21)house(x,sea,24+rand()*29,12+rand()*32,'#231e36')
 function pagoda(x,y,k){
  const h=H*k
  box(g,x-2,y-h*1.19,4,h*1.19,'#17172b')
  for(let i=0;i<6;i++)box(g,x-2-i*.5,y-h*1.18+i*h*.03,4+i,2,'#33213a')
  for(let i=0;i<4;i++){
   const w=(.59-i*.08)*h
   house(x,y-i*h*.216,w,h*.23,'#17172b')
   box(g,x-w*.57,y-i*h*.216-2,w*1.14,2,'#914338')
  }
 }
 pagoda(.378*W,sea,.23);pagoda(.955*W,sea,.33)
 if(!compact)pagoda(.13*W,sea,.25)
 for(let x=-18;x<W+22;x+=32+rand()*42)house(x,sea+1,50+rand()*35,6+rand()*20,'#101529')
 const water=g.createLinearGradient(0,sea,0,H);water.addColorStop(0,'#492644');water.addColorStop(.38,'#18243b');water.addColorStop(1,'#0c1020')
 g.fillStyle=water;g.fillRect(0,sea,W,H-sea)
 for(let i=0;i<W*3;i++){
  const y=rand(),x=rand()*W,r=Math.abs(x-mx)/W
  box(g,x,sea+y*H*.29,rand()*(3+y*27),1,rand()>.82?(r<.15?'#ffa15ac0':'#d8553c77'):rand()>.6?'#6e557a7a':'#070c207d')
 }
 for(let i=0;i<330;i++){
  const t=rand(),x=mx+radius*(rand()+rand()-1)*(.44+t*.55)
  box(g,x,sea+t*H*.28,2+rand()*24,rand()*2+.5,rand()>.5?'#ff794b88':'#ffdd9463')
 }
 function gate(x,y,k){
  const post='#401829',side='#ae342a',blk='#100e20'
  for(let s of [-1,1]){
   const u=x+s*k*.28
   box(g,u-6,y-k*.84,13,k*.84,post);box(g,u-6,y-k*.89,4,k*.9,side)
   box(g,u-8,y-k*.11,17,k*.11,blk);box(g,u-7,y-k*.11,15,2,'#af6c42')
  }
  box(g,x-k*.48,y-.71*k,.96*k,k*.054,post);box(g,x-k*.48,y-.72*k,k*.96,2,side)
  box(g,x-3,y-k*.9,6,k*.2,post)
  for(let j=-k*.57;j<=k*.57;j++){
   const ty=y-k*.86-12*(j/(k*.57))**6
   box(g,x+j,ty,1,9,side);box(g,x+j,ty-4,1,7,blk)
  }
  box(g,x-7,y-.88*k,14,k*.19,'#ca7f3d');box(g,x-6,y-.87*k,12,k*.17,blk)
  for(let i=-k*.42;i<k*.42;i+=1)box(g,x+i,y-k*.64-((i/(k*.42))**2)*k*.07,1,2,'#c19b68')
 }
 gate(W*(compact?.22:.355),sea+4,H*.218)
 function branch(x,y,a,L,r,d){
  if(L<2)return
  const endX=x+cos(a)*L,endY=y+sin(a)*L
  line(g,x,y,endX,endY,'#170e20',Math.max(1,Math.floor(r)))
  if(d>0){
   branch(endX,endY,a+(rand()-.45)*1.05,L*.73,r*.68,d-1)
   branch(x+(endX-x)*.75,y+(endY-y)*.75,a+.27+rand()*.86,L*.58,r*.67,d-1)
  }
  if(d<3)for(let i=0;i<29;i++){
   const ox=(rand()+rand()-1)*31,oy=(rand()-.5)*20
   box(g,endX+ox,endY+oy,rand()*9+2,rand()*5+1,['#4b172d','#731c2b','#9d242c','#cf3831','#ff6b37'][clip(Math.floor(rand()*3.5+oy*.12),0,4)])
  }
 }
 branch(W+5,8,2.94,W*.136,10,5)
 branch(-3,9,.13,W*.099,9,5)
 for(const s of [-1,1]){
  const x=s<0?0:W
  for(let j=0;j<3;j++){
   const len=(.067+j*.12)*H
   const xx=x-s*(.052+j*.085)*W*.8,ly=H*.085+(j===0?len*.96:j===1?len*.62:len*.115)
   line(g,xx,0,xx,ly,'#180e1e')
   shoji(g,xx,ly,Math.max(4,H*(j===1?.02:.014)),false)
  }
 }
 for(let i=0;i<30;i++){
  const x=rand()*W,y=rand()*H*.32
  if(x>W*.27&&x<W*.76)continue
  box(g,x,y,5,3,'#e35828');box(g,x+3,y-2,3,2,'#8b2734')
 }
 const wing=cfg.read?W*.02:W*.035
 for(const s of [0,1]){
  const x=s?W-wing:-wing*.17
  box(g,x,0,wing*1.18,H,'#140f21')
  box(g,x+wing*.27,0,wing*.57,H,'#351529')
  box(g,x+(s?.06:.81)*wing,0,3,H,'#7f312d')
  for(let i=0;i<6;i++)box(g,x,H*(.71+i*.01),wing*1.15,1,'#a55b41')
 }
 const dark=g.createLinearGradient(0,0,W,0)
 dark.addColorStop(0,'#080a1b99');dark.addColorStop(.32,'#140f2600');dark.addColorStop(1,'#19112c00')
 g.fillStyle=dark;g.fillRect(0,0,W,H)
}
function waves(){
 const c=board(64,28),g=c.getContext('2d')
 for(let k=-1;k<4;k++)for(let j=-1;j<2;j++)for(let i=0;i<3;i++){
  const x=k*32+(j%2)*16,y=j*14+15,r=15-i*5
  for(let u=-r;u<=r;u++){
    const top=y-Math.round(Math.sqrt(r*r-u*u))
    if(j===0||top>14||j===-1)box(g,x+u,top,1,1,'#e7bf7723')
  }
 }
 root.style.setProperty('--surf','url('+c.toDataURL()+')')
}
waves()
window.GmsArt={title,brush,landscape,clip,seed,board,glow,line,box}
})()
