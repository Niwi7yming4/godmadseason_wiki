/* Covers of every season, newest first. Data: archive-versions.js */
(() => {
  "use strict";
  const stage=document.getElementById("covers"),rows=window.ARCHIVE_VERSIONS||[];
  if(!stage||!rows.length)return;
  const L=(zh,en)=>GmsLang.L(zh,en);
  const still=matchMedia("(prefers-reduced-motion: reduce)");
  const story={
    "0.1.3":["竹取月宴","The Moon Feast","月亮升到最滿的時候，輝夜搖著扇子伸出手，鬼相紅葉的刀已經指了過來。桌上是熱騰騰的烏龍麵、芭菲和月見糰子。這一季從吃飯開始。","The moon is full. Kaguya reaches out from behind her fan and Momiji’s blade already points her way. Steaming udon, a parfait and moon-viewing dango wait on the table. This season begins with a meal."],
    "0.1.2":["青燈照水","The Blue Lantern","澪燈提著青焰走到河邊。月亮很大，燈火只照得到她自己。","Miodo walks to the river with blue fire in hand. The moon is huge, and the lantern lights only her."],
    "0.1.1":["彼岸花開","The Red Spider Lily","伊邪那美站在彼岸花裡。紅色從腳邊開始，一路開到畫面外。","Izanami stands among the spider lilies. The red begins at her feet and runs past the edge of the frame."],
    "0.1.0":["第一隻眼","The First Eye","黑暗裡睜開一隻眼睛。那時候，活著的兵器才剛開始看你。","One eye opens in the dark. The living weapons had only just begun to look back."]
  };
  const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  const name=v=>story[v.version]?L(story[v.version][0],story[v.version][1]):v.title;
  const figure=make("figure","cv-frame"),view=make("div"),caption=make("figcaption"),head=make("h2"),note=make("p"),acts=make("div","cv-acts");
  const toggle=make("button","mc-btn"),book=make("a","mc-btn",L("翻開這一季","Open this season"));
  toggle.type="button";acts.append(book,toggle);caption.append(head,note,acts);figure.append(view,caption);
  const list=make("ol","cv-scroll"),keys=[];
  let current=0,playing=!still.matches;
  function draw(){
    const v=rows[current],img=new Image();
    img.alt=v.version+" "+name(v);img.decoding="async";
    const turn=current;
    img.onload=()=>{
      if(turn!==current)return;
      if(playing){view.replaceChildren(img);return;}
      const c=make("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;c.setAttribute("role","img");c.setAttribute("aria-label",img.alt);
      c.getContext("2d").drawImage(img,0,0);view.replaceChildren(c);
    };
    img.src=v.cover;
    head.textContent=v.version+"　"+name(v);note.textContent=story[v.version]?L(story[v.version][2],story[v.version][3]):v.note;
    book.href=v.page;toggle.textContent=playing?L("停下動圖","Pause"):L("播放動圖","Play");
    keys.forEach((k,i)=>k.setAttribute("aria-pressed",String(i===current)));
  }
  function choose(i,write){current=i;draw();if(write)history.replaceState(null,"","#"+rows[i].version);}
  rows.forEach((v,i)=>{
    const li=make("li"),b=make("button"),c=make("canvas"),words=make("div"),img=new Image();
    b.type="button";c.width=190;c.height=86;c.setAttribute("aria-hidden","true");
    img.onload=()=>{const k=Math.max(190/img.naturalWidth,86/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;c.getContext("2d").drawImage(img,(190-w)/2,(86-h)/2,w,h);};
    img.src=v.cover;
    words.append(make("strong","",name(v)),make("span","",GmsLang.en?v.title.split(" · ").pop():v.title.split(" · ")[0]));
    b.append(make("b","",v.version),c,words);b.addEventListener("click",()=>{choose(i,true);figure.scrollIntoView({block:"nearest",behavior:still.matches?"auto":"smooth"});});
    li.append(b);list.append(li);keys.push(b);
  });
  toggle.addEventListener("click",()=>{playing=!playing;draw();});
  still.addEventListener?.("change",()=>{playing=!still.matches;draw();});
  const pick=()=>{const i=rows.findIndex(v=>"#"+v.version===location.hash);return i<0?0:i;};
  addEventListener("hashchange",()=>choose(pick()));
  const top=make("section","catalog-header mc-panel-gold");
  top.append(make("h1","",L("封面典藏","Cover Gallery")),make("p","",L("每一季翻開的第一張畫。選一張，讓它在燈下動起來。","The first picture of every season. Choose one and let it move under the lamp.")));
  stage.replaceChildren(top,figure,list);choose(pick());
  document.addEventListener("DOMContentLoaded",()=>{document.title=L("封面典藏 — 神的瘋狂時節 0.1.3 Wiki","Cover Gallery — God’s Mad Season 0.1.3 Wiki");});
})();
