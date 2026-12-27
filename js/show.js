/* Both readings of each play share a cue and page number. */
(()=>{
"use strict";
const dir="assets/tales/0.1.2/",cards=dir+"kamishibai/",number="一二三四五六七八";
const troupe=window.GmsTales;
const prop=(type,x,y,w)=>'<img class="prop '+type+'" alt="" draggable="false" src="'+GmsCaption.prop(type==="torch"?"lamp":"letter")+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+(w*1.32)+'%">';
// Actors face one another in their own offline captures. The fox and bird are directional paper puppets.
function actors(i,beat,moon){
 const guest=(id,x,h,cls="",base=22)=>'<span class="player-cut '+cls+'" style="--x:'+x+'%;--h:'+h+'%;--base:'+base+'%"><img alt="" draggable="false" src="'+dir+'play/'+id+'.gif?v=5"></span>';
 const fox=(motion,x,h,side="",base=20)=>'<span class="player-cut fox-cut '+side+'" style="--x:'+x+'%;--h:'+h+'%;--base:'+base+'%"><img alt="" draggable="false" src="'+dir+'familiar/paper_fox_'+motion+'.gif"></span>';
 if(moon)return GmsMoon.cast(guest,i,beat);
 switch(i){
 case 0:return guest(beat?"offer":"lamp",40,54,"on-seat")+fox(beat?"emote":"idle",61,30)+prop("missive",beat?56.5:46,beat?68:58,6);
 case 1:return guest(beat?"hat":"rain",42,64)+fox(beat?"sleep":"idle",beat?52:62,28,beat?"hide-in":"")+prop("missive",beat?48:57,beat?73:68,5.4);
 case 2:return fox("idle",39,28,"backward")+guest(beat?"letter":"bridge",beat?55:65,54,beat?"crossing":"")+prop("torch",beat?29:48,62,4);
 case 3:return fox(beat?"emote":"idle",39,28,"backward")+guest(beat?"snow":"letter",58,58)+prop("missive",beat?53:44,beat?47:68,5.5);
 case 4:return guest(beat?"snow":"echo",54,59);
 case 5:return guest(beat?"lead":"rain",beat?37:46,51,beat?"leading":"",21)+guest("follow",beat?55:64,58,beat?"following":"",25);
 case 6:return guest(beat?"goodbye":"bird",41,56)+fox("idle",63,24)+
   (beat?'<span class="take-wing"><img alt="" src="'+dir+'familiar/crane_fly.gif"></span>':prop("missive",49,50,7));
 case 7:return guest(beat?"ring":"rain",35,57,"",21)+guest("answer",62,53,"on-seat",23)+fox("sleep",48,20,"",15);
 }
}
function install(root,kit){
 let story="moon",rows=troupe[story].rows;
 const {artwork,binder,animate,quiet,ease}=kit;
 const q=s=>root.querySelector(s),tags=document.createElement("nav");
 tags.className="play-modes";tags.setAttribute("aria-label","展演方式");
 const modes=["theatre","popup","kamishibai"];
 const labels=["人物誌","立體書演出","紙芝居"];
 for(const [i,key] of modes.entries()){
  const t=document.createElement("button");t.type="button";t.textContent=labels[i];t.dataset.mode=key;
  t.onclick=()=>choose(key);tags.append(t);
 }
 q(".theatre-heading h2").after(tags);
 const play=document.createElement("section");
 play.className="snow-show";play.hidden=true;
 play.innerHTML=`<header class="show-banner">
    <nav aria-label="選戲" class="repertoire"></nav>
    <div class="run-tools">
     <button type="button" class="foley" aria-pressed="false" title="紙張、木門與鈴聲">音效 關</button>
     <button type="button" class="door-key">闔上木門</button>
     <button type="button" class="show-auto" aria-pressed="false">連續演出</button>
    </div>
  </header>
  <div class="scenery">
   <div class="kabuki" hidden>
    <div class="shiba-frame">
     <img alt="" class="case-model" draggable="false">
     <button class="art-stack" type="button" aria-label="向右抽出畫卡">
      <img draggable="false" class="k-rear" alt="">
      <span class="picture-card"><img draggable="false" class="k-front" alt=""><span class="fx-dust"></span></span>
     </button>
     <button type="button" class="gate-open" hidden>拉開木門</button>
    </div>
   </div>
   <div class="enact" hidden></div>
   <button type="button" class="scene-back" aria-label="上一幕"><img draggable="false" alt="" src="assets/tales/0.1.2/playhouse/cue-arrow.gif"></button>
   <button type="button" class="scene-ahead" aria-label="下一幕"><img draggable="false" alt="" src="assets/tales/0.1.2/playhouse/cue-arrow.gif"></button>
  </div>
  <div class="story-script">
    <canvas class="lacquer" aria-hidden="true"></canvas>
    <div class="cameo" aria-hidden="true"><div><img draggable="false" alt=""></div></div>
    <div class="speaking" aria-live="polite" aria-atomic="true">
     <div class="act-title"><span class="seal-name" aria-hidden="true"></span><b></b><strong class="book-sr"></strong><i aria-hidden="true"></i></div>
     <p></p>
    </div>
    <div class="scene-tools">
     <button class="beat" type="button"><img draggable="false" alt=""><span></span></button>
     <button class="proceed" type="button"></button>
    </div>
  </div>
  <nav class="scene-nav" aria-label="分幕"></nav>
  <footer class="credits" hidden></footer>`;
 root.append(play);
 const $=s=>play.querySelector(s);

 const kan=$(".kabuki"),live=$(".enact"),deck=$(".art-stack"),line=$(".speaking");
 const auto=$(".show-auto"),fold=$(".door-key"),open=$(".gate-open"),beat=$(".beat"),next=$(".proceed");
 const front=$(".k-front"),back=$(".k-rear"),paper=$(".picture-card");
 const nav=$(".scene-nav");
 let mode="theatre",i=0,spoken=false,playing=false,moving=false,shut=false,generated=false,turn,stage;
 let drag=null,skip=0,alarm=0,flight=0,visible=false,epoch=0,repeat=0,moment=0;
 // Preserve continuity across the two readings of the same scene.
 const card=index=>cards+story+"-"+(index+1)+".gif?v=stage4";
 const album=$(".repertoire"),credits=$(".credits");
 let mounted="",cut=0,settle=0;
 for(const [key,tale] of Object.entries(troupe)){
   const tab=document.createElement("button");
   tab.type="button";tab.dataset.story=key;
   tab.innerHTML='<small>'+tale.kind+'</small><span>'+tale.name+'</span>';
   GmsArt.title(tab.querySelector("span"));
   tab.onclick=()=>{if(key!==story)choose(mode,0,true,key)};
   album.append(tab);
 }
 const decorateCaption=GmsCaption.mount(play);

 function book(){
   if(mounted===story)return;
   mounted=story;
   const tale=troupe[story];
   rows=tale.rows;
   play.dataset.story=story;
   play.setAttribute("aria-label",tale.kind+"，"+tale.name);
   for(const tab of album.children)tab.setAttribute("aria-pressed",String(tab.dataset.story===story));
   nav.replaceChildren();nav.setAttribute("aria-label",tale.name+"分幕");
   credits.replaceChildren();
   for(const [id,name] of tale.credits){
     const a=document.createElement("a");a.href="entities.html#"+id;a.textContent=name;credits.append(a);
   }
   if(tale.source){
     const a=document.createElement("a");
     a.href=tale.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent="《竹取物語》原典 ↗";
     credits.append(a);
   }
   for(const [j,r] of rows.entries()){
     const b=document.createElement("button");b.type="button";
     b.innerHTML='<img draggable="false" alt=""><span>'+r.name+'</span>';
     b.firstElementChild.src=GmsCaption.prop(r.item);
     b.dataset.number=number[j];b.title=r.name;b.setAttribute("aria-label","第"+number[j]+"幕，"+r.name);
     b.onclick=()=>jump(j);nav.append(b);
   }
 }
 // Local sound effects only, switched on for this visit by the reader.
 const sound=$(".foley");
 let audio,output;
 function enable(on){
  sound.setAttribute("aria-pressed",String(on));
  sound.textContent=on?"音效 開":"音效 關";
  if(output)output.gain.setTargetAtTime(on ? .57 : 0,audio.currentTime,.018);
 }
 function effect(what,offset=0){
  if(!audio||audio.state!=="running"||sound.getAttribute("aria-pressed")!=="true"||document.hidden)return;
  const time=audio.currentTime+offset,ring=what==="bell";
  // A strike excites inharmonic modes of a small metal shell, with a short clapper transient.
  if(ring||what==="door"){
    const strike=ring?899:161,hardness=.94+Math.random()*.08;
    const modes=ring?[[1,.063,1.35],[1.007,.03,1.2],[2.38,.032,.78],[3.94,.011,.38],[5.97,.007,.15]]:[[1,.05,.19],[1.54,.03,.14],[2.69,.017,.07]];
    for(const [ratio,a,d] of modes){
      const src=audio.createOscillator(),env=audio.createGain();
      src.frequency.value=strike*ratio;
      env.gain.setValueAtTime(.00001,time);
      env.gain.linearRampToValueAtTime(a*hardness,time+.004);
      env.gain.exponentialRampToValueAtTime(.00001,time+d);
      src.connect(env).connect(output);src.start(time);src.stop(time+d+.01);
    }
  }
  const paper=what==="paper",duration=paper ? .34 : ring ? .024 : .068;
  const buf=audio.createBuffer(1,Math.ceil(duration*audio.sampleRate),audio.sampleRate);
  const arr=buf.getChannelData(0);
  let f=0;
  for(let k=0;k<arr.length;k++){
    const t=k/arr.length;
    const v=paper?Math.sin(Math.PI*t)**2*(.48+.35*Math.sin(t*24)+.15*Math.sin(t*71))*.076:(1-t)**5*.09;
    f=f*.45+Math.random()-.5;arr[k]=v*f;
  }
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter();
  src.buffer=buf;filter.type="bandpass";filter.frequency.value=paper?1680:ring?3700:640;filter.Q.value=.58;
  src.connect(filter).connect(output);src.start(time);
 }
 sound.onclick=async()=>{
  if(sound.getAttribute("aria-pressed")==="true"){enable(false);return}
  try{
    if(!audio){
      const Audio=window.AudioContext||window.webkitAudioContext;
      audio=new Audio();output=audio.createGain();output.gain.value=0;output.connect(audio.destination);
    }
    await audio.resume();enable(true);
    effect("door");effect("door",.15);
  }catch{enable(false);sound.textContent="無法播放";sound.disabled=true}
 };
 const hashKey=()=>mode==="theatre"?"#theatre-"+root.dataset.guest:"#"+mode+"-"+(story==="moon"?"moon-":"")+(i+1);
 function save(){try{history.replaceState(null,"",hashKey())}catch{}}
 const active=()=>mode!=="theatre";
 const isCard=()=>mode==="kamishibai";
 function prepare(){
  if(generated)return;
  generated=true;
  live.innerHTML=artwork(false);
  stage=$(".enact .pop-stage");
  stage.querySelector(".paper-actor").remove();stage.querySelector(".ink-mat").remove();
  stage.insertAdjacentHTML("beforeend",'<button class="group-play" type="button" aria-label="讓角色接戲"><span class="stage-cast"></span></button><div class="fx-dust" aria-hidden="true"></div>');
  $(".group-play").onclick=e=>{if(!e.detail||performance.now()>=skip)cue()};
  GmsPaper.codex(live);turn=binder(live);
 }
 function crease(k){
  const layers=stage.querySelectorAll(".paper-cut:not(.night-paper),.group-play,.fx-dust");
  layers.forEach((el,j)=>{
    const v=Math.max(0,Math.min(1,1.34*k-(j%4)*.11));
    el.style.setProperty("--fold",v);el.style.opacity=1-v**4;
  });
 }
 function doors(v,withMotion=true){
  const motion=withMotion&&!quiet();
  if(withMotion)effect("door",.06);
  const ticket=++cut,path=dir+"playhouse/";
  clearTimeout(settle);
  const idle=path+(v?"closed":story+"-open")+".gif";
  const show=()=>{
    if(ticket!==cut)return;
    $(".case-model").src=idle;
    kan.classList.remove("door-moving");
  };
  shut=v;
  kan.classList.toggle("shut",v);
  kan.classList.toggle("door-moving",motion);
  if(motion){
   const roll=new Image();
   roll.className="case-model";roll.alt="";roll.draggable=false;
   roll.onload=()=>{
     if(ticket!==cut)return;
     $(".case-model").replaceWith(roll);
     settle=setTimeout(show,950);
   };
   roll.onerror=show;
   roll.src=path+story+(v?"-close":"-open")+"-once.gif";
  }else show();
  fold.textContent=v?"開門演出":"闔上木門";
  open.hidden=!v;deck.disabled=v;
  if(v)setAuto(false);
 }
 function dust(){
  const host=$(isCard()?".picture-card .fx-dust":".enact .fx-dust");
  host.replaceChildren();
  if(quiet()||isCard())return;
  const rng=GmsArt.seed(82364+i);
  for(let u=0;u<(story==="moon"?6:i===1||i===4?24:9);u++){
   const el=document.createElement("i");
   el.style.cssText="left:"+Math.floor(100*rng())+"%;top:"+Math.floor(99*rng())+"%;animation-delay:"+(-rng()*5)+"s;--speed:"+(1.8+rng()*2.4)+"s";
   host.append(el);
  }
 }
 function perform(){
  if(!generated||!active()||isCard())return;
  const group=$(".stage-cast");
  const id=++epoch;
  function render(s){
   group.innerHTML=actors(i,s,story==="moon");
   if(story==="moon")GmsMoon.ornaments(group);
   if(quiet()){
    for(const im of group.querySelectorAll(".player-cut img,.take-wing img")){
      const draw=()=>{
       if(!im.isConnected||!im.naturalWidth)return;
       const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;
       c.getContext("2d").drawImage(im,0,0);im.replaceWith(c);
      };
      if(im.complete)draw();else im.onload=draw;
    }
   }
  }
  render(spoken);
  clearTimeout(repeat);
  if(story==="snow"&&spoken&&!quiet()&&[0,5,7].includes(i)){
    repeat=setTimeout(()=>{
     if(id!==epoch||!active()||isCard())return;
     if(i===5){
      const lead=group.querySelector(".leading img");
      if(lead)lead.src=dir+"play/rain.gif";
     }else if(i===0||i===7){
      const im=group.querySelector(".player-cut img");
      if(im)im.src=dir+"play/"+(i===0?"lamp":"rain")+".gif";
     }
    },i===5?1470:2600);
  }
 }
 function writeLine(){
  const r=rows[i];
  const change=spoken?r.ending:r.line,who=spoken?r.reply:r.who;
  line.querySelector("b").textContent="第"+number[i]+"幕　"+r.name;
  line.querySelector("strong").textContent=who;
  decorateCaption(who,change,spoken?"repeat":r.item,story,i,spoken);
  beat.querySelector("span").textContent=spoken?"重演此幕":r.verb;
  next.textContent=i===7?"從頭看":isCard()?"抽下一張":"翻到下一幕";
  if(generated)$(".group-play").setAttribute("aria-label",r.alt+" "+beat.textContent);
  $(".scene-back").disabled=i===0;
  $(".scene-ahead").setAttribute("aria-label",i===7?"回到第一幕":"下一幕");
  $(".credits").hidden=!(i===7&&spoken);
  play.classList.toggle("spoken",spoken);
  for(const [j,b] of Array.from(nav.children).entries())b.setAttribute("aria-current",j===i?"step":"false");
 }
 function art(){
  const r=rows[i];
  play.dataset.frame=i+1;
  if(isCard()){
   front.src=card(i);front.alt=r.alt;
   back.src=card((i+1)%8);
   paper.style.transform="";
   deck.setAttribute("aria-label",i===7?"抽出末張，返回第一幕":"向右抽出畫卡");
  }else{
   prepare();
   if(story==="moon")GmsMoon.scenery(live,i);
   else GmsPaper.decorate(live,r.art,i);
   perform();
  }
  dust();writeLine();
 }
 function reopen(){
  kan.hidden=!isCard();live.hidden=isCard();
  fold.hidden=!isCard();
  if(isCard()){
   doors(true,false);void kan.offsetWidth;doors(false);
  }else{
   prepare();
   if(turn)turn(0);
   crease(0);
  }
 }
 function choose(dest,page=i,record=true,playKey=story){
  if(!modes.includes(dest))return;
  const same=page===i&&story===playKey,prior=mode;
  story=playKey;
  if(!same)spoken=false;
  stopMove();setAuto(false);
  mode=dest;i=page;play.classList.remove("accent");
  play.hidden=!active();root.classList.toggle("showing",active());
  root.dataset.form=mode;
  for(const b of tags.children)b.setAttribute("aria-pressed",String(b.dataset.mode===mode));
  if(active()){
    book();if(mode!==prior||shut)reopen();
    else if(isCard())doors(false,false);
    art();
  }else{
    enable(false);
    ++cut;clearTimeout(settle);
    $(".stage-cast")?.replaceChildren();
    if(prior!==mode)window.dispatchEvent(new Event("gms-cast-return"));
  }
  if(record){
    save();
    const top=root.getBoundingClientRect().top;
    if(top>50||top< -10)root.scrollIntoView({block:"start"});
  }
 }
 function stopMove(){
  flight++;epoch++;clearTimeout(repeat);clearTimeout(moment);
  moving=false;drag=null;paper.style.transform="";kan.classList.remove("pulling");
  play.classList.remove("swapping");
  if(generated){turn(0);crease(0)}
 }
 function setAuto(on){
  clearTimeout(alarm);playing=!!on;
  auto.textContent=playing?"暫停連演":"連續演出";
  auto.setAttribute("aria-pressed",String(playing));
  play.classList.toggle("in-sequence",playing);
  if(playing&&isCard()&&shut)doors(false);
  schedule();
 }
 function schedule(){
  clearTimeout(alarm);
  if(!playing||!active()||document.hidden||!visible||moving)return;
  alarm=setTimeout(()=>{
    if(!spoken)cue(true);
    else if(i===7)setAuto(false);
    else jump(i+1,true);
  },Math.max(spoken?4750:4150,line.querySelector("p").textContent.length*154));
 }
 function accent(){
  clearTimeout(moment);play.classList.remove("accent");void play.offsetWidth;
  play.classList.add("accent");moment=setTimeout(()=>play.classList.remove("accent"),2150);
 }
 function cue(byTimer=false){
  if(moving||!active())return;
  if(!byTimer)setAuto(false);
  if(isCard()&&shut)doors(false);
  spoken=!spoken;writeLine();perform();
  if(spoken){
   accent();
   if(story==="snow"&&[4,5,7].includes(i)){effect("bell",.18);effect("bell",1.01)}
   else effect("paper");
  }else play.classList.remove("accent");
  schedule();
 }
 function slide(k,dir=1){
  paper.style.transform="translate3d("+dir*(k*108)+"%,0,0) rotate("+dir*(-2.4*Math.sin(k*Math.PI))+"deg)";
 }
 function jump(j,byTimer=false,from=0){
  if(!active()||moving||j<0)return;
  if(!byTimer)setAuto(false);
  if(isCard()&&shut)doors(false);
  if(j===i&&from===0){if(spoken)cue();return}
  const destination=j%rows.length,dir=j>i?1:-1,id=++flight;
  effect("paper",isCard()?0:.26);
  moving=true;play.classList.add("swapping");play.classList.remove("accent");
  let changed=false;
  const swap=()=>{if(changed)return;changed=true;i=destination;spoken=false;art();save()};
  if(isCard()){
   kan.classList.add("pulling");back.src=card(destination);
  }
  animate(isCard()?640:1030,p=>{
   if(id!==flight)return;
   if(isCard())slide(from+(1-from)*ease(p),dir);
   else{
    crease(p<.5?ease(p/.31):1-ease((p-.67)/.33));turn(ease((p-.22)/.53),dir);
    if(p>=.5)swap();
   }
  },()=>{
   if(id!==flight)return;
   swap();kan.classList.remove("pulling");paper.style.transform="";
   play.classList.remove("swapping");moving=false;schedule();
  });
 }
 function aim(){
  const m=location.hash.match(/^#(popup|kamishibai)(?:-(moon|snow))?(?:-([1-8]))?$/);
  if(m){
    choose(m[1],Number(m[3]||1)-1,false,m[2]||"snow");
    requestAnimationFrame(()=>root.scrollIntoView({block:"start"}));
  }else if(!root.dataset.form||location.hash.startsWith("#theatre"))choose("theatre",i,false);
  else if(playing)setAuto(false);
 }
 function start(e){
  if(moving||!e.isPrimary||e.button!==0||shut&&isCard())return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,k:0,dir:1};
 }
 function pull(e){
  if(!drag||e.pointerId!==drag.id)return;
  const d=e.clientX-drag.x;
  if(Math.abs(d)<8&&!drag.k)return;
  if(i===0&&isCard()&&d<0){if(drag.k){drag.k=0;paper.style.transform="";kan.classList.remove("pulling")}return}
  if(!drag.k){e.currentTarget.setPointerCapture(e.pointerId);setAuto(false)}
  drag.k=Math.min(.98,Math.abs(d)/e.currentTarget.offsetWidth);
  drag.dir=Math.sign(d)||1;
  if(!isCard())return;
  kan.classList.add("pulling");
  const to=card((i+drag.dir+8)%8);
  if(back.getAttribute("src")!==to)back.src=to;
  slide(drag.k,drag.dir);
 }
 function drop(e){
  if(drag?.id!==e.pointerId)return;
  const {dir,k,y,x}=drag;drag=null;
  if(!k)return;
  skip=performance.now()+420;
  if(e.type==="pointerup"&&Math.abs(e.clientX-x)>Math.max(Math.abs(e.clientY-y),Math.min(64,.14*e.currentTarget.offsetWidth))){
    jump(i+(isCard()?dir:-dir),false,isCard()?k:0);return;
  }
  if(isCard()){
   const id=++flight;moving=true;
   animate(190,t=>{if(id===flight)slide(k*(1-ease(t)),dir)},()=>{
    if(id!==flight)return;
    moving=false;kan.classList.remove("pulling");paper.style.transform="";
   });
  }
 }
 for(const el of [deck,live]){
   el.onpointerdown=start;el.onpointermove=pull;el.onpointerup=el.onpointercancel=el.onlostpointercapture=drop;
 }
 deck.onclick=e=>{if(!e.detail||performance.now()>=skip)jump(i+1)};
 fold.onclick=()=>doors(!shut);open.onclick=()=>{doors(false);fold.focus({preventScroll:true})};
 auto.onclick=()=>setAuto(!playing);beat.onclick=()=>cue();next.onclick=$(".scene-ahead").onclick=()=>jump(i+1);
 $(".scene-back").onclick=()=>jump(i-1);
 root.addEventListener("keydown",e=>{
  if(!active()||e.ctrlKey||e.altKey||e.metaKey)return;
  if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();jump(i+(e.key==="ArrowLeft"?-1:1))}
 });
 window.addEventListener("hashchange",aim);
 window.addEventListener("gms-motion",()=>{if(active()){stopMove();setAuto(false);if(isCard())doors(shut,false);art()}});

 document.addEventListener("visibilitychange",schedule);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.24}).observe(play);
 window.GmsShow.guide=()=>active()?{name:troupe[story].name+"・"+rows[i].name,tip:isCard()?"向右抽畫卡可看下一幕。切換到立體書，能在同一幕看角色演出。":"點舞臺或臺詞旁的紅籤接戲。想看這一幕的畫卡，切到紙芝居。",label:spoken?next.textContent:beat.textContent,act:()=>{if(spoken)jump(i+1);else cue()}}:null;
 aim();
}
window.GmsShow={install};
})();
