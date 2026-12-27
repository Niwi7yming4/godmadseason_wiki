// Layouts are centred on the utility block. Radius five checks odd X and Z
// together, radius four checks even X and Z. The floor supports every item.
(() => {
"use strict";
const layouts={
 blue:["lectern","soul",5],web:["loom","web",5],drum:["target","red",6],
 music:["note","obsidian",4],frost:["basin","ice",4],autumn:["hearth","verm",5],
 bell:["bell","red",6],grind:["wheel","stone",4],desk:["lectern","shelf",5],egg:["egg","",0]
};
const names={
 lectern:["講台","Lectern"],soul:["靈魂燈籠","Soul lantern"],loom:["織布機","Loom"],web:["蜘蛛網","Cobweb"],
 target:["標靶","Target"],red:["紅色羊毛","Red wool"],chalk:["白色羊毛","White wool"],note:["音階盒","Note block"],
 obsidian:["哭泣的黑曜石","Crying obsidian"],basin:["供物石槽","Stone basin"],ice:["藍冰","Blue ice"],
 hearth:["圍爐裏地爐","Irori hearth"],verm:["紅色混凝土","Red concrete"],bell:["鐘","Bell"],
 wheel:["砂輪","Grindstone"],stone:["閃長岩","Diorite"],shelf:["書櫃","Bookshelf"],egg:["封光宇宙蛋","Veiled Cosmic Egg"]
};
function cells(key){
 const [core,kind,count]=layouts[key],d=key==="frost"?2:1;
 const loc=[[-d,-d],[d,-d],[-d,d],[d,d],[-3,1],[3,-1]];
 return [{x:0,z:0,type:core},...loc.slice(0,count).map(([x,z],i)=>({x,z,type:key==="drum"&&i%2?"chalk":kind}))];
}
const icon=type=>"assets/icons/ritual/"+type+".png";
function supplies(key){
 const counts=new Map();
 for(const {type} of cells(key))counts.set(type,(counts.get(type)||0)+1);
 return Array.from(counts,([type,count])=>({type,count,name:GmsLang.L(...names[type]),src:icon(type)}));
}
const props=new Map();
function preload(key){
 if(!(key in layouts))return Promise.resolve();
 return Promise.all(supplies(key).map(({type,src})=>{
   if(!props.has(type)){
     const image=new Image();
     const ready=new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject});
     props.set(type,{image,ready});image.src=src;
   }
   return props.get(type).ready;
 }));
}
const ramps={
 plinth:["#7789a1","#394562","#222a43"],edge:["#c29854","#845142","#533340"],
 red:["#fa6756","#bc3541","#791e3c"],stone:["#fbf3e6","#dcd9cf","#a3a3b3"],
 gold:["#ffdf84","#d48536","#81442d"],wood:["#e6a760","#93522f","#613435"],
 dark:["#695268","#423046","#251f39"],aqua:["#f0fff5","#5cfbfb","#11bfcf"]
};
function build(canvas,key){
 const W=544,H=272,ctx=canvas.getContext("2d"),sky=document.createElement("canvas");
 canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;
 GmsArt.landscape(sky,W,H,false,{banner:true,chapter:"world"});
 const shaft=key.startsWith("!"),blocks=shaft?[]:cells(key),egg=key==="egg";
 const stone=key==="frost",scale=stone?.87:1;
 const point=(x,y)=>[Math.round(x),Math.round(y)];
 function project(x,y,z){
   if(shaft)return point(272+21*(x-z),220+10*(x+z)-20*y);
   if(egg)return point(272+15*(x-z),174+7*(x+z)-17*y);
   return point(272+(42.4*x-18.88*z)*scale,139+(11.36*x+25.28*z-37.28*y)*scale);
 }
 function poly(pts,c,stroke){
   ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
   if(c){ctx.fillStyle=c;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
 }
 function panel(x,z,y,w=1,l=w){
   return [[1,1],[-1,1],[-1,-1],[1,-1]].map(([a,b])=>project(x+a*w/2,y,z+b*l/2));
 }
 function box(x,z,y,w,l,h,col){
   const [top,right,left]=ramps[col]||col,a=panel(x,z,y+h,w,l),b=panel(x,z,y,w,l);
   poly([a[0],a[1],b[1],b[0]],left);poly([a[0],a[3],b[3],b[0]],right);poly(a,top);
 }
 function halo(u,v,col,r,alpha="ac"){
   const a=ctx.createRadialGradient(u,v,1,u,v,r);
   a.addColorStop(0,col+alpha);a.addColorStop(1,col+"00");ctx.fillStyle=a;ctx.fillRect(u-r,v-r,r*2,r*2);
 }
 function scenery(){
   ctx.drawImage(sky,0,0,W,H);
   const vignette=ctx.createLinearGradient(0,0,0,H);
   vignette.addColorStop(0,"#060e2480");vignette.addColorStop(.62,"#0b102650");vignette.addColorStop(1,"#07091de0");
   ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 }
 function flecks(t,x=272,y=140){
   for(let i=0;i<13;i++){
     const a=i*2.4+t*.74,k=(t*1.2+i*.307)%1;
     ctx.fillStyle=i%3?"#ffe398":"#adfff9";ctx.globalAlpha=.75*Math.sin(k*Math.PI);
     const [u,v]=point(x+(40+160*(i%4)/3)*Math.cos(a),y+(i%5)*15-90*k);
     ctx.fillRect(u,v,2,2);if(i%4===0)ctx.fillRect(u-1,v+1,4,1);
   }
   ctx.globalAlpha=1;
 }
 function texture(x,z,y,kind,i){
   const c=kind==="wood"?["#5a303582","#ffdd8a80"]:["#29233f5b","#fff4cf70"];
   for(let j=0;j<3;j++){
     const u=((i*3+j*11)%13-6)/20,v=(j-1)*.23;
     poly(panel(x+u,z+v,y+.02,j===2?.25:.14,.046),c[j%2])
   }
 }
 if(shaft){
   // One full turn in ShaftedPoolElement.RING, with the front walls omitted.
   const ring=[[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1]];
   const rock=key==="!tokoyo"?"stone":key==="!yomi"?"dark":"wood";
   const stair=key==="!tokoyo"?["#ffd1ba","#dd9586","#975968"]:key==="!yomi"?"plinth":"red";
   return t=>{
     scenery();box(0,0,-.48,5,5,.48,"plinth");
     for(let y=0;y<9;y++)for(let i=-2;i<=2;i++)for(const [x,z]of (i===-2?[[i,-2]]:[[i,-2],[-2,i]])){
       const lamp=i===0&&(y===2||y===7);
       box(x,z,y,.98,.98,.96,lamp?"gold":rock);
       if(lamp){const [u,v]=project(x,y+.5,z);halo(u,v,"#ffca5d",24)}
       else {const [u,v]=project(x,y+.62,z);ctx.fillStyle="#341b3070";ctx.fillRect(u-6,v+6,8,2);ctx.fillRect(u+6,v+3,6,1)}
     }
     const f=Math.min(7.99,t*8),cur=Math.floor(f);
     for(let i=7;i>=0;i--){
       const [x,z]=ring[i],y=7.5-i;
       box(0,0,7-i,.76,.76,1,i%2?"edge":"wood");
       box(x,z,y,.98,.98,.5,i===cur?"gold":stair);
       texture(x,z,y+.5,rock,i);
       if(cur===i){
         const [u,v]=project(x,y+1,z);halo(u,v,"#ffce61",24);
         const h=y+.51+.07*Math.sin(Math.PI*f);
         for(const side of [-1,1])box(x+side*.11,z,h,.18,.21,.34,"dark");
         box(x,z,h+.33,.47,.31,.43,"aqua");box(x,z,h+.76,.48,.48,.48,"wood");
         box(x,z,h+1.09,.51,.5,.18,"dark");box(x,z+.247,h+.95,.47,.03,.08,"dark");
         for(const side of [-1,1])box(x+side*.32,z,h+.28,.16,.19,.46,"edge");
       }
     }
     return cur;
   };
 }
 const rz=egg?4:stone?3:2,rx=egg?4:3,width=2*rx+1,length=2*rz+1;
 scenery();
 box(0,0,-.52,width+.1,length+.1,.3,"dark");
 box(0,0,-.36,width+.13,length+.13,.07,"edge");
 box(0,0,-.27,width+.04,length+.04,.23,["#101c36","#221c36","#19192e"]);
 for(let z=-rz;z<=rz;z++)for(let x=-rx;x<=rx;x++){
   const tile=(x+z)%2?["#425773","#263c5b","#212a45"]:["#364766","#1b3151","#1d2440"];
   box(x,z,-.24,.986,.986,.24,tile);
   poly(panel(x,z,.01,.91),"", "#aec5ce20");
   const grain=Math.abs(x*31+z*7);
   for(let j=0;j<3;j++)poly(panel(x+((grain+3*j)%7-3)*.09,z+(.24*j-.25),.013,.18+j*.05,.05),j===1?"#a7e5ed10":"#1026442e");
   if(Math.abs(x)===rx&&Math.abs(z)===rz){
     poly(panel(x,z,.02,.29),"#daa15c");poly(panel(x,z,.023,.15),"#70453a");
   }
 }
 for(const m of [-1,1]){
   poly(panel(0,m*(rz+.46),.024,width-.12,.05),"#e0b675");
   poly(panel(m*(rx+.46),0,.024,.043,length-.12),"#b57a4e");
 }
 const floor=document.createElement("canvas");floor.width=W;floor.height=H;
 floor.getContext("2d").drawImage(canvas,0,0);
 const order=blocks.map((b,i)=>({...b,i})).sort((a,b)=>(a.x-b.x)*11+(a.z-b.z)*25);
 const picture=(o,u,v,s)=>{
   const image=props.get(o.type).image;
   ctx.drawImage(image,Math.round(u-40*s),Math.round(v-58*s),Math.round(80*s),Math.round(80*s));
 };
 const glow={soul:"#5fffe8",obsidian:"#d880ff",hearth:"#ff9534",ice:"#a9f3ff",egg:"#ffe7aa"};
 function plan(phase,focus,selected){
   scenery();
   const w=stone?35:44,slot=(x,z)=>[272+w*x,134+w*z],dark="#121c33";
   ctx.fillStyle="#ab7849";ctx.fillRect(270-w*3.5,132-w*length/2,w*7+4,w*length+4);
   ctx.fillStyle=dark;ctx.fillRect(272-w*3.5,134-w*length/2,w*7,w*length);
   for(let x=-3;x<=3;x++)for(let z=-rz;z<=rz;z++){
     const [u,v]=slot(x,z);
     ctx.fillStyle=(x+z)%2?"#374d69":"#2e405b";ctx.fillRect(u-w/2+1,v-w/2+1,w-2,w-2);
     ctx.fillStyle="#6c7d8f";ctx.fillRect(u-1,v-1,2,2);
   }
   for(const o of order){
     const [x,y]=slot(o.x,o.z);
     if(phase<o.i){
       ctx.strokeStyle=o.i-phase<=1?"#ffe8a2":"#a39a81";ctx.setLineDash([4,4]);ctx.strokeRect(x-w/2+3,y-w/2+3,w-6,w-6);ctx.setLineDash([]);
       if(selected!==o.type)continue;
       ctx.globalAlpha=.6;
     }
     const active=selected===o.type||!o.i&&focus!=null;
     ctx.fillStyle=active?"#f9d992":o.i?"#6c9d9d":"#c89357";ctx.fillRect(x-w/2+1,y-w/2+1,w-2,w-2);
     ctx.fillStyle=active?"#806140":"#212c47";ctx.fillRect(x-w/2+3,y-w/2+3,w-6,w-6);
     const k=(o.type==="soul"?.73:.53)*(w/44);
     picture(o,x,y+11*w/44,k);ctx.globalAlpha=1;
     if(o.i){
       const u=Math.round(x-w/2+1),v=Math.round(y-w/2+1);
       ctx.fillStyle="#0f1b34";ctx.fillRect(u,v,13,14);ctx.fillStyle="#edffff";ctx.textAlign="center";ctx.font="bold 12px monospace";ctx.fillText(o.i,u+6.5,v+11);
     }
   }
 }
 return (t,top,focus,selected)=>{
   const phase=t*(blocks.length+1.45);
   const placed=Math.min(blocks.length-1,Math.max(0,Math.floor(phase)));
   if(top){plan(phase,focus,selected);return placed}
   ctx.drawImage(floor,0,0);flecks(t);
   if(egg){
     const h=Math.min(7,t*10);
     for(const x of [-4.5,4.5])for(const z of [-4.5,4.5])poly([project(x,0,z),project(x,h,z)],null,"#ffe1a18a");
     for(let i=1;i<=h;i++)poly(panel(0,0,i,9),null,"#a8ebff42");
     poly(panel(0,0,h,9),"#e4fffe15","#d4ffe1be");
   }
   for(const o of order){
     const v=phase-o.i,hot=selected===o.type,base=panel(o.x,o.z,.015,.94);
     const next=v<0&&v>=-1;
     if(v<0)ctx.setLineDash(next?[6,2]:[3,3]);
     poly(base,hot?"#ffde7580":next?"#ffc95947":o.i?"#5fe8cf1f":"#e093373b",hot||next?"#ffe18c":o.i?"#83dbd694":"#e3ae6e");
     ctx.setLineDash([]);
     if(v<0&&!hot)continue;
     poly(panel(o.x+.04,o.z+.12,.01,o.type==="soul"?.64:.89),"#0911288c");
     const c=glow[o.type];
     if(c)halo(...project(o.x,.2,o.z),c,34,"81");
   }
   for(const o of order){
     const diff=phase-o.i,hot=selected===o.type;
     if(diff<0&&!hot)continue;
     const p=diff<0?1:Math.min(1,Math.max(0,diff*1.75));
     const [u,v]=project(o.x,egg?.55:1.25*(1-p)**3,o.z);
     ctx.globalAlpha=diff<0?.54:selected&&!hot?.42:Math.min(1,.22+3*p);
     const s=egg?.96:scale*(o.type==="soul"?1.02:o.type==="web"?.91:o.i?.8:.92);
     picture(o,u,v,s);
     if(glow[o.type])halo(u,v-14*scale,glow[o.type],15,"55");
     ctx.globalAlpha=1;
     if(p<1)halo(u,v,"#ffefaa",22);
     if(hot)halo(u,v-18,"#fbe798",23,"52");
   }
   if(focus!=null||phase>blocks.length){
     const h=egg?2.9:key==="autumn"?1.4:1.78;
     const [x,y]=project(0,h+.11*Math.sin((focus??t)*Math.PI*6),0);
     if(focus!=null){
       for(let j=0;j<2;j++)poly([[x-8,y-5+j*7],[x,y+j*7],[x+8,y-5+j*7],[x+8,y-1+j*7],[x,y+4+j*7],[x-8,y-1+j*7]],"#fff3aa","#6c3730");
     }
     halo(...project(0,1,0),"#ffc666",25,"70");
   }
   return placed;
 };
}
window.GmsAltars={build,cells,icon,preload,supplies};
})();
