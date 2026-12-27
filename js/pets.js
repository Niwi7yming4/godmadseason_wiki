/* A single travelling companion. Reuses the original Wiki portraits and idle / walk / emote GIFs. */
(() => {
 "use strict";
 const team=[
  ["粉紅苦力怕","mascot_creeper","pollen_wisteria_creeper","#ff9acb"],
  ["繁花矢骷髏","mascot_skeleton","pollen_sunflower_archer","#ffcd68"],
  ["薔薇寄生殭屍","rose_zombie","pollen_rose_zombie","#fa757b"],
  ["捕蠅花蜘蛛","flower_spider","pollen_flytrap_spider","#ceec88"],
  ["枯竭骨鬼","gaki_husk","husk","#cabd9d"],
  ["殘宴影鬼","gaki_phantom","phantom","#bd90ff"],
  ["針咽餓鬼","gaki_needle","needle","#b2e1ff"],
  ["焦口熾鬼","gaki_pyro","pyro","#ff984c"],
  ["貪食大魔","gaki_behemoth","behemoth","#d998f5"]
 ].map(([name,portrait,id,hue],i)=>({name,id,hue,png:"assets/sprites/"+portrait+".png",gif:i>=4?"assets/sprites/gif/"+id+"_":""}));
 const foxDir="assets/tales/0.1.2/familiar/paper_fox_";
 team.push({name:"紙狐書靈",id:"paper_fox",hue:"#ffb278",png:foxDir+"portrait.gif",gif:foxDir});
 const $=s=>document.querySelector(s),get=(k,def="")=>{try{return localStorage.getItem(k)??def}catch{return def}};
 function keep(k,v){try{localStorage.setItem(k,v)}catch{}}
 const motion=matchMedia("(prefers-reduced-motion: reduce)");
 const small=matchMedia("(max-width:740px)");
 const reduce=()=>motion.matches||get("gms.guide.fx")==="off";
 const node=(tag,cls,text)=>{
  const e=document.createElement(tag);if(cls)e.className=cls;
  if(text)e.textContent=text;return e;
 };
 const clamp=(v,hi)=>Math.max(0,Math.min(hi,v));
 function pulse(el,heart=false){
  if(reduce()||!el?.isConnected)return;
  const {left,top,width,height}=el.getBoundingClientRect();
  if(!width||top+height<0||top>innerHeight)return;
  const shower=node("span","gms-scatter");shower.setAttribute("aria-hidden","true");
  shower.style.left=(left+width*.5)+"px";shower.style.top=(top+height*(heart?.3:.5))+"px";
  (el.closest("dialog")||document.body).append(shower);
  for(let i=0;i<(heart?8:11);i++){
    const bit=node("i",heart&&i%3===0?"pixel-heart":i%2?"ash-blue":"ash-gold");
    const angle=(Math.PI*2*i/11),x=heart?Math.random()*76-38:Math.sin(angle)*(25+Math.random()*35);
    const y=heart?-35-54*Math.random():Math.cos(angle)*28-28;
    shower.append(bit);
    bit.animate([{opacity:0,translate:"0 0",scale:.4},{opacity:1,offset:.18},{opacity:.94,offset:.53},{opacity:0,translate:x+"px "+y+"px",scale:.9}],{duration:550+Math.random()*340,delay:i*24,easing:"ease-out"});
  }
  setTimeout(()=>shower.remove(),1250);
 }
 function flyBookmark(el){
  if(reduce()||!el?.isConnected)return;
  const pos=el.getBoundingClientRect(),nav=$('[data-panel="personal"]').getBoundingClientRect();
  const x=pos.left+pos.width/2,y=pos.top+pos.height/2;
  const plane=new Image();
  plane.alt="";plane.className="flying-note";
  plane.src="assets/tales/0.1.2/familiar/crane_fly.gif";
  plane.onload=()=>{
    if(!el.isConnected||reduce())return;
    document.body.append(plane);
    const w=plane.offsetWidth;
    const endX=nav.top>0?nav.left+nav.width/2:Math.max(w,x-136);
    const endY=nav.top>0?nav.top+nav.height/2:-w;
    plane.style.left=x-w*.5+"px";plane.style.top=y-w*.5+"px";
    const dx=endX-x,dy=endY-y,sign=Math.sign(x-endX)||1;
    plane.style.scale=sign+" 1";
    const flight=plane.animate([
      {transform:"scale(.36)",opacity:0},
      {transform:"translate(-30px,-18px) scale(.95)",opacity:1,offset:.18},
      {transform:"translate(-83px,-59px) scale(1.06)",offset:.46},
      {transform:"translate("+dx*sign*.8+"px,"+dy*.79+"px) scale(.85)",opacity:.98,offset:.8},
      {transform:"translate("+dx*sign+"px,"+dy+"px) scale(.2)",opacity:0}
    ],{duration:1400,easing:"ease-in-out"});
    flight.onfinish=flight.oncancel=()=>plane.remove();
  };
 }
 function direct(target){
   if(!target)return;
   target.scrollIntoView({block:"center",behavior:reduce()?"instant":"smooth"});
   target.focus?.({preventScroll:true});
   if(!reduce())target.animate([{boxShadow:"0 0 0 1px #e59b57"},{boxShadow:"0 0 0 5px #e5bc7f99"},{boxShadow:"0 0 0 10px transparent"}],{duration:980,iterations:2});
 }
 function guide(){
   const view=$("#catalog-detail"),kind=view?.dataset.kind;
   const detail=view?.offsetWidth&&view.querySelector(".detail-heading");
   const search=$("#catalog-query");
   const jump=(name,tip,label,el)=>({name,tip,label,act:()=>{el.click();}});
   const next=(name,tip,label,url)=>({name,tip,label,url});
   const book=$("#theatre")?.getBoundingClientRect();
   if(book&&book.top<innerHeight*.52&&book.bottom>innerHeight*.38){
     const drama=window.GmsShow?.guide?.();if(drama)return drama;
     if($("#theatre").classList.contains("book-closed"))return jump("翻頁劇場","挑一枚書籤，也能直接翻到那一折。","翻開立體書",$(".fold-book"));
     return jump($(".b-name").textContent+"・"+$(".b-place").textContent,$(".book-fox.is-crane")?"把我拖到名字上就能翻到那一頁。想換同伴，點書角的紙鶴。":"點書中人物看動作。想帶紙狐同行，點一下書角的牠。","翻到下一頁",$(".leaf-next"));
   }
   if($("#voyage")){
     if(!$("#ao-fable").hidden){
       const flip=$(".turn"),a=$(".nocturne").dataset;
       const tip=["靈魂燈籠能混搭藍色蠟燭，蠟燭要分開放。","視角被抬高時，先看手指。持續揮擊可以掙脫。","找頂端冒青焰的灰燈，朝燈芯出手。","四張殘頁和一本書，能再做一份怪談抄本。"][Number(a.page)];
       return jump("青行燈・"+$(".line").textContent,tip,flip.textContent.trim(),flip);
     }
     const road=$("#road"),r=road.getBoundingClientRect();
     if(r.top<innerHeight*.45&&r.bottom>70){
       const row=window.GmsJourney.routes.find(v=>v.name===$("#road-title").textContent);
       if(row)return next(row.name,row.hint,"看首領圖鑑","entities.html#"+row.id);
     }
     const buttons=[...document.querySelectorAll(".route-knots button")],at=buttons.findIndex(b=>b.getAttribute("aria-pressed")==="true");
     const rest=buttons.slice(at+1).concat(buttons.slice(0,at)),dest=rest.find(b=>!b.classList.contains("won"))||rest[0];
     if(dest)return {name:"試煉地圖",tip:"拖著我放到地名上，就能換島。"+(!dest.classList.contains("won")?"下一枚朱印可以去「"+dest.textContent+"」找。":"八座島都收齊了，可以再挑一場。"),label:"前往"+dest.textContent,act:()=>{dest.click();direct($("#voyage"));}};
   }
   if(detail){
     const name=detail.querySelector("h2").textContent,find=s=>view.querySelector(s);
     if(kind==="recipes"&&find(".pack")){
       const missing=[...view.querySelectorAll(".pouch input:not(:checked)")];
       if(missing.length){
         const list=missing.map(b=>b.nextElementSibling.textContent);
         return {name,tip:"還缺"+list.slice(0,3).join("、")+(list.length>3?"等 "+list.length+" 種材料。":"。"),label:"標出下一樣",act:()=>direct(missing[0])};
       }
       if(find(".call-stars"))return jump(name,"清單勾齊了。從成品往外找，還能查到它和哪些條目有關。","看成品關聯",find(".call-stars"));
     }
     if(kind==="scrolls"&&find(".illustrated ol")){
       const here=find(".illustrated [aria-pressed=true]"),another=find('[aria-label="下一式"]');
       if(here&&another&&!another.hidden)return {name,tip:here.textContent,label:"翻到下一式",act:()=>{another.click();direct(another);}};
     }
     if(kind==="weapons"&&find(".practice")){
       const route=find(".practice-choices button"),move=find(".move-copy strong");
       if(route&&move){
         const input=route.querySelector("kbd").textContent,condition=route.querySelector("small")?.textContent;
         return {name:move.textContent,tip:(condition?"條件是「"+condition+"」。":"")+"按"+input+"可以接「"+route.querySelector("span").textContent+"」。",label:"試接這一招",act:()=>{route.click();direct(find(".practice-now"));}};
       }
     }
     const scene=find(".pocket .paper-action");
     if(scene){
        const act=scene.querySelector("span").textContent;
        return {name,tip:"輕點書中人物，可以看「"+act+"」。想找另一位，從書下的「翻頁劇場」挑選。",label:act,act:()=>{direct(scene);scene.click();}};
     }
     if(find(".road-inset a")){
       const link=find(".road-inset a");
       return next(name,find(".detail-description")?.textContent||"去試煉場看看這一戰的環境。",link.textContent.trim(),link.href);
     }
     if(find(".call-stars"))return jump(name,"點星圖外圈的圖示能沿線追查，找到想讀的那篇，再點中央的「閱讀條目」。","展開關聯星圖",find(".call-stars"));
     if(find(".technical"))return {name,tip:"「更多資訊」裡留著這一篇的代號，可以拿去搜尋。",label:"展開更多資訊",act:()=>{find(".technical").open=true;direct(find(".technical summary"));}};
   }
   if(search){
      const active=$(".catalog-row.selected");
      if(active)return jump("圖鑑帶路","拖著我放到任一條目上就能翻頁。現在選中的是「"+active.querySelector("strong").textContent+"」。","閱讀這一篇",active);
      return {name:"圖鑑搜尋",tip:"試著只留武器名的前兩個字，或把分類切回全部。",label:"回到搜尋欄",act:()=>direct(search)};
   }
   return next("沿途拾遺","青行燈的鬼手抓住人後，連續揮擊手指就能掙脫。","練習掙脫","index.html#tale-grip");
 }
 function mount(){
  const menu=$("#petToggleBtn"),chooser=$("#petChooser"),fx=$("#petEffects");
  let pet=team.find(x=>x.id===get("gms.guide.id"))||team[0];
  let visible=get("gms-wiki-pets")!=="off",roam=get("gms.guide.roam")==="on";
  let touch=null,pinned=null,target=null,suppress=false,delay=0,walkTimer=0,walker=null,still=reduce();
  let x=0,y=0,heading=1;
  const holder=node("aside","sidekick"),portrait=node("button","companion"),art=new Image(),card=node("section","pet-note");
  holder.setAttribute("aria-label","隨行桌寵");portrait.type="button";
  art.alt="";art.draggable=false;
  portrait.setAttribute("aria-controls","companion-guide");portrait.setAttribute("aria-expanded","false");
  portrait.append(node("i","jade-perch"),art,node("span","pet-sigil","✦"));
  card.hidden=true;card.id="companion-guide";
  card.innerHTML=`<header><b></b><button type="button" class="pet-close" aria-label="收起提示">×</button></header>
   <strong></strong><p></p><div class="pet-link"></div>
   <footer><button type="button" class="pet-pat">摸摸</button><button type="button" class="pet-walk">散步</button><button type="button" class="pet-list">換同伴</button></footer>`;
  holder.append(portrait,card);document.body.append(holder);
  const q=s=>card.querySelector(s);
  const hall=node("dialog","pet-hall");
  hall.setAttribute("aria-labelledby","hall-title");
  hall.innerHTML=`<header><h2 id="hall-title">隨行桌寵</h2><button type="button" aria-label="關閉桌寵名冊">×</button></header>
    <p>選一隻同行。點牠可看當頁提示，拖到地名或圖鑑條目上可直接翻頁。</p>
    <div class="pet-team"></div><footer><a></a><button type="button">收起桌寵</button></footer>`;
  document.body.append(hall);
  GmsArt.title(hall.querySelector("h2"));
  const maxX=()=>Math.max(0,document.documentElement.clientWidth-holder.offsetWidth);
  const maxY=()=>Math.max(0,innerHeight-rail()-holder.offsetHeight);
  const rail=()=>small.matches?8:13;
  const anchor=()=>{
   if(card.hidden)return;
   const w=document.documentElement.clientWidth;
   const left=clamp(x+holder.offsetWidth/2-card.offsetWidth/2-9,w-card.offsetWidth-18)+9;
   card.style.left=left+"px";
   const below=y<card.offsetHeight+16;
   card.classList.toggle("under",below);
   const ty=below?y+holder.offsetHeight+7:y-card.offsetHeight-7;
   card.style.top=clamp(ty,innerHeight-card.offsetHeight-16)+8+"px";
   card.style.setProperty("--beak",clamp(x+holder.offsetWidth*.5-left-18,card.offsetWidth-36)+18+"px");
  };
  function locate(nx,ny){
   x=clamp(nx,maxX());y=clamp(ny,maxY());
   holder.style.left=Math.round(x)+"px";holder.style.top=Math.round(y)+"px";
   anchor();
  }
  function place(){
   if(!visible)return;
   locate(pinned?pinned[0]*maxX():maxX()-8,pinned?pinned[1]*maxY():maxY());
  }
  function pose(mode){
   const url=pet.gif&&!still?pet.gif+mode+".gif":pet.png;
   if(art.getAttribute("src")!==url)art.src=url;
   portrait.dataset.pose=mode;
  }
  function stop(){
    clearTimeout(walkTimer);cancelAnimationFrame(walker);
    if(visible)pose("idle");
  }
  function wander(wait=5600){
   stop();
   if(!visible||touch||!roam||!card.hidden||still||document.hidden)return;
   walkTimer=setTimeout(()=>{
    if(!visible||touch||!card.hidden||document.querySelector("dialog[open]")||document.hidden)return;
    const x0=x,targetX=clamp(x+heading*(70+Math.random()*150),maxX()-6);
    heading*=-1;
    if(Math.abs(targetX-x)<10){wander(250);return;}
    portrait.classList.toggle("facing",targetX>x);
    pose("walk");
    const t0=performance.now();
    function step(t){
     const k=clamp((t-t0)/Math.max(1250,Math.abs(targetX-x0)*21),1);
     locate(x0+(targetX-x0)*k,y);
     if(k<1)walker=requestAnimationFrame(step);else wander(4800);
    }
    walker=requestAnimationFrame(step);
   },wait);
  }
  function petInfo(){
   const entity=window.WIKI_DATA.catalog.entities.find(r=>r.id===pet.id);
   const a=hall.querySelector("footer a");
   a.href="entities.html#"+pet.id;a.textContent="圖鑑　"+(entity?.name||pet.name)+"　›";
   if(pet.id==="paper_fox"){a.href="index.html#theatre";a.textContent="紙狐的翻頁劇場　›";}
   hall.querySelectorAll(".pet-team button").forEach((b,i)=>b.setAttribute("aria-pressed",String(visible&&team[i]===pet)));
  }
  function paint(){
    holder.hidden=!visible;holder.style.setProperty("--pet-hue",pet.hue);
    portrait.setAttribute("aria-label",pet.name+"，桌寵提示");
    portrait.title=pet.name+"　點按看提示，拖曳可帶路";
    menu.textContent="桌寵　"+(visible?"開":"關");menu.setAttribute("aria-pressed",String(visible));
    fx.textContent="小動畫　"+(still?"關":"開");fx.setAttribute("aria-pressed",String(!still));
    const changed=document.documentElement.classList.contains("motion-rest")!==still;
    document.documentElement.classList.toggle("motion-rest",still);
    if(changed)window.dispatchEvent(new CustomEvent("gms-motion"));
    q(".pet-walk").textContent=roam?"停下":"散步";q(".pet-walk").hidden=still;
    if(visible){pose("idle");place();}
    petInfo();wander();
    window.dispatchEvent(new CustomEvent("gms-pet",{detail:visible?pet.id:null}));
  }
  function close(){
   if(card.hidden)return;
   card.hidden=true;portrait.setAttribute("aria-expanded","false");wander();
  }
  function show(){
    stop();const data=guide();
    q("b").textContent=pet.name;q("strong").textContent=data.name;q("p").textContent=data.tip;
    const link=node(data.url?"a":"button","",data.label+"　›");
    if(data.url)link.href=data.url;
    link.onclick=()=>{close();if(data.act)data.act();};
    q(".pet-link").replaceChildren(link);
    card.hidden=false;portrait.setAttribute("aria-expanded","true");
    pose("emote");anchor();
  }
  function petJump(){
    clearTimeout(delay);stop();pose("emote");
    pulse(portrait,true);
    if(!still)art.animate([{translate:"0 0"},{translate:"0 -15px",offset:.36},{translate:"0 1px",offset:.72},{translate:"0 0"}],{duration:540,easing:"ease-out"});
    delay=setTimeout(()=>{if(!touch)wander()},1350);
  }
  function hide(){
    visible=false;close();stop();holder.hidden=true;keep("gms-wiki-pets","off");paint();
  }
  function pick(){
    close();stop();
    $("#atlas-menu").close();
    petInfo();hall.showModal();
  }
  q(".pet-close").onclick=()=>{close();portrait.focus({preventScroll:true});};
  q(".pet-pat").onclick=petJump;
  q(".pet-walk").onclick=()=>{
     roam=!roam;keep("gms.guide.roam",roam?"on":"off");q(".pet-walk").textContent=roam?"停下":"散步";
     close();heading=x>maxX()*.5?-1:1;wander(70);
  };
  q(".pet-list").onclick=pick;
  hall.querySelector("header button").onclick=()=>hall.close();
  hall.onclick=e=>{if(e.target===hall||e.target.closest("a"))hall.close();};
  hall.onclose=()=>{if(visible)wander()};
  hall.querySelector("footer button").onclick=()=>{hall.close();hide()};
  window.GmsPet.befriend=id=>{
    const next=team.find(x=>x.id===id);
    if(!next)return;
    pet=next;visible=true;keep("gms.guide.id",pet.id);keep("gms-wiki-pets","on");hall.close();paint();petJump();
  };
  team.forEach(p=>{
   const b=node("button"),im=new Image();im.loading="lazy";im.src=p.png;im.alt="";
   b.type="button";b.style.setProperty("--pet-hue",p.hue);
   b.append(im,node("span","",p.name));
   b.onclick=()=>{
    window.GmsPet.befriend(p.id);
    portrait.focus({preventScroll:true});
   };
   hall.querySelector(".pet-team").append(b);
  });
  menu.onclick=()=>{if(visible)hide();else{visible=true;keep("gms-wiki-pets","on");paint();$("#atlas-menu").close();petJump();}};
  chooser.onclick=pick;
  window.GmsPet.choose=pick;
  fx.onclick=()=>{
    if(motion.matches){fx.textContent="小動畫　已依系統設定減少";return;}
    keep("gms.guide.fx",still?"on":"off");still=reduce();paint();
  };
  portrait.onclick=e=>{
    if(suppress&&e.detail){suppress=false;return;}
    if(e.detail>1){petJump();return;}
    if(card.hidden)show();else close();
  };
  const destSelector=".catalog-row,.route-knots button,.illustrated ol button,.chapters button,.practice-choices button,.cast-list button";
  function track(e){
   const to=document.elementFromPoint(e.clientX,e.clientY)?.closest(destSelector);
   if(to===target)return;
   target?.classList.remove("pet-drop");target=to;
   target?.classList.add("pet-drop");
  }
  function pin(){
    pinned=[x/(maxX()||1),y/(maxY()||1)];
    keep("gms.guide.pin",JSON.stringify(pinned));
  }
  function loadPin(){
    try{
     const pair=JSON.parse(get("gms.guide.pin","null"));
     if(Array.isArray(pair)&&pair.length===2&&pair.every(n=>Number.isFinite(n)&&n>=0&&n<=1))pinned=pair;
    }catch{}
  }
  portrait.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   suppress=false;stop();
   touch={dx:e.clientX-x,dy:e.clientY-y,x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};
   portrait.setPointerCapture(e.pointerId);
  };
  portrait.onpointermove=e=>{
   if(!touch||touch.id!==e.pointerId)return;
   if(!touch.moved&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<7)return;
   if(!touch.moved){touch.moved=true;close();pose("emote");holder.classList.add("carried");}
   locate(e.clientX-touch.dx,e.clientY-touch.dy);
   track(e);
  };
  function drop(e){
   if(!touch||touch.id!==e.pointerId)return;
   const was=touch;touch=null;
   holder.classList.remove("carried");
   if(was.moved){
     suppress=true;target?.classList.remove("pet-drop");
     if(target&&e.type==="pointerup"){
       const dest=target;place();dest.click();pulse(dest);petJump();
     }else if(e.type==="pointerup"){pin();petJump();}
     else place();
   }else if(card.hidden)wander();
   target=null;
  }
  portrait.onpointerup=portrait.onpointercancel=portrait.onlostpointercapture=drop;
  portrait.addEventListener("keydown",e=>{
    const v={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowDown:[0,40],ArrowUp:[0,-40]}[e.key];
    if(!v)return;
    e.preventDefault();stop();locate(x+v[0],y+v[1]);pin();
  });
  document.addEventListener("keydown",e=>{
    if(!card.hidden&&e.key==="Escape"){close();portrait.focus({preventScroll:true});}
  });
  document.addEventListener("pointerdown",e=>{if(!holder.contains(e.target))close()});
  document.addEventListener("focusin",e=>{if(!holder.contains(e.target))close()});
  document.addEventListener("visibilitychange",()=>wander());
  window.addEventListener("hashchange",close);
  window.addEventListener("resize",()=>{stop();place();wander()});
  window.addEventListener("scroll",close,{passive:true});
  $("#atlas-menu").addEventListener("close",()=>wander());
  motion.addEventListener("change",()=>{still=reduce();paint();});
  document.addEventListener("click",e=>{
    if(still)return;
    const key=e.target.closest(".save-entry,.illustrated ol button,.practice-choices button,.route-knots button,.chapters button,.star-open");
    if(key?.isConnected)pulse(key);
    if(key?.matches(".save-entry[aria-pressed=true]")){flyBookmark(key);if(visible)petJump();}
  });
  document.addEventListener("change",e=>{
   if(e.target.closest(".pack.prepared")){
      pulse($(".pack .product"));if(visible)petJump();
   }
  });
  window.addEventListener("gms-seal",()=>{
    if(visible)petJump();
    pulse($("#road-reply"));
  });
  window.addEventListener("pageshow",e=>{
    if(e.persisted){
     pet=team.find(x=>x.id===get("gms.guide.id"))||team[0];visible=get("gms-wiki-pets")!=="off";
     still=reduce();roam=get("gms.guide.roam")==="on";loadPin();close();paint();
    }
  });
  loadPin();paint();
 }
 window.GmsPet={mount};
})();
