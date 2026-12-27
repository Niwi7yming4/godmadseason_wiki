(() => {
  const $=id=>document.getElementById(id), docs=JSON.parse($("copy-data").textContent);
  const local=document.body.hasAttribute("data-uploader");
  const pane=$("copy-article"), raw=$("copy-raw");
  const kind=$("copy-kind"),lang=$("copy-lang"),media=$("copy-media"),density=$("copy-density");
  const footer=$("copy-state");
  function selection(){
    const key=kind.value!=="home"?kind.value:media.checked?density.value:"light";
    return docs[key+"-"+lang.value];
  }
  function render(){
    const x=selection();
    if(footer)footer.textContent="";
    if(raw)raw.value=x.md;
    pane.lang=lang.value==="en"?"en":"zh-Hant";
    const dom=document.createElement("template");
    dom.innerHTML=x.html;
    let n=0;
    for(const im of dom.content.querySelectorAll("img")){
      im.src=im.getAttribute("src").replace(docs.images,local?"media/":"assets/curseforge/0.1.2/");
      im.loading=n++?"lazy":"eager";im.decoding="async";
    }
    if(!local)for(const a of dom.content.querySelectorAll("a")){
      if(a.getAttribute("href")?.startsWith(docs.site))a.href=a.getAttribute("href").slice(docs.site.length);
    }
    pane.replaceChildren(dom.content);
    $("copy-media-control").hidden=kind.value!=="home";
    density.disabled=!media.checked;
    if(local){
      $("copy-code").hidden=$("copy-rich").hidden=kind.value==="summary";
      $("copy-text").textContent=kind.value==="summary"?"複製簡介":"複製 Markdown";
    }
  }
  async function copy(mode){
    const x=selection(), s=mode==="code"?x.html:mode==="file"?docs.file:x.md;
    raw.value=s;
    try{
      if(mode==="rich"){
        await navigator.clipboard.write([new ClipboardItem({
          "text/html":new Blob([x.html],{type:"text/html"}),
          "text/plain":new Blob([x.md],{type:"text/plain"})
        })]);
      }else await navigator.clipboard.writeText(s);
      footer.textContent="已複製"+({rich:"富文字",code:"HTML",file:"檔案標題",text:kind.value==="summary"?"簡介":"Markdown"})[mode]+"。";
    }catch{
      raw.parentNode.open=true;raw.focus();raw.select();
      footer.textContent="瀏覽器沒開放剪貼簿，已選取"+(mode==="rich"?" Markdown":"文字")+"，按 Ctrl+C 即可複製。";
    }
  }
  for(const el of [kind,lang,media,density])el.onchange=render;
  document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>copy(b.dataset.copy));
  if(location.hash==="#en"||(!local&&window.GmsLang?.en))lang.value="en";
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)media.checked=false;
  render();
})();