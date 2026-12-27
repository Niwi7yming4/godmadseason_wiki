/* 星圖 • use links in the shipped catalogue, never infer ownership from a name fragment. */
(() => {
  "use strict";
  const byKey=new Map(),adj=new Map();
  const idOf=(p,id)=>p+"/"+id;
  const isle={
    "entities/aoandon_boss":"story","entities/jorogumo_boss":"street","entities/zenki_boss":"omine",
    "entities/goki_boss":"omine","entities/haniwa_boss":"kofun","entities/orpheus_boss":"hall",
    "entities/phanes":"dawn","entities/hachiman_yoroi":"war","entities/taro_maru_boss":"drum",
    "world/japan/flower_street":"street","world/japan/omine_okugake":"omine",
    "world/japan/kofun":"kofun","world/underworld/orpheus_hall":"hall","world/japan/forsaken_field":"war"
  };
  const scene=k=>isle[k]?"assets/tales/0.1.2/isles/"+isle[k]+".gif":"";
  const quiet=matchMedia("(prefers-reduced-motion: reduce)");
  function build(){
    if(byKey.size)return;
    const cat=window.WIKI_DATA.catalog;
    for(const [p,list] of Object.entries(cat)){
      for(const row of list){
        const key=idOf(p,row.id);
        byKey.set(key,{p,row,key});
        adj.set(key,new Map());
      }
    }
    const pair=(a,b,kind,other)=>{
      if(a===b||!byKey.has(a)||!byKey.has(b))return;
      adj.get(a).set(b,kind);adj.get(b).set(a,other);
    };
    const item=s=>s?.startsWith("godsmadseason:")?"items/"+s.split(":")[1]:"";
    const owners=new Map();
    for(const p of ["weapons","equipment","symbionts","items"]){
      for(const r of cat[p]){
        const k=idOf(p,r.id);
        if(r.scrollId&&!(p==="items"&&(r.id.startsWith("symbiont_")||byKey.has("weapons/"+r.id)||byKey.has("equipment/"+r.id))))pair(k,"scrolls/"+r.scrollId,"古卷",p==="symbionts"?"共生體":p==="weapons"?"神兵":p==="items"?"物品":"裝備");
        if(p==="weapons"||p==="equipment"){
          owners.set(r.name,k);
          pair(k,"items/"+r.id,"物品",p==="weapons"?"連段":"裝備");
        }
        if(p==="weapons")pair(k,"executions/"+r.id,"處決","連段");
        if(p==="symbionts"){
          for(const h of r.hosts){
            const host=["weapons","equipment","items"].map(page=>idOf(page,h.id)).find(x=>byKey.has(x));
            pair(k,host,"宿主",r.fixed?"固有部件":"指定共生體");
          }
          pair(k,"items/symbiont_"+r.id,"物品","共生體");
        }
      }
    }
    const knownHosts=new Set(cat.symbionts.flatMap(r=>r.hosts.map(h=>h.id)));
    for(const r of cat.symbionts)for(const host of r.hosts){
      if(host.id==="@weapon"||host.id==="*")for(const p of ["weapons","equipment"])for(const record of cat[p]){
        if(host.id==="@weapon"?p==="weapons":knownHosts.has(record.id)){
          pair(idOf(p,record.id),"symbionts/"+r.id,host.id==="@weapon"?"武器通用":"祭壇通用","相容宿主");
        }
      }
    }
    for(const r of cat.executions)pair("executions/"+r.id,"scrolls/"+r.id,"古卷","處決");
    for(const r of cat.vfx)pair(owners.get(r.owner),"vfx/"+r.id,"招式光影","招式來源");
    for(const r of cat.scrolls)if(r.listed)pair("scrolls/"+r.id,"items/artifact_scrolls","收錄於","卷內篇章");
    for(const r of cat.recipes){
      const k="recipes/"+r.id;
      pair(k,item(r.resultId),"成品","配方");
      for(const v of r.ingredientIds||[])pair(k,item(v),"材料","可製作");
      if(r.resultId?.startsWith("godsmadseason:")){
        for(const p of ["weapons","equipment"])pair(idOf(p,r.resultId.split(":")[1]),k,"配方","成品用途");
      }
    }
    for(const r of cat.entities)pair("entities/"+r.id,"items/"+r.egg,"生怪蛋","召喚對象");
    for(const r of cat.world){
      for(const id of r.enemyIds||[])pair("world/"+r.id,"entities/"+id,"首領","出沒地點");
      pair("world/"+r.id,"advancements/"+r.id,"進度","探索地點");
    }
    for(const r of cat.advancements)if(r.parent?.startsWith("godsmadseason:"))
      pair("advancements/"+r.id,"advancements/"+r.parent.split(":")[1],"前置進度","後續進度");
    for(const id of ["hyaku_page","aoandon_glasses","kaidan_codex","hyaku_paper_lantern"]){
      pair("entities/aoandon_boss","items/"+id,"掉落","掉落來源");
    }
    // Cross-references on the map include both encounters and their crafting guides.
    for(const r of window.GmsJourney.routes){
      for(const [,url] of r.more){
        const [file,hash]=url.split("#");
        const p=file.replace(".html","");
        const k=idOf(p,decodeURIComponent(hash));
        if(p!=="world")pair("entities/"+r.id,k,p==="recipes"?"相關配方":p==="weapons"?"相關神兵":"相關角色","相關首領");
      }
    }
    // Round-robin by kind, so a long list of particles cannot push all the other paths off screen.
    for(const [k,links] of adj){
      const bins=new Map(),ordered=[];
      const priority=["指定共生體","固有部件","古卷","處決","宿主","掉落","共生體","招式光影","連段","配方","材料","武器通用","祭壇通用"];
      const rank=s=>priority.includes(s)?priority.indexOf(s):priority.length;
      for(const [target,label] of [...links].sort((a,b)=>rank(a[1])-rank(b[1]))){
        if(!bins.has(label))bins.set(label,[]);
        bins.get(label).push({...byKey.get(target),label});
      }
      while(ordered.length<links.size)for(const bin of bins.values())if(bin.length)ordered.push(bin.shift());
      adj.set(k,ordered);
    }
  }
  function node(tag,c,txt){
    const a=document.createElement(tag);
    if(c)a.className=c;
    if(txt)a.textContent=txt;
    return a;
  }
  function picture(src){
    const im=new Image();
    im.alt="";im.draggable=false;im.src=src;return im;
  }
  function stamp(d,allowMotion=false){
    if(d.p==="scrolls")return GmsAtlas.sections.scrolls[1];
    if(d.p==="vfx"&&allowMotion&&!quiet.matches)return d.row.media;
    const match=scene(d.key);
    if(match)return match;
    return d.row.icon||"";
  }
  function title(d){
    return d.p==="executions"?d.row.nickname+"・處決":d.row.name;
  }
  // Stacked silhouette slices give the original icon thickness even in an offline file:// tab.
  function relief(src,letter){
    if(!src)return node("span","ink-glyph",letter[0]);
    const layer=node("span","relic-depth");
    if(!src.endsWith(".png"))layer.classList.add("flat");
    else for(let i=1;i<=5;i++){
      const side=picture(src);
      side.style.transform="translateZ("+(-i*1.55)+"px)";side.style.filter="brightness("+(.64-i*.063)+")";
      layer.append(side);
    }
    layer.append(picture(src));return layer;
  }
  function incline(surface,leaf){
    surface.onpointermove=e=>{
      if(quiet.matches||e.pointerType==="touch")return;
      const box=surface.getBoundingClientRect();
      leaf.style.setProperty("--tilt",((e.clientX-box.left)/box.width-.5)*64+"deg");
      leaf.style.setProperty("--tip",(.5-(e.clientY-box.top)/box.height)*40+"deg");
    };
    surface.onpointerleave=()=>{leaf.style.removeProperty("--tilt");leaf.style.removeProperty("--tip");};
  }
  const wheel='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M16 2 30 16 16 30 2 16Z M16 6V1 M16 26V31 M6 16H1 M26 16H31"/><circle cx="16" cy="16" r="11"/><path d="m16 8 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="currentColor"/></svg>';
  let book;
  const positions={
    1:[[82,48]],2:[[18,48],[82,48]],3:[[50,15],[80,70],[20,70]],
    4:[[23,19],[77,19],[77,81],[23,81]],5:[[50,14],[82,34],[74,80],[26,80],[18,34]],
    6:[[28,14],[72,14],[83,50],[72,86],[28,86],[17,50]]
  };
  function sky(c){
    const {seed,glow,box,line}=GmsArt;
    const g=c.getContext("2d"),rng=seed(477),tau=Math.PI*2;
    c.width=1100;c.height=620;
    glow(g,559,325,500,"#235977",.47);
    glow(g,552,326,244,"#f79360",.31);
    for(let i=0;i<1620;i++){
      const x=rng()*1100,y=rng()*620,w=rng()>.90?2:1;
      box(g,x,y,w,w,rng()<.8?"#9683ac7e":"#ffe1a6d2");
      if(i%37===0){
        line(g,x-4,y,x+5,y,"#ffe4ad88");line(g,x,y-4,x,y+5,"#fff7ddce");glow(g,x,y,18,"#4bdede",.48);
      }
    }
    g.translate(550,310);
    for(const [r,width,color] of [[108,2,"#f9d69e"],[114,1,"#d69c72bd"],[139,1,"#dda365bb"],[144,3,"#c27e4f88"],[179,1,"#f6b07b6a"],[271,1,"#eba88c95"],[276,1,"#976954bd"],[328,1,"#ffc8835d"],[416,1,"#ffc8834a"]]){
      g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
    }
    for(let i=0;i<240;i++){
      const len=i%20===0?26:i%5===0?9:4;
      box(g,-1,271-len,1.4,len,"#e8b170b8");box(g,-1,138-len*.6,1,len*.6,"#ffe0a697");
      if(i%20===0){
        box(g,-1,173,2,12,"#ffde9f");box(g,-5,178,10,2,"#ffde9f");
        line(g,0,191,0,240,"#d9925360");line(g,0,286,0,484,"#cf865373");
      }
      g.rotate(tau/240);
    }
    g.fillStyle="#120f25";
    g.beginPath();g.arc(0,0,106,0,tau);g.fill();
    glow(g,0,-19,106,"#ffb977",.4);
  }
  const spokes=(points)=>{
    const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 1000 600");svg.setAttribute("preserveAspectRatio","none");
    svg.setAttribute("aria-hidden","true");
    for(const [i,[x,y]] of points.entries()){
      const dx=x*10-500,dy=y*6-300,l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;
      const g=document.createElementNS(ns,"g");
      for(const offset of [-2,0,2,0]){
        const path=document.createElementNS(ns,"path");
        path.setAttribute("d","M500,300 Q"+(500+dx*.41+(40+offset*5)*nx)+","+(300+dy*.41+(40+offset*5)*ny)+" "+(x*10)+","+(y*6));
        path.style.animationDelay=(-i*.9)+"s";
        g.append(path);
      }
      svg.append(g);
    }
    return svg;
  };
  function makeBook(){
    const d=node("dialog","star-book");
    d.setAttribute("aria-labelledby","star-name");
    d.innerHTML=`<div class="star-page">
      <header><button type="button" class="star-back">‹ 上一站</button><h2>關聯星圖</h2><button type="button" class="close-star" aria-label="關閉星圖">×</button></header>
      <div class="star-map"><canvas aria-hidden="true"></canvas><div class="star-set"></div></div>
      <div class="star-hint"><p>選擇外圈條目，沿線繼續查閱。</p><nav aria-label="更多關聯"><button type="button" aria-label="上一組關聯">‹</button><output></output><button type="button" aria-label="下一組關聯">›</button></nav></div>
    </div>`;
    document.body.append(d);
    const q=s=>d.querySelector(s),back=q(".star-back"),field=q(".star-set"),start=q(".star-hint nav");
    const stack=[];
    sky(q("canvas"));GmsArt.title(q("h2"));
    q(".close-star").onclick=()=>d.close();
    d.onclick=e=>{if(e.target===d)d.close();};
    d.onclose=()=>{field.replaceChildren();stack.length=0;};
    const paint=()=>{
      const pos=stack[stack.length-1],center=byKey.get(pos.k),all=adj.get(pos.k);
      const group=all.slice(pos.offset*6,pos.offset*6+6),points=positions[group.length];
      back.disabled=stack.length<2;
      back.title=back.disabled?"":"返回"+title(byKey.get(stack[stack.length-2].k));
      start.hidden=all.length<=6;
      q("output").textContent=(pos.offset+1)+" / "+Math.ceil(all.length/6);
      q(".star-hint p").textContent=all.length+" 個關聯　·　點外圈繼續查閱";
      const mark=node("div","pivotal"),go=node("a","star-open","閱讀條目　→");
      go.href=center.p+".html#"+encodeURIComponent(center.row.id);
      go.onclick=()=>{d.close();};
      const h=node("h3","",title(center));
      h.id="star-name";h.tabIndex=-1;
      const src=stamp(center,true),leaf=relief(src,title(center));
      mark.append(leaf,node("small","",GmsAtlas.sections[center.p][0]),h,go);
      incline(mark,leaf);
      const lines=spokes(points);
      field.replaceChildren(lines,mark);
      for(const [i,n] of group.entries()){
        const [x,y]=points[i],btn=node("button","satellite"),src=stamp(n);
        btn.type="button";btn.style.left=x+"%";btn.style.top=y+"%";
        btn.style.setProperty("--delay",i*45+"ms");
        btn.title=n.label+"　"+title(n);
        const art=node("span","planet");
        art.setAttribute("aria-hidden","true");
        const badge={executions:"決",recipes:"方",vfx:"技"}[n.p];
        if(badge)art.classList.add("planet-seal");
        art.append(badge||!src?node("span","",badge||title(n)[0]):picture(src));
        btn.append(art,node("small","",n.label),node("strong","",title(n)));
        const select=()=>lines.children[i].classList.add("traced");
        const clear=()=>lines.children[i].classList.remove("traced");
        btn.onpointerenter=btn.onfocus=select;btn.onpointerleave=btn.onblur=clear;
        btn.onclick=()=>{
          const prev=stack.findIndex(s=>s.k===n.key);
          if(prev>=0)stack.length=prev+1;
          else stack.push({k:n.key,offset:0});
          paint();hFocus();
        };
        field.append(btn);
      }
    };
    const hFocus=()=>q("#star-name").focus({preventScroll:true});
    back.onclick=()=>{if(stack.length>1){stack.pop();paint();hFocus();}};
    function more(n){
      const top=stack[stack.length-1],count=Math.ceil(adj.get(top.k).length/6);
      top.offset=(top.offset+count+n)%count;paint();
    }
    start.firstElementChild.onclick=()=>more(-1);
    start.lastElementChild.onclick=()=>more(1);
    d.onkeydown=e=>{
      if(!start.hidden&&["ArrowLeft","ArrowRight"].includes(e.key)){
        e.preventDefault();more(e.key==="ArrowLeft"?-1:1);hFocus();
      }
    };
    return k=>{stack.length=0;stack.push({k,offset:0});paint();d.showModal();hFocus();};
  }
  function attach(panel,p,r){
    build();
    const k=idOf(p,r.id),row=byKey.get(k),neighbors=adj.get(k);
    if(!row)return;
    const open=()=>{(book??=makeBook())(k);};
    const canOpen=neighbors.length!==0;
    if(canOpen){
      const tools=node("div","record-tools"),b=node("button","call-stars");
      b.type="button";b.innerHTML=wheel+"關聯星圖";
      b.setAttribute("aria-haspopup","dialog");b.onclick=open;
      tools.append(panel.querySelector(".save-entry"),b);
      panel.querySelector(".detail-heading").append(tools);
    }
    const head=document.querySelector(".atlas-head");
    if(!head)return;
    head.querySelector(".altar")?.remove();
    const altar=node(canOpen?"button":"div","altar");
    const src=stamp(row),leaf=relief(src,title(row));
    if(canOpen){
      altar.setAttribute("aria-label","展開"+title(row)+"的關聯星圖");
      altar.setAttribute("aria-haspopup","dialog");altar.onclick=open;altar.type="button";
    } else altar.setAttribute("aria-hidden","true");
    const ring=node("span","zenith");
    if(canOpen){
      for(const [i,n] of neighbors.filter(v=>!v.label.includes("通用")&&stamp(v)&&stamp(v)!==src).filter((v,i,a)=>a.findIndex(o=>stamp(o)===stamp(v))===i).slice(0,4).entries()){
        const light=node("span","starlet");light.append(picture(stamp(n)));
        light.style.setProperty("--spot",i);ring.append(light);
      }
    }
    altar.append(ring,leaf);
    incline(altar,leaf);
    head.append(altar);
  }
  const entry=document.getElementById("home-stars");
  if(entry)entry.addEventListener("click",e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    build();
    if(!adj.get("weapons/adonis")?.length)return;
    e.preventDefault();(book??=makeBook())("weapons/adonis");
  });
  window.GmsThreads={attach,scene};
})();
