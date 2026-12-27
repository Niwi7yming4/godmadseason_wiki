/* Small cut-paper portraits, gold leaf borders and individual props at 1:1 logical pixels. */
(()=>{
"use strict";
const {seed}=GmsArt;
const round=Math.round;
function pen(c){
 const g=c.getContext("2d");
 const b=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))};
 const line=(x,y,X,Y,k,d=1)=>{
  const n=Math.ceil(Math.max(1,Math.abs(x-X),Math.abs(y-Y)));
  for(let i=0;i<=n;i++)b(x+(X-x)*i/n,y+(Y-y)*i/n,d,d,k);
 };
 const dot=(x,y,r,k,v=r)=>{
  for(let j=-v;j<=v;j++){
   const d=round(r*Math.sqrt(1-j*j/(v*v)));
   b(x-d,y+j,2*d+1,1,k);
  }
 };
 const star=(x,y,k)=>{b(x-2,y,5,1,k);b(x,y-2,1,5,k);b(x,y,1,1,"#fffee7")};
 return {b,line,dot,star,g};
}
const prop=key=>"assets/tales/0.1.2/playhouse/cue-"+key+".gif";
function frame(c,w,h,moon){
 const W=c.width=round(w/2),H=c.height=round(h/2),{b,line:l,g,star}=pen(c),rng=seed(771);
 const gold="#e9b874",lit="#ffe7a4",rust="#9c5e40";
 const sky=g.createLinearGradient(0,0,0,H);
 [moon?"#21244a":"#223054","#141930","#21192d"].forEach((x,j)=>sky.addColorStop(j/2,x));
 b(0,0,W,H,sky);
 for(let a=0;a<2;a++){
   g.save();if(a){g.translate(W,0);g.scale(-1,1)}
   const stop=Math.min(W*.35,a?139:101);
   for(let j=0;j<2;j++){
    for(let x=0;x<stop;x++){
     const y=H-3-(1-x/stop)*(10+5*Math.sin(x/9+j*5)+3*Math.sin(x*.23-j*3))*(j?1:1.7);
     b(x,y,1,H-y,[moon?"#514270":"#345077","#192545"][j]);
    }
   }
   for(let j=0;j<4;j++){
    const x=rng()*stop; b(x,H-5-rng()*10,4+rng()*12,1,j%2?"#e5987340":"#b39ad940");
   }
   for(let i=0;i<3;i++){
    const x=6+rng()*(stop-9),y=4+rng()*(H-10);
    if(i<1)star(x,y,gold);else b(x,y,1,1,rng()>.76?"#e2ba87a6":"#bbadfc52");
   }
   for(let d=0;d<2;d++){
    g.save();if(d){g.translate(0,H);g.scale(1,-1)}
    b(7,0,W/2,1,rust);b(10,1,W/2,1,gold);b(15,3,W/2,1,"#c7815d68");
    b(0,7,2,H/2,rust);b(2,11,1,H/2,gold);l(0,7,7,0,gold,2);l(3,10,10,3,rust);
    for(let j=0;j<4;j++){
     const x=10+j*7;
     l(x,1,x+4,5,rust);l(x+4,5,x+8,1,gold);
    }
    b(5,5,4,4,rust);b(6,6,2,2,lit);b(1,10,1,7,lit);
    g.restore();
   }
   g.restore();
 }
}
const faces={
 "澪燈":["snow-1",.43,.38,2.6],
 "輝夜姬":["moon-2",.52,.31,3.05],
 "雨鈴":["snow-6",.26,.395,2.56],
 "雪澄":["snow-4",.633,.345,2.44]
};
function mount(play){
 const q=s=>play.querySelector(s);
 const panel=q(".story-script"),art=q(".lacquer"),face=q(".cameo img"),seal=q(".seal-name"),p=q(".speaking p");
 let last="";
 const redraw=()=>{
  if(!panel.offsetWidth)return;
  const w=panel.clientWidth,h=panel.clientHeight,moon=play.dataset.story==="moon",id=w+","+h+","+moon;
  if(last===id)return;
  last=id;frame(art,w,h,moon);
 };
 new ResizeObserver(redraw).observe(panel);
 return (who,lines,key,story,i,spoken)=>{
   const portrait=who==="輝夜姬"&&i>=4?(i===6?["moon-7",.542,.204,4.55]:["moon-5",.446,.406,2.45]):faces[who];
   const [path,x,y,k]=portrait;
   if(face.dataset.source!==path){
     face.dataset.source=path;face.src="assets/tales/0.1.2/kamishibai/"+path+".gif?v=stage4";
     face.style.cssText="width:"+k*100+"%;left:"+(50-k*100*x)+"%;top:"+(50-k*100*2*y/3)+"%";
   }
   if(seal.dataset.name!==who){
     seal.dataset.name=who;seal.textContent=who;GmsArt.title(seal,"n");
   }
   q(".beat img").src=prop(key);
   const rows=lines.split("|").map(row=>{
    const span=document.createElement("span");
    row.split("*").forEach((part,j)=>{
     if(j%2){const em=document.createElement("em");em.textContent=part;span.append(em)}
     else span.append(document.createTextNode(part));
    });
    return span;
   });
   p.replaceChildren(...rows);
   redraw();
 };
}
window.GmsCaption={mount,prop,pen};
})();
