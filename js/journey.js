(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const folder="assets/curseforge/0.1.2/";
  const media=name=>name.includes("/")?name:(name==="festival"?"assets/tales/0.1.2/play/":folder)+name+".gif";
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
    {id:"aoandon_boss",short:"青行燈",place:"百物語　／　召喚準備",name:"青行燈・澪燈",icon:"hyaku_page",start:"blue-lantern",art:"hundred-tales",hue:"#95eae8",
     entry:"帶著百物語青燈按一次就能開戰。想練原本的祭壇，就點下方五個位置放燈籠。",call:"蹲下，用主手右鍵點講台",
     q:"開戰後，一盞木框紙燈熄滅，怪談從燈裡現身。要朝哪裡揮擊？",choices:["追著黑影砍","把熄滅的燈打亮"],ok:1,
     hint:"找燈芯變灰、冒出青焰的那盞紙燈。",end:"紙燈重新亮起，怪談被收回。趁澪燈失去平衡時反擊。",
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
     entry:"空曠的平地上，雲影跑得越來越快。封光宇宙蛋在你手中微微發熱。",call:"對著天空，打開宇宙蛋",
     q:"六座光稜圍住法涅斯，只有其中一座正在蓄光。先打哪裡？",choices:["集中攻擊蓄光的光稜","依次繞過六座光稜"],ok:0,
     hint:"六座光稜與神明共用一面光幕。最亮的那一座正要出招。",end:"蓄光被截斷，光幕又碎了兩重。等最後一重散去，終幕才剛開始。",
     more:[["製作宇宙蛋","recipes.html#phanes_cosmic_egg"]]},
    {id:"hachiman_yoroi",short:"古戰場",place:"古戰場　／　殘旗下的鈴聲",name:"八幡失格大鎧",icon:"outfit_storm_musha",art:"yoroi",hue:"#ffb291",
     entry:"盔甲裡空無一人，腰間的鈴卻響了。長刀旁的草伏向同一邊。",call:"走進空鎧的視線",
     q:"面具碎了，長刀拖地，空鎧直向你衝來。哪一刻出手？",choices:["迎著刀尖衝上去","避過刀路，等他衝過身旁失衡"],ok:1,
     hint:"這柄刀比你預想的長。等腳步先亂了，再找破綻。",end:"鎧甲沉沉地歪向一側。現在，輪到你拔刀。",
     more:[["去古戰場","world.html#japan%2Fforsaken_field"]]},
    {id:"taro_maru_boss",short:"應援團",place:"應援團　／　三三七拍子",name:"太郎丸",icon:"taro_maru_boss_spawn_egg",art:"festival",hue:"#ffd296",
     entry:"應援哨的尾音還沒散，遠處的應援棒就敲了兩下。",call:"吹響三三七應援哨",
     q:"咚、咚、咚。咚、咚、咚。太郎丸高舉雙棒，最後一段要跟著打幾拍？",choices:["再打三拍","跟上七拍"],ok:1,
     hint:"團長還舉著棒子呢。聽清楚，是三、三、七。",end:"鼓點收住，團長眼眶紅了。最後七拍能跟上五拍，就足以讓他感動落淚。",more:[]},
    {id:"take_kaguya",short:"竹取",place:"竹取之里　／　石橋盡頭",name:"竹取之君・輝夜",icon:"assets/curseforge/0.1.3/players/take_kaguya-seal.gif",start:"assets/curseforge/0.1.3/theater/shows/kaguya_moon.gif",art:"assets/curseforge/0.1.3/theater/shows/kaguya_sweep.gif",hue:"#dff0b2",
     entry:"走過石橋，竹葉的聲音停了。輝夜收回望著月亮的目光，手裡的金竹一節節長了出來。",call:"向輝夜行禮",
     q:"金竹每打中你一次，就多長一節。要怎麼讓它變短？",choices:["退到更遠的地方","看準來勢，乾淨地擋下這一擊"],ok:1,
     hint:"竹節是你挨打時長出來的。反過來想一想。",end:"一節金竹應聲落地。等竹節全數削去，她會跪坐下來，那就是你的機會。",
     more:[["竹取路引","summon.html"],["動畫演出","show-013.html"]]}
  ];
  if(GmsLang.en){
    const english=[
      ["Aoandon","Hundred Tales","Aoandon Miodo","Place five soul lanterns around the lectern. Blue candle blocks work too.","Sneak and use the lectern","One of the paper lamps goes dark. A tale escapes. Where do you strike?","Chase the shadow","Strike the dark lamp","Find a grey wick with a small blue flame.","The lamp swallows the tale. Counter while Miodo is off balance."],
      ["Lantern Street","Street of Endless Night","Jorogumo, Tayu of Paradise","A red parasol turns against the wind behind the paper screens.","Lift the red curtain","Hanging from the rafters, the tayu spins. Where do you look?","Trace the bright silk to a leg","Watch the parasol tip","One thread is stretched tight.","The supporting leg slips. Step back from the tilting parasol."],
      ["Omine","Omine Okugake","Zenki and Goki","The bridge trembles. An axe hits the ground as something slips through the water.","Cross the walkway","Zenki closes in. Goki casts his chain from the flank. Where do you go?","Head straight for the axe","Move behind a post","Look for something to catch the hook.","The chain snags. Lure both guardians into the same roped circle."],
      ["Mound","The Mound and the River","Haniwa Aratama","A line of cinnabar lights up. A jade pendant gleams behind the false wall.","Take the jade","A beam sweeps from the guardian’s chest. What do you do?","Raise the bronze mirror","Rush the source","Think of how you lit the signs.","The beam turns back on the guardian. Watch the warriors on either side."],
      ["Orpheus","Hall of Orpheus","Orpheus","Pink flames light a note block between the pillars in the Nether.","Play the note block","The first wave of sound blades sweeps the hall. Where do you go?","Stay in the middle","Duck behind a pillar","Put something solid between you and the strings.","The stone stops the blades. Try batting the next one back at his heart."],
      ["First Light","Open sky","Phanes","Clouds race above the clearing. The Veiled Cosmic Egg warms in your hand.","Use the egg on a block’s top face","Six prisms surround Phanes. Only one gathers light. Which do you hit?","The charging prism","All six in order","The brightest one is about to strike.","The light breaks. The interrupted attack costs two extra veils."],
      ["Battlefield","The Forfeited Armour’s Battlefield","Hachiman","There is no one inside the armour, yet you hear bells.","Step into view","The mask breaks. A dragging blade rushes towards you. When do you strike?","Meet the blade head on","Dodge and wait for the stumble","The reach is longer than it looks.","The armour tips to one side. Now draw your blade."],
      ["Cheer Squad","Three, three, seven","Taro-maru","Six wool blocks surround a target. Two batons knock in the distance.","Use the target","Three beats, then three more. How many are in the last group?","Three again","Seven","Listen for three, three, seven.","The captain tears up. Matching five of the final seven is enough."],
      ["Kaguya","The bamboo village, past the stone bridge","Kaguya, Lady of the Bamboo","The leaves fall silent past the bridge. Kaguya looks away from the moon, and a golden stalk grows in her hand, joint by joint.","Bow to Kaguya","Each time the stalk hits you it grows another joint. How do you cut it back?","Move further away","Block one blow cleanly","The joints grow when you are hit. Turn that around.","A joint of golden bamboo drops to the ground. When none are left she kneels. That is your opening."]
    ];
    routes.forEach((r,i)=>{
      const [short,place,name,entry,call,q,a,b,hint,end]=english[i];
      Object.assign(r,{short,place,name,entry,call,q,choices:[a,b],hint,end});
    });
  }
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
        if(!im?.getAttribute("src")?.endsWith("/"+next+".gif")){
          im=new Image();im.loading="lazy";im.decoding="async";im.src=media(next);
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
          if(count===5){call.disabled=false;note.textContent="五個位置都已放好，現在可以使用講台。"}
          else note.textContent="還要放 "+(5-count)+" 個燈籠。";
        },"lamp");
        b.append(el("span"));b.setAttribute("aria-label","放置第"+(i+1)+"盞燈");b.setAttribute("aria-pressed","false");rack.append(b);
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
        window.dispatchEvent(new CustomEvent("gms-seal"));
        note.textContent=seen.length===routes.length?"已完成全部九項首領試煉。":"已收下「"+r.short+"」的朱印。";
        const next=routes.findIndex((v,i)=>i>index&&!seen.includes(v.id));
        const first=routes.findIndex(v=>!seen.includes(v.id));
        const target=next>=0?next:first>=0?first:(index+1)%routes.length;
        choice.append(button(GmsLang.L("下一站　","Next · ")+routes[target].short+"  ›",()=>open(target,true),"act"),button(GmsLang.L("重走這一段","Try again"),()=>move(0),"again"));
      }
      more.append(...(r.id==="take_kaguya"?[]:[link(index===2?"前鬼":"首領圖鑑","entities.html#"+r.id)]),...r.more.map(p=>link(...p)));
      for(const [i,b] of [...stops.children].entries()){
        const done=seen.includes(routes[i].id);
        b.setAttribute("aria-pressed",String(i===index));b.classList.toggle("stamped",done);
        b.setAttribute("aria-label",routes[i].short+(done?GmsLang.L("，已收集朱印",", complete"):""));
      }
      paint(r);
      if(focus||n===2)window.dispatchEvent(new CustomEvent("gms-trial",{detail:index}));
      if(focus){title.tabIndex=-1;title.focus({preventScroll:true});}
    }
    function open(i,focus=false){
      index=i;
      if(focus)try{history.replaceState(null,"","#"+routes[i].id)}catch{}
      move(0,focus);
      if(focus)$("road").scrollIntoView({block:"start"});
    }
    routes.forEach((r,i)=>{
      const b=button("",()=>open(i,true));const im=new Image();im.alt="";im.src=r.icon.includes("/")?r.icon:folder+"icons/"+r.icon+".png";
      b.append(im,el("span","",r.short));stops.append(b);
    });
    const route=()=>{
      const n=routes.findIndex(r=>r.id===location.hash.slice(1));
      if(n<0&&stops.querySelector("[aria-pressed]"))return;
      open(Math.max(0,n));
      if(n>=0){
        window.dispatchEvent(new CustomEvent("gms-trial",{detail:index}));
        requestAnimationFrame(()=>$("road").scrollIntoView({block:"start"}));
      }
    };
    route();window.addEventListener("hashchange",route);
    window.addEventListener("gms-island",e=>{
      if(index!==e.detail&&routes[e.detail])open(e.detail);
    });
  }
  function learn(record,labels){
    const {pretty,when}=GmsMoves;
    const moves=record.combo,lookup=new Map(moves.map(r=>[r.id,r]));
    const start=moves.find(m=>m.name===record.normals?.[0]&&m.next.length)||moves.find(m=>/^[Ln]1$/i.test(m.id)&&m.next.length)||moves.find(m=>m.next.length)||moves[0];
    const box=el("section","practice"), top=el("div","practice-top"),pick=el("select"),now=el("div","practice-now"),branches=el("div","practice-choices"),trail=el("ol","practice-path"),tools=el("div","practice-tools");
    pick.setAttribute("aria-label","從哪一招開始");
    moves.forEach((m,i)=>{pick.add(new Option(pretty(m.name),String(i)))});
    let route=[];
    top.append(el("h3","","試接一招"),pick);
    const overview=el("div","move-fan"),pearl=el("span","move-pearl"),view=el("div","move-copy");
    const token=new Image();
    if(record.icon){token.src=record.icon;token.alt="";pearl.append(token);}
    else pearl.textContent=GmsLang.tr(record.name)[0];
    overview.append(pearl,view);
    const back=button("退一招",()=>{if(route.length>1)route.pop();draw()});
    const restart=button("回到起手式",()=>reset(start));
    tools.append(back,restart);now.setAttribute("aria-live","polite");
    box.append(top,trail,now,branches,tools);
    pick.onchange=()=>reset(moves[Number(pick.value)]);
    function draw(){
      const m=route[route.length-1].move;
      pick.value=String(moves.indexOf(route[0].move));
      trail.replaceChildren();
      const cut=Math.max(0,route.length-7);
      for(let i=cut;i<route.length;i++){
        const step=route[i],li=el("li");
        const title=pretty(step.move.name),jump=button("",()=>{route.length=i+1;draw();(branches.querySelector("button")||pick).focus({preventScroll:true})});
        jump.setAttribute("aria-label","回到第"+(i+1)+"招　"+title);
        jump.disabled=i===route.length-1;
        jump.append(el("small","",step.input||"起手"),el("span","",title));
        if(step.when)jump.title=step.when;
        li.append(jump);trail.append(li);
      }
      trail.hidden=route.length<=1;
      back.disabled=route.length<=1;
      restart.disabled=route.length<=1&&m===start;
      const current=route.at(-1);
      now.replaceChildren(overview);
      const what=current.input?[current.input,current.when].filter(Boolean).join("　·　"):"起手式";
      view.replaceChildren(el("small","",what),el("strong","",pretty(m.name)));
      if(!quiet&&!document.documentElement.classList.contains("motion-rest")&&route.length>1)pearl.animate([{rotate:"-17deg",scale:.72},{rotate:"7deg",scale:1.08},{rotate:"0deg",scale:1}],{duration:360});
      if(m.design&&m.design!==m.name&&(!GmsLang.en||GmsLang.tr(m.design)!==m.design))now.append(el("p","",m.design));
      branches.replaceChildren();
      for(const n of m.next){
        const to=lookup.get(n.target);if(!to)continue;
        const b=button("",()=>{route.push({move:to,input:labels[n.input]||n.input,when:when(n.condition)});draw();(branches.querySelector("button")||back).focus({preventScroll:true})});
        b.dataset.key=n.input.includes("hold")?"hold":n.input.endsWith("L")?"left":"right";
        b.append(el("kbd","",labels[n.input]||n.input),el("span","",pretty(to.name)));
        if(n.condition)b.append(el("small","",when(n.condition)));
        branches.append(b);
      }
      if(!branches.childElementCount)branches.append(el("p","","這一招在此收勢。退回前一步，試試別的刀路。"));
    }
    function reset(m){route=[{move:m}];draw()}
    reset(start);return box;
  }
  function pack(recipe){
    const shaped=!!recipe.pattern?.length;
    const order=shaped?Array.from({length:9},(_,i)=>recipe.key[recipe.pattern[Math.floor(i/3)]?.[i%3]]||""):(recipe.ingredients||[]);
    const names=[...new Set(order.filter(Boolean))];
    if(!names.length)return null;
    const box=el("section","pack"),result=el("p"),center=el("div","assembly"),board=el("div","workbench"),bag=el("div","pouch"),product=el("div","product");
    const crafting=recipe.category.includes("工作台");
    board.classList.toggle("smelting",!crafting);
    const caption=shaped?"按圖擺放，點材料可標記備齊。":crafting?"這張配方可以任意排列。點材料可標記備齊。":"點材料可標記備齊。";
    box.append(el("h3","","備好材料"),el("p","bench-caption",caption),center,bag);
    result.setAttribute("role","status");box.append(result);
    const entries=new Map();
    const mc={"烈焰粉":"blaze_powder","鎖鏈":"chain","靈魂燈籠":"soul_lantern","地獄之星":"nether_star","獄髓劍":"netherite_sword","紫水晶碎片":"amethyst_shard","金錠":"gold_ingot","終界水晶":"end_crystal","獄髓錠":"netherite_ingot","終界之眼":"ender_eye","附魔書":"enchanted_book"};
    const picture=(path)=>{const im=new Image();im.src=path;im.alt="";im.draggable=false;return im;};
    for(const name of names){
      const n=order.filter(v=>v===name).length,entry=WIKI_DATA.catalog.items.find(x=>x.name===name&&recipe.ingredientIds.includes("godsmadseason:"+x.id));
      const line=el("label"),b=el("input");
      b.type="checkbox";
      line.append(b,el("span","",name+(n>1?" × "+n:"")));bag.append(line);
      entries.set(name,{b,src:entry?.icon||(mc[name]&&"assets/mc/item_"+mc[name]+".png"),tiles:[]});
    }
    const cells=crafting?9:order.length;
    for(let i=0;i<cells;i++){
      const name=order[i];
      if(!name){board.append(el("span","slot-blank"));continue;}
      const data=entries.get(name),cell=button("",()=>data.b.click(),"ingredient");
      cell.title=name;cell.setAttribute("aria-label","標記材料　"+name);cell.setAttribute("aria-pressed","false");
      if(data.src)cell.append(picture(data.src));
      else cell.append(el("span","",name));
      data.tiles.push(cell);board.append(cell);
    }
    if(recipe.icon)product.append(picture(recipe.icon));
    else product.append(el("span","",recipe.name));
    product.append(el("b","","× "+recipe.qty));
    center.append(board,el("span","forge-arrow","⟶"),product);
    box.onchange=()=>{
      let done=true;
      for(const {b,tiles} of entries.values()){
        if(!b.checked)done=false;
        for(const t of tiles)t.setAttribute("aria-pressed",String(b.checked));
      }
      box.classList.toggle("prepared",done);
      result.textContent=done?GmsLang.L("材料到齊，可以製作"+recipe.name+"了。","Ready to craft "+GmsLang.tr(recipe.name)+"."):"";
    };
    return box;
  }
  function detail(panel,r,page,labels){
    const anchor=panel.querySelector(".detail-description")||panel.querySelector(".detail-badges");
    const lesson=GmsField.entry(page,r.id);
    if(lesson&&anchor){
      const go=link("▶　"+GmsLang.L("動畫教學","Watch lesson")+"　"+lesson.title+" ›","guide.html#"+lesson.id);
      go.className="fg-lesson-link";anchor.after(go);
    }
    if(page==="weapons"&&r.combo?.length)anchor.after(learn(r,labels));
    if(page==="recipes"){
      const bag=pack(r);if(bag)anchor.after(bag);
    }
    const routesToVisit={"japan/omine_okugake":"zenki_boss","japan/kofun":"haniwa_boss","japan/flower_street":"jorogumo_boss","underworld/orpheus_hall":"orpheus_boss","japan/forsaken_field":"hachiman_yoroi"};
    const visit=routes.find(p=>p.id===(page==="world"?routesToVisit[r.id]:page==="entities"?(r.id==="goki_boss"?"zenki_boss":r.id):null));
    const places={"japan/omine_okugake":"omine","japan/kofun":"kofun","japan/flower_street":"flower-street","underworld/orpheus_hall":"orpheus-hall","yuki_onna_manor":"snow-manor","momiji_shrine":"maple-shrine"};
    const art=page==="world"?places[r.id]:visit?.art;
    if(!visit&&!art)return;
    const card=el("div","road-inset");
    if(art&&!quiet&&!document.documentElement.classList.contains("motion-rest")){
      const picture=new Image();picture.alt=r.name;picture.src=media(art);picture.loading="lazy";picture.decoding="async";card.append(picture);
    }
    if(visit)card.append(link("首領試煉　"+visit.short+"  ›","index.html#"+visit.id));
    anchor.after(card);
  }
  window.GmsJourney={detail,routes};
  document.addEventListener("DOMContentLoaded",begin);
})();
