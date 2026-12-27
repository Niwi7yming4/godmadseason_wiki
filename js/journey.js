(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const folder="assets/curseforge/0.1.2/";
  const quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(tag,cls,txt) {
    const x=document.createElement(tag);
    if(cls)x.className=cls;
    if(txt!=null)x.textContent=txt;
    return x;
  }
  function button(label,fn,cls="") {
    const b=el("button",cls,label);b.type="button";b.onclick=fn;return b;
  }
  function link(label,url) {
    const a=el("a","",label);a.href=url;return a;
  }
  const routes=[
    {id:"aoandon_boss",short:"青行燈",place:"百物語　／　最後一盞",name:"青行燈・澪燈",icon:"hyaku_page",start:"blue-lantern",art:"hundred-tales",hue:"#95eae8",
     entry:"澪燈翻開最後一頁。講台邊的五盞靈魂燈籠都熄了。替她一盞盞點亮吧。",call:"蹲下，用主手輕觸講台",
     q:"一盞燈突然熄了，黑影從燈裡鑽了出來。你的刀該往哪兒去？",choices:["追著黑影砍","把熄滅的燈打亮"],ok:1,
     hint:"影子跑得比你快。還記得牠從哪裡鑽出來嗎？",end:"青焰一跳，影子被吸回燈裡。澪燈笑了，伸手又翻過一頁。",
     more:[["怪談抄本","recipes.html#kaidan_codex"],["旅人澪燈","entities.html#aoandon"]]},
    {id:"jorogumo_boss",short:"常夜遊郭",place:"常夜遊郭　／　傘下蛛絲",name:"絡新婦・極樂太夫",icon:"flower_parasol",start:"flower-street",art:"jorogumo",hue:"#ffb39b",
     entry:"紅燈籠一路亮到花街深處。紙門之後，紅傘正在逆著風慢慢轉。",call:"掀開紅簾",
     q:"太夫倒懸在屋梁上。她的蛛足隨傘轉個不停，先瞧哪裡？",choices:["沿發亮的蛛絲找承重的腿","盯著傘尖追"],ok:0,
     hint:"傘尖畫了一整個圈。屋梁下有一根蛛絲突然繃緊了。",end:"撐住身子的蛛足一鬆，紅傘偏了。退一步，別讓傘沿擦過肩膀。",
     more:[["常夜遊郭","world.html#japan%2Fflower_street"],["極樂紅傘","recipes.html#flower_parasol"]]},
    {id:"zenki_boss",short:"大峰奧駈",place:"大峰奧駈　／　水聲與斧聲",name:"前鬼與後鬼",icon:"sacred_horagai",start:"omine",art:"twin-oni",hue:"#90dae7",
     entry:"山門後的木橋晃了一下。先是重斧落地的聲音，接著，有東西從你腳邊的水裡游過。",call:"踏上棧道",
     q:"前鬼舉斧逼近，後鬼的水鏈正從側面甩來。往哪裡走？",choices:["背對後鬼，直衝斧下","繞向木樁，讓水鏈撞上去"],ok:1,
     hint:"視野裡只剩那柄斧頭，再回身就晚了。試著借山道上的東西擋一下。",end:"水鏈在木樁上絞緊。趁兩鬼還在眼前，把他們帶到同一圈注連繩裡。",
     more:[["後鬼","entities.html#goki_boss"],["山道","world.html#japan%2Fomine_okugake"]]},
    {id:"haniwa_boss",short:"黃泉橫穴",place:"黃泉橫穴　／　朱砂石壁",name:"千引守・埴輪荒魂",icon:"jpn_kofun_mirror",start:"kofun",art:"haniwa",hue:"#ffd18b",
     entry:"朱砂紋接成一道細線，牆後露出一枚翡翠勾玉。手裡的銅鏡漸漸暖了。",call:"拿起供台上的勾玉",
     q:"石室在震。守衛胸前的光束照到腳邊，兩旁的埴輪也開始動了。",choices:["舉起銅鏡迎光","收起銅鏡，衝向光源"],ok:0,
     hint:"光束逼得人睜不開眼。剛才是靠什麼把光送上石壁的？",end:"銅鏡把光束送回守衛胸前。武人埴輪已經爬起來，別忘了照看兩側。",
     more:[["橫穴入口","world.html#japan%2Fkofun"],["製作銅鏡","recipes.html#jpn_kofun_mirror"]]},
    {id:"orpheus_boss",short:"冥府琴殿",place:"俄耳甫斯冥殿　／　斷弦",name:"俄耳甫斯",icon:"orpheus_heart_core",start:"orpheus-hall",art:"orpheus",hue:"#f6aeec",
     entry:"走進地獄深處的琴殿，粉色的火光映在石柱上。殿心的音階盒只等你奏出第一個音。",call:"敲響音階盒",
     q:"琴弦顫動，第一波音刃橫掃大殿。兩根石柱就在身側。",choices:["站在殿心，等待琴聲停下","閃到石柱後面"],ok:1,
     hint:"琴聲還沒停，第二波就來了。身旁有什麼能隔開你和琴弦？",end:"石柱截斷了音刃。下一道來時，試著把它打回他胸口的光。",
     more:[["冥殿入口","world.html#underworld%2Forpheus_hall"],["試奏骨琴","weapons.html#orpheus_lyre"]]},
    {id:"phanes",short:"初光",place:"露天平地　／　七十重光幕",name:"法涅斯",icon:"phanes_cosmic_egg",art:"phanes",hue:"#ffe29a",
     entry:"空曠的平地上，雲影跑得越來越快。封光宇宙蛋在你手中微微發熱。",call:"對準方塊頂面，打開宇宙蛋",
     q:"六座光稜圍住法涅斯，只有其中一座正在蓄光。先打哪裡？",choices:["集中攻擊蓄光的光稜","依次繞過六座光稜"],ok:0,
     hint:"六座光稜與神明共用一面光幕。最亮的那一座正要出招。",end:"蓄光被截斷，光幕又碎了兩重。等最後一重散去，終幕才剛開始。",
     more:[["製作宇宙蛋","recipes.html#phanes_cosmic_egg"]]},
    {id:"hachiman_yoroi",short:"古戰場",place:"古戰場　／　殘旗下的鈴聲",name:"八幡失格大鎧",icon:"outfit_storm_musha",art:"yoroi",hue:"#ffb291",
     entry:"盔甲裡空無一人，腰間的鈴卻響了。長刀旁的草伏向同一邊。",call:"走進空鎧的視線",
     q:"面具碎了，長刀拖地，空鎧直向你衝來。哪一刻出手？",choices:["迎著刀尖衝上去","避過刀路，等他衝過身旁失衡"],ok:1,
     hint:"這柄刀比你預想的長。等腳步先亂了，再找破綻。",end:"鎧甲沉沉地歪向一側。現在，輪到你拔刀。",
     more:[["去古戰場","world.html#japan%2Fforsaken_field"]]},
    {id:"taro_maru_boss",short:"應援團",place:"應援團　／　三三七拍子",name:"太郎丸",icon:"taro_maru_boss_spawn_egg",art:"taro-maru",hue:"#ffd296",
     entry:"標靶旁的六塊紅白羊毛鋪好了。遠處，應援棒敲了兩下。",call:"用主手敲一下標靶",
     q:"咚、咚、咚。咚、咚、咚。太郎丸高舉雙棒，最後一段要跟著打幾拍？",choices:["再打三拍","跟上七拍"],ok:1,
     hint:"團長還舉著棒子呢。聽清楚，是三、三、七。",end:"鼓點收住，團長眼眶紅了。最後七拍能跟上五拍，就足以讓他感動落淚。",more:[]}
  ];
  function begin(){
    if(!$("road"))return;
    const film=$("road-film"), place=$("road-place"), title=$("road-title"), scene=$("road-scene"), choice=$("road-choice"),note=$("road-reply"),more=$("road-clues"),stops=$("road-stops"),motion=$("road-motion");
    let playing=!quiet, stage=0, index=0, id="", seen=[];
    const saveKey="gms.wiki.stamps.012";
    try{const saved=JSON.parse(localStorage.getItem(saveKey));if(Array.isArray(saved))seen=routes.map(r=>r.id).filter(k=>saved.includes(k))}catch{}
    function paint(r) {
      const next=stage?r.art:r.start||r.art;
      const alt=stage?r.name:r.place;
      if(!playing){
        film.replaceChildren(el("span","still-name",alt));
        id="";
      }else if(id!==next){
        let im=film.querySelector("img");
        if(!im||!im.getAttribute("src").endsWith("/"+next+".gif")){
          im=new Image();im.decoding="async";im.src=folder+next+".gif";
        }
        im.alt=alt;
        im.onerror=()=>{id="";film.replaceChildren(el("span","still-name",alt))};
        film.replaceChildren(im);id=next;
      }
      motion.textContent=playing?"收起動圖":"看動圖";
      motion.setAttribute("aria-pressed",String(playing));
    }
    motion.onclick=()=>{playing=!playing;paint(routes[index])};
    function lit(r){
      const rack=el("div","lamps"),call=button(r.call,()=>move(1),"act");
      call.disabled=true;
      let count=0;
      for(let i=0;i<5;i++){
        const b=button("",()=>{
          if(b.getAttribute("aria-pressed")==="true")return;
          b.setAttribute("aria-pressed","true");count++;
          if(count===5){call.disabled=false;note.textContent="火光連成了一線。輪到你翻頁了。"}
          else note.textContent=["","第一簇青焰冒了出來。","兩道影子藏進書脊。","有人在你耳邊輕笑。","還差最後一盞。"][count];
        },"lamp");
        b.append(el("span"));b.setAttribute("aria-label","點亮第"+(i+1)+"盞燈");b.setAttribute("aria-pressed","false");rack.append(b);
      }
      choice.append(rack,call);
    }
    function move(n,focus=true){
      stage=n;
      const r=routes[index];
      $("road").style.setProperty("--flame",r.hue);
      title.textContent=r.name;place.textContent=r.place;
      scene.textContent=[r.entry,r.q,r.end][stage];
      choice.replaceChildren();note.textContent="";more.replaceChildren();
      if(n===0){
        if(index===0)lit(r);
        else choice.append(button(r.call,()=>move(1),"act"));
      }else if(n===1){
        r.choices.forEach((t,i)=>{
          const b=button(t,()=>{if(i===r.ok)move(2);else{note.textContent=r.hint;b.classList.add("miss")}},"act");
          choice.append(b);
        });
      }else{
        if(!seen.includes(r.id)){seen.push(r.id);try{localStorage.setItem(saveKey,JSON.stringify(seen))}catch{}}
        note.textContent=seen.length===routes.length?"八枚朱印齊了。這一夜，你也成了說書人。":"已收下「"+r.short+"」的朱印。";
        const next=routes.findIndex((v,i)=>i>index&&!seen.includes(v.id));
        const first=routes.findIndex(v=>!seen.includes(v.id));
        const target=next>=0?next:first>=0?first:(index+1)%routes.length;
        choice.append(button("下一站　"+routes[target].short+"  ›",()=>open(target,true),"act"),button("重走這一段",()=>move(0),"again"));
      }
      more.append(link(index===2?"前鬼":"首領圖鑑","entities.html#"+r.id),...r.more.map(p=>link(...p)));
      for(const [i,b] of [...stops.children].entries()){
        const done=seen.includes(routes[i].id);
        b.setAttribute("aria-pressed",String(i===index));b.classList.toggle("stamped",done);
        b.setAttribute("aria-label",routes[i].short+(done?"，已收集朱印":""));
      }
      paint(r);
      if(focus){title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    function open(i,focus=false){
      index=i;
      if(focus)try{history.replaceState(null,"","#"+routes[i].id)}catch{}
      move(0,focus);
    }
    routes.forEach((r,i)=>{
      const b=button("",()=>open(i,true));const im=new Image();im.alt="";im.src=folder+"icons/"+r.icon+".png";
      b.append(im,el("span","",r.short));stops.append(b);
    });
    const route=()=>open(Math.max(0,routes.findIndex(r=>r.id===location.hash.slice(1))));
    route();window.addEventListener("hashchange",route);
  }
  function learn(record,labels){
    const moves=record.combo,lookup=new Map(moves.map(r=>[r.id,r]));
    const start=moves.find(m=>m.name===record.normals?.[0]&&m.next.length)||moves.find(m=>/^[Ln]1$/i.test(m.id)&&m.next.length)||moves.find(m=>m.next.length)||moves[0];
    const box=el("section","practice"), top=el("div","practice-top"),pick=el("select"),now=el("div","practice-now"),branches=el("div","practice-choices"),trail=el("ol","practice-path"),tools=el("div","practice-tools");
    pick.setAttribute("aria-label","從哪一招開始");
    moves.forEach((m,i)=>{pick.add(new Option(m.name,String(i)))});
    let route=[];
    top.append(el("h3","","試接一招"),pick);
    const back=button("退一招",()=>{if(route.length>1)route.pop();draw()});
    const restart=button("回到起手式",()=>reset(start));
    tools.append(back,restart);now.setAttribute("aria-live","polite");
    box.append(top,trail,now,branches,tools);
    pick.onchange=()=>reset(moves[Number(pick.value)]);
    function draw(){
      const m=route[route.length-1].move;
      pick.value=String(moves.indexOf(route[0].move));
      trail.replaceChildren();
      for(const step of route.slice(-7))trail.append(el("li","",step.move.name));
      trail.hidden=route.length<=1;
      back.disabled=route.length<=1;
      restart.disabled=route.length<=1&&m===start;
      now.replaceChildren(el("strong","",m.name));
      if(m.design&&m.design!==m.name)now.append(el("p","",m.design));
      branches.replaceChildren();
      for(const n of m.next){
        const to=lookup.get(n.target);if(!to)continue;
        const b=button("",()=>{route.push({move:to});draw();(branches.querySelector("button")||back).focus({preventScroll:true})});
        b.append(el("kbd","",labels[n.input]||n.input),el("span","",to.name));
        if(n.condition)b.append(el("small","",n.condition));
        branches.append(b);
      }
      if(!branches.childElementCount)branches.append(el("p","","這一招在此收勢。退回前一步，試試別的刀路。"));
    }
    function reset(m){route=[{move:m}];draw()}
    reset(start);return box;
  }
  function pack(recipe){
    const ingredients=recipe.ingredients?.length?recipe.ingredients:Object.values(recipe.key||{});
    if(!ingredients.length)return null;
    const box=el("section","pack"),head=el("h3","","備好材料"),result=el("p");
    result.setAttribute("role","status");box.append(head);
    const pieces=new Map();
    if(recipe.pattern?.length){
      for(const code of recipe.pattern.join(""))if(recipe.key[code])pieces.set(recipe.key[code],(pieces.get(recipe.key[code])||0)+1);
    }else for(const v of ingredients)pieces.set(v,(pieces.get(v)||0)+1);
    for(const [name,n]of pieces){
      const line=el("label"),b=el("input");b.type="checkbox";
      line.append(b,el("span","",name+(n>1?" × "+n:"")));box.append(line);
    }
    box.onchange=()=>{result.textContent=box.querySelector("input:not(:checked)")?"":"材料到齊，可以製作"+recipe.name+"了。"};
    box.append(result);return box;
  }
  function detail(panel,r,page,labels){
    const anchor=panel.querySelector(".detail-description")||panel.querySelector(".detail-badges");
    if(page==="weapons"&&r.combo?.length)anchor.after(learn(r,labels));
    if(page==="recipes"){
      const bag=pack(r);if(bag)panel.append(bag);
    }
    const routesToVisit={"japan/omine_okugake":"zenki_boss","japan/kofun":"haniwa_boss","japan/flower_street":"jorogumo_boss","underworld/orpheus_hall":"orpheus_boss","japan/forsaken_field":"hachiman_yoroi"};
    const visit=routes.find(p=>p.id===(page==="world"?routesToVisit[r.id]:page==="entities"?(r.id==="goki_boss"?"zenki_boss":r.id):null));
    const places={"japan/omine_okugake":"omine","japan/kofun":"kofun","japan/flower_street":"flower-street","underworld/orpheus_hall":"orpheus-hall","yuki_onna_manor":"snow-manor","momiji_shrine":"maple-shrine"};
    const art=page==="world"?places[r.id]:visit?.art;
    if(!visit&&!art)return;
    const card=el("div","road-inset");
    if(art&&!quiet){
      const picture=new Image();picture.alt=r.name;picture.src=folder+art+".gif";picture.loading="lazy";picture.decoding="async";card.append(picture);
    }
    if(visit)card.append(link("走一趟　"+visit.short+"  ›","index.html#"+visit.id));
    anchor.after(card);
  }
  window.GmsJourney={detail};
  document.addEventListener("DOMContentLoaded",begin);
})();
