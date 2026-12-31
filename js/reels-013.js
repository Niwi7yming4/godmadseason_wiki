(() => {
  "use strict";
  const root = document.getElementById("reels"), album = root.dataset.album;
  const { L, en } = GmsLang, local = pair => L(...pair);
  const data = GmsReels, path = "assets/curseforge/0.1.3/reels/";
  const foods = new Map(GmsFood.filter(d => d.kind === "料理").map(d => [d.id.slice(7), d]));
  const dishName = d => L(d.name, d.name_en);
  const rows = [], tabs = new Map();
  const tab = (key, zh, english) => tabs.set(key, L(zh, english));
  const clip = (dir, file, label, meal) => ({dir, file, label, meal});
  const dishLink = k => ["food.html#kaidan_" + k, L("食材與廚具", "Recipe")];
  const whoLink = id => ["entities.html#" + id, L("生物誌", "Bestiary")];
  function node(tag, cls, text) {
    const result = document.createElement(tag);
    result.className = cls;
    if (text) result.textContent = text;
    return result;
  }
  function banner(title, desc) {
    const heading = root.querySelector("h1");
    heading.textContent = title;
    root.querySelector(".reel-banner p").textContent = desc;
    document.title = title + L(" — 神的瘋狂時節 0.1.3 Wiki", " — God's Mad Season 0.1.3 Wiki");
  }
  const eat = L("第一人稱", "First person"), side = L("側拍", "Side view");
  const angles = id => [clip("eat",id,eat), clip("side",id,side)];
  if (album === "food") {
    banner(L("料理特效篇","Food Effects"), L("從第一口到飯後，看看手上的動作，再找找身上的變化。","Watch the hands at work, then see what changes after a bite."));
    tab("effect","特殊演出","Special scenes");
    tab("dish","三城料理","Town dishes");
    tab("old","舊食與竹取","Classics & bamboo");
    tab("close","手上細節","Close-ups");
    const cuts = L("第一人稱和側拍各收錄同一次動作的不同片段。","First-person and side views show different moments of the same action.");
    for (const [file, k, zh, english] of data.events) {
      const d = foods.get(k);
      const clips = [clip("effect",file,L("特效與演出","Scene"))];
      if (d) clips.push(...angles(k),clip("cook","work"+k,L("下廚","Cooking")));
      rows.push({id:file, group:"effect", title:L(zh,(d ? d.name_en+" · " : "")+english),
        icon:d?.icon, note:d ? L(d.desc,d.desc_en) : "", clips, links:d ? [dishLink(k)] : [], extra:d?.name});
    }
    for (const [k,d] of foods) {
      const clips = [...angles(k),clip("cook","work"+k,L("下廚","Cooking"))];
      for (const [file, key, zh, english] of data.events) {
        if (key === k) clips.push(clip("effect",file,L(zh.split(" · ").pop(),english)));
      }
      rows.push({id:d.id, group:"dish", title:dishName(d), icon:d.icon, clips, links:[dishLink(k)],
        note:L(d.desc,d.desc_en), extra:[d.name,d.name_en,d.station,...(d.ingredients||[])].join(" ")});
    }
    for (const [id,zh,english] of data.old) {
      const entry = GmsGuide.objects.get(id);
      rows.push({id,group:"old",title:L(zh,english),icon:entry?.icon,clips:angles(id),
        links:entry ? [["items.html#"+id,L("物品詳情","Item")]] : []});
    }
    for (const [id,zh,english] of data.close)
      rows.push({id,group:"close",title:L(zh,english),clips:[clip("close",id,tabs.get("close"))]});
    for (const row of rows) if (row.clips.some(c=>c.dir==="eat")) row.cameraNote=cuts;
  } else if (album === "town") {
    banner(L("居民食堂","Town Dining"),L("從灶前到飯桌，看三城居民掌廚、接菜，也看看妖怪收到心意時的反應。","Follow town cooks from stove to table and see how yokai respond to gifts."));
    tab("guest","同桌居民","Residents"); tab("chef","掌廚","Cooking"); tab("serve","接菜","Receiving dishes");
    tab("meal","午食","Lunch"); tab("offer","受贈","Receiving gifts"); tab("gift","妖怪贈禮","Yokai gifts");
    for (const [id,group,k,who,actor] of data) {
      const d = foods.get(k), links = [["food-effects.html#"+d.id,L("看取食演示","Watch eating")],dishLink(k)];
      if (who && GmsGuide.entities.has(who)) links.push(whoLink(who));
      rows.push({id,group,icon:d.icon,title:(who ? local(actor) : tabs.get(group))+" · "+dishName(d),
        clips:[clip(group==="gift"?"gift":"town",id,tabs.get(group))],links,note:L(d.desc,d.desc_en),extra:who});
    }
  } else {
    banner(L("山海生態","Wildlife"),L("在岸邊認一認牠們的模樣，再看誰會循著飯香來赴席。","Meet the creatures of the hills and rivers and see who follows the scent of a picnic."));
    tab("land","山野","Land"); tab("water","水族","Water"); tab("picnic","野餐","Picnic");
    tab("feed","餵食","Feeding"); tab("visit","赴席","Visitors");
    for (const [id,book] of Object.entries(GmsGuideWild)) {
      const group = data.land.includes(id) ? "land" : "water";
      const clips = [clip(group,id,L("近看","Close-up"))];
      if (group === "water") clips.push(clip("swim",id,L("水中","Underwater")));
      for (const [file,tag,who,k,,meal] of data.visits) if (id === who)
        clips.push(clip(tag,file,tabs.get(tag)+" · "+local(meal),k));
      rows.push({id,group,title:local(GmsGuideLife.add[id].name),icon:book.icon,clips,
        links:[whoLink(id)],note:local(book.desc)});
    }
    for (const [file,group,who,k,actor,meal] of data.visits) {
      const links = who ? [whoLink(who)] : [];
      rows.push({id:group+"-"+file,group,title:local(actor)+" · "+local(meal),
        icon:GmsGuideWild[who]?.icon,clips:[clip(group,file,tabs.get(group),k)],links});
    }
  }
  const bar=node("nav","reel-tabs"), body=node("div","reel-body");
  const pane=node("section","mc-panel reel-pane"), aside=node("section","mc-panel reel-aside");
  const query=node("input","reel-query"), list=node("div","reel-list");
  const buttons = new Map(), reduced = matchMedia("(prefers-reduced-motion: reduce)");
  query.type="search"; query.placeholder=L("搜尋本篇…","Search this chapter…");
  query.setAttribute("aria-label",query.placeholder);
  bar.setAttribute("aria-label",L("演出分類","Scene groups"));
  aside.append(query,list); body.append(pane,aside); root.append(bar,body);
  function link(href,title) {
    const a=node("a","mc-btn",title); a.href=href; return a;
  }
  function button(label,click,selected) {
    const b=node("button","mc-btn",label); b.type="button"; b.onclick=click;
    if (selected !== undefined) b.setAttribute("aria-pressed",String(selected));
    return b;
  }
  function icon(row) {
    if (!row.icon) return node("span","reel-mark","✦");
    const img=node("img","reel-icon"); img.src=row.icon; img.alt=""; img.loading="lazy"; return img;
  }
  let active, group, filtered=[];
  function select(row, index=0) {
    if (!row) return;
    const hash=row.id+(index?"/"+index:"");
    if (location.hash.slice(1)===hash) open(); else location.hash=hash;
  }
  function filter() {
    const q=query.value.trim().toLowerCase();
    filtered=rows.filter(r=>q ? [r.title,r.id,r.extra,tabs.get(r.group)].join(" ").toLowerCase().includes(q) : r.group===group);
    list.replaceChildren(...filtered.map(r=>{
      const b=button("",()=>select(r),r===active);
      b.append(icon(r),node("span","",r.title)); return b;
    }));
    if (!filtered.length) list.append(node("p","",L("找不到相符的演示。","No matching scenes.")));
  }
  function watch(index) {
    const scene=active.clips[index], url=path+scene.dir+"/"+scene.file+".gif";
    const head=node("div","reel-head"), title=node("h2","",active.title);
    head.append(icon(active),title);
    const angles=node("div","reel-angles");
    if (active.clips.length>1)
      active.clips.forEach((c,i)=>angles.append(button(c.label,()=>select(active,i),i===index)));
    const frame=node("div","reel-screen"), controls=node("nav","reel-controls");
    const img=node("img",""); img.alt=active.title+" · "+scene.label;
    const still=node("canvas",""); still.setAttribute("role","img"); still.setAttribute("aria-label",img.alt);
    let playing=!reduced.matches;
    const toggle=button("",()=>{playing=!playing; display()});
    function display() {
      toggle.textContent=playing?L("靜圖","Still"):L("播放","Play");
      if (!playing && img.naturalWidth) {
        still.width=img.naturalWidth; still.height=img.naturalHeight;
        still.getContext("2d").drawImage(img,0,0);
      }
      frame.replaceChildren(playing?img:still);
    }
    img.onload=display;
    img.onerror=()=>{toggle.disabled=true;frame.replaceChildren(node("p","",L("影像載入失敗，請稍後重試。","Could not load this scene. Try again later.")))};
    img.src=url; display();
    function move(step) {
      const pool=filtered.includes(active)?filtered:rows.filter(r=>r.group===group);
      const next=pool[(pool.indexOf(active)+step+pool.length)%pool.length];
      const i=next.clips.findIndex(c=>c.dir===scene.dir);
      select(next,Math.max(0,i));
    }
    const zoom=link(url,L("放大看","Enlarge"));zoom.target="_blank";zoom.rel="noopener";
    controls.append(button(L("‹ 上一段","‹ Prev"),()=>move(-1)),toggle,button(L("下一段 ›","Next ›"),()=>move(1)),zoom);
    pane.replaceChildren(head,angles,frame,controls);
    if (active.note) pane.append(node("p","reel-note",active.note));
    if (active.cameraNote && ["eat","side"].includes(scene.dir)) pane.append(node("p","reel-small",active.cameraNote));
    const more=node("nav","reel-more");
    for (const [href,title] of active.links||[]) more.append(link(href,title));
    if (scene.meal) more.append(link(...dishLink(scene.meal)),link("food-effects.html#kaidan_"+scene.meal,L("看取食演示","Watch eating")));
    if (more.childElementCount) pane.append(more);
  }
  function open() {
    const [id,n]=location.hash.slice(1).split("/");
    const row=rows.find(r=>r.id===id)||rows.find(r=>r.id===({food:"tide_scales0",town:"hcha1",wild:"wild_otter"})[album])||rows[0];
    const index=Number.isInteger(+n)&&row.clips[+n]?+n:0;
    if (active!==row) {
      active=row; group=row.group;
      if (query.value && !filtered.includes(row)) query.value="";
      for (const [key,b] of buttons) b.setAttribute("aria-pressed",String(key===group));
      filter();
      const selected=list.querySelector('[aria-pressed="true"]');
      if(selected) list.scrollTop=selected.offsetTop-list.clientHeight/2+selected.offsetHeight/2;
    }
    watch(index);
  }
  for (const [key,label] of tabs) {
    const b=button(label,()=>{query.value="";select(rows.find(r=>r.group===key));filter()},false);
    buttons.set(key,b);bar.append(b);
  }
  query.addEventListener("input",filter);
  query.addEventListener("keydown",e=>{if(e.key==="Enter")select(filtered[0])});
  list.addEventListener("click",()=>{if(matchMedia("(max-width: 820px)").matches)pane.scrollIntoView({block:"start"})});
  addEventListener("hashchange",open);
  const other=node("nav","reel-more");
  for (const [key, href, title] of [
    ["food","food-effects.html",L("料理特效篇","Food Effects")],
    ["town","residents.html",L("居民食堂","Town Dining")],
    ["wild","wildlife.html",L("山海生態","Wildlife")],
    ["shows","show-013.html",L("動畫演出","Animations")]
  ]) if (album!==key) other.append(link(href,title));
  root.append(other);
  open();
})();
