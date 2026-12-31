/* Site navigation and cross-references. All links work on file:// as well as Pages. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const cat = window.WIKI_DATA.catalog;
  const icons = "assets/curseforge/0.1.2/icons/";
  const older = "assets/catalog_icons/0.1.1/";
  const page = document.body.dataset.page;
  const file = location.pathname.split("/").pop() || "index.html";
  const sections = {
    weapons:["神兵連段",older+"avici.png"], executions:["雙人處決",icons+"amaterasu_sunblade.png"],
    scrolls:["神器古卷",icons+"artifact_scrolls.png"], equipment:["裝備服飾",older+"baize.png"],
    entities:["神明與生態",icons+"aoandon_glasses.png"], world:["世界與祭壇",icons+"jpn_kofun_mirror.png"],
    items:["物品圖鑑",icons+"hyaku_paper_lantern.png"], recipes:["製作配方",icons+"kaidan_codex.png"],
    symbionts:["符生宿主",older+"symbiont_adonis_blood_rose.png"], advancements:["行旅進度",older+"nest_small_key.png"],
    vfx:["招式光影",icons+"phanes_cosmic_egg.png"], search:["全站搜尋",icons+"hyaku_page.png"]
  };
  const groups = [
    ["戰鬥",["weapons","executions","scrolls","equipment"]],
    ["探索",["entities","world","advancements","vfx"]],
    ["製作",["items","recipes","symbionts","search"]],
    ["竹取月宴 0.1.3",[["食事篇","food.html"],["料理特效篇","food-effects.html"],["居民食堂","residents.html"],["山海生態","wildlife.html"],["召喚篇","summon.html"],["減負篇","ease.html"],["動畫演出","show-013.html"]]],
    ["版本與說明",[
      ["行旅動畫導覽","guide.html"],["版本更新","versions.html"],["歷代典藏","archive.html"],["封面典藏","covers.html"],["旅人須知","agents.html"],["我是巨人我驕傲","i-am-giant-and-proud/index.html"],["0.1.0 回歸指南","versions-0.1.0-to-0.1.2.html"]
    ]]
  ];
  const el=(tag,cls="",text="")=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text)node.textContent=text;
    return node;
  };
  function link(text,url,cls="",icon){
    const a=el("a",cls);
    a.href=url;
    if(icon){const img=new Image();img.src=icon;img.alt="";a.append(img);}
    a.append(document.createTextNode(text));
    if(url===file)a.setAttribute("aria-current","page");
    return a;
  }
  const recordKey=(p,r)=>p+"/"+r.id;
  const href=(p,id)=>p+".html#"+encodeURIComponent(id);
  function resolve(key) {
    if(typeof key!=="string")return;
    const p=key.split("/")[0];
    if(!Object.hasOwn(sections,p))return;
    const row=cat[p]?.find(r=>r.id===key.slice(p.length+1));
    return row && [p,row];
  }
  function reference(p,r,label){
    const a=link(label||r.name,href(p,r.id),"ref-entry",r.icon||sections[p][1]);
    a.append(el("small","",sections[p][0]));
    return a;
  }
  const saved={},keys=["marks","recent"];
  let canSave=true;
  function load(){
    for(const k of keys){
      try{
        const list=JSON.parse(localStorage.getItem("gms.atlas."+k));
        saved[k]=Array.isArray(list)?list.filter(resolve):[];
      }catch{canSave=false;saved[k]??=[];}
    }
  }
  function store(k){
    try{localStorage.setItem("gms.atlas."+k,JSON.stringify(saved[k]));}catch{canSave=false;}
  }
  function visit(key){
    saved.recent=[key,...saved.recent.filter(x=>x!==key)].slice(0,8);
    store("recent");
  }
  function library(){
    const list=$("personal");
    list.replaceChildren();
    for(const [k,title,blank] of [["marks","我的書籤","讀到想留下的招式，按篇名旁的「收藏」。下次從這裡翻回去。"],["recent","最近翻閱","沿途翻過的最後八篇會留在這裡。"]]){
      const h=el("h3","",title);
      list.append(h);
      if(!saved[k].length)list.append(el("p","",blank));
      else for(const key of saved[k]){
        const [p,r]=resolve(key);
        const row=el("div","shelf-line");row.append(reference(p,r));
        if(k==="marks"){
          const del=el("button","unmark","移除");
          del.setAttribute("aria-label","移除書籤　"+r.name);
          del.onclick=()=>{saved.marks=saved.marks.filter(v=>v!==key);store("marks");library();syncStar();};
          row.append(del);
        }
        list.append(row);
      }
    }
    list.append(el("p","privacy",canSave?"書籤與紀錄只存在目前的瀏覽器。":"目前無法儲存。這次標記只在本頁有效。"));
    if(saved.recent.length){
      const clear=el("button","unmark","清除查閱紀錄");
      clear.onclick=()=>{saved.recent=[];store("recent");library();};
      list.append(clear);
    }
  }
  function syncStar(){
    const b=$("save-entry");
    if(!b)return;
    const on=saved.marks.includes(b.dataset.key);
    b.setAttribute("aria-pressed",String(on));b.textContent=on?"已收藏":"收藏";
  }
  function related(panel,p,r){
    const id=r.id, paths=new Map();
    function include(page,target,label){
      const found=cat[page]?.find(item=>item.id===target);
      if(found&&!(page===p&&target===id))
        paths.set(recordKey(page,found),[page,found,label]);
    }
    if(p==="recipes"){
      include("items",r.resultId.replace(/^godsmadseason:/,""));
      for(const k of r.ingredientIds||[])if(k.startsWith("godsmadseason:"))include("items",k.split(":")[1]);
    }
    if(p==="items"||p==="weapons"||p==="equipment"){
      const name="godsmadseason:"+id;
      for(const row of cat.recipes){
        if(row.ingredientIds?.includes(name))include("recipes",row.id,"可製作　"+row.name);
        if(p!=="items"&&row.resultId===name)include("recipes",row.id);
      }
      if(p==="items"||p==="equipment")include(p==="items"?"equipment":"items",id);
      if(p!=="items")for(const row of cat.symbionts)if(row.hosts.some(h=>h.id===id))include("symbionts",row.id);
    }
    if(p==="entities"&&["murasaki_no_ue","aoandon","amefuri_kozo","yuki_onna"].includes(id)){
      const nav=el("nav","tales-index"),moon=id==="murasaki_no_ue",page=moon?"moon-2":id==="amefuri_kozo"?"2":id==="yuki_onna"?"3":"1";
      nav.append(link(moon?"紫之上演《竹取物語》":"《雪夜回信》","index.html#popup-"+page),link("紙芝居","index.html#kamishibai-"+page));
      panel.querySelector(".detail-heading").after(nav);
    }
    if(p==="entities"&&id==="aoandon_boss"){
      const nav=el("nav","tales-index");
      for(const [name,part] of [["召喚條件","summon"],["鬼手掙脫","grip"],["燈火機制","lantern"],["戰利品","loot"]])
        nav.append(link(name,"index.html#tale-"+part+"-notes"));
      nav.append(link("澪燈的立體書","index.html#theatre-aoandon"),link("紙芝居・雪夜回信","index.html#kamishibai"));
      panel.querySelector(".detail-heading").after(nav);
      for(const key of ["hyaku_page","aoandon_glasses","kaidan_codex","hyaku_paper_lantern"])include("items",key);
    }
    if(p==="items"&&["hyaku_page","aoandon_glasses","kaidan_codex","hyaku_paper_lantern"].includes(id))include("entities","aoandon_boss","掉落　青行燈・澪燈");
    if(p==="items"&&r.id.endsWith("_spawn_egg"))include("entities",r.id.slice(0,-10));
    if(p==="symbionts")include("items","symbiont_"+id);
    if(p==="items"&&id.startsWith("symbiont_"))include("symbionts",id.slice(9));
    if(!paths.size)return;
    const box=el("details","detail-section related-pages");
    box.open=paths.size<7;
    box.append(el("summary","","相關條目　"+paths.size));
    for(const row of paths.values())box.append(reference(...row));
    panel.append(box);
  }
  function decorate(panel,p,r,explicit){
    const key=recordKey(p,r);
    const b=el("button","save-entry");b.type="button";b.id="save-entry";b.dataset.key=key;
    b.onclick=()=>{
      const has=saved.marks.includes(key);
      saved.marks=has?saved.marks.filter(x=>x!==key):[key,...saved.marks];
      store("marks");syncStar();
    };
    panel.querySelector(".detail-heading").append(b);syncStar();
    if(explicit)visit(key);
    related(panel,p,r);
    panel.dataset.kind=p;
    window.GmsThreads?.attach(panel,p,r);
    window.GmsBook?.insert(panel,p,r);
    panel.scrollTop=0;
  }
  function renderMenu(){
    const tree=$("sideTree");
    for(const [title,entries] of groups){
      const block=el("section");block.append(el("h3","",title));
      for(const id of entries){
        const a=Array.isArray(id)?link(...id):link(sections[id][0],id+".html","",sections[id][1]);
        block.append(a);
      }
      tree.append(block);
    }
    const more=el("div","atlas-extra");
    more.innerHTML='<a href="index.html#voyage">試煉地圖</a><a href="index.html#tale-summon">百物語</a><a href="index.html#theatre">翻頁劇場</a><a href="index.html#kamishibai-moon-1">紙芝居</a><a href="index.html#bindings">按鍵與操作</a><button id="bgmToggleBtn">音樂　關</button><button id="petToggleBtn">桌寵</button><button id="petChooser">選擇桌寵</button><button id="petEffects">小動畫</button>';
    tree.append(more);
  }
  function search(){
    const q=$("quick-find"),area=$("quick-links");
    let entries;
    function fill(){
      const word=q.value.toLowerCase().trim();
      area.replaceChildren(el("h3","",word?"搜尋結果":"常用條目"));
      if(!word){
        for(const k of ["entities/aoandon_boss","scrolls/rite_steps","executions/avici","recipes/artifact_scrolls","world/japan/flower_street"]){
          const pair=resolve(k);if(pair)area.append(reference(...pair));
        }
      }else{
        entries??=Object.entries(cat).flatMap(([p,rows])=>rows.map(r=>[p,r,(r.name+" "+GmsLang.tr(r.name)+" "+r.id+" "+r.category+" "+(r.combo||[]).map(m=>m.name+" "+GmsMoves.pretty(m.name)).join(" ")).toLowerCase()]));
        for(const [zh,en,file,topics] of [
          ["料理特效篇","Food Effects","food-effects","第一人稱 吃飯 下廚 飲食 特殊演出 first person eating cooking"],
          ["居民食堂","Town Dining","residents","村民 三城 掌廚 贈禮 villager gifts residents"],
          ["山海生態","Wildlife","wildlife","野生生物 動物 赴席 野餐 餵食 水族 picnic feeding animals"]
        ]) if((zh+" "+en+" "+topics).toLowerCase().includes(word))
          area.append(link(GmsLang.L(zh,en),file+".html","ref-entry"));
        const matches=entries.filter(row=>row[2].includes(word)).sort((a,b)=>a[2].indexOf(word)-b[2].indexOf(word));
        for(const [p,r] of matches.slice(0,7))area.append(reference(p,r));
      }
      area.append(link(word?"全文搜尋「"+q.value.trim()+"」　›":"開啟全站搜尋　›","search.html?q="+encodeURIComponent(q.value.trim()),"all-links"));
    }
    q.addEventListener("input",fill);
    q.addEventListener("keydown",e=>{
      if(e.isComposing)return;
      if(e.key==="Enter")area.querySelector(".all-links").click();
      if(e.key==="ArrowDown"){e.preventDefault();area.querySelector("a")?.focus();}
    });
    area.addEventListener("keydown",e=>{
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){
        e.preventDefault();
        if(e.key==="ArrowDown")e.target.nextElementSibling?.focus();
        else if(e.target.previousElementSibling?.matches("a"))e.target.previousElementSibling.focus();
        else q.focus();
      }
    });
    fill();
  }
  function menus(){
    const dialog=$("atlas-menu"),head=$("menu-title");
    const areas={sideTree:"全站目錄",personal:"書籤與紀錄",lookup:"全站搜尋"};
    function open(id){
      for(const k of Object.keys(areas))$(k).hidden=id!==k;
      head.textContent=areas[id];
      if(id==="personal")library();
      dialog.showModal();
      if(id==="lookup")$("quick-find").select();
    }
    for(const b of document.querySelectorAll("[data-panel]"))b.onclick=()=>open(b.dataset.panel);
    document.addEventListener("keydown",e=>{
      if(e.key!=="/"||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||document.querySelector("dialog[open]")||e.target.matches("input,textarea,select,[contenteditable]"))return;
      e.preventDefault();open("lookup");
    });
    dialog.onclick=e=>{if(e.target===dialog||e.target.closest("a, .close-book"))dialog.close();};
    search();
  }
  function illustrate(){
    const front=document.querySelector(".stage > :is(.catalog-header,.edition,.catalog-section:has(> h1)):first-child");
    if(front){
      const canvas=el("canvas","panorama");
      canvas.setAttribute("aria-hidden","true");
      GmsArt.landscape(canvas,1040,230,false,{banner:true,chapter:page});
      front.classList.add("atlas-head");front.prepend(canvas);
      const h=front.querySelector("h1");
      if(h){
        const chinese=h.querySelector('[data-copy-lang="zh"]');
        if(chinese)GmsArt.title(chinese);
        else if(!h.firstElementChild){
          const halves=h.textContent.match(/^([0-9. →·　]+)([一-鿿・]+)$/);
          if(halves){
            const name=el("span","",halves[2]);
            h.replaceChildren(el("small","edition-no",halves[1].trim().replace(/·$/,"")),name);
            GmsArt.title(name);
          }else GmsArt.title(h);
        }
      }
      if(sections[page]&&!window.GmsThreads){
        const im=new Image();im.src=sections[page][1];im.alt="";im.className="votive";
        front.append(im);
      }
    }
    document.querySelectorAll("[data-letter]").forEach(h=>GmsArt.title(h));
    if(location.hash==="#bindings"&&$("bindings"))$("bindings").open=true;
  }
  function mount(){
    load();
    window.addEventListener("storage",()=>{load();syncStar();if(!$("personal").hidden)library();});
    window.addEventListener("pageshow",e=>{if(e.persisted){load();syncStar();}});
    const top=$("topbar");
    top.innerHTML=`
      <a class="site-brand" href="index.html" aria-label="神的瘋狂時節首頁">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle cx="24" cy="24" r="18.5" stroke-dasharray="27 2"/><path fill="currentColor" stroke="none" d="M24 5l4 9-4 5-4-5zm-7 6 2 6 5 5 5-5 2-6 5 7-5 7-7 12-7-12-5-7zM8 22l7 5 6 11-8-4zm32 0-7 5-6 11 8-4z"/><path d="M24 21v17M9 16q15 12 30 0"/></svg>
        <span><strong>神的瘋狂時節</strong><small>官方百科　·　0.1.3</small></span>
      </a>
      <nav class="atlas-tabs" aria-label="主要分類"></nav>
      <div class="atlas-buttons">
       <button data-panel="lookup" class="find-book" aria-label="全站搜尋" aria-haspopup="dialog">
        <svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l6 6"/></svg><span>搜尋圖鑑</span><kbd>/</kbd></button>
       <button data-panel="personal" aria-label="書籤與紀錄" aria-haspopup="dialog" title="書籤與紀錄"><svg viewBox="0 0 24 24"><path d="M5 3h14v18l-7-5-7 5zM8 7h8"/></svg></button>
       <button data-panel="sideTree" aria-label="全站目錄" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg><span>目錄</span></button>
      </div>`;
    GmsArt.title(top.querySelector("strong"),"n");
    for(const [name,id] of [["試煉地圖","index"],["神兵","weapons"],["古卷","scrolls"],["首領","entities"],["世界","world"],["配方","recipes"]]){
      top.querySelector("nav").append(link(name,id+".html"));
    }
    top.querySelector("nav").append(link("翻頁劇場","index.html#theatre","theatre-nav"));
    const dialog=el("dialog");dialog.id="atlas-menu";dialog.setAttribute("aria-labelledby","menu-title");
    dialog.innerHTML='<div class="menu-paper"><header><h2 id="menu-title"></h2><button class="close-book" aria-label="關閉">×</button></header><section id="lookup"><input id="quick-find" type="search" aria-label="搜尋圖鑑" placeholder="輸入名稱或代號"><div id="quick-links"></div></section><section id="personal"></section></div>';
    document.body.append(dialog);dialog.firstChild.append($("sideTree"));
    $("draftStrip").hidden=true;
    renderMenu();menus();illustrate();
    $("pageFooter").innerHTML='<span>神的瘋狂時節　·　Minecraft 1.20.1　/　Forge</span><nav><a href="agents.html">旅人須知</a><a href="versions.html">版本差異</a><a href="archive.html">歷代典藏</a><a href="i-am-giant-and-proud/index.html">我是巨人我驕傲</a><a href="UNIFONT-LICENSE.txt">像素字授權</a><a href="IANSUI-LICENSE.txt">芫荽授權</a></nav>';
  }
  window.GmsAtlas={mount,decorate,sections};
})();
