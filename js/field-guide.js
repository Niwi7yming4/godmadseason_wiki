/* One player for the welcome tour, patch notes and standalone field guide. */
(() => {
"use strict";
const {en,L,tr,first,tour,change,remember}=GmsLang;
const chapters=GmsRoutes(en),rows=chapters.flatMap(group=>group.rows),intro=rows[0];
const find=id=>rows.find(r=>r.id===id);
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const onGuide=document.body.dataset.page==="guide";
const directory="assets/tales/0.1.2/",cf="assets/curseforge/0.1.2/";
const paths={"^":"assets/curseforge/0.1.1/","@":directory+"landmarks/","~":directory+"play/","%":directory+"scrolls/","*":"assets/curseforge/0.1.3/theater/tokens/","=":"assets/curseforge/0.1.3/theater/shows/"};
const media=src=>(paths[src[0]]?paths[src[0]]+src.slice(1):cf+src)+".gif";
const diagram=s=>s.startsWith("+")||s.startsWith("!");
function el(tag,cls="",text=""){
 const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
}
function link(href,text,cls=""){
 const n=el("a",cls,text);n.href=href;return n;
}
function button(text,cls,fn){
 const b=el("button",cls,text);b.type="button";b.onclick=fn;return b;
}
function title(n,s){
 n.classList.remove("book-ink");n.textContent=s;
 if(!en)GmsArt.title(n);
}
function entry(page,id){
 if(page==="world")return chapters[2].rows.find(r=>r.world===id);
 if(page==="entities")return chapters[3].rows.find(r=>r.boss===(id==="goki_boss"?"zenki_boss":id));
 if(page==="recipes"&&id==="phanes_cosmic_egg")return find("egg");
 if(page==="executions"||id==="rite_stillwater")return find("finish");
 if(page==="scrolls"&&id==="rite_steps")return find("move");
 if(page==="weapons"&&id==="amaterasu_sunblade")return find("blade");
 if(page==="weapons"&&["hachiman_odachi","hecate","duck_wrap"].includes(id))return find("hands");
}
const dishes={gourmet_kitsune_ramen:"ramen",gourmet_sushi_boat:"sushi"};
for(const r of WIKI_DATA.catalog.items){
 if(Object.prototype.hasOwnProperty.call(dishes,r.id)&&!r.icon)r.icon=GmsAltars.icon(dishes[r.id]);
}
window.GmsField={entry,media};
if(en){
 // Reuse the lesson text on the relevant catalogue pages. Keep the original
 // fields for bilingual search and references.
 const cast={
   hachiman_yoroi:["Approach the seated armour within its sight. When its mask breaks, evade the dragging cut and punish the stumble.","A player kill grants the Storm-Clad Musha outfit along with two Boss Souls."],
   jorogumo_boss:["Follow the red parasol into the lantern district. Jump the low thread, then hit the leg supporting the hanging tayu.","Drop a red lantern or change the paper theatre scene to trip her. Look for a Tayu’s Hairpin and umbrella ribs after the battle."],
   orpheus_boss:["Use a Broken Lyre of the Styx, or touch the note block in the Nether hall. Pillars stop incoming sound blades. Bat a blade back at his heart.","Break the ribs of the halo to silence strings. Face him when the music stops. Look for the Heartstring Core, golden leaves and Echo of Eurydice."],
   zenki_boss:["The red guardian of Omine brings down a heavy axe. His partner Goki attacks from the flank.","Interrupt an incoming attack with a bell or horagai. The pair share rewards including mounted horns, a horagai and a Shugendo Charm."],
   goki_boss:["The blue guardian of Omine casts a chain from the flank while Zenki attacks with his axe.","Snag the hook on a post. Lure both guardians into the same sacred rope circle. When one kneels the other takes up his power."],
   taro_maru_boss:["Use a Rally Whistle once, or place six red or white wool blocks around a target. Watch the captain’s batons for the beat.","Swing three, three and seven times. Match at least five of the last seven. Rewards include a banner and steak."],
   haniwa_boss:["Open a sarcophagus near the guardian or take the jade from its stand. Reflect the chest beam with a shield or bronze mirror.","Light the cinnabar signs or roll a Sengoku Stone into the guardian. The guardian drops jade, mirror shards and cinnabar powder."],
   haniwa_guard:["A clay warrior awakened by sounds in the burial chambers.","Watch both sides of the passage before rolling a stone."],
   kofun_sengoku:["A heavy stone that you can send rolling through the burial chamber.","Line it up with the guardian before pushing."],
   aoandon_boss:["Use a Lantern of a Hundred Tales once. A lectern with five lights still works if you sneak. Four strikes to the fingers free you from the giant’s hand.","Hit an extinguished paper lamp to seal its tale. Miodo drops a Kaidan Codex, lanterns, glasses and torn leaves."],
   kyuubi:["The Nine-Tails lights the lamps one by one. Watch for the tail stab, the turning sweep and the shadow tail behind you.","Use a Nine-Tailed Fox Mask once toward the sky to call her. She can drop Boss Souls."],
   inugami:["A hound with a blade longer than its body.","Visit a village and open a chest underground. Then play the Houndbone Flute at night, away from any village."],
   tale_shade:["Aoandon’s final tale copies the weapon in your hand.","A clean hit dispels the shade."],
   phanes:["Use a Veiled Cosmic Egg on the top of a block under open sky. Leave the central 9 × 9 area clear for seven blocks above it.","Six prisms share seventy veils across four phases. Target the one gathering light. Phanes drops three Primal Light Remnants."],
   phanes_veil_prism:["A ground prism that shares the giant’s veils.","Attacking a charging prism interrupts the move and strips two extra veils."]
 };
 for(const w of chapters[2].rows){
   const r=w.entry;
   r.searchOriginal=[r.desc,r.interaction,...(r.tips||[])].join(" ");
   r.desc=w.steps[0].copy;r.interaction=w.steps[1].copy;r.tips=w.steps.slice(2).map(s=>s.copy);
 }
 for(const r of WIKI_DATA.catalog.entities){
   const lesson=entry("entities",r.id);
   const lines=cast[r.id]||(lesson?.quantity?[lesson.steps[0].copy,lesson.steps[1].copy,lesson.steps[2].copy]:null);
   if(!lines)continue;
   r.searchOriginal=[r.desc,...(r.tips||[])].join(" ");
   r.desc=lines[0];r.tips=lines.slice(1);
 }
}
function makeScreen(well,step,ready,failed){
 const src=step.src,draw=el("canvas","fg-film"),g=draw.getContext("2d");
 let disposed=false,painting=null,moving=true,decoder,loading=false,index=0,until=0,clock=0,image,controller;
 well.classList.toggle("is-ink",src.startsWith("%"));
 well.classList.toggle("is-plan",diagram(src));
 well.setAttribute("aria-busy","true");
 well.replaceChildren(draw);
 draw.setAttribute("role","img");draw.setAttribute("aria-label",step.label+L("。",". ")+step.copy);
 function show(frame){
   if(disposed)return;
   const w=frame.displayWidth||frame.naturalWidth,h=frame.displayHeight||frame.naturalHeight;
   if(draw.width!==w||draw.height!==h){draw.width=w;draw.height=h}
   g.clearRect(0,0,w,h);g.drawImage(frame,0,0);
 }
 function done(){if(!disposed){well.setAttribute("aria-busy","false");ready()}}
 function native(){
   if(disposed)return;
   image=new Image();image.alt=step.label;image.decoding="async";image.src=media(src);
   image.onload=()=>{if(disposed)return;show(image);well.replaceChildren(moving?image:draw);done()};
   image.onerror=()=>{if(disposed)return;well.replaceChildren(el("p","",L("無法播放這段影像，仍可閱讀步驟。","Film unavailable. The steps remain below.")));failed()};
 }
 async function frame(){
   if(loading||disposed||!decoder||clock<until)return;
   loading=true;
   try{
     const {image:picture}=await decoder.decode({frameIndex:index});
     if(!disposed){
       show(picture);until=clock+Math.max(30,(picture.duration||100000)/1000);
       index=(index+1)%decoder.tracks.selectedTrack.frameCount;
     }
     picture.close();
     if(!disposed&&well.getAttribute("aria-busy")==="true")done();
   }catch{
     if(!disposed){decoder?.close();decoder=null;native()}
   }finally{loading=false}
 }
 async function load(){
   if(diagram(src)){
     try{
       const key=src.startsWith("+")?src.slice(1):src;
       await GmsAltars.preload(key);
       if(disposed)return;
       painting=GmsAltars.build(draw,key);done();
     }catch(error){
       if(disposed)return;
       well.setAttribute("aria-busy","false");
       well.replaceChildren(el("p","",L("擺放圖未載入，請依材料表和步驟擺放。","Diagram unavailable. See the materials and steps below.")));
       failed();
     }
     return;
   }
   if(!window.ImageDecoder||!/^https?:$/.test(location.protocol)){native();return}
   // The static version uses a native GIF. Where available, decode a single
   // frame at a time so stopping the lesson also freezes the demonstration.
   try{
     controller=new AbortController();
     const response=await fetch(media(src),{signal:controller.signal});
     if(!response.ok)throw Error();
     const data=await response.arrayBuffer();if(disposed)return;
     decoder=new ImageDecoder({data,type:"image/gif"});
     await decoder.tracks.ready;
     if(!disposed)await frame();
   }catch{if(!disposed){decoder?.close();decoder=null;native()}}
 }
 return {load,draw(t,ms,play,top,focus,highlight){
   clock=ms;
   if(moving!==play){
     moving=play;
     if(image?.naturalWidth)well.replaceChildren(moving?image:draw);
   }
   if(painting)return painting(t,top,focus,highlight);
   if(decoder&&moving)frame();
 },destroy(){disposed=true;controller?.abort();decoder?.close();if(image)image.onload=image.onerror=null}};
}
// The medallion and silk edge are painted at display size. Both are decorative.
// All titles, instructions and controls retain their text, including offline.
function stepIcon(src,row){
 if(src==="showcase-meal")return GmsAltars.icon("ramen");
 if(src[0]==="*")return "assets/curseforge/0.1.3/tokens/"+(src==="*phanes"?"phanes_cosmic_egg":src.slice(1)+"_token")+".png";
 if(src[0]==="="){const k=src.slice(1);return k.startsWith("kaguya")?"assets/curseforge/0.1.3/players/take_kaguya-seal.gif":"assets/curseforge/0.1.3/tokens/"+k.split("_").slice(0,k==="yuki_onna"?2:1).join("_")+"_token.png"}
 if(src.startsWith("+"))return GmsAltars.icon(GmsAltars.cells(src.slice(1))[0].type);
 const id=src.replace(/^[@!]/,""),spot={
   stairs:"jpn_line_lantern_red",flower:"flower_parasol",mound:"kofun_magatama",mountain:"sacred_horagai",
   field:"outfit_storm_musha",lyre:"orpheus_heart_core",yoshiwara:"jpn_flower_lantern_red",
   yomi:"yomi_magatama",tokoyo:"jpn_line_lantern_white",ice:"jpn_line_lantern_white",maple:"flower_hairpin",
   archive:"kaidan_codex",dojo:"jpn_sacred_shakujo",puppet:"jpn_flower_kamishibai",
   "play-right":"amaterasu_sun_mirror","play-left":"amaterasu_sunblade","duel-amaterasu-sunblade":"amaterasu_sunblade",
   "00-break-counter":"amaterasu_sunblade","hundred-tales":"hyaku_paper_lantern",jorogumo:"flower_hairpin",
   orpheus:"orpheus_heart_core",haniwa:"kofun_mirror_shard",phanes:"phanes_cosmic_egg",yoroi:"outfit_storm_musha",
   "twin-oni":"sacred_oni_horn","~festival":"jpn_flower_taiko"
 };
 const byWeapon={"duel-daikokuten":"daikokuten","play-wrap":"duck_wrap","play-lamp":"hecate","play-blade":"hachiman_odachi"};
 const weapon=byWeapon[src];
 if(weapon){
   const path=WIKI_DATA.catalog.items.find(r=>r.id===weapon)?.icon;
   if(path)return path;
 }
 if(src.startsWith("^"))return GmsAltars.icon(GmsAltars.cells(row.id)[0].type);
 return cf+"icons/"+(spot[id]||spot[row.id]||"artifact_scrolls")+".png";
}
function drawSign(name){
 const c=el("canvas","fg-sign");c.setAttribute("aria-hidden","true");c.width=c.height=18;
 const g=c.getContext("2d"),gold="#ffdda0",cream="#fffdea";
 const block=(x,y,w,h,color=gold)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 if(name==="replay"){
   for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){
     const r=x*x+y*y;if(r>=24&&r<=48&&(x>=-2||y>=2||y<=-3))block(9+x,9+y,1,1,y<-2?cream:gold);
   }
   for(let j=0;j<6;j++)block(1+j,2+j,1,6-j,cream);
 }else if(name==="pause"){
   for(const x of [4,11]){block(x,3,3,12);block(x,3,3,3,cream)}
 }else if(name==="play"){
   for(let j=0;j<6;j++)block(4,j+3,2+j*2,12-j*2,j<2?cream:gold);
 }else if(name==="place"){
   for(let i=0;i<6;i++){
     block(3+i,5-Math.floor(i/2),1,3,cream);block(14-i,5-Math.floor(i/2),1,3,cream);
     block(3+i,8+Math.floor(i/2),1,5,"#5caaa4");block(14-i,8+Math.floor(i/2),1,5,"#95e5d9");
   }
 }else{
   const flip=name==="prev";block(1,8,16,2,cream);
   for(let k=0;k<5;k++)for(const y of [3+k,13-k])block(flip?5-k:10+k,y,3,2,cream);
 }
 return c;
}
function drawCrest(c){
 const g=c.getContext("2d");c.width=76;c.height=86;
 const fill=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const line=(x,y,r,color)=>fill(x-r,y,2*r+1,1,color);
 for(let j=0;j<12;j++)for(const s of [-1,1])fill(37+s*(7+Math.floor(j*.37)),65+j,4,2,j%3===0?"#872b2b":"#bd4830");
 for(let y=-33;y<=33;y++){
   const r=Math.floor(Math.sqrt(33*33-y*y));line(38,40+y,r,"#a47654");line(38,37+y,r,"#442635");
 }
 for(const [rad,color] of [[32,"#cc863f"],[31,"#ffdb88"],[30,"#2a1827"],[28,"#af7041"],[27,"#18263f"]]){
   for(let y=-rad;y<=rad;y++)line(38,37+y,Math.floor(Math.sqrt(rad*rad-y*y)),color);
 }
 for(let j=0;j<32;j++){
   const a=j*Math.PI/16;fill(Math.round(38+29*Math.cos(a)),Math.round(37+29*Math.sin(a)),1,1,"#f7bf71");
 }
 for(let y=-22;y<=22;y++)for(let x=-22;x<=22;x++){
   const d=Math.hypot(x,y);
   if(d>24)continue;
   const r=Math.floor(Math.hypot(Math.abs(x+5)%12-6,(y+24)%6));
   if(y>5&&r%3===0)fill(38+x,37+y,1,1,"#29425b");
   else if(y<=5&&(y-3*x)%16===0)fill(38+x,37+y,1,1,"#253651");
 }
 for(const [x,y] of [[38,5],[38,69],[6,37],[70,37]]){
   for(let i=-4;i<=4;i++)line(x,y+i,4-Math.abs(i),"#783d28");
   for(let i=-3;i<=3;i++)line(x,y+i,3-Math.abs(i),"#f7c269");
   fill(x-1,y-1,3,3,"#a7332a");
 }
 for(const [x,y] of [[22,25],[50,19],[56,43],[25,53]]){
   fill(x-2,y,5,1,"#efb963");fill(x,y-2,1,5,"#e8b56d");fill(x,y,1,1,"#fff7cf");
 }
}
function drawSilk(c,host){
 const w=Math.ceil(host.clientWidth/1.55),h=Math.ceil(host.clientHeight/1.55);
 if(!w||!h||c.width===w&&c.height===h)return;
 c.width=w;c.height=h;const g=c.getContext("2d");
 const fill=(x,y,u,v,color)=>{g.fillStyle=color;g.fillRect(x,y,u,v)};
 const fade=g.createLinearGradient(0,0,w,0);
 for(const [i,color] of [[0,"#d5a371"],[.034,"#efcb92"],[.16,"#ffeac1"],[.48,"#fae9c2"],[.81,"#fae7be"],[.977,"#edd29d"],[1,"#ce9667"]])fade.addColorStop(i,color);
 fill(0,0,w,h,fade);
 const rng=GmsArt.seed(8424);
 for(let i=0;i<w*h/12;i++){
   const x=Math.floor(rng()*w),y=Math.floor(rng()*h);
   fill(x,y,1+Math.floor(rng()*5),1,i%3?"#fff9d82e":"#976c3d0e");
 }
 // Overlapping seigaiha arcs, cut off at the two ends of the sheet.
 for(let row=0;row<7;row++)for(let col=0;col<6;col++){
   const y=h+5-row*5,x=col*14+row%2*7;
   for(const side of [-1,1]){
     const u=side>0?w-x:x;
     if(x+row*8>70)continue;
     for(let r=2;r<=7;r+=2)for(let i=-r;i<=r;i++){
       const j=Math.round(Math.sqrt(r*r-i*i));
       if(j>=3||row===0)fill(u+i,y-j,1,1,row+col<5?"#84412639":"#9b54251c");
     }
   }
 }
 // A spare branch and clusters of five-petal plum blossoms in the upper corner.
 const sprig=(x,y,len,dir)=>{
   let v=y;
   for(let i=0;i<len;i++){
     const u=x-i;
     if(i%4===1||i%11===0)v+=dir;
     fill(u,v,2,2,"#81352f40");
     if(i%13===5){
       const k=v+(i%3?-4:4);
       for(const [a,b] of [[-2,-1],[0,-3],[2,-1],[2,1],[-1,2]])fill(u+a,k+b,2,2,"#b5352d52");
       fill(u,k,1,1,"#f9ba69");
     }
   }
 };
 if(w>285){sprig(w,2,63,1);sprig(w-17,9,19,-1);sprig(w-9,7,28,1)}
 for(const x of [3,w-5]){fill(x,0,1,h,"#91462999");fill(x+2,0,1,h,"#c0834685")}
 for(const y of [0,h-2]){fill(0,y,w,1,"#8b4529");fill(0,y+1,w,1,"#ffc477")}
}

function player(host,mode,start){
 const popup=mode==="tour",full=mode==="full";
 if(!en&&!document.querySelector('link[href*="stage-ink.css"]')){
   const ink=document.createElement("link");
   ink.rel="stylesheet";ink.href="css/stage-ink.css?v=v012-ink7";document.head.append(ink);
 }
 let row=start,idx=0,playing=!reduced.matches,elapsed=0,last=0,live=false,loaded=false,disposed=false;
 let frameId=0,screen,done=false,duration,position=0;
 host.classList.add("field-guide","fg-"+mode);
 host.innerHTML='<div class="fg-heading"><div><small></small><h2></h2></div><div class="fg-action"></div></div>'+
   '<div class="fg-spread"><div class="fg-main"><div class="fg-scene"><div class="fg-view"></div><span class="fg-badge"></span><output class="fg-tally"></output></div>'+
   '<div class="fg-ticks"></div><div class="fg-narrative"><canvas class="fg-silk" aria-hidden="true"></canvas><div class="fg-crest" aria-hidden="true"><canvas></canvas><img alt=""></div><div class="fg-caption" aria-live="polite" aria-atomic="true"><div class="fg-caption-title"><span></span><strong></strong></div><p></p><div class="fg-kit"></div></div><div class="fg-path"></div></div>'+
   '<div class="fg-controls"></div></div><div class="fg-margin"></div></div><div class="fg-extra"></div>';
 const q=s=>host.querySelector(s);
 const header=q(".fg-heading"),aside=q(".fg-margin"),scene=q(".fg-scene"),view=q(".fg-view"),ticks=q(".fg-ticks");
 let top=false,highlight="";
 const kit=q(".fg-kit"),parchment=q(".fg-narrative"),crest=q(".fg-crest img");
 const silkObserver=new ResizeObserver(()=>drawSilk(q(".fg-silk"),parchment));
 silkObserver.observe(parchment);
 drawCrest(q(".fg-crest canvas"));
 function markMaterial(type=""){
   highlight=type;
   for(const b of kit.children)b.setAttribute("aria-pressed",String(type===b.dataset.material));
 }
 function showKit(src){
   markMaterial();kit.replaceChildren();
   const data=src.startsWith("+")?GmsAltars.supplies(src.slice(1)).slice(0,row.ritual?1:9):[];
   if(!data.length||src==="+egg")return;
   for(const part of data){
     const b=button("","fg-material",()=>{
       playing=false;
       markMaterial(highlight===part.type?"":part.type);
       refresh();queue();
     });
     b.dataset.material=part.type;b.setAttribute("aria-pressed","false");
     b.title=L("在圖上找","Locate on diagram · ")+part.name;
     const pic=new Image();pic.alt="";pic.src=part.src;
     b.append(pic,el("span","",part.name),el("b","","× "+part.count));kit.append(b);
   }
 }
 kit.setAttribute("role","group");kit.setAttribute("aria-label",L("點材料看擺放位置","Select a material to highlight its position"));
 const ctl=q(".fg-controls"),place=q(".fg-action"),badge=q(".fg-badge"),tally=q(".fg-tally");
 const prev=button("","fg-prev",()=>select(idx-1)),next=button("","fg-next",advance);
 const pause=button("","fg-pause",()=>{markMaterial();if(done){playing=true;select(0)}else{if(!playing&&diagram(row.steps[idx].src)&&elapsed===duration*.94)elapsed=0;playing=!playing;refresh();queue()}});
 const replay=button("","fg-replay",()=>{playing=true;select(0)});
 const counter=el("span","fg-counter");
 const cue=el("span","fg-cue");
 const overhead=button("","fg-plan",()=>{top=!top;syncAngle();paint()});
 function syncAngle(){
   overhead.textContent=top?L("立體","3D"):L("俯視","Top view");
   overhead.setAttribute("aria-pressed",String(top));
 }
 scene.append(cue,overhead);
 const nudge=button("","fg-block",()=>{if(!loaded)return;markMaterial();playing=false;const n=position>=row.quantity?0:position+1;elapsed=(n+.78)/(row.quantity+2.45)*duration;refresh();paint()});
 const labelControl=(b,glyph,text="",after=false)=>{
   const sign=drawSign(glyph);
   b.replaceChildren(sign);
   if(text){const span=el("span","",text);if(after)b.prepend(span);else b.append(span)}
 };
 labelControl(prev,"prev");labelControl(replay,"replay");
 labelControl(nudge,"place",L("逐格擺放","Place one"));
 prev.title=L("上一步","Previous step");
 prev.setAttribute("aria-label",L("上一步","Previous step"));replay.setAttribute("aria-label",L("從頭重播","Replay lesson"));replay.title=replay.getAttribute("aria-label");
 ctl.append(prev,pause,replay,counter,nudge,next);
 if(popup){
   place.append(button(L("略過導覽","Skip tour"),"fg-skip",()=>host.closest("dialog").close()));
 }else{
   place.append(link(full?"versions.html":"guide.html#start",full?L("完整更新日誌 ›","Full patch notes ›"):L("所有教學 ›","All lessons ›")));
 }
 let topics=[],biome="",activeGroup;
 const near=(r,b)=>!b||r.entry.biomes.includes(b)||
   b==="莽原"&&r.entry.biomes.includes("莽原類群");
 const biomes=[...new Set(chapters[2].rows.flatMap(r=>r.entry.biomes))].sort((a,b)=>trName(a).localeCompare(trName(b),en?"en":"zh-Hant"));
 function trName(v){return en?tr(v):v}
 function readBiome(){
   const value=new URL(location.href).searchParams.get("biome");
   return biomes.includes(value)?value:"";
 }
 if(full)biome=readBiome();
 const finder=el("label","fg-finder");
 const selectBiome=el("select");
 finder.append(el("span","",L("依生態域找地點","Find by biome")),selectBiome);
 selectBiome.add(new Option(L("全部地點","All locations"),""));
 for(const b of biomes){
   const n=chapters[2].rows.filter(r=>near(r,b)).length;
   selectBiome.add(new Option(trName(b)+"  ·  "+n,b));
 }
 selectBiome.onchange=()=>{
   biome=selectBiome.value;
   const match=chapters[2].rows.find(r=>near(r,biome));
   if(near(row,biome))show(row);else switchTo(match);
   selectBiome.focus({preventScroll:true});
 };
 if(full)place.append(finder);
 if(!popup){
   const nav=el("nav","fg-chapters");
   nav.setAttribute("aria-label",L("教學分類","Guide sections"));
   for(const group of chapters){
    const a=link("guide.html#"+group.id,group.name);
    if(full)a.onclick=e=>{if(e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();biome="";switchTo(group.rows[0])};
    nav.append(a);
   }
   host.prepend(nav);
 }
 const base=()=>row.altar||0;
 function paint(){
   if(!screen||!loaded)return;
   const p=Math.min(1,elapsed/duration);
   const focus=row.steps[idx].src.startsWith("+")&&(row.ritual||idx===base()+1&&row.quantity!==undefined);
   const v=screen.draw(focus?1:p,elapsed,playing&&live&&!document.hidden,top,focus?p:null,highlight);
   if(!tally.hidden&&v!==undefined&&v!==position){
     position=v;tally.textContent=v+" / "+row.quantity;
     const full=v===row.quantity;
     if(nudge.dataset.full!==String(full)){
       nudge.dataset.full=String(full);
       labelControl(nudge,full?"replay":"place",full?L("重新擺放","Reset"):L("逐格擺放","Place one"));
     }
   }
   ticks.children[idx].style.setProperty("--watched",Math.round(p*1000)/10+"%");
 }
 function queue(){
   cancelAnimationFrame(frameId);last=0;
   if(live&&!disposed&&!document.hidden&&playing&&loaded)frameId=requestAnimationFrame(tick);
   paint();
 }
 function tick(now){
   elapsed+=last?Math.min(140,now-last):0;last=now;
   if(elapsed>=duration){
     if(idx+1<row.steps.length){select(idx+1);return}
     done=true;playing=false;elapsed=duration;refresh();paint();return;
   }
   paint();frameId=requestAnimationFrame(tick);
 }
 function advance(){
   if(idx+1<row.steps.length){select(idx+1);return}
   if(popup){host.closest("dialog").close();return}
   const n=topics.indexOf(row);
   if(n+1<topics.length){switchTo(topics[n+1]);return}
   if(!full){location.href="guide.html#flower";return}
   const group=activeGroup;
   biome="";switchTo(chapters[(chapters.indexOf(group)+1)%chapters.length].rows[0]);
 }
 function refresh(){
   labelControl(pause,done?"replay":playing?"pause":"play",done?L("重播","Replay"):playing?L("暫停","Pause"):L("播放","Play"));
   pause.setAttribute("aria-label",pause.textContent);pause.title=pause.textContent;
   prev.disabled=idx===0;
   counter.textContent=String(idx+1).padStart(2,"0")+" / "+String(row.steps.length).padStart(2,"0");
   labelControl(next,"next",idx+1<row.steps.length?L("下一步","Next"):popup?L("進入百科","Enter Wiki"):topics.indexOf(row)+1<topics.length?L("下一篇","Next lesson"):L("下一章","Next chapter"),true);
   if(popup)place.firstChild.textContent=idx+1===row.steps.length?L("結束導覽","End tour"):L("略過導覽","Skip tour");
   for(const [i,b] of [...ticks.children].entries()){
     b.setAttribute("aria-current",i===idx?"step":"false");
     b.style.setProperty("--watched",i<idx?"100%":"0%");
   }
 }
 function select(i){
   idx=i;elapsed=0;last=0;done=false;loaded=false;position=-1;
   cancelAnimationFrame(frameId);screen?.destroy();
   const step=row.steps[idx],src=step.src;
   duration=Math.max(6900,Math.min(12500,step.copy.length*(en?51:158)));
   if(!playing&&diagram(src))elapsed=duration*.94;
   if(!src.startsWith("+")||src==="+egg")top=false;
   overhead.hidden=!src.startsWith("+")||src==="+egg";syncAngle();
   cue.hidden=!(src.startsWith("+")&&(row.ritual||idx===base()+1&&row.quantity!==undefined));
   cue.textContent=(!row.ritual&&["blue","web","desk","grind","bell"].includes(src.slice(1))?"Shift ＋ ":"")+L("右鍵","Use");
   scene.dataset.type=src[0];
   badge.textContent=src[0]==="@"?L("地標外觀","Landmark"):src[0]==="+"?row.ritual?L("現場位置","On site"):L("擺放示範","Placement"):src[0]==="!"?L("井梯剖面","Shaft cutaway"):src[0]==="%"?L("古卷演武","Scroll"):src[0]==="*"?L("信物動作","Token"):L("動作演示","In motion");
   tally.hidden=!row.quantity||idx!==base();nudge.hidden=tally.hidden;
   showKit(src);
   crest.src=stepIcon(src,row);
   q(".fg-caption-title span").textContent=en?("STEP "+(idx+1)):("第"+"一二三四五六七八九"[idx]+"步");
   q(".fg-caption strong").textContent=step.label;q(".fg-caption p").textContent=step.copy;
   const path=q(".fg-path");path.replaceChildren();
   if(step.link)path.append(link(step.link,step.button+" ›"));
   if(src==="showcase-meal")path.append(link("items.html#gourmet_sushi_boat",L("查龍宮壽司舟 ›","Ryugu Sushi Boat ›")));
   if(row.id==="egg"&&!idx)path.append(link("recipes.html#phanes_cosmic_egg",L("宇宙蛋配方 ›","Egg recipe ›")));
   if(row.ritual)path.append(link("guide.html#"+row.ritual,L("隨身信物 ›","Portable token ›")));
   if(row.site&&!row.world)path.append(link("guide.html#"+row.site,L("看所在地 ›","See location ›")));
   screen=makeScreen(view,step,()=>{loaded=true;queue()},()=>{playing=false;loaded=true;refresh()});
   const stepMenu=host.querySelector(".fg-index");
   if(stepMenu){
     stepMenu.querySelector("select").selectedIndex=idx;
     stepMenu.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-current",idx===j?"page":"false"));
   }
   refresh();screen.load();
 }
 function notes(){
   const extra=q(".fg-extra");extra.replaceChildren();
   if(row.entry){
     const w=row.entry;
     const details=el("details","fg-details"),body=el("div");
     const btn=el("summary","",L("所有生成地形與尋路指令","All biomes and locate command"));
     body.append(el("p","",(en?w.biomes.map(tr):w.biomes).join(en?", ":"、")));
     body.append(el("p","",L("舊存檔請往尚未生成的區域找。下列指令需要指令權限。","In an old save, explore new chunks. This optional command requires permission.")));
     body.append(el("code","",w.command));details.append(btn,body);extra.append(details);
   }else if(row.token){
     extra.append(el("p","fg-note",L("首領真的出現才扣一件信物。打贏之後，同一種首領要隔兩分鐘才叫得來。附近已有同種首領時，畫面會指向牠。","A token is spent only when the boss appears. After a win, wait two minutes before calling the same boss again. If one is already nearby, you are pointed to it.")));
   }
 }
 function switchTo(r){
   if(!full){location.href="guide.html#"+r.id;return}
   if(location.hash!=="#"+r.id){
     // Navigate with the chosen biome, so Back and the language switch can restore it.
     const url=new URL(location.href);
     url.hash=r.id;
     if(biome)url.searchParams.set("biome",biome);else url.searchParams.delete("biome");
     try{history.pushState(null,"",url.href);hashChange()}catch{location.hash=r.id}
   }
   else show(r);
 }
 function show(r){
   row=r;const group=chapters.find(g=>g.rows.includes(row));
   activeGroup=group;
   const isLocation=full&&group===chapters[2];
   finder.hidden=!isLocation;
   if(isLocation&&!near(row,biome))biome="";
   if(!isLocation)biome="";
   selectBiome.value=biome;
   if(full){
     const url=new URL(location.href);
     if((url.searchParams.get("biome")||"")!==biome){
       if(biome)url.searchParams.set("biome",biome);else url.searchParams.delete("biome");
       try{history.replaceState(history.state,"",url.href)}catch{}
     }
   }
   if(full)place.firstElementChild.hidden=isLocation;
   topics=biome?group.rows.filter(r=>near(r,biome)):group.rows;
   top=false;if(!reduced.matches)playing=true;
   const land=row.entry;
   const climate=biome?[biome,...land.biomes.filter(b=>b!==biome)]:land?.biomes;
   const label=land?(row.id==="lyre"?L("地獄","Nether"):L("主世界","Overworld"))+"　/　"+climate.slice(0,3).map(trName).join(en?", ":"、"):group===chapters[3]?L("首領召喚","Summoning"):row.id==="return"?"0.1.0 → 0.1.2":row===intro?L("旅人手帖　／　0.1.2","Field guide　/　0.1.2"):"0.1.1 → 0.1.2";
   q(".fg-heading small").textContent=label;
   title(header.querySelector("h2"),row.title);
   for(const [i,a] of [...host.querySelectorAll(".fg-chapters a")].entries())a.setAttribute("aria-current",chapters[i]===group?"page":"false");
   const asSteps=popup||group.id==="start";
   aside.replaceChildren(el("strong","",asSteps?L("行旅次序","On this tour"):group.name+(isLocation?"　"+topics.length:"")));
   const nav=el("nav","fg-contents");
   const list=asSteps?row.steps:topics;
   const picker=el("select","fg-picker");picker.setAttribute("aria-label",asSteps?L("跳至步驟","Jump to step"):L("切換教學","Select lesson"));
   list.forEach((item,i)=>{
     const name=item.title||item.label;
     const b=button(name,"",()=>asSteps?select(i):full?switchTo(item):show(item));
     b.prepend(el("small","",String(i+1).padStart(2,"0")));
     if(!asSteps)b.setAttribute("aria-current",item===row?"page":"false");
     nav.append(b);picker.add(new Option(name,String(i)));
   });
   picker.onchange=()=>{const i=Number(picker.value);if(asSteps)select(i);else if(full)switchTo(list[i]);else show(list[i])};
   aside.append(nav,picker);
   aside.classList.toggle("fg-index",asSteps);
   if(!asSteps){picker.selectedIndex=list.indexOf(row);const b=nav.querySelector('[aria-current=page]');requestAnimationFrame(()=>{if(b?.isConnected)nav.scrollTop=b.offsetTop-nav.offsetTop-84})}
   ticks.replaceChildren();
   row.steps.forEach((s,i)=>{
     const b=button("","",()=>select(i));b.setAttribute("aria-label",(i+1)+" · "+s.label);b.title=s.label;ticks.append(b);
   });
   notes();select(0);
 }
 const visibility=()=>queue(),hashChange=()=>{
   const r=find(location.hash.slice(1))||(!location.hash?intro:null);
   if(!r)return;
   biome=readBiome();show(r);
   if(host.getBoundingClientRect().top<0)host.scrollIntoView({block:"start"});
 };
 const motion=()=>{if(reduced.matches){playing=false;refresh();queue()}};
 const observer=new IntersectionObserver(items=>{
   live=items[0].isIntersecting;
   if(!popup)document.body.classList.toggle("reading-lesson",live);
   queue();
 });
 observer.observe(view);
 document.addEventListener("visibilitychange",visibility);
 reduced.addEventListener("change",motion);
 if(full)window.addEventListener("hashchange",hashChange);
 show(row);
 return ()=>{disposed=true;cancelAnimationFrame(frameId);observer.disconnect();silkObserver.disconnect();screen?.destroy();document.removeEventListener("visibilitychange",visibility);reduced.removeEventListener("change",motion);window.removeEventListener("hashchange",hashChange)};
}
function welcome(){
 const dialog=el("dialog","field-welcome");dialog.lang=en?"en":"zh-Hant";
 document.body.append(dialog);
 let destroy;
 if((first||GmsLang.welcome)&&!tour){
   dialog.setAttribute("aria-label","選擇語言 · Choose a language");
   const panel=el("div","fg-gate"),picture=el("div","fg-cover"),copy=el("div","fg-invite");
   const image=el("img");image.alt="";image.src=media("@stairs");
   if(reduced.matches)image.onload=()=>{const still=el("canvas");still.width=image.naturalWidth;still.height=image.naturalHeight;still.getContext("2d").drawImage(image,0,0);image.replaceWith(still)};
   const print=el("div","fg-imprint"),name=el("strong");print.append(name,el("span","","God’s Mad Season"));name.textContent="神的瘋狂時節";name.dataset.original="";GmsArt.title(name);
   picture.append(image,print);
   const heading=el("h2");title(heading,"初次行旅");
   copy.append(el("small","","MINECRAFT　/　FORGE  1.20.1"),heading,el("p","","Choose a language"));
   for(const [v,t] of [["zh","繁體中文"],["en","English"]]){
     const pick=button(t,"fg-language",()=>change(v,!onGuide));
     pick.lang=v==="en"?"en":"zh-Hant";pick.append(el("span","","›"));copy.append(pick);
   }
   copy.append(el("small","fg-watch","選擇後播放導覽 · A short tour follows"));
   copy.append(button("略過導覽　/　Skip tour","fg-skip",()=>dialog.close()));
   panel.append(picture,copy);dialog.append(panel);
 }else{
   dialog.classList.add("fg-touring");dialog.setAttribute("aria-label",intro.title);
   const body=el("section");dialog.append(body);destroy=player(body,"tour",intro);
   dialog.addEventListener("click",event=>{if(event.target.closest("a"))dialog.close()});
 }
 dialog.addEventListener("close",()=>{
   destroy?.();remember(en?"en":"zh");dialog.remove();
   document.documentElement.classList.remove("fg-open");
   document.querySelector(".atlas-guide")?.focus({preventScroll:true});
 },{once:true});
 document.documentElement.classList.add("fg-open");dialog.showModal();
}
function install(){
 const actions=document.querySelector(".atlas-buttons");
 if(actions){
   const l=button(L("EN","繁中"),"atlas-locale",()=>change(en?"zh":"en"));
   l.title=L("English","繁體中文");l.setAttribute("aria-label",l.title);
   const path=link("guide.html#start",L("動畫導覽","Guide"),"atlas-guide");
   path.prepend(Object.assign(new Image(),{src:cf+"icons/artifact_scrolls.png",alt:""}));
   actions.prepend(path,l);
 }
 if(onGuide){
   player(document.querySelector("#field-guide"),"full",find(location.hash.slice(1))||intro);
 }else if(document.getElementById("change-groups")){
   const host=el("section");document.querySelector(".stage .catalog-header").after(host);player(host,"version",find("news"));
 }else{
   const group={home:"news",world:"flower",entities:"blue",executions:"finish",scrolls:"move",weapons:"blade"}[document.body.dataset.page];
   if(group){
     const bar=el("nav","fg-portal");
     const links=[["news",L("版本動畫","What’s new")],["flower",L("地牢尋路","Locations")],["blue",L("首領召喚","Summoning")],["finish",L("雙人處決","Finishers")],["move",L("墊步與滑鏟","Movement")],["blade",L("天照劍盾","Sword & shield")]];
     const anchor=document.querySelector("#voyage")||document.querySelector(".stage .catalog-header");
     const subset=[links.find(r=>r[0]===group),...links.filter(r=>r[0]!==group)].slice(0,4);
     const sign=el("strong","",L("行旅教學","Field guide"));sign.prepend(Object.assign(new Image(),{src:cf+"icons/kaidan_codex.png",alt:""}));bar.append(sign);
     for(const [id,name] of subset)bar.append(link("guide.html#"+id,name+" ›"));
     anchor?.after(bar);
   }
 }
 GmsLang.init();
 if(first||tour||GmsLang.welcome)welcome();
}
document.addEventListener("DOMContentLoaded",install);
})();
