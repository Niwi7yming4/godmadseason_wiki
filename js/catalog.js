(() => {
  "use strict";
  const data = window.WIKI_DATA;
  const $ = id => document.getElementById(id);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const text = (tag,value,css) => {const el=document.createElement(tag);el.textContent=value ?? "";if(css)el.className=css;return el;};
  const icon = (record) => record.icon ? '<img class="catalog-icon" src="'+escape(record.icon)+'" alt="" loading="lazy">' : '';
  const links = {weapons:"神兵與連段",equipment:"裝備與服飾",entities:"角色與生物",world:"世界探索",items:"道具與符生",symbionts:"符生宿主",recipes:"配方",advancements:"進度",vfx:"粒子圖鑑"};
  const controls={"L":"左鍵","R":"右鍵","Lhold":"蓄左鍵","Rhold":"蓄右鍵","SL":"蹲下左鍵","SR":"蹲下右鍵","G":"神器鍵","C":"滑鏟"};
  const pathFor = (page,id) => page+".html#"+encodeURIComponent(id);
  const searchValue = (record) => [record.id,record.name,record.category,record.desc,record.status,record.slot,record.owner,record.resultId,record.boss,record.interaction,record.parent,record.cooked,...(record.hosts||[]).map(h=>h.name+" "+h.id),...(record.tips||[]),...(record.normals||[]),...(record.combo||[]).map(x=>x.name),...Object.values(record.skills||{}),...(record.ingredients||[]),...Object.values(record.key||{}),...(record.biomes||[]),...(record.triggers||[]),...(record.moves||[]).map(move=>typeof move==="string"?move:move.name)].join(" ").toLowerCase();
  const markup = (title,content) => content ? '<section class="detail-section"><h3>'+escape(title)+'</h3>'+content+'</section>' : "";
  const list = values => values?.length ? "<ul>"+values.map(v=>"<li>"+escape(v)+"</li>").join("")+"</ul>" : "";
  const info = (rows) => '<dl class="detail-facts">'+rows.filter(([k,v])=>v!==undefined&&v!==null&&v!=="").map(([k,v])=>"<div><dt>"+escape(k)+"</dt><dd>"+escape(v)+"</dd></div>").join("")+"</dl>";
  const pills = items => (items&&items.length) ? '<div class="detail-pills">'+items.map(i=>'<span>'+escape(i)+'</span>').join("")+'</div>' : "";
  function table(headers,rows){
    if(!rows?.length)return "";
    return '<div class="detail-table"><table><thead><tr>'+headers.map(x=>"<th>"+escape(x)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>"<td>"+escape(x)+"</td>").join("")+'</tr>').join("")+'</tbody></table></div>';
  }
  function details(record,page){
    const out=[];
    if(record.desc)out.push('<p class="detail-description">'+escape(record.desc)+'</p>');
    if(record.media&&page!=="vfx")out.push('<figure class="detail-media"><img src="'+escape(record.media)+'" alt="'+escape(record.name)+'展示"><figcaption>0.1.1 展示動圖（離線演出）</figcaption></figure>');
    const tips=(record.tips||[]).filter(x=>x!==record.desc);
    if(tips.length)out.push(markup("使用與互動",list(tips)));
    if(page==="weapons"){
      out.push(markup("武器設定",info([["基礎傷害",record.baseDamage],["攻擊速度修飾",record.attackSpeed],["已整理分支節點",record.combo?.length||0]])));
      if(record.normals?.length)out.push(markup("普攻順序",pills(record.normals)));
      if(record.skills)out.push(markup("技法",info(Object.entries(record.skills).map(([k,v])=>[({light:"短按右鍵",hold:"蓄力右鍵",sneak:"潛行技能"}[k]||k),v]).concat([["終極技",record.ultimate]]))));
      if(record.combo?.length)out.push('<details class="detail-section" open><summary>連段分支 · '+record.combo.length+' 個節點</summary><p class="catalog-muted">招式名稱依 0.1.1 動作設定；從目前招式查看可用的下一步。其他命中與時機條件仍以遊戲為準。</p>'+table(["目前招式","設計／動作","下一步"],record.combo.map(r=>[r.name,r.design||r.id,r.next.map(n=>(controls[n.input]||n.input)+" → "+n.name).join("　")||"結束或其他條件"]))+'</details>');
      if(record.id==="egui_true_blade")out.push(markup("取得方式",'<a class="mc-btn" href="recipes.html#egui_true_blade">查看真刀配方</a>'));
    }
    if(page==="equipment"){
      out.push(markup("穿戴資料",info([["部位／類型",record.slot],["護甲值",record.defense],["被動效果",record.passive],["操作",record.active]])));
      out.push(markup("關聯招式",pills(record.moves)));
      if(data.weapons.some(w=>w.id===record.id))out.push('<a class="mc-btn" href="'+pathFor("weapons",record.id)+'">查看戰鬥連段</a>');
    }
    if(page==="entities"){
      if(record.egg)out.push(markup("創造模式",info([["生怪蛋 ID","godsmadseason:"+record.egg]])));
      if(record.moves?.length)out.push(markup("可核對的攻擊節拍",table(["招式設定 ID","命中節拍數","振刀類型"],record.moves.map(m=>[m.name,m.beats,m.parry.join("、")||"—"]))));
    }
    if(page==="world"){
      out.push(markup("探索與挑戰",info([["版本",record.status],["生態域",record.biomes?.join("、")],["喚醒方式",record.interaction],["首領",record.boss],["查找指令",record.command]])));
      if(record.stations?.length)out.push(markup("居民工作站",table(["角色","工作設施","時段"],record.stations.map(s=>[s.role,s.block,s.when]))));
    }
    if(page==="recipes"){
      out.push(markup("製作資料",info([["產物",record.resultId],["數量",record.qty],["耗時（ticks）",record.time]])));
      if(record.pattern?.length){
        const cells=[];
        for(let y=0;y<3;y++)for(let x=0;x<3;x++){
          const key=(record.pattern[y]||"")[x]||" ";
          cells.push('<div class="recipe-cell '+(key===" "?"empty":"")+'">'+escape(record.key[key]||"")+'</div>');
        }
        out.push(markup("工作台排列",'<div class="recipe-grid">'+cells.join("")+'</div>'));
      }
      out.push(markup("材料",list(record.ingredients?.length?record.ingredients:Object.entries(record.key||{}).map(([k,v])=>k+" · "+v))));
    }
    if(page==="advancements")out.push(markup("進度資料",info([["前置進度",record.parent],["觸發類型",record.triggers?.join("、")]])));
    if(page==="items"){
      const recipes=data.catalog.recipes.filter(r=>r.resultId==="godsmadseason:"+record.id);
      if(recipes.length)out.push(markup("相關配方",recipes.map(r=>'<a class="mc-btn" href="'+pathFor("recipes",r.id)+'">'+escape(r.category)+'</a>').join(" ")));
      if(data.weapons.some(w=>w.id===record.id))out.push('<a class="mc-btn" href="'+pathFor("weapons",record.id)+'">查看連段</a>');
    }
    if(page==="symbionts"){
      out.push(markup("相容宿主",table(["武器／神器","宿主共生槽上限"],record.hosts.map(h=>[h.name,h.sockets??"—"]))));
      out.push(markup("寄生與培養",'<p>在共生祭臺放入相容的武器與活體器官。帶著符生戰鬥以培養默契，留意其活體狀態。</p>'+record.hosts.filter(h=>data.weapons.some(w=>w.id===h.id)||data.equipment.some(w=>w.id===h.id)).map(h=>'<a class="mc-btn" href="'+pathFor(data.weapons.some(w=>w.id===h.id)?"weapons":"equipment",h.id)+'">'+escape(h.name)+'</a>').join(" ")));
      if(record.edible)out.push(markup("食用與烹調",info([["烤製品",record.cooked],["生食效果 ID",record.rawEffect],["烤製效果 ID",record.cookedEffect]])));
    }
    if(page==="vfx")out.push('<figure class="detail-vfx"><img src="'+escape(record.media)+'" alt="'+escape(record.name)+'"></figure>'+markup("粒子展示",info([["原序列幀數",record.frames],["來源","0.1.1 模組粒子序列 · GIF 迴圈預覽"]])));
    if(!out.length)out.push('<p class="catalog-muted">遊戲內實際名稱及 ID 已同步，更多操作資料將由後續條目補充。</p>');
    return out.join("");
  }
  function catalog() {
    const page=document.body.dataset.catalog;
    if(!page)return;
    const selector=$("catalog-category"),query=$("catalog-query"),grid=$("catalog-list"),panel=$("catalog-detail");
    if(!grid||!panel)return;
    const isGlobal=page==="search";
    const all=(isGlobal ? Object.entries(data.catalog).flatMap(([p,rows])=>rows.map(row=>({...row,page:p,searchCategory:links[p]}))) : (data.catalog[page]||[]).map(row=>({...row,page}))).map(row=>({...row,searchText:searchValue(row)}));
    const categoryOf = r => isGlobal ? r.searchCategory : r.category;
    const size=page==="vfx"?12:24;
    let active="",offset=0,filtered=[];
    const requested = new URLSearchParams(location.search).get("q");
    query.value=requested||"";
    const opts=[...new Set(all.map(categoryOf))].filter(Boolean).sort((a,b)=>a.localeCompare(b,"zh-Hant"));
    for(const group of opts){const option=text("option",group);option.value=group;selector.append(option);}
    let requestedHash="";
    try{requestedHash=decodeURIComponent(location.hash.slice(1));}catch{}
    if(page==="entities" && requestedHash==="phenomenon"){
      location.replace("world.html?category="+encodeURIComponent("世界天象"));return;
    }
    const legacyCategory=page==="entities" ? ({boss:"首領與強敵",gaki:"腐化與餓鬼"}[requestedHash]) : undefined;
    const requestedCategory=new URLSearchParams(location.search).get("category")||legacyCategory;
    if(requestedCategory&&opts.includes(requestedCategory))selector.value=requestedCategory;
    if(page==="entities"&&requestedHash==="pollen")query.value="pollen_";
    function setSearch(q){query.value=q;offset=0;refresh();}
    function stateKey(r){return r.page+"/"+r.id;}
    function show(record,updateHash){
      if(!record){panel.innerHTML='<div class="detail-empty">搜尋或選擇一項條目。</div>';return;}
      active=stateKey(record);
      panel.innerHTML='<div class="detail-heading">'+icon(record)+'<div><p class="catalog-muted">'+escape(categoryOf(record))+'</p><h2>'+escape(record.name)+'</h2><code>'+escape(record.id)+'</code></div></div>'+
        '<button type="button" class="mc-btn catalog-back" id="catalog-back">返回條目列表</button>'+
        '<div class="detail-badges">'+(record.status?'<span class="tag tag-gold">'+escape(record.status)+'</span>':'')+(record.new?'<span class="tag tag-jade">0.1.1 新條目</span>':'')+'</div>'+
        (isGlobal?'<a class="mc-btn" href="'+pathFor(record.page,record.id)+'">前往 '+escape(links[record.page])+'</a>':'')+details(record,record.page);
      grid.querySelectorAll("[data-record]").forEach(btn=>btn.classList.toggle("selected",btn.dataset.record===active));
      $('catalog-back').onclick=()=>grid.scrollIntoView({behavior:"smooth",block:"start"});
      if(updateHash&&!isGlobal){try{history.replaceState(null,"","#"+encodeURIComponent(record.id));}catch{}}
    }
    function render(){
      const pageCount=Math.max(1,Math.ceil(filtered.length/size));offset=Math.max(0,Math.min(offset,pageCount-1));
      const set=filtered.slice(offset*size,offset*size+size);
      grid.replaceChildren();
      for(const record of set){
        const button=text("button","","catalog-row mc-recess"+(active===stateKey(record)?" selected":""));
        button.type="button";button.dataset.record=stateKey(record);
        button.innerHTML=(page==="vfx"?'<img class="vfx-preview" loading="lazy" src="'+escape(record.media)+'" alt="">':icon(record))+
          '<div class="catalog-row-copy"><strong>'+escape(record.name)+'</strong><span>'+escape(categoryOf(record))+'</span><small>'+escape(record.id)+'</small></div>'+(record.new?'<span class="catalog-new" aria-label="新條目">新</span>':'');
        button.addEventListener("click",()=>{show(record,true);if(matchMedia("(max-width: 740px)").matches)panel.scrollIntoView({behavior:"smooth",block:"start"});});
        grid.append(button);
      }
      if(!set.length)grid.append(text("p","沒有符合條件的條目。","detail-empty"));
      const count=filtered.length+" 項 · 第 "+(offset+1)+" / "+pageCount+" 頁";
      $("catalog-count").textContent=count;
      if($("catalog-count-bottom"))$("catalog-count-bottom").textContent=count;
      $("catalog-prev").disabled=offset===0;$("catalog-next").disabled=offset>=pageCount-1;
      if($("catalog-prev-bottom"))$("catalog-prev-bottom").disabled=offset===0;
      if($("catalog-next-bottom"))$("catalog-next-bottom").disabled=offset>=pageCount-1;
      const selected=set.find(r=>stateKey(r)===active)||set[0];show(selected,false);
    }
    function refresh(){
      const q=query.value.trim().toLowerCase(),group=selector.value;
      filtered=all.filter(r=>(group==="all"||categoryOf(r)===group)&&(!q||r.searchText.includes(q)));
      render();
    }
    $("catalog-prev").onclick=()=>{offset--;render();};
    $("catalog-next").onclick=()=>{offset++;render();};
    if($("catalog-prev-bottom"))$("catalog-prev-bottom").onclick=()=>{offset--;render();grid.scrollIntoView({behavior:"smooth",block:"start"});};
    if($("catalog-next-bottom"))$("catalog-next-bottom").onclick=()=>{offset++;render();grid.scrollIntoView({behavior:"smooth",block:"start"});};
    query.oninput=()=>{const global=$('globalSearch');if(global)global.value=query.value;offset=0;refresh();};
    selector.onchange=()=>{offset=0;refresh();};
    const global=$("globalSearch");
    if(global){
      global.value=query.value;
      global.addEventListener("input",()=>setSearch(global.value));
      global.addEventListener("keydown",event=>{if(event.key==="Enter")location.href="search.html?q="+encodeURIComponent(global.value.trim());});
    }
    if(requestedHash){
      const match=all.find(r=>r.id===requestedHash);
      if(match){
        query.value="";active=stateKey(match);filtered=all;offset=Math.floor(all.indexOf(match)/size);render();
        if(matchMedia("(max-width:740px)").matches)requestAnimationFrame(()=>panel.scrollIntoView({block:"start"}));
      }else refresh();
    } else refresh();
    window.addEventListener("hashchange",()=>{
      let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
      const match=all.find(r=>r.id===id);
      if(match){query.value="";selector.value="all";filtered=all;active=stateKey(match);offset=Math.floor(all.indexOf(match)/size);render();}
    });
  }
  function versions(){
    const el=$("version-changes");if(!el)return;
    const frozen=$('version-data');
    const d=frozen?JSON.parse(frozen.textContent):data.diff;
    const counts=d.counts.map(r=>[r.name,r.old,r.new,(r.new-r.old>0?"+":"")+(r.new-r.old)]);
    counts.unshift(["JAR 檔案大小",Math.round(d["0.1.0"].bytes/1e5)/10+" MB",Math.round(d["0.1.1"].bytes/1e5)/10+" MB",""],["武器招式設定檔",d.movesets.old,d.movesets.new,"+"+(d.movesets.new-d.movesets.old)]);
    $("version-metrics").innerHTML=table(["檔案項目","0.1.0","0.1.1","差異"],counts);
    const compare=(key,list0,headers,mapper) => {$(key).innerHTML=table(headers,list0.map(mapper));};
    compare("version-structures",d.newWorld,["新增地點","結構 ID"],r=>[r.name,r.id]);
    if($("version-new-movesets"))compare("version-new-movesets",d.movesets.added,["新增設定","ID"],r=>[r.name,r.id]);
    compare("version-weapons",d.movesets.changes,["武器","變更項目","分支節點 0.1.0 → 0.1.1"],r=>[r.name,r.fields.join("、"),r.oldNodes+" → "+r.newNodes]);
    compare("version-items",d.newItems,["新語系／物品條目","分類","ID"],r=>[r.name,r.category,r.id]);
    compare("version-entities",d.newEntities,["新實體語系","分類","ID"],r=>[r.name,r.category,r.id]);
    compare("version-renames",d.renamed,["原名稱","新名稱","沿用 ID"],r=>[r.old,r.new,r.id]);
    if($("version-source"))$("version-source").textContent="0.1.1 SHA-256 "+d["0.1.1"].sha256+"　·　0.1.0 SHA-256 "+d["0.1.0"].sha256;
    if($("version-summary"))$("version-summary").textContent=d.movesets.changes.length+" 份共用武器設定有變更，"+d.newWorld.length+" 座新世界生成結構，"+d.newEntities.length+" 個新實體語系條目。";
  }
  function overview(){
    const list=$("catalog-overview");if(!list)return;
    const countLabel={weapons:"戰鬥武器／招式組",equipment:"穿戴與裝束",entities:"實體語系條目",items:"物品與方塊條目",symbionts:"宿主相容符生",world:"世界地點／天象",recipes:"配方",advancements:"可讀進度",vfx:"粒子 GIF"};
    for(const [page,rows]of Object.entries(data.catalog)){
      const a=text("a","","catalog-stat mc-panel");a.href=page+".html";
      a.append(text("strong",rows.length),text("span",countLabel[page]||links[page]));
      list.append(a);
    }
    const q=$("globalSearch");
    if(q)q.addEventListener("keydown",e=>{if(e.key==="Enter")location.href="search.html?q="+encodeURIComponent(q.value);});
  }
  document.addEventListener("DOMContentLoaded",()=>{
    catalog();versions();overview();
    if(!$("catalog-list")&&!$("catalog-overview")){
      const q=$("globalSearch");if(q)q.addEventListener("keydown",e=>{if(e.key==="Enter")location.href="search.html?q="+encodeURIComponent(q.value);});
    }
  });
})();
