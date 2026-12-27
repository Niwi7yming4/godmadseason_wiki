/* Paper theatre. All actors are pre-rendered GIFs. No model or rig is loaded by the Wiki. */
(() => {
"use strict";
const cast=[
 ["aoandon","青行燈","澪燈","燈下讀本","推眼鏡","把旅途中遇過的怪事說給澪燈聽。她會將這些經歷編進百物語。",2480],
 ["npc_5_kotama","小玉","招福","籤筒旁的小憩","招招手","找小玉試手氣，抽籤時也別忘了看一眼她尾巴底下。",2880],
 ["npc_4_kagura","神樂","巫女","簷下春困","喚醒神樂","要請神樂祓除身上的病厄，記得先備好一枚罪孽幣。",1680],
 ["zashiki_warashi","座敷童子","小鞠","手鞠遊戲","接過手鞠","在屋裡遇見小鞠，可以陪她玩球。她有時會躲在櫃子裡往外看。",2240],
 ["amefuri_kozo","雨降小僧","雨鈴","笠間聽雨","搖一搖鈴","等到下雨再去找雨鈴。遠遠望見一頂寬大的斗笠，就留意笠下的孩子。",2400],
 ["yuki_onna","雪女","雪澄","雪中燈火","輕撥鬢髮","想靠近雪澄，可以在附近放一盞燈籠。她怕熱，燈火得隔開一些。",2320],
 ["murasaki_no_ue","紫之上","女官","隔扇私語","理一理髮簪","想打聽附近的奇聞，找紫之上坐一會兒。她熟悉這一帶的人情與傳聞。",2720],
 ["jorogumo","絡新婦","綾絡","花街茶席","輕拂流蘇","綾絡奉上的茶可以喝。入座時留意她手邊的紅線，小心別牽動它。",2080],
 ["taro_maru","太郎丸","應援","夏夜祭拍","跟著拍手","跟太郎丸一起打拍子。拍到最後一下，記得蹲下。",1920]
].map(([id,name,seal,scene,action,fact,ms])=>({id,name,seal,scene,action,fact,ms}));
const actorDir="assets/tales/0.1.2/players/",familiar="assets/tales/0.1.2/familiar/";
const foxDir=familiar+"paper_fox_",craneDir=familiar+"crane_";
const nums="壹貳參肆伍陸柒捌玖",reduce=matchMedia("(prefers-reduced-motion: reduce)");
const quiet=()=>reduce.matches||document.documentElement.classList.contains("motion-rest");
const svg=(body)=>'<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6">'+body+'</svg>';
const marks=[
 'M9 8h14v16H9zM10 8Q16 0 22 8M8 11H6v10h2m16 0h2V11h-2M12 5h8M12 27h8M16 24v6M10 13h12m-12 5h12M16 9v12',
 'M5 8l8 3h6l8-3-2 8q2 8-9 10Q5 24 7 16zM10 16l2 2m10-2-2 2M15 21h2M8 11l4 2m12-2-4 2',
 'M6 23V9m20 14V9M3 5q13 5 26 0l-2 4H5zM4 14h24M16 10v5m-3 3h6l1 5h-8zM16 23v5',
 'M5 16a11 11 0 1 0 22 0a11 11 0 0 0-22 0M9 8q0 15 16 15M7 22Q19 22 20 6M5 14q14 0 15 12M12 6q0 10 15 10',
 'M4 15 16 5l12 10q-12-2-24 0M16 14v10q-4 6-6 0M13 14l3-9 3 9M6 19l-2 3m20-3-2 3m5 1-2 4',
 'M16 3v26M5 10l22 12M5 22l22-12M12 6l4 4 4-4m-8 20 4-4 4 4M6 15l5-2-1-5m12 16-1-5 5-2M6 17l5 2-1 5m12-16-1 5 5 2',
 'M2 11Q16-1 30 11L16 27zM10 7l6 20 6-20M6 16q9-7 20 0M16 6v21',
 'M16 3v26M3 16h26M7 7l18 18M25 7 7 25M16 6l7 3 3 7-3 7-7 3-7-3-3-7 3-7zM16 11l5 5-5 5-5-5z',
 'M5 22l10-15 4 3L9 25zM17 19l7-14 4 2-7 14zM6 24l-2 4m15-7-3 6M6 7v5M3 9h6M24 25h5m-2-3v6'
].map(d=>svg('<path d="'+d+'"/>'));
function role(root,index,small){
 const $=s=>root.querySelector(s),player=$(".paper-actor"),pic=player.querySelector("img"),still=player.querySelector("canvas");
 const action=$(".paper-action"),toggle=$(".paper-pause");
 let paused=quiet(),timer=0,act=false,rec=cast[index];
 function sync(){
   const freeze=paused&&!act;
   if(freeze&&pic.complete&&pic.naturalWidth){
    still.width=pic.naturalWidth;still.height=pic.naturalHeight;
    still.getContext("2d").drawImage(pic,0,0);
   }
   still.hidden=!freeze||!still.width;pic.hidden=freeze&&!!still.width;
   root.classList.toggle("at-rest",paused);
   toggle.setAttribute("aria-pressed",String(paused));
   toggle.textContent=paused?"播放動作":"暫停動作";
   updateFox(root);
 }
 function idle(){
   clearTimeout(timer);act=false;
   root.classList.remove("performing");
   pic.src=actorDir+rec.id+".gif?v=5";
   pic.onload=sync;
   sync();
 }
 function perform(){
   if(act||root.classList.contains("book-closed")||root.classList.contains("turning"))return;
   act=true;
   pic.onload=()=>{
     if(!act)return;
     root.classList.add("performing");
     still.hidden=true;pic.hidden=false;
     timer=setTimeout(idle,rec.ms);
   };
   pic.src=actorDir+rec.id+"-act.gif?v=5";
   pic.onerror=()=>{pic.onerror=null;idle()};
 }
 function display(n){
  rec=cast[n];index=n;
  root.dataset.guest=rec.id;
  GmsPaper.codex(root);
  GmsPaper.decorate(root,index);
  action.innerHTML=marks[n]+"<span>"+rec.action+"</span>";
  player.setAttribute("aria-label",rec.name+"，"+rec.action);
  player.title=rec.action;
  const entry=$(".paper-entry-link");
  if(small){entry.href="index.html#theatre-"+rec.id;entry.textContent="翻頁劇場　›"}
  else{
   entry.href="entities.html#"+rec.id;
   entry.textContent="查閱"+rec.name+"圖鑑　›";
   $(".b-name").textContent=rec.name;$(".b-seal").textContent=rec.seal;
   $(".b-fact").textContent=rec.fact;
   $(".b-place").textContent=rec.scene;
   $(".b-page").textContent="第"+nums[n]+"折";
   GmsArt.brush($(".b-ink"),rec.name,"t",true,34);
   $(".stamp-face").innerHTML=marks[n];
   root.querySelectorAll(".cast-list button").forEach((el,i)=>el.setAttribute("aria-pressed",String(i===n)));
  }
  still.width=0;pic.hidden=false;
  idle();
 }
 toggle.onclick=()=>{paused=!paused;if(act)idle();else sync()};
 player.onclick=action.onclick=perform;
 display(index);
 return {display,rest:()=>{paused=quiet();if(act)idle();else sync()}};
}
function updateFox(root){
 const crane=root.querySelector(".open-volume:not([hidden]) img");
 if(crane&&(quiet()||root.classList.contains("at-rest")))crane.src=craneDir+"rest.gif";
 const fox=root.querySelector(".book-fox img");
 if(!fox)return;
 const button=fox.parentElement;
 const quietInk=quiet()||root.classList.contains("at-rest");
 if(button.classList.contains("waking")&&!quietInk)return;
 const newBird=button.classList.contains("is-crane");
 const mode=newBird?"rest":quietInk?"portrait":"sleep";
 button.title=newBird?"紙鶴，選擇桌寵":"叫醒紙狐，邀牠同行";
 button.setAttribute("aria-label",button.title);
 if(fox.dataset.mode!==mode){
  fox.src=(newBird?craneDir:foxDir)+mode+".gif";
  fox.dataset.mode=mode;
 }
}
function artwork(full){
 const layers=["night","moon","ridge","left","right","foot"].map(k=>'<canvas aria-hidden="true" class="paper-cut '+k+'-paper"></canvas>').join("");
 return `<div class="pop-stage">
  <div class="floor" aria-hidden="true"><div class="volume">
   <div class="cover-board"></div><div class="block-pages"></div><div class="satin"></div>
   <div class="opening"><i class="stamp-face"></i><i class="stamp-face"></i></div>
   <div class="roll-sheet"></div>
  </div></div>
  ${layers}<div class="ink-mat" aria-hidden="true"></div>
  <button class="paper-actor" type="button"><img draggable="false" alt=""><canvas width="0" hidden aria-hidden="true"></canvas></button>
  ${full?`<div class="windfall" aria-hidden="true"></div>
  <button type="button" class="book-fox" title="叫醒紙狐，邀牠同行" aria-label="叫醒紙狐，邀牠同行"><img alt="" draggable="false"></button>
  <button type="button" class="open-volume" hidden><img alt="" draggable="false"><span>翻開立體書</span></button>`:""}
 </div>`;
}
function buttons(){
 return '<button type="button" class="paper-action"></button><a class="paper-entry-link"></a>';
}
function insert(panel,p,r){
 currentPocket=null;
 if(p!=="entities")return;
 const i=cast.findIndex(a=>a.id===r.id);
 if(i<0)return;
 const el=document.createElement("section");
 el.className="paper-theatre pocket";
 el.setAttribute("aria-label",cast[i].name+"的立體書");
 el.innerHTML=artwork(false)+'<div class="pocket-tools">'+buttons()+'<button type="button" class="paper-pause"></button></div>';
 panel.querySelector(".detail-badges").after(el);
 currentPocket=role(el,i,true);
}
let currentPocket;
/* Each segment of the turning sheet is tangent to its two neighbours. The
   changing arc length is integrated from the bound edge to the free corner. */
function binder(root){
 const book=root.querySelector(".volume"),leaf=root.querySelector(".roll-sheet");
 GmsPaper.bindCover(book);
 const strips=Array.from({length:16},(_,i)=>{
   const bit=document.createElement("i");
   bit.style.backgroundPositionX=100*i/15+"%,0";
   leaf.append(bit);return bit;
 });
 function turn(t,d=1,close=0,texture="paper"){
  const w=leaf.offsetWidth/strips.length,theta=(d===1?t:1-t)*Math.PI;
  let x=0,z=0;
  book.style.transform="translateX("+(25*close)+"%)";
  leaf.classList.toggle("cover-up",texture==="cover"&&t>.48);
  leaf.style.visibility=t>0&&t<1||close===1?"visible":"hidden";
  for(let i=0;i<strips.length;i++){
    const a=theta+Math.sin(theta)*(.51-i/15*1.02),s=strips[i];
    s.style.transform="translate3d("+x+"px,0,"+z+"px) rotateY("+(-a)+"rad)";
    s.style.filter="brightness("+(1-.34*Math.sin(a)**2+.04*Math.sin(2*a))+")";
    x+=w*Math.cos(a);z+=w*Math.sin(a);
  }
  book.classList.toggle("half-bound",texture==="cover"&&t>.46);
 }
 return turn;
}
function home(root){
 const $=s=>root.querySelector(s);
 root.innerHTML=`<div class="theatre-heading">
   <h2 id="theatre-title">翻頁劇場</h2>
   <button type="button" class="paper-pause"></button><button type="button" class="fold-book">闔上書</button>
 </div>
 <div class="bookstand">
   <div class="theatre-mount">${artwork(true)}</div>
   <div class="playbill" aria-live="polite" aria-atomic="true">
    <div class="guest-name"><b class="b-page"></b><h3><span class="b-name"></span><canvas class="b-ink" aria-hidden="true"></canvas></h3><span class="b-seal"></span></div>
    <div class="note-board"><strong class="b-place"></strong><p class="b-fact"></p></div>
   </div>
   <button type="button" class="leaf-prev" aria-label="上一頁" title="上一頁">‹</button>
   <button type="button" class="leaf-next" aria-label="下一頁" title="下一頁">›</button>
 </div>
 <div class="book-tools">${buttons()}</div>
 <nav class="cast-list" aria-label="翻到角色所在的一頁"></nav>`;
 GmsArt.title($("h2"));
 const tabs=$(".cast-list");
 for(const [i,r] of cast.entries()){
  const tab=document.createElement("button");
  tab.type="button";tab.innerHTML='<img class="miniature" alt="" draggable="false" loading="lazy" src="'+actorDir+r.id+'-seal.gif"><span>'+r.name+'</span>';
  tab.onclick=()=>jump(i);tabs.append(tab);
 }
 const stage=$(".pop-stage"),fold=$(".fold-book"),open=$(".open-volume");
 const rng=GmsArt.seed(13287);
 for(let i=0;i<25;i++){
   const petal=document.createElement("i");
   petal.style.cssText="left:"+(14+rng()*72)+"%;top:"+(2+rng()*45)+"%;--twirl:"+(-3+rng()*8)+"cqw;animation-duration:"+(4+rng()*6)+"s;animation-delay:"+(-rng()*8)+"s";
   $(".windfall").append(petal);
 }
 const pick=()=>Math.max(0,cast.findIndex(a=>location.hash==="#theatre-"+a.id));
 let n=pick(),pending=null,closed=false,busy=false,started=false,touch=null,ignoreClick=0;
 const stageRole=role(root,n,false),turn=binder(root);
 const cards=[".moon-paper",".ridge-paper",".left-paper",".right-paper",".ink-mat",".paper-actor",".foot-paper",".windfall",".book-fox"].map($);
 function crease(k){
   for(const [i,layer] of cards.entries()){
     const amount=Math.min(1,Math.max(0,k*1.34-(i%4)*.101));
     layer.style.setProperty("--fold",amount);
     layer.style.opacity=Math.max(0,1-Math.pow(amount,4));
   }
 }
 function updateIndex(m){
  n=m;stageRole.display(n);
  updateIndexScroll();
 }
 function end(){
  root.classList.remove("turning");busy=false;
  if(pending!==null){const next=pending;pending=null;jump(next);}
 }
 function animate(ms,fn,last){
   if(quiet()){fn(1);last();return}
   let start;
   function tick(time){
    start??=time;
    const p=Math.min(1,(time-start)/ms);
    fn(p);
    if(p===1)last();else requestAnimationFrame(tick);
   }
   requestAnimationFrame(tick);
 }
 const ease=t=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,t)));
 function lift(){
   if(started)return;
   started=true;
   root.classList.add("lifting");
   animate(760,p=>{if(!busy&&!closed)crease(1-ease(p))},()=>root.classList.remove("lifting"));
 }
 function jump(i,write=true,dir=0){
  i=(i+cast.length)%cast.length;
  if(busy){pending=i;return}
  if(write){
   const hash="#theatre-"+cast[i].id;
   if(location.hash!==hash)try{history.replaceState(null,"",hash)}catch{}
  }
  if(closed){updateIndex(i);shut(false);return}
  if(i===n)return;
  lift();busy=true;
  root.classList.add("turning");
  const direction=dir||Math.sign(i-n);
  let swapped=false;
  const preload=new Image();preload.src=actorDir+cast[i].id+".gif?v=5";
  animate(1070,p=>{
    const u=ease((p-.21)/.54);
    crease(p<.5?ease(p/.28):1-ease((p-.68)/.32));
    turn(u,direction);
    if(p>=.48&&!swapped){swapped=true;updateIndex(i)}
  },end);
 }
 function shut(v){
   if(busy||closed===v)return;
   lift();busy=true;
   root.classList.add("turning");
   fold.textContent=v?"翻開書":"闔上書";
   if(open.matches(":focus")||stage.querySelector(".paper-actor:focus"))fold.focus({preventScroll:true});
   open.hidden=true;
   root.classList.remove("book-closed");
   animate(930,p=>{
     const q=v?p:1-p;
     const u=ease((q-.28)/.72);
     crease(ease(q/.32));
     turn(u,1,u,"cover");
   },()=>{
    closed=v;
    root.classList.toggle("book-closed",closed);
    open.hidden=!closed;
    if(closed){
     const glide=open.querySelector("img");
     glide.src=craneDir+(quiet()||root.classList.contains("at-rest")?"rest":"land")+".gif";
    }
    for(const el of [$(".paper-actor"),$(".book-fox"),$(".paper-action")])el.disabled=closed;
    end();
   });
 }
 fold.onclick=()=>shut(!closed);
 open.onclick=()=>shut(false);
 $(".leaf-prev").onclick=()=>jump(n-1,true,-1);
 $(".leaf-next").onclick=()=>jump(n+1,true,1);
 root.addEventListener("keydown",e=>{
  if(root.classList.contains("showing"))return;
  const d=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0;
  if(!d||e.altKey||e.metaKey||e.ctrlKey)return;
  e.preventDefault();const i=(n+d+cast.length)%cast.length;
  if(tabs.contains(e.target))tabs.children[i].focus({preventScroll:true});
  jump(i,true,d);
 });
 stage.onpointerdown=e=>{if(e.isPrimary&&e.button===0)touch={x:e.clientX,y:e.clientY,id:e.pointerId}};
 stage.onpointerup=e=>{
  if(e.pointerId!==touch?.id)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;
  if(Math.abs(dx)>Math.max(32,Math.abs(dy)*1.4)){
   ignoreClick=performance.now()+400;jump(n-Math.sign(dx),true,-Math.sign(dx));
  }
 };
 stage.onpointercancel=stage.onpointerleave=()=>{touch=null;stage.style.setProperty("--pan","0px")};
 stage.onpointermove=e=>{
  if(e.pointerType!=="mouse"||quiet()||busy||closed||root.classList.contains("at-rest"))return;
  const rect=stage.getBoundingClientRect();
  stage.style.setProperty("--pan",((e.clientX-rect.left)/rect.width-.5)*13+"px");
 };
 stage.addEventListener("click",e=>{if(e.detail&&performance.now()<ignoreClick)e.stopPropagation()},true);
 const fox=$(".book-fox"),fpic=fox.querySelector("img");
 let den;
 window.addEventListener("gms-pet",e=>{
   fox.classList.toggle("is-crane",e.detail==="paper_fox");
   updateFox(root);
 });
 fox.onclick=()=>{
  if(fox.classList.contains("waking"))return;
  if(fox.classList.contains("is-crane")){window.GmsPet.choose();return}
  clearTimeout(den);
  if(!quiet()&&!root.classList.contains("at-rest")){
    fpic.dataset.mode="wake";fpic.src=foxDir+"wake.gif";fox.classList.add("waking");
  }
  window.GmsPet?.befriend("paper_fox");
  den=setTimeout(()=>{fox.classList.remove("waking");updateFox(root)},1150);
 };
 function restore(){
   if(!/^#theatre(?:-|$)/.test(location.hash))return;
   if(n!==pick())jump(pick(),false);
   requestAnimationFrame(()=>{root.scrollIntoView({block:"start"});lift()});
 }
 updateIndexScroll();
 function updateIndexScroll(){const el=tabs.children[n];tabs.scrollLeft=el.offsetLeft+(el.offsetWidth-tabs.clientWidth)/2}
 crease(1);
 const observer=new IntersectionObserver(([entry])=>{
   root.classList.toggle("offstage",!entry.isIntersecting);
   if(entry.isIntersecting)lift();
 },{threshold:.12});
 observer.observe(stage);
 window.addEventListener("hashchange",restore);
 window.addEventListener("resize",()=>{updateIndexScroll();if(closed&&!busy)turn(1,1,1,"cover")});
 window.addEventListener("gms-motion",stageRole.rest);
 window.addEventListener("gms-cast-return",()=>{updateIndexScroll();if(closed&&!busy)turn(1,1,1,"cover")});
 restore();
 window.GmsShow?.install(root,{artwork,binder,quiet,animate,ease,restore});
}
window.addEventListener("gms-motion",()=>currentPocket?.rest());
document.addEventListener("DOMContentLoaded",()=>{const root=document.querySelector("#theatre");if(root)home(root)});
window.GmsBook={insert};
})();
