/* Eight dioramas. The positions are reading order, not world coordinates. */
(() => {
"use strict";
const root=document.querySelector("#voyage");
if(!root)return;
const {seed,brush,glow,box,line,board}=GmsArt;
const routes=GmsJourney.routes;
const path="assets/tales/0.1.2/isles/",art=name=>(name==="moon"?"assets/curseforge/0.1.3/isles/":path)+name+".gif";
const places=[
 ["story","百物語","怪談","帶著百物語青燈按一次，青行燈就來。練習從鬼手中掙脫，或擊亮灰燈收回怪談。","#69e3fa"],
 ["street","常夜遊郭","花街","戴上能面潛入花街，沿發亮的蛛絲找出支撐絡新婦的蛛足。","#ff8784"],
 ["omine","大峰奧駈","修驗","借山道的木樁擋住後鬼的水鏈，再把兩鬼引到同一圈注連繩裡。","#77ded1"],
 ["kofun","黃泉橫穴","古墳","帶著銅鏡進入石室，將埴輪守衛胸前射出的光束反射回去。","#c1f6d8"],
 ["hall","冥府琴殿","冥府","點一下冥殿的音階盒，或帶冥河斷弦琴開戰。利用石柱躲避俄耳甫斯的音刃。","#dfa4ff"],
 ["dawn","初光","初光","在露天平地打開宇宙蛋。找出蓄光的光稜，逐層擊破法涅斯的光幕。","#ffdd80"],
 ["war","古戰場","戰場","八幡失格大鎧衝鋒時，避開刀路，等他失衡後再出手。","#ff8053"],
 ["drum","應援團","祭典","吹響三三七應援哨，團長就到。跟著太郎丸的應援棒練習三三七拍子。","#ffbb73"],
 ["moon","竹取","月宴","帶著竹取路引，對主世界的竹子使用。走過石橋，輝夜在月下等你。","#d9efac"]
];
if(GmsLang.en){
 const english=[
  ["Hundred Tales","Use the Lantern of a Hundred Tales once to call Aoandon. Escape the giant hand and return an escaped tale to its lamp."],
  ["Lantern Street","Enter the theatre district in a Noh mask. A gleaming thread gives away the leg holding Jorogumo up."],
  ["Omine","Catch Goki’s chain on a post. Draw both guardians into the roped ground."],
  ["The Mound","Bring a bronze mirror into the burial chamber and return the guardian’s beam."],
  ["Orpheus","Touch the note block in the Nether hall, or bring the Broken Lyre. Duck behind pillars to avoid blades of sound."],
  ["First Light","Use a cosmic egg under open sky. Seek the charging prism to break Phanes’ veils."],
  ["Battlefield","Sidestep the charge. Strike the instant the armour loses its balance."],
  ["Cheer Squad","Blow the Rally Whistle and the captain arrives. Follow Taro-maru’s batons in groups of three, three and seven."],
  ["Kaguya","Use the Bamboo Pass on bamboo in the Overworld. Cross the stone bridge. She waits under the moon."]
 ];
 places.forEach((p,i)=>{p[1]=english[i][0];p[3]=english[i][1]});
}
const $=s=>root.querySelector(s), quality=matchMedia("(prefers-reduced-motion: reduce)");
const pool=$(".firmament"),sky=$(".celestial"),g=sky.getContext("2d"),background=board(1,1);
const count=places.length,pi=Math.PI,tau=2*pi,mod=x=>(x%count+count)%count;
const disk=$(".summons"),glyph=$(".scene-letter"),seal=$(".scene-stamp");
let W,H,small,selected=-1,desired=0,orbit=0,time=0,last=0,running=false,frame=0,changed=true;
let frozen=quality.matches,drag=null,shift=0,overshoot=0,pan=0,lift=0,px=0,py=0,take=0;
const knots=[],isles=[];
function skyprint(){
 const ctx=background.getContext("2d"),rng=seed(728189),dark="#0c1020";
 const mx=W*(small?.53:.687),my=H*(small?.405:.349),r=Math.min(H*.311,W*.276);
 const gradient=ctx.createLinearGradient(0,0,0,H);
 const fog=places[selected][4];
 for(const [q,c] of [[0,"#070d21"],[.19,"#141833"],[.45,"#483152"],[.62,"#ad4850"],[.72,"#d67b56"],[.79,"#67354b"],[1,dark]])gradient.addColorStop(q,c);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
 glow(ctx,mx,my,r*2.25,"#e67043",.48);
 glow(ctx,mx,my,r*1.22,"#f38c47",.42);
 glow(ctx,mx,.74*H,.46*H,fog,.23);
 for(let i=0;i<W*1.17;i++){
   const x=rng()*W,y=rng()*H*.72;
   box(ctx,x,y,rng()>.9?2:1,1,rng()>.7?"#ffe3a0ca":"#dbd5f37d");
 }
 // A notched astronomical scale surrounds the full moon.
 for(const s of [1.1,1.135,1.29,1.57,1.59]){
   ctx.strokeStyle=s===1.135?"#f3be8699":"#f3be863d";
   ctx.beginPath();ctx.arc(mx,my,r*s,0,tau);ctx.stroke();
 }
 for(let i=0;i<180;i++){
   const a=i*pi/90;
   const d=i%15===0?14:i%5===0?6:2;
   const X=Math.cos(a),Y=Math.sin(a);
   line(ctx,mx+1.135*r*X,my+1.135*r*Y,mx+(1.135*r+d)*X,my+(1.135*r+d)*Y,"#ffdbab91");
   if(i%15===0){
     box(ctx,mx+r*1.29*X-1,my+r*1.29*Y-1,3,3,"#f9d086");
     box(ctx,mx+r*1.29*X,my+r*1.29*Y-4,1,9,"#ffeab2");
   }
 }
 const moon=ctx.createLinearGradient(0,my-r,0,my+r);
 for(const [q,c] of [[0,"#fff8d0"],[.44,"#ffcb89"],[1,"#ff754d"]])moon.addColorStop(q,c);
 ctx.fillStyle=moon;
 for(let y=-Math.floor(r);y<=r;y+=2){
   const dx=Math.sqrt(r*r-y*y);ctx.fillRect(Math.round(mx-dx),Math.round(my+y),Math.round(2*dx),2);
 }
 for(let i=0;i<2400;i++){
    const x=(rng()*2-1)*r,y=(rng()*2-1)*r;
    if(x*x+y*y<r*r*.965)box(ctx,mx+x,my+y,1+Math.floor(rng()*r*.055),rng()*3,rng()>.64?"#f2783424":"#fff7bd44");
 }
 // Horizontal strands of village cloud and scalloped banks over distant mountains.
 for(let j=0;j<35;j++){
    const a=rng(),x=mx+(rng()>.5?1:-1)*r*(.7+1.8*rng()),y=my+r*(2*a-1);
    for(let k=0;k<6;k++){
      const len=r*(.15+rng());
      box(ctx,x-len*.6,y+k*2,len,rng()*2+1,["#321e4861","#fea15797","#ae43506c","#ffcc824a","#ffe6a591","#58274a5d"][k]);
    }
 }
 function mountains(level,offset,l,hue){
    let p=rng()*5,noise=0;
    for(let x=0;x<W;x+=2){
      noise=noise*.88+(rng()-.5)*4;
      const y=H*(level+offset*(.05*Math.cos(x*.011+p)+.03*Math.cos(x*.034+p)+.012*Math.sin(x*.062)))+noise;
      box(ctx,x,y,2,H-y,hue);if(x%8===0)box(ctx,x,y,5,1,l);
      if(rng()<.14){
        const h=H*(.015+rng()*.05);
        for(let j=0;j<6;j++){
          box(ctx,x-j,y-h+j*h*.16,2*j+1,h*.33,hue);
        }
      }
    }
 }
 mountains(.678,1.12,"#fb916877","#67334b");
 mountains(.75,1.2,"#a55653","#392443");
 mountains(.827,1,"#945358aa","#16172f");
 // Thin curved cloud borders, made of stepped gold leaf.
 for(let i=0;i<24;i++){
    const x=rng()*W,y=H*(.67+.33*rng()),r1=H*(.024+.032*rng());
    for(let k=0;k<6;k++){
      const radius=r1*(.28+rng()*.78),xx=x+k*r1*.8;
      const tone=y>H*.835?"#0d1227":"#211934";
      for(let u=-radius;u<=radius;u+=2){
        const v=Math.sqrt(radius*radius-u*u);
        box(ctx,xx+u,y-v,2,v+1,tone);
        box(ctx,xx+u,y-v,2,1,"#cd8a506e");
        if(v>7)box(ctx,xx+u,y-v+5,2,1,"#da955433");
      }
    }
    box(ctx,x-r1,y,x*.07+r1*7,1,"#eea26058");
 }
 const wipe=ctx.createLinearGradient(0,H*.68,0,H);
 wipe.addColorStop(0,"#0b102000");wipe.addColorStop(1,"#0b1020");
 ctx.fillStyle=wipe;ctx.fillRect(0,0,W,H);
 if(!small){
   const soot=ctx.createLinearGradient(0,0,W,0);
   for(const [q,c] of [[0,"#080b19fd"],[.21,"#0b1020ed"],[.37,"#0c0e24b2"],[.57,"#0d112000"],[.87,"#080d1700"],[1,"#080a1792"]])soot.addColorStop(q,c);
   ctx.fillStyle=soot;ctx.fillRect(0,0,W,H);
 }
 for(const side of [0,1]){
   const start=side?W:0,d=side?-1:1;
   for(let i=0;i<(side?3:2);i++){
      const x=start+d*(13+i*17),h=H*(i===0?.31:i===1?.22:.14);
      for(let y=0;y<h;y+=6)box(ctx,x,y,1,5,"#dea166a8");
      for(let k=-8;k<=8;k++)box(ctx,x-(8-Math.abs(k))*.7,h+k,1+(8-Math.abs(k))*1.4,1,Math.abs(k)<5?"#fee1a7":"#c45835");
      for(let k=0;k<4;k++)box(ctx,x-3+k*2,h+10,1,9+rng()*22,"#ddd5a984");
      glow(ctx,x,h,19,"#ff6234",.66);
   }
 }
}
function fit(){
 const r=pool.getBoundingClientRect();
 if(!r.width||!r.height)return;
 const ratio=Math.min(1.12,1110/r.width);
 W=sky.width=background.width=Math.round(r.width*ratio);
 H=sky.height=background.height=Math.round(r.height*ratio);
 small=root.clientWidth<731;
 skyprint();changed=true;
}
function engrave(i){
 const [,title,stamp,desc,hue]=places[i],route=routes[i];
 root.style.setProperty("--aura",hue);
 $(".voyage-heading .book-sr").textContent=title;
 if(!GmsLang.en)brush(glyph,title,"t",false,30);brush(seal,stamp,"p",true);
 if(i===8){const s=seal.getContext("2d"),w=seal.width,h=seal.height;s.globalCompositeOperation="destination-over";s.fillStyle="#b3262f";s.fillRect(1,0,w-2,h);s.fillRect(0,1,w,h-2);s.globalCompositeOperation="source-over"}
 root.style.setProperty("--length",title.length);
 $(".captain").textContent=route.name;
 $(".directions").textContent=desc;
 const play=$(".go-tale");
 play.querySelector("img").src=route.icon.includes("/")?route.icon:"assets/curseforge/0.1.2/icons/"+(i===0?"hyaku_paper_lantern":route.icon)+".png";
 play.href=i===0?"#tale-summon":"#"+route.id;
 play.querySelector("span").textContent=i===0?"進入百物語":"進入試煉";
 let guide=$(".isle-lesson");
 if(!guide){guide=document.createElement("a");guide.className="isle-lesson";$(".passage").append(guide)}
 guide.href=i===8?"guide.html#meet-kaguya":"guide.html#"+["blue","web","mountain","mound","music","egg","field","drum"][i];
 guide.textContent=[2,3,6].includes(i)?GmsLang.L("尋路教學","Find it"):GmsLang.L("召喚教學","Summon");
 const entry=$(".go-entry"),world=route.more.find(v=>v[1].startsWith("world."));
 entry.href=world?world[1]:i===8?"show-013.html":"entities.html#"+route.id;
 entry.textContent=i===8?GmsLang.L("動畫演出","See her move"):world?"地點圖鑑":"首領圖鑑";
 $(".locus").textContent=["壹","貳","參","肆","伍","陸","柒","捌","玖"][i];
 for(const [k,b] of knots.entries()){
    b.setAttribute("aria-pressed",String(k===i));
    isles[k].setAttribute("aria-label",k===i?GmsLang.L("進入","Enter ")+title:places[k][1]);
 }
 if(W)skyprint();
 if(!quality.matches&&!document.documentElement.classList.contains("motion-rest")&&!frozen)disk.animate([{opacity:.1,translate:"0 9px"},{opacity:1,translate:"0 0"}],{duration:350,easing:"ease-out"});
}
function choose(index){
 desired+=index;
 const n=mod(desired);
 if(n!==selected){
   selected=n;engrave(n);
   window.dispatchEvent(new CustomEvent("gms-island",{detail:n}));
 }
 if(frozen)orbit=desired;
 redraw();
}
function pins(){
 let seen=[];
 try{seen=JSON.parse(localStorage.getItem("gms.wiki.stamps.012"))||[]}catch{}
 if(!Array.isArray(seen))seen=[];
 for(const [i,b] of knots.entries())b.classList.toggle("won",seen.includes(routes[i].id));
}
for(const [i,[name,title]] of places.entries()){
 const b=document.createElement("button"),stamp=document.createElement("i");
 b.type="button";b.append(stamp,document.createTextNode(title));b.onclick=()=>choose(mod(i-selected+4)-4);
 $(".route-knots").append(b);knots.push(b);
 const isle=document.createElement("button"),im=new Image();
 im.src=art(name);im.alt="";im.draggable=false;
 isle.append(im);isle.type="button";isle.tabIndex=-1;isle.className="floating";
 isle.onclick=e=>{
   if(performance.now()-take<230&&take)return;
   if(i===selected)$(".go-tale").click();else choose(mod(i-selected+4)-4);
 };
 pool.append(isle);isles.push(isle);
}
function coord(a){
 const abs=Math.abs(a),p=1-Math.min(1,abs),dx=Math.sin(Math.min(1.85,abs)*1.19)*Math.sign(a);
 const z=Math.pow(p,1.5),dim=Math.min(1,Math.max(0,2.18-abs));
 const rad=small?.405:.262;
 return {
   x:(small?.5:.665)+rad*dx+(pan*(.013+.012*z)),
   y:(small?.47:.463)+(a<0?.166:-.148)*(1-p)+(abs>1?(a<0?.14:.20)*(abs-1):0)+.009*Math.sin(time*1.24+a*1.81)+lift*.019,
   h:(small?Math.min(H*1.04,W*.79):Math.min(H*.865,W*.46))*(.363+.637*Math.pow(p,1.25))*(abs>1?Math.max(.23,2-abs):1),
   z,alpha:dim*(.75+.25*p)
 };
}
function show(){
 g.drawImage(background,0,0);
 const r=seed(100444),q=orbit-shift;
 // The copper path links selectable locations. Its rhythm changes with the chosen trial.
 for(const side of [-1,1]){
    const begin=coord(0),end=coord(side);
    for(let j=0;j<4;j++){
      g.beginPath();g.moveTo(begin.x*W,begin.y*H+j*3);
      g.bezierCurveTo((begin.x+side*.085)*W,(begin.y+.31)*H,(end.x-side*.088)*W,(end.y-.25)*H+j*3,end.x*W,end.y*H+j*4);
      g.strokeStyle=j===1?"#ffdb9ccb":j===0?"#a52b24ed":"#da604965";g.lineWidth=j===0?3:1;g.stroke();
    }
 }
 for(let i=0;i<109;i++){
   const u=r(),v=r(),x=W*((u+time*.003*(1+r()))%1),y=H*(1-(v+time*.025*(1+r()))%1);
   if(!small&&x<W*.36&&y>H*.2)continue;
   if(i%5===0){
     const f=Math.sin(i+time*1.5)*.4+.55;
     glow(g,x,y,10,places[selected][4],f*.65);
     box(g,x-3,y,7,1,"#ffe4ab");box(g,x,y-3,1,7,"#fff9c7");
   }else box(g,x,y,1+i%3,1+i%2,i%2?"#ffb659bd":"#fde4c774");
 }
 isles.forEach((node,i)=>{
   const a=mod(i-q+4)-4,s=coord(a);
   node.hidden=Math.abs(a)>=1.98;
   if(node.hidden)return;
   node.style.width=(100*s.h/W)+"%";
   node.style.left=s.x*100+"%";node.style.top=s.y*100+"%";
   node.style.opacity=s.alpha;
   node.style.zIndex=String(3+Math.round(s.z*10));
   node.style.transform="translate(-50%,-50%) rotate("+((1-s.z)*Math.sign(a)*-4)+"deg)";
   node.classList.toggle("lead",i===selected);
 });
}
function tick(t){
 if(!running)return;
 const d=Math.min(.06,(t-last)/1000);last=t;
 if(!frozen||changed){
  if(!frozen)time+=d;
  const w=1-Math.exp(-d*9);
  orbit+=(desired-orbit)*w;
  if(Math.abs(desired-orbit)<.001)orbit=desired;
  pan+=(px-pan)*w;lift+=(py-lift)*w;
  if(!drag)shift*=1-w;
  show();changed=false;
 }
 if(!frozen)frame=requestAnimationFrame(tick);
}
function redraw(){
 changed=true;
 if(frozen&&running)show();
}
function stop(v){
 frozen=v;changed=true;orbit=desired;shift=0;px=py=pan=lift=0;
 $(".halt").setAttribute("aria-pressed",String(v));
 $(".halt").textContent=v?"繼續動態":"暫停動態";
 cancelAnimationFrame(frame);
 if(running)frame=requestAnimationFrame(tick);
}
pool.addEventListener("pointerdown",e=>{
 if(e.button!==0)return;
 drag=[e.clientX,e.clientY];overshoot=0;
});
pool.addEventListener("pointermove",e=>{
 const r=pool.getBoundingClientRect();
 if(!frozen){px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5}
 if(!drag)return;
 const x=e.clientX-drag[0];
 if(Math.abs(x)<9&&!overshoot)return;
 if(!overshoot)pool.setPointerCapture(e.pointerId);
 overshoot=x;shift=Math.max(-.88,Math.min(.88,x/(r.width*.3)));redraw();
});
pool.addEventListener("pointerup",()=>{
 if(!drag)return;
 if(overshoot)take=performance.now();
 if(Math.abs(overshoot)>32)choose(overshoot>0?-1:1);
 drag=null;shift=0;redraw();
});
pool.addEventListener("pointercancel",()=>{drag=null;shift=0;redraw()});
pool.addEventListener("pointerleave",()=>{px=py=0;drag=null;shift=0});
$(".prev-isle").onclick=()=>choose(-1);
$(".next-isle").onclick=()=>choose(1);
$(".halt").onclick=()=>stop(!frozen);
$(".go-tale").addEventListener("click",()=>{
 if(selected!==0&&location.hash==="#"+routes[selected].id)document.getElementById("road").scrollIntoView({block:"start"});
});
root.addEventListener("keydown",e=>{
 if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
 e.preventDefault();choose(e.key==="ArrowRight"?1:-1);knots[selected].focus({preventScroll:true});
});
quality.addEventListener("change",()=>stop(quality.matches));
window.addEventListener("gms-trial",e=>{pins();const i=e.detail;if(i!==selected)choose(mod(i-selected+4)-4)});
window.addEventListener("pageshow",pins);
choose(0);fit();show();pins();stop(frozen);
new ResizeObserver(()=>{fit();redraw()}).observe(pool);
new IntersectionObserver(([e])=>{
 if(e.isIntersecting===running)return;
 running=e.isIntersecting;cancelAnimationFrame(frame);
 if(running){changed=true;frame=requestAnimationFrame(tick)}
}).observe(root);
})();
