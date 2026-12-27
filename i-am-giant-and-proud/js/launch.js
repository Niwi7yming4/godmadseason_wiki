(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const heights={"chicken_don":18,"basalt_colossus":20.6,"kunge":20,"creeper_reactor":14,"piglin_shogun":21,"sculk_titan":20,"amethyst_croc":16,"copper_scorpion":15,"chicken_warrior":19,"chicken_berserk":20,"chicken_doctor":19,"cthulhu":16.5,"steam_rat":19,"ophanim":21,"xingtian":20,"apartment":24}
const order=['iron','snow','villager','zombie','cow','sheep','chicken','bee','guardian','slime','spider','skeleton','xingtian','cthulhu','ophanim','steam_rat','apartment',...Object.keys(heights).slice(0,11)]
const unit=k=>D.frames[k]||D.monsters[k], pic=k=>'launch/units/'+k+'.webp'
const height=k=>heights[k]||unit(k).height,kind=k=>heights[k]?'monsters':'frames'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const short=k=>({ophanim:'座天使',steam_rat:'蒸氣巨鼠'}[k]||unit(k).n.split('・').pop())
const fieldLines={
 "iron": "扛住正面那一拳，再用雙臂把地面砸開。",
 "snow": "滑出敵人的拳路，再用冰柱封住退路。",
 "villager": "先用飛彈逼退敵人，貼近了就用抬價重拳。",
 "zombie": "用鐵鏟震地，趁敵人沒站穩再打出飛拳。",
 "cow": "把敵人拉到角前，再用重錘砸下去。",
 "sheep": "先用羊毛黏住對手，再架角衝鋒。",
 "chicken": "先標出集火目標，再讓雞群從空中撲下去。",
 "bee": "用蜂蜜拖慢對手，飛到上方俯衝。",
 "guardian": "在水裡停穩隱身，瞄準再打出雷射。",
 "slime": "用彈膠護甲接住一擊，再找機會反打。",
 "spider": "先噴網困住敵人，再貼上去注入毒液。",
 "skeleton": "遠處用狙擊，敵人貼臉就改用碎骨散射。",
 "xingtian": "舉盾就停火，等斧頭砸空再繞到側面。",
 "cthulhu": "兩束光會分開瞄準，躲過第一束就變向。",
 "ophanim": "先拆光環，三環全破就瞄準輪心。",
 "steam_rat": "鳴笛前打壓力表，手套卡住就打長臂。",
 "apartment": "吊臂分開拆，外牆分批掉，別站在樓腳。",
 "chicken_don": "看肩膀出拳，右拳蓄力就往旁邊閃。",
 "basalt_colossus": "先用冰雪急冷外殼，再用重擊敲碎岩甲。",
 "kunge": "看球不看假動作，抓準時機把球打回去。",
 "creeper_reactor": "先拆背鰭，等爐心洩壓再打正面。",
 "piglin_shogun": "地面冒出十字火線，就往斜角衝。",
 "sculk_titan": "先讓過胸口的音爆，再瞄準張開的肋骨。",
 "amethyst_croc": "拆線圈能少挨雷，也要留意新長出的背晶。",
 "copper_scorpion": "拆掉尾砲以後，還得躲牠的尾刺。",
 "chicken_warrior": "別在第一刀後回頭，第三刀才彈反。",
 "chicken_berserk": "看到引線冒火，先拉遠再打炸藥包。",
 "chicken_doctor": "避開機械爪，等蛋殼脫落再全力打。"
}
const tagline=k=>fieldLines[k]
let category='allStations',yard,dispose=()=>{},filmClose=()=>{},index=0,auto=!reduced.matches,paused=reduced.matches,rosterState={}
function stage(k){
 return Salvage.bay(k,unit(k).n)
}
function searchText(k){return (fieldNotes[k]?.moves.flat().join(' ')||'')+' '+(unit(k)?.bind||[]).map(([,id])=>D.skills[id].n).join(' ')}
window.yardSearch=searchText
function arrowKeys(el,fn){
 el.onkeydown=e=>{let d=({ArrowLeft:-1,ArrowRight:1,Home:-Infinity,End:Infinity})[e.key];if(d!==undefined){e.preventDefault();fn(d)}}
}
function drag(el,fn,free=false){
 let start,dx,moved,oldLeft
 el.onpointerdown=e=>{if(e.button!==0||e.target.closest('a')||free&&e.pointerType==='touch')return
  start=e.clientX;dx=0;moved=false;oldLeft=el.scrollLeft}
 el.onpointermove=e=>{if(start==null)return
  let dist=e.clientX-start
  if(!moved&&Math.abs(dist)>7){moved=true;el.setPointerCapture(e.pointerId)}
  if(moved&&free)el.scrollLeft-=dist-dx
  dx=dist}
 el.onpointerup=()=>{start=null;if(moved&&Math.abs(dx)>30)fn(free?Math.round((el.scrollLeft-oldLeft)/el.querySelector('button:not([hidden])').offsetWidth):dx<0?1:-1)}
 el.onpointercancel=()=>{start=null;moved=false}
 el.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();e.preventDefault();moved=false}},true)
}
function home(){
 const groups={allStations:[0,28],mechas:[0,12],beasts:[12,28]}
 let [start,end]=groups[category]
 const upcoming=new Image();upcoming.fetchPriority='low'
 out.innerHTML='<section class="runway" aria-label="出擊坪"><div id="platform"></div><div class="route"><div class="railbar"><div><button id="allStations">全部</button><button id="mechas">機甲 <b>12</b></button><button id="beasts">巨獸 <b>16</b></button></div><span id="station"></span><div><button aria-label="上一站" id="prior">←</button><button id="rotate"></button><button aria-label="下一站" id="next">→</button></div></div><div id="rail" role="group" aria-label="出擊路線，左右鍵切換">'+order.map(k=>'<button><img draggable="false" alt="" src="'+pic(k)+'">'+short(k)+'</button>').join('')+'</div></div></section>'+
 '<div class="below"><section class="first"><img src="'+pic('iron_mecha_core')+'" alt="鐵巨人守衛核心"><div><h2>怎麼上機？</h2><p>先合成核心，再找空地組裝。跟著鐵巨人走一遍。</p></div><a class="go" href="#start">開始上機導覽 <b>→</b></a></section>'+
 '<section class="bulletin"><div><h2>0.3.1 新內容</h2><p>四隻新巨獸登場。先認動作，再挑反擊時機。</p><div class="fresh">'+['xingtian','ophanim','steam_rat','apartment'].map(k=>'<a href="#monsters/'+k+'"><img loading="lazy" alt="" src="'+pic(k)+'">'+short(k)+'</a>').join('')+'</div><p>'+link('monsters','cthulhu','克蘇魯的 12 招')+'　看懂光束、漩渦和海嘯，找出破綻。</p><p>工程拖車和拼裝骨架變大了。機甲對戰預設取消每秒共用傷害上限，單次實扣不到生命上限的 1% 也不會打斷出招。</p><a href="versions.html">查看版本更新 →</a>　<a href="archive-0.3.1.html">實機展示 →</a></div>'+
 '<div id="download" tabindex="-1"><h2>下載與版本</h2><p>Minecraft 1.20.1<br>Forge 47.4.10 以上 · Java 17</p><p>先備份世界，再確認伺服器與玩家裝的是同一版。</p><a class="go" href="https://www.curseforge.com/minecraft/mc-mods/i-am-giant-and-proud">前往 CurseForge 下載 ↗</a><p><a href="versions.html#publish">核對 0.3.1 檔案 →</a>　<a href="archive.html">歷代版本 →</a></p></div></section></div>'
 $('.below').append($('.first'))
 const btn=all('#rail button'),rail=by('rail'),plat=by('platform')
 let timer,onscreen=true,hover=false
 function cycle(){
  clearInterval(timer);by('rotate').textContent=auto?'Ⅱ 暫停':'▶ 輪播'
  yard?.play(auto);plat.classList.toggle('still',!auto)
  if(auto&&onscreen&&!document.hidden)timer=setInterval(()=>{if(!hover&&!plat.matches(':focus-within')&&!rail.matches(':focus-within'))show(index+1,false)},10000)
 }
 function show(n,manual=true,focus=false){
  if(manual)auto=false
  const count=end-start
  index=start+((n-start)%count+count)%count
  let point=index,k=order[point],r=unit(k),monster=!!heights[k],title=r.n.split('・')
  if(title.length===1&&r.n.length>5)title=[r.n.slice(0,-3),r.n.slice(-3)]
  yard?.close()
  plat.innerHTML=stage(k)+'<div class="brief"><div class="serial">'+(Salvage.sets[k]?Salvage.sets[k]+'　／　':'')+(monster?'巨獸':'機甲')+'　'+fmt(monster?point-11:point+1)+'　 /　高 '+height(k)+' 格</div><h1 style="--length:'+r.n.length+'">'+title.join('<br>')+'</h1><p>'+tagline(k)+'</p><a class="go" href="#'+kind(k)+'/'+k+'">'+(monster?'查看作戰攻略':'查看機甲檔案')+' <b>→</b></a></div>'
  yard=openYard($('.bay'),point,height(k))
  upcoming.src=Salvage.still(order[index+1===end?start:index+1])
  by('station').textContent=fmt(index-start+1)+' / '+count
  Object.keys(groups).forEach(id=>by(id).setAttribute('aria-pressed',category===id))
  btn.forEach((b,i)=>{b.hidden=i<start||i>=end;b.tabIndex=i===index?0:-1;b.setAttribute('aria-pressed',i===index)})
  let b=btn[index]
  if(focus)b.focus({preventScroll:true})
  rail.scrollTo({left:b.offsetLeft+b.clientWidth/2-rail.clientWidth/2,behavior:manual&&!reduced.matches?'smooth':'instant'})
  cycle()
 }
 const advance=d=>show(index+d)
 function key(e){if(e.target===document.body&&['ArrowLeft','ArrowRight'].includes(e.key)&&onscreen){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),true,true)}}
 document.addEventListener('keydown',key)
 for(const id of Object.keys(groups))by(id).onclick=()=>{
  category=id
  ;[start,end]=groups[id]
  show(start)
 }
 by('prior').onclick=()=>advance(-1);by('next').onclick=()=>advance(1)
 by('rotate').onclick=()=>{auto=!auto;cycle()}
 btn.forEach((b,i)=>b.onclick=()=>show(i))
 arrowKeys($('.runway'),d=>show(isFinite(d)?index+d:d>0?end-1:start,true,true))
 drag(plat,advance);drag(rail,advance,true)
 rail.addEventListener('pointerdown',()=>{auto=false;cycle()})
 plat.onmouseover=e=>{hover=!!e.target.closest('a')};plat.onmouseleave=()=>hover=false
 show(index,false)
 const obs=new IntersectionObserver(([e])=>{onscreen=e.isIntersecting;cycle()})
 obs.observe(plat);document.addEventListener('visibilitychange',cycle)
 dispose=()=>{obs.disconnect();document.removeEventListener('keydown',key);clearInterval(timer);document.removeEventListener('visibilitychange',cycle)}
}
// Only attach a video source while visible or on a playback request.
function film(id,title,extra=''){
 const path=(id?.endsWith('-TP')?'launch/controls/':id?.includes('-')?'launch/duels/':'launch/motion/')+id
 return '<div class="screen">'+(['furnace_overdrive','iron_fist_combo','rose_reactor_pulse'].includes(id)?'<span class="poses">動作分解</span>':'')+(id?'<video muted playsinline loop preload="none" poster="'+path+'.webp" data-file="'+path+'.webm" aria-label="'+esc(title)+'"></video>':extra)+'<div class="remotes"><button id="pause"></button><button id="replay">↻ 重播</button></div></div>'
}
function playFilm(){
 filmClose()
 paused=reduced.matches
 const pane=$('.screen'),vid=pane.querySelector('video'),toggle=by('pause')
 let visible=false,dead=false
 function update(){
  if(dead)return
  const run=visible&&!paused&&!document.hidden
  toggle.textContent=paused?'▶ 播放':'Ⅱ 暫停'
  pane.classList.toggle('still',!run)
  if(!vid)return
  if(run){if(!vid.src)vid.src=vid.dataset.file;vid.muted=true
   vid.play().catch(e=>{if(!dead&&e.name!=='AbortError'){paused=true;update()}})}
  else vid.pause()
 }
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.1;update()},{threshold:.1})
 observer.observe(vid||pane);document.addEventListener('visibilitychange',update)
 toggle.onclick=()=>{paused=!paused;pane.classList.add('requested');update()}
 by('replay').onclick=()=>{paused=false;visible=true;if(vid)vid.currentTime=0
  else {pane.classList.add('requested');pane.getAnimations({subtree:true}).forEach(a=>a.currentTime=0)}
  update()}
 update()
 filmClose=()=>{dead=true;observer.disconnect();document.removeEventListener('visibilitychange',update);vid?.pause()}
}
function tutorial(){
 const steps=[
  ['合成核心','照圖擺好材料，在工作台合成鐵巨人守衛核心。','','recipes/iron_mecha_core','查看配方'],
  ['組裝機甲','拿著核心，對空地的方塊頂面按右鍵，等機甲組裝完成。','guide_arrival','frames/iron','認識守衛機'],
  ['坐進駕駛艙','走到機甲旁，空手對著機甲按右鍵上機。','yard_on','start?manual=1','完整駕駛手冊'],
  ['打出第一招','左鍵普攻，按數字鍵 1 選鐵砧粉碎拳，再按右鍵出招。','yard_hit','frames/iron','試其他招式'],
  ['安全下機','停穩後留出機身後方的空間，按 Shift 下機。','yard_off','start?manual=1','完整駕駛手冊'],
  ['挑戰刑天','在非和平難度用干戚銅印右鍵點空地頂面，回到機甲上，等刑天舉斧轉定就往側後衝。','xingtian-cleave','recipes/xingtian_call','合成干戚銅印']
 ]
 let at=0
 out.innerHTML='<section class="training"><div class="headrow"><h1>怎麼上機？</h1><a href="#frames/iron">略過導覽 →</a></div><div class="lesson"><div id="lesson"></div><div class="syllabus"><h2>上機導覽</h2>'+steps.map(([name],i)=>'<button><b>'+fmt(i+1)+'</b>'+name+'</button>').join('')+'<a href="#start?manual=1">完整駕駛手冊 →</a></div></div><div class="practice"><img alt="" src="'+pic('xingtian')+'"><div><h2>下一站，刑天</h2><p>認清舉盾和舉斧的差別，再去空地叫他出來。</p><a href="#monsters/xingtian">看六招怎麼躲 →</a></div></div></section>'
 const core=D.recipes.iron_mecha_core,diagram=Salvage.craft(core)
 const buttons=all('.syllabus button')
 function step(i,focus){
  at=i
  let [name,line,id,url,desc]=steps[i]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  by('lesson').innerHTML=film(id,name,diagram)+'<div class="instruction" aria-live="polite"><h2><b>'+fmt(i+1)+'</b>'+name+'</h2><p>'+line+'</p></div><div class="transport"><button id="back" '+(!i?'disabled':'')+'>← 上一步</button><a href="#'+url+'">'+desc+'</a>'+(i<5?'<button class="go" id="forward">下一步 →</button>':'<a class="go" id="forward" href="#monsters/xingtian">看攻略 →</a>')+'</div>'
  by('back').onclick=()=>step(i-1,i===1?'forward':'back')
  if(i<5)by('forward').onclick=()=>step(i+1,'forward')
  playFilm()
  if(focus){by(focus).focus({preventScroll:true});if(by('lesson').getBoundingClientRect().top<60)by('lesson').scrollIntoView()}
 }
 buttons.forEach((b,i)=>b.onclick=()=>{step(i);if(innerWidth<800||by('lesson').getBoundingClientRect().top<60)by('lesson').scrollIntoView()})
 arrowKeys($('.lesson'),d=>step(Math.max(0,Math.min(5,at+d)),'forward'))
 step(0)
}
// A skill can be selected by its hotbar number, by the basic selector, or automatically.
function moveKey(k,i){
 const [key,id]=D.frames[k].bind[i]
 if(key==='普攻'&&D.frames[k].bind.filter(([p])=>p===key).length>1)return '普攻'+(i-8)
 return key
}
function pilot(k,i){
 const [key,id]=D.frames[k].bind[i]
 const triggers={cooling_mist:'熱量達 80 或過熱時自動觸發，冷卻 600 刻',decay_aura:'夜間自動啟動',aquatic_camouflage:'在水中靜止 40 刻後自動啟動'}
 return ({被動:triggers[id],普攻:'左鍵'+moveKey(k,i),蓄力:'按住左鍵至少 10 刻再放開',近身:'前方 6 格內有敵人時按左鍵',空中:'離水騰空，朝斜下方超過 45° 按左鍵',衝刺:'推進加速時按左鍵'})[key]||'按 '+key+' 選招，再按右鍵'
}
function capture(k,id,name){
 if(k==='iron')return film(id,name)
 if(skillGuide[id][2])return film(id+'-TP',name)
 return '<div class="screen photos"><img src="launch/controls/'+id+'-TP.webp" alt="'+name+'第三人稱實機畫面"><div class="remotes"><button id="TP" aria-pressed="true">第三人稱</button><button id="FP" aria-pressed="false">第一人稱</button></div></div>'
}
function trial(k,i){
 const moves=D.frames[k].bind,[key,id]=moves[i],s=D.skills[id]
 const [open,follow,cancel]=routes031[k],linked=i===open
 const [commit,summary]=skillGuide[id],next=linked?follow:open
 const cost=key==='被動'?'自動觸發':s.gain?'回復 '+s.gain:'耗能 '+s.energy
 const prompt=linked?'裝上 W 槽部件或啟動催化，看到接招提示就按'+(follow>=9?'左鍵':'第 '+(follow+1)+' 格')+'。':key==='普攻'&&moves.filter(([b])=>b===key).length>1?'連按左鍵接下一段，收招後停超過 20 刻會回到第一段。':s.parts.length?'需要'+s.parts.join('、')+'能運作。':''
 return capture(k,id,s.n)+'<div class="notes" aria-live="polite"><h3>'+s.n+'</h3><p class="cost">'+pilot(k,i)+'</p><p>'+summary.replace(/[。！]$/,'').replace(/：/g,'，')+'。</p><div class="clock"><span>'+cost+'</span><span>'+s.ticks+' 刻</span></div><div class="ticktrack" aria-hidden="true" style="--commit:'+100*commit/s.ticks+'%;--link:'+(linked?100*cancel/s.ticks:100)+'%"></div><div class="legend">第 '+commit+' 刻出招'+(linked?'　／　第 '+cancel+' 刻可接招':'')+'</div><p>'+prompt+'</p><button id="chain">'+(linked?'試接 ':'練起手式 ')+D.skills[moves[next][1]].n+' →</button></div>'
}
function actionPanel(k){
 const monster=!!heights[k],r=unit(k)
 let moves=monster?fieldNotes[k].moves:r.bind
 let selected=0
 const buttons=all('.choices button')
 function choose(i,focus=false){
  selected=i
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  let view
  if(monster){
   let [id,name,tier,cue,look,dodge,counter]=moves[i]
   view=film(id,name)+'<div class="notes" aria-live="polite"><h3><em class="rank r'+tier+'">'+tier+'</em>'+name+'</h3><dl><dt>看招</dt><dd>'+look+'</dd><dt>閃躲</dt><dd>'+dodge+'</dd><dt>反擊</dt><dd>'+counter+'</dd></dl></div>'
  }else view=trial(k,i)
  by('demo').innerHTML=view
  if(!monster){
   const [open,follow]=routes031[k]
   by('chain').onclick=()=>choose(i===open?follow:open,true)
   if(by('TP'))for(let side of ['TP','FP'])by(side).onclick=()=>{
    let id=moves[i][1],img=$('.photos img')
    img.src='launch/controls/'+id+'-'+side+'.webp'
    img.alt=D.skills[id].n+by(side).textContent+'實機畫面'
    for(let b of all('.photos button'))b.setAttribute('aria-pressed',b===by(side))
   }
   by('skillLink').innerHTML=link('skills',moves[i][1],'看招式數值與雙視角 →')
  }
  if(by('pause'))playFilm();else filmClose()
  if(focus){buttons[i].focus({preventScroll:true});if(innerWidth<760)by('demo').scrollIntoView({block:'start'})}
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
  choose(i)
  if(innerWidth<760&&by('demo').getBoundingClientRect().bottom>innerHeight)by('demo').scrollIntoView({block:'start'})
 })
 arrowKeys($('.choices'),d=>choose(isFinite(d)?(selected+d+moves.length)%moves.length:d>0?moves.length-1:0,true))
 choose(monster?0:routes031[k][0])
}
function controls(k){
 const monster=!!heights[k],moves=monster?fieldNotes[k].moves:unit(k).bind
 return '<section class="simulator"><div class="headrow"><h2>'+(monster?'你看到什麼動作？':'試一招')+'</h2><span>'+(monster?moves.length+' 招':'選招後看效果，再試接下一招')+'</span></div><div class="choices '+(monster?'signs':'keys')+'">'+moves.map((m,i)=>monster?'<button><em class="rank r'+m[2]+'">'+m[2]+'</em>'+m[3]+'</button>':'<button><b>'+moveKey(k,i)+'</b>'+D.skills[m[1]].n+'</button>').join('')+'</div><div id="demo"></div>'+(monster?'':'<div id="skillLink"></div>')+'</section>'
}
function monsterText(k){
 const f=fieldNotes[k],r=unit(k),phases=f.phases
 let body=controls(k)
 body+='<h2>戰鬥階段</h2><div class="timeline">'+phases.map((text,i)=>'<div><b>'+(['高於 66%','超過 33% 至 66%','33% 以下'][i])+'</b><span>'+esc(text)+'</span></div>').join('')+'</div>'
 body+='<h2>弱點在哪裡？</h2>'+f.weak.map(s=>'<p>'+s+'</p>').join('')
 body+='<h2>'+(r.call?'怎麼召喚？':'去哪裡找？')+'</h2><p>'+esc(f.where)+'</p>'
 if(r.call)body+='<a class="kitLink" href="#recipes/'+r.call+'">'+(k==='xingtian'?'<img alt="" src="'+pic('xingtian_call')+'">':'')+'製作'+D.recipes[r.call].n+' →</a>'
 return body+'<h2>掉落與製作</h2>'+table(['物品','數量','可用配方'],f.loot.map(([id,n,num])=>[esc(n),num,list('recipes',(_,m)=>Object.values(m.keys).some(x=>x[0]===id))||'—']))
}
function filePage(c,key,q){
 const monster=c==='monsters',keys=order.filter(k=>kind(k)===c),name=monster?'巨獸':'機甲'
 const category=k=>monster?(k==='cthulhu'?'野外':order.indexOf(k)<17?'新巨獸':'召喚'):(height(k)>=20?'20 格以上':'低於 20 格')
 const categories=monster?['全部','新巨獸','召喚','野外']:['全部','20 格以上','低於 20 格']
 let state=rosterState
 if(state.c!==c||!key)state=rosterState={c,term:q.get('q')||'',category:categories.includes(q.get('g'))?q.get('g'):'全部',top:0}
 function matches(k){
  const r=unit(k),text=[k,r.n,r.en,r.info,searchText(k),D.recipes[r.call]?.n,JSON.stringify(r.loot)].join(' ').toLowerCase()
  return (state.category==='全部'||category(k)===state.category||state.category==='召喚'&&r.call)&&text.includes(state.term.trim().toLowerCase())
 }
 const k=keys.includes(key)?key:keys.find(matches)||keys[0],r=unit(k)
 if(key&&!matches(k)){state.category='全部';state.term=''}
 document.title=r.n+' · '+name+'圖鑑 · 我是巨人我驕傲'
 const back=['xingtian','cthulhu','steam_rat','apartment','ophanim'].includes(k)?pic(k+'-rear'):plates[k+'-rear']
 const number=keys.indexOf(k)+1
 out.innerHTML='<div class="filebook"><aside class="roster"><button id="listToggle" aria-expanded="false" aria-controls="directory">'+name+'名冊　'+fmt(number)+' / '+keys.length+'<span>換一'+(monster?'隻':'台')+'　⌄</span></button><div id="directory"><h2>'+name+'名冊 <b>'+keys.length+'</b></h2><input id="rosterFind" type="search" placeholder="搜尋'+name+'、招式" aria-label="搜尋'+name+'、招式"><div class="cats">'+categories.map(x=>'<button>'+x+'</button>').join('')+'</div><div id="members">'+keys.map(id=>'<a href="#'+c+'/'+id+'" data-key="'+id+'" '+(id===k?'aria-current="page"':'')+'><img alt="" src="'+pic(id)+'"><span>'+unit(id).n+'<small>'+height(id)+' 格　·　'+(monster?(unit(id).call?D.recipes[unit(id).call].n:'自然生成'):'生命 '+unit(id).hp)+'</small></span></a>').join('')+'<p hidden>沒有符合的條目，請換個關鍵字。</p></div></div></aside>'+
 '<article class="file"><div class="fileHead">'+stage(k)+'<div class="identity"><div class="serial">'+name+'圖鑑　/　'+fmt(number)+'</div><h1 tabindex="-1">'+r.n+'</h1><div class="readout"><span>高 '+height(k)+' 格</span><span>生命 '+ (monster?fieldNotes[k].hp:r.hp)+'</span><span>'+(monster?'韌性 '+fieldNotes[k].poise:'能量 '+r.energy)+'</span></div></div>'+(back?'<button id="reverse">看背面</button>':'')+'</div>'+
 '<div class="paper">'+(monster?monsterText(k):(controls(k))+'<h2>機體資料</h2>'+frame(k,r,false))+
 '<div class="endlinks"><a href="#'+c+'/'+keys[number%keys.length]+'">下一'+(monster?'隻':'台')+'　'+unit(keys[number%keys.length]).n+' →</a>'+(DATA[prior][c]?.[k]?'<a href="?v=0.3.0#'+c+'/'+k+'">查看 0.3.0</a>':'')+'<button id="toTop">回頂端 ↑</button></div></div></article></div>'
 yard=openYard($('.bay'),order.indexOf(k),height(k),true)
 if(back)by('reverse').onclick=()=>{
  const img=$('.fileHead .giant'),bay=$('.bay'),set=bay.classList.contains('panorama'),show=set?img.hidden:img.getAttribute('src')===pic(k)
  if(set){img.hidden=!show;bay.classList.toggle('reverse',show)}
  img.src=show?back:pic(k);img.alt=r.n+(show?'背面':'正面');by('reverse').textContent=show?'看正面':'看背面'
 }
 if(!monster){fit(r);decoratePage()}
 actionPanel(k)
 const input=by('rosterFind'),members=by('members'),toggle=by('listToggle')
 function filter(){
  let n=0
  for(let a of all('#members a')){a.hidden=!matches(a.dataset.key);if(!a.hidden)n++}
  $('#members p').hidden=!!n
  all('.cats button').forEach(b=>b.setAttribute('aria-pressed',state.category===b.textContent))
 }
 function expand(open){toggle.setAttribute('aria-expanded',open);by('directory').classList.toggle('expanded',open);if(open)members.scrollTop=$('#members [aria-current]').offsetTop-80}
 input.value=state.term
 input.oninput=()=>{state.term=input.value;filter()}
 all('.cats button').forEach(b=>b.onclick=()=>{state.category=b.textContent;filter()})
 toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true')
 members.onclick=e=>{let a=e.target.closest('a');if(!a)return
  state.top=members.scrollTop;window.focusEntry=true;expand(false)
  if(a.hash===location.hash){window.scrollTo(0,0);$('.identity h1').focus({preventScroll:true})}}
 by('directory').onkeydown=e=>{if(e.key==='Escape'){expand(false);toggle.focus()}}
 filter();members.scrollTop=state.top
 const item=$('#members [aria-current]')
 if(key&&window.focusEntry){$('.identity h1').focus({preventScroll:true});window.focusEntry=false}
 if(item.offsetTop<members.scrollTop||item.offsetTop+item.offsetHeight>members.scrollTop+members.clientHeight)members.scrollTop=item.offsetTop-80
 by('toTop').onclick=()=>{window.scrollTo(0,0);$('.identity h1').focus({preventScroll:true})}
}
window.launchPage=(c,k)=>{
 document.body.classList.add('wiki031')
 dispose();filmClose();yard?.close();dispose=filmClose=()=>{};yard=null
 const q=new URLSearchParams(location.hash.split('?')[1])
 const own=c==='home'||c==='start'&&!q.has('chapter')&&!q.has('manual')||['frames','monsters'].includes(c)
 document.body.classList.toggle('launch',own)
 document.body.classList.toggle('waste',own)
 if(!own){
  $('.skip').onclick=e=>{e.preventDefault();by('main').tabIndex=-1;by('main').focus();window.scrollTo(0,0)}
  if(window.restoreMast){$('.brand').innerHTML=window.restoreMast.logo;$('.topline nav').innerHTML=window.restoreMast.nav;window.restoreMast=null}
  return false
 }
 if(!$('.mast .badge')||!window.restoreMast){
  const brand=$('.brand'),nav=$('.topline nav')
  window.restoreMast={logo:brand.innerHTML,nav:nav.innerHTML}
  $('.brand').innerHTML='<span class="badge">巨</span><span>我是巨人我驕傲<small>機甲百科　0.3.1</small></span>'
  $('.topline nav').innerHTML=[['home','出擊坪'],['start','怎麼上機'],['frames','機甲'],['monsters','巨獸'],['recipes','合成表']].map(([id,n])=>'<a href="#'+id+'">'+n+'</a>').join('')+'<a href="#home?download">下載</a>'
 }
 for(const a of all('.topline nav a'))if(a.hash===(c==='home'&&q.has('download')?'#home?download':'#'+c))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 by('main').className='hangar';by('nav').innerHTML=''
 $('.skip').onclick=e=>{e.preventDefault();const main=by('main');main.tabIndex=-1;main.focus();window.scrollTo(0,0)}
 if(c==='home')home()
 else if(c==='start')tutorial()
 else filePage(c,k,q)
 Salvage.decorate();window.finishLayout();window.scrollTo(0,0)
 if(c==='home'&&q.has('download'))requestAnimationFrame(()=>{by('download')?.focus();by('download')?.scrollIntoView()})
 return true
}
reduced.addEventListener('change',e=>{if(e.matches){
 if(auto&&by('rotate'))by('rotate').click()
 if(!paused&&by('pause'))by('pause').click()
 auto=false;paused=true
}else if(paused&&by('pause'))by('pause').click()})
})()
