(() => {
  const $=id=>document.getElementById(id);
  const changes=JSON.parse($("changes-text").textContent);
  const query=$('change-query'),kind=$('change-kind'),lang=$('change-language'),container=$('change-groups');
  function make(tag,s,css){
    const el=document.createElement(tag);el.textContent=s;
    if(css)el.className=css;
    return el;
  }
  const groups=[];
  if(new URLSearchParams(location.search).get("lang")==="en")lang.value="en";
  for(const group of changes.sections){
    let block=make("details","","delta-group"),heading=make("summary",""),rows=[];
    block.id="topic-"+group.id;
    block.append(heading);
    block.open=!groups.length;
    for(const entry of group.entries){
      const p=make("article","","delta-entry");
      p.dataset.kind=entry.kind;
      block.append(p);
      rows.push({entry,p,search:Object.values(entry.title).concat(Object.values(entry.text),group.zh,group.en).join(" ").toLowerCase()});
    }
    groups.push({block,heading,rows,group});
    container.append(block);
  }
  const labels={zh:{added:"新增",changed:"調整",fixed:"修正",note:"說明"},en:{added:"Added",changed:"Changed",fixed:"Fixed",note:"Note"}};
  function write(){
    const l=lang.value;
    container.lang=l==="zh"?"zh-Hant":"en";
    const jump=$("change-topic");
    jump.replaceChildren(new Option(l==="zh"?"跳至章節":"Jump to section",""));
    for (const item of groups) jump.add(new Option(item.group[l],"topic-"+item.group.id));
    jump.onchange=()=>{if(!jump.value)return;location.hash=jump.value;reveal();jump.value=""};
    $("change-summary").textContent=changes.summary[l];
    for(const g of groups)for(const r of g.rows){
      let h=make("h3","");
      h.append(make("small",labels[l][r.entry.kind]),document.createTextNode(r.entry.title[l]));
      r.p.replaceChildren(h,make("p",r.entry.text[l]));
    }
    $("counts").replaceChildren(...changes.metrics.map(row=>{
      const tr=document.createElement("tr");
      tr.append(make("td",row[l]),make("td",row.before),make("td",row.after));
      return tr;
    }));
    filter();
  }
  function filter(force){
    let total=0;
    const term=query.value.trim().toLowerCase();
    for(const g of groups){
      let n=0;
      for(const r of g.rows){
        r.p.hidden=!(r.search.includes(term)&&(kind.value==="all"||kind.value===r.entry.kind));
        if(!r.p.hidden)n++;
      }
      g.block.hidden=!n;
      g.heading.textContent=g.group[lang.value]+"　·　"+n;
      if(force)g.block.open=Boolean(n);
      total+=n;
    }
    $('change-count').textContent=lang.value==="zh"?"共 "+total+" 筆":total+" entries";
  }
  lang.onchange=write;
  query.oninput=kind.onchange=()=>filter(true);
  $("open-all").onclick=()=>groups.forEach(g=>g.block.open=!g.block.hidden);
  $("fold-all").onclick=()=>groups.forEach(g=>g.block.open=false);
  $("clear-change").onclick=()=>{query.value="";kind.value="all";filter();query.focus()};
  write();
  function reveal(){
    const g=groups.find(it=>"#"+it.block.id===location.hash);
    if(g){query.value="";kind.value="all";filter();g.block.open=true;g.block.scrollIntoView({block:"start"})}
  }
  window.addEventListener("hashchange",reveal);
  window.addEventListener("load",reveal);
  const quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
  for(const group of document.querySelectorAll("[data-theater]")){
    const buttons=[...group.querySelectorAll("[data-film]")],stage=group.querySelector(".playbox"),link=group.querySelector("[data-source]"),stop=group.querySelector("[data-stop]");
    let active=buttons[0];
    function change(item,play){
      active=item;
      for(const b of buttons)b.setAttribute("aria-pressed",String(b===active));
      link.href=item.dataset.film;
      const caption=make("figcaption",item.dataset.note);
      stage.replaceChildren(caption);
      if(play){
        const pic=new Image();pic.alt=item.dataset.note;pic.src=item.dataset.film;pic.decoding="async";
        stage.prepend(pic);
      }
      stop.textContent=play?"停止動圖":"播放動圖";
      stop.setAttribute("aria-pressed",String(play));
    }
    for(const b of buttons)b.onclick=()=>change(b,true);
    stop.onclick=()=>change(active,!stage.querySelector("img"));
    change(active,false);
    if(!quiet){
      const view=new IntersectionObserver((e,obs)=>{
        if(e[0].isIntersecting){change(active,true);obs.disconnect()}
      },{rootMargin:"40px"});
      view.observe(group);
    }
  }
})();