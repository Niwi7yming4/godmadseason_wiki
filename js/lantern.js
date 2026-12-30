/* The theatre composes the approved model renders with an interactive pixel scene.
   GIF placement is in screen pixels relative to the projection anchor of each shot. */
(() => {
'use strict'
const root=document.getElementById('ao-fable'), $=(s,p=root)=>p.querySelector(s), all=(s,p=root)=>Array.from(p.querySelectorAll(s))
const sheet=$('.nocturne'),bay=$('.bay'),canvas=$('.world'),ctx=canvas.getContext('2d',{alpha:false}),buttons=all('.chapters button'),goal=$('.goal'),motion=matchMedia('(prefers-reduced-motion:reduce)')
const {clip,seed,box,glow,board,brush,landscape}=GmsArt
const {sin,cos,PI}=Math,theme={gleam:true,embers:56}
const cfg={scene:0,read:false,paused:motion.matches,rot:0,tries:0,lamp:false}
let W=1,H=1,compact=false,clock=0,rot=0,last=0,act=-20,impulse=-10,fx=-10,active=true,dirty=true,sceneAt=0
const back=board(1,1)
const icons=['kaidan_codex','hyaku_page_ink','aoandon_glasses','hyaku_page','hyaku_paper_lantern']
const imageURL=i=>'assets/curseforge/0.1.2/icons/'+icons[i-3]+'.png'
all('.seal canvas').forEach(c=>brush(c,'澪燈','p',true))
function lantern(x,y,k,lit,a){
 const s=sin(a),c=cos(a),g=ctx
 const at=(u,v,h)=>[Math.round(x+(u*c+v*s)*k),Math.round(y+(-u*s+v*c)*k*.19-h*k)]
 function face(pts,tone){
  g.fillStyle=tone;g.beginPath();pts.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath();g.fill()
 }
 const block=(u,v,b,w,h,p)=>{
  const l=u-w/2,r=u+w/2,t=v-w/2,f=v+w/2,side=s>0?l:r
  face([at(l,f,b),at(r,f,b),at(r,f,b+h),at(l,f,b+h)],p[0])
  face([at(side,t,b),at(side,f,b),at(side,f,b+h),at(side,t,b+h)],p[1])
  face([at(l,t,b+h),at(r,t,b+h),at(r,f,b+h),at(l,f,b+h)],p[2])
 }
 const wood=['#321826','#190f21','#8e4938'],trim=['#84452d','#462034','#d98746'],gold=['#f59d35','#c6692d','#fff495']
 glow(g,x,y-k*.8,k*.94,lit?'#ff8e35':'#2b9cee',.49)
 block(0,0,0,.86,.12,wood);block(0,0,.12,.66,.1,trim)
 block(0,0,.22,.525,1.20,lit?['#ffdb82','#f78844','#fffbb5']:['#a29ba0','#6d687d','#c9e0d9'])
 for(let i=0;i<9;i++)box(g,x-k*.11,y-k*(.34+.114*i),k*.25,1,lit?'#be552950':'#23223850')
 for(const h of [.58,1])block(0,0,h,.62,.035,trim)
 for(const u of [-.29,.29])block(u,.29,.22,.08,1.2,wood)
 block(s>0?-.29:.29,-.29,.22,.08,1.2,wood)
 block(0,0,1.42,.7,.08,trim);block(0,0,1.5,.5,.07,wood);block(0,0,1.57,.14,.10,gold)
 if(lit)glow(g,x,y-k*.8,k*.49,'#fe992c',.55)
 else{
  const w=y-1.67*k
  glow(g,x,w-12,36,'#0da9ed',.7)
  for(let i=1;i<24;i++){
   const b=sin(i*.22-clock*4)*i*.17
   box(g,x+b-i*.12,w-i,i*.17+2,2,i<10?'#a6ffef':'#18cfe9')
  }
 }
}
const stories=[
 ['召喚條件','帶著百物語青燈，對空按一次使用鍵。想照舊搭祭壇，就在講台周圍放五個靈魂燈籠或藍色蠟燭方塊，蹲下再點。','觀看巨鬼出招','召喚青行燈','百物語青燈用螢光墨囊、紙、藍色染料各一份合成。對空按一次，青行燈現身才會扣掉。','自己搭的講台祭壇也還能用，靈魂燈籠和藍色蠟燭可以混搭。開戰後，場邊會出現木框紙燈，先記住它們的位置。','旅途中也會遇到說書人澪燈。完成她的委託，有機會拿到百物語殘頁。',7,'練習擺放燈籠','index.html#aoandon_boss'],
 ['鬼手掙脫','被鬼手舉起時，朝手指連續揮擊。趁鬼手還沒往下摔，掙開它的手掌。','揮擊掙脫','被抓住時如何掙脫','鬼手會從腳下鑽出。被舉到半空後，立刻朝手指連續揮擊。','魂火越來越密，碎砂聲的音調越來越高，表示鬼手正在鬆開。繼續揮擊，直到鬼手落下。','本頁用四次點擊模擬掙脫。遊戲中持續揮擊即可。',4,'青行燈圖鑑','entities.html#aoandon_boss'],
 ['燈火機制','找出燈芯變灰、頂端冒出青焰的紙燈。趁怪談仍在場，靠近並朝燈芯揮擊。','擊亮灰燈','辨認灰燈與反擊時機','戰場周圍最多會出現六盞木框紙燈。每當怪談現身，對應的紙燈會熄滅，頂端冒出一縷青焰。','靠近灰燈並朝它揮擊。燈芯重新亮起時，怪談會被收回，澪燈也會短暫失去平衡。','這項機制只適用於戰場的木框紙燈。召喚時擺放的燈籠和蠟燭沒有這個作用。',7,'戰鬥演練','index.html#aoandon_boss'],
 ['戰利品','戰後可取得怪談抄本、兩盞小紙燈籠、青行燈的眼鏡和三至五張百物語殘頁。','查看抄本用途','怪談抄本與百物語殘頁','使用怪談抄本會向前捲起紙頁風暴，每本只能使用一次。','在合成格中放入一本書和四張百物語殘頁，任意排列即可再做一本抄本。','將小紙燈籠放在書櫃或擺了書的講台旁，偶爾會有青焰飛向書頁。',3,'怪談抄本配方','recipes.html#kaidan_codex']
]
const results=[null,['掙脫成功','鬼手鬆開後就能恢復行動，避開下摔。','重新練習'],['反擊時機','燈芯轉回暖色，怪談被收回。趁澪燈失去平衡時反擊。','重新練習']]
if(GmsLang.en){
 const lines=[
  ['Summoning','Use the Lantern of a Hundred Tales once toward the sky. To build the altar instead, put five soul lanterns or blue candle blocks around a lectern, then sneak and use it.','Watch the giant','Call Aoandon','Craft the token from a glow ink sac, paper and blue dye. It is spent only when Aoandon appears.','The lectern altar still works, and lanterns and blue candles can be mixed. Watch for the framed paper lamps when combat begins.','Meet Miodo on your travels. Her errands can reward torn pages.','Watch placement'],
  ['Escape the hand','Strike the fingers as soon as the giant grabs you. Escape before it slams you down.','Strike the hand','Break the grip','The hand bursts from beneath your feet. Strike its fingers immediately.','When the flames gather and the sound rises, the grip is weakening. Keep attacking.','Practise with four clicks here. In combat, keep swinging.','Aoandon entry'],
  ['Relight a lamp','Find the grey wick with a blue flame. Hit the lamp while its tale is loose.','Relight','Read the flames','Up to six wooden lamps appear. Each escaping tale darkens one lamp.','Hit the matching lamp. It will swallow the tale, leaving Miodo momentarily off balance.','Only the framed lamps on the battlefield do this. The lights used to call her have a different purpose.','Practice'],
  ['Loot','Find a Kaidan Codex, two small paper lanterns, glasses and three to five torn leaves.','Read about the codex','Pages and the codex','The codex releases a storm of pages in front of you. Each copy works once.','Combine a book and four torn leaves in any pattern to craft another.','Place a paper lantern near a bookshelf or a lectern holding a book. Watch for blue flames.','Codex recipe']
 ];
 lines.forEach((v,i)=>{stories[i]=[...v.slice(0,7),stories[i][7],v[7],i?stories[i][9]:'guide.html#blue']});
 results[1]=['Free again','The giant lets go before the slam.','Try again'];
 results[2]=['Counter now','The flame turns warm. Strike while Miodo is off balance.','Try again'];
}
const anchors=['summon','grip','lantern','loot']
function getDone(){return (cfg.scene===1&&cfg.tries>=4)||(cfg.scene===2&&cfg.lamp)}
function info(){
 const n=cfg.scene,row=stories[n],done=getDone(),txt=done?results[n]:row
 sheet.dataset.page=String(n)
 $('.tale').hidden=cfg.read;$('.ledger').hidden=!cfg.read
 sheet.dataset.read=String(cfg.read)
 $('.turn').setAttribute('aria-pressed',String(cfg.read));$('.turn span').textContent=cfg.read?'返回演練':'翻開旅記'
 $('.run').setAttribute('aria-pressed',String(cfg.paused));$('.run').setAttribute('aria-label',cfg.paused?'繼續演出':'暫停演出')
 $('.angle span').textContent=Math.abs(cfg.rot)>.09?'正面視角':'側面視角'
 $('.line').textContent=txt[0];$('.detail').textContent=txt[1]
 if(n===1&&!done&&cfg.tries) $('.detail').textContent=['','持續揮擊手指，留意掌心的魂火。','魂火變密，繼續朝手指揮擊。','手指開始鬆開，再揮擊一次。'][cfg.tries]
 $('.play span').textContent=txt[2]
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
 goal.hidden=cfg.read||![1,2].includes(n)||done
 $('.goal .target-label').textContent=n===1?'揮擊':'點亮'
 goal.setAttribute('aria-label',n===1?'向鬼手揮擊':'擊亮熄滅的燈')
 $('.paper-entry h3').textContent=row[3]
 all('.paper-entry p').forEach((e,i)=>e.textContent=row[4+i])
 $('.entryfoot span').textContent=row[6];$('.entryfoot img').src=imageURL(row[7])
 $('.note-link').textContent=row[8]+'　›';$('.note-link').href=row[9]
 canvas.setAttribute('aria-label',['澪燈手提青燈，雙角巨鬼從背後伸出利爪','從地面升起的鬼手，揮擊後鬆開','場邊的紙燈，灰色燈芯冒出青焰','澪燈在散落的書頁間告別'][n])
 dirty=true
}
function fit(){
 if(root.hidden)return
 const rect=bay.getBoundingClientRect(),old=compact
 compact=root.clientWidth<=645
 const ratio=Math.min(1.05,1030/Math.max(1,rect.width)),w=Math.max(1,Math.round(rect.width*ratio)),h=Math.max(1,Math.round(rect.height*ratio))
 if(canvas.width!==w||canvas.height!==h||W!==w||H!==h||old!==compact){
   canvas.width=w;canvas.height=h;W=w;H=h
   ctx.imageSmoothingEnabled=false
 }
 landscape(back,W,H,compact,cfg);brush($('.title-ink'),'青行燈','g',compact,14);dirty=true
}
let lastGlint=-1
// The second camera is a separate offline projection. Do not mirror weapons or hands.
const shots={light:[111,368,8],guardian:[210,262,1.08],crush:[210,332,.93],grip:[116,167,1.94],escape:[193,225,1.94],exit:[168,330,7.5],stun:[143,345,7.5]}
function actor(layer){
 const wrap=document.createElement('div'),im=new Image(),still=board(1,1)
 wrap.className='performer '+layer;im.alt='';wrap.setAttribute('aria-hidden','true')
 im.style.cssText='display:block;width:100%;height:auto'
 wrap.append(im,still);bay.append(wrap)
 let key='',frozen=false
 const freeze=()=>{
   if(!im.complete||!im.naturalWidth)return
   still.width=im.naturalWidth;still.height=im.naturalHeight
   still.getContext('2d').drawImage(im,0,0);frozen=true
 }
 im.onload=()=>{if(cfg.paused||!active)freeze();dirty=true}
 return (name,x,y,scale)=>{
  wrap.hidden=!name
  if(!name)return
  const file=name+(cfg.rot>.4?'-side':'')
  if(file!==key){
   key=file;frozen=false;wrap.dataset.clip=name
   im.src='assets/tales/0.1.2/'+key+'.gif'
  }
  const [px,py,r]=shots[name],z=scale/r
  if((cfg.paused||!active)&&!frozen)freeze()
  if(!cfg.paused&&active)frozen=false
  im.hidden=frozen;still.hidden=!frozen
  wrap.style.width=im.naturalWidth*z/W*100+'%'
  wrap.style.height=im.naturalHeight*z/H*100+'%'
  wrap.style.left=(x-px*z)/W*100+'%';wrap.style.top=(y-py*z)/H*100+'%'
 }
}
const spirit=actor('spirit'),lady=actor('lady')
function scene(){
 const c=ctx,t=clock,read=cfg.read,m=compact,n=cfg.scene
 const age=clock-sceneAt,dt=clock-act,kick=clock-impulse,when=clock-fx
 const lanternLit=cfg.lamp&&n===2
 const special=n===0&&dt>=0&&dt<3.35
 const gl=cfg.paused||!theme.gleam?14:Math.min(14,Math.floor((t+3.5)*10)%60)
 if(lastGlint!==gl){brush($('.title-ink'),'青行燈','g',compact,gl);lastGlint=gl}
 c.drawImage(back,0,0)
 const camW=read&&!m?W*.47:m?W*.85:W*.592
 const yaw=rot
 const humanX=(read?m?.364:.152:m?.415:.516)*W
 const humanY=H*(read&&m?.93:.87)
 let x=humanX,y=humanY,size=Math.min(H*.0181,camW*.0198)
 if(!read&&n===0){size=Math.min(H*.0168,camW*.0171);y=H*.876}
 if(read&&!m){size=Math.min(H*.015,camW*.0189);y=H*.79}
 if(read&&m){size=Math.min(H*.015,camW*.015);y=H*.827}
 if(n===1||n===2){x=(read?m?.34:.15:m?.399:.514)*W;size*=.87;y-=H*.05}
 if(n===3){x=(read?m?.41:.157:m?.378:.573)*W;size*=.84;y-=H*.195}
 const vCenter=read?(m?.673:.32):m?.687:.724
 const handX=(read?m?.67:.343:m?.75:.797)*W,handY=H*(read?.477:.456)
 const flareX=x+size*8,flareY=y-size*27
 if(n===0){
   const full=Math.min(H*.0031,W*(read?m?.00172:.00084:m?.00170:.001465)),tight=Math.min(H*.00214,camW*.00231)
   const zoom=special?clip(Math.min(dt*1.96,(3.35-dt)*1.64)):0
   const sc=(full*(1-zoom)+tight*zoom)
   const locX=vCenter*W-yaw*W*(read?.016:.026)
   const locY=H*(read?m?.64:.624:m?.602:.687)+zoom*H*.065
   glow(c,locX,locY-93*sc,sc*117,'#0ed5ea',.19)
   spirit(special?'crush':'guardian',locX,locY,sc)
   const level=34*sc
   glow(c,locX,locY-level*.75,53*sc,'#199eea',.24)
   for(let j=0;j<18;j++){
    const a=j*181.24,b=(t*.48+j*.073)%1
    const xx=locX+(sin(a)*44+cos(b*7+j)*5)*sc,yy=locY-(20*b-8)*sc
    if(j%4===0)glow(c,xx,yy,5*sc,'#1cbbe0',.57)
    box(c,xx,yy,1+sc,2+sc,'#83f7fbd6')
   }
  }
  if(n===1){
   const sc=Math.min(H*.00371,camW*.00384)
   const jolt=kick<.31?Math.exp(-kick*13)*sin(kick*49):0
   glow(c,handX,handY,sc*58,'#00bdf9',.44)
   spirit(cfg.tries<4?'grip':dt<.70?'escape':null,handX+sc*8*jolt,handY+6*jolt,sc)
  }
  if(n===2||n===3){
   spirit(null)
   for(let i=0;i<4;i++){
    const u=(.16+i*.217)*W
    if(Math.abs(u-x)>size*8)lantern(u,H*.699,H*.048,n===2||i===3,.38)
   }
  }
  if(n!==3)glow(c,flareX,flareY,8.2*size,'#19cee7',.36)
  lady(n===3?'exit':lanternLit?'stun':'light',x-yaw*W*.027,y,size)
  if(n===2){
    const lk=Math.min(H*.188,camW*.216)
    lantern(handX,H*.70,lk,lanternLit,.41+yaw*.46)
  }
  if(!goal.hidden){
   goal.style.left=(handX/W*100)+'%';goal.style.top=(n===1?.451:.548)*bay.clientHeight+'px'
  }
  if(n===1&&kick<.54){
   const r=seed(71+cfg.tries*41),dt=kick
   glow(c,handX,handY-H*.096,H*.17,'#65e4ff',.64*(1-dt/.54))
   for(let j=0;j<47;j++){
    const theta=r()*PI*2,d=dt*(35+r()*225),xx=handX+d*cos(theta),yy=handY-H*.096+d*sin(theta)+dt**2*92
    const z=Math.max(1,Math.floor((2+r()*6)*(1-dt/.55)))
    box(c,xx+1,yy+2,z,z,'#0684bd');box(c,xx,yy,z,z,r()>.2?'#96faff':'#fff9c1')
   }
  }
  if(special&&dt>1.45&&dt<1.99){
    glow(c,vCenter*W,H*.693,H*.32,'#5efeff',.62*(1-(dt-1.45)/.54))
  }
 const rnd=seed(85123)
 for(let i=0;i<theme.embers;i++){
  const s=rnd(),xx=((rnd()*W+t*(4+rnd()*6))%W),yy=H*(.89-((rnd()+t*(.018+rnd()*.018))%1)*.91)
  if(!m&&xx<W*.34&&yy>H*.14)continue
  if(s>.81){
   const ry=1+Math.round(sin(t*.8+i)*1.5+1.5)
   box(c,xx,yy,ry+1,3,'#ff7035bb');box(c,xx+ry,yy+2,3,1,'#dc361dbb')
  }else if(s>.54){
   glow(c,xx,yy,8,'#1696ee',.26)
   box(c,xx,yy,2,3,'#66eff5ce');box(c,xx+1,yy-2,1,2,'#a6ffff')
  }else box(c,xx,yy,1+s*2,2,'#ffce72b8')
 }
 if(n===3)for(let j=0;j<11;j++){
   const a=t*.58+j*2.39,xx=x+(cos(a)*.35+.05)*camW,yy=H*(.79-(t*.115+j*.71)% .58),wh=5+Math.abs(cos(a))*9
   if(Math.abs(xx-x)<size*6&&Math.abs(yy-y+size*26)<size*6)continue
   c.save();c.translate(xx,yy);c.rotate(a*.6);box(c,-wh/2,-6,wh,16,'#f8d48d');box(c,-wh*.25,-3,1,8,'#592132');box(c,0,-2,1,7,'#7c5341');box(c,-wh*.25,6,3,2,'#c63821');c.restore()
 }
 if(!cfg.paused&&!motion.matches&&when<.23&&when>=0){
  c.fillStyle='rgba(2,8,21,'+(.25*(1-when/.23))+')';c.fillRect(0,0,W,H)
 }
}
function loop(stamp){
 if(!root.hidden&&active&&!document.hidden&&(dirty||!cfg.paused)&&stamp-last>=40){
   if(!cfg.paused&&last)clock+=Math.min(.09,(stamp-last)*.001)
   last=stamp;rot+=cfg.paused?cfg.rot-rot:(cfg.rot-rot)*.28
   dirty=false;scene()
 }
 if(active)requestAnimationFrame(loop)
}
function remember(){
 const hash='#tale-'+anchors[cfg.scene]+(cfg.read?'-notes':'')
 if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{}
}
function change(i,notes=false){
 cfg.scene=i;cfg.read=notes;cfg.tries=0;cfg.lamp=false;act=-10;impulse=-10;sceneAt=clock;fx=clock
 info();fit()
}
function restore(){
 const match=location.hash.match(/^#tale-(summon|grip|lantern|loot)(-notes)?$/)
 root.hidden=!match
 document.getElementById('voyage').hidden=!!match
 if(match){
  change(anchors.indexOf(match[1]),!!match[2])
  if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})
 }
 else if(!location.hash)change(0)
}
function openBook(){
 cfg.read=!cfg.read
 if(root.getBoundingClientRect().top<-12)root.scrollIntoView({block:'start'})
 if(cfg.read){cfg.rot=0;rot=0}
 fx=clock;info();fit();remember()
}
function play(){
 const n=cfg.scene
 if(n===3){openBook();return}
 if(getDone()){cfg.lamp=false;cfg.tries=0;act=-15;sceneAt=clock}
 else{
  if(n===0&&cfg.paused)cfg.paused=false
  if(n===1){cfg.tries++;impulse=cfg.paused?-10:clock;sceneAt=clock-1.5}
  if(n===2)cfg.lamp=true
  act=clock-(cfg.paused?1.8:0)
 }
 info();remember()
 if(goal.hidden&&n!==0)$('.play').focus({preventScroll:true})
}
$('.play').addEventListener('click',play)
goal.addEventListener('click',play)
$('.turn').addEventListener('click',openBook)
buttons.forEach((b,i)=>b.addEventListener('click',()=>{change(i,cfg.read);remember();if(root.getBoundingClientRect().top<-18)root.scrollIntoView({block:'start'})}))
$('.angle').addEventListener('click',()=>{cfg.rot=cfg.rot?0:.87;info()})
$('.run').addEventListener('click',()=>{cfg.paused=!cfg.paused;info()})
let drag=null
bay.addEventListener('pointerdown',e=>{if(cfg.read)return;drag=e.clientX;bay.setPointerCapture(e.pointerId)})
bay.addEventListener('pointerup',e=>{
 if(drag!==null&&Math.abs(e.clientX-drag)>32){cfg.rot=cfg.rot?0:.87;info()}
 drag=null
})
bay.addEventListener('pointercancel',()=>{drag=null})
motion.addEventListener('change',()=>{cfg.paused=motion.matches;info()})
window.addEventListener('hashchange',restore)
restore()
new ResizeObserver(fit).observe(bay)
new IntersectionObserver(([entry])=>{
 if(active===entry.isIntersecting)return
 active=entry.isIntersecting;dirty=true
 if(active)requestAnimationFrame(loop)
 else if(!root.hidden)scene()
}).observe(bay)
requestAnimationFrame(loop)
})()
