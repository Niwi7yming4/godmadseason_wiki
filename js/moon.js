/* Eight original pop-up sets for 竹取物語. All rig work is baked to finished GIFs. */
(()=>{
"use strict";
const {seed}=GmsArt,{pen,prop}=GmsCaption,round=Math.round,sin=Math.sin;
const ink="#161934",plum="#532637",red="#ad3d31",gold="#efa850",warm="#fff1a0",light="#fffade";
const pal=["#173b48","#266455","#539455","#b9ce60","#ffed95"];
// Every paper layer shares a crease with the binding. All marks lie on the same 600 x 300 grid.
function scenery(root,i){
 const rand=seed(8751+i),indoor=[1,2,5].includes(i);
 GmsPaper.decorate(root,[4,6,6,0,4,6,4,0][i]);
 let b,l,d,star,g;
 function layer(name,clear=true){
   const canvas=root.querySelector("."+name+"-paper");
   ({b,line:l,dot:d,star,g}=pen(canvas));
   if(clear)g.clearRect(0,0,600,300);
 }
 function mist(x,y,w,k,h){
   for(let j=0;j<6;j++){
     const q=round(w*(.06+rand()*.12));
     d(x+w*j*.17,y-2*rand(),q,h,round(q*.28));
     d(x+w*j*.17,y-2*rand()+2,q-2,k,round(q*.24));
   }
   b(x-w*.2,y+1,w*1.23,2,k);b(x+w*.12,y+6,w*.7,1,h);
 }
 function leaf(x,y,dir,delta,k){
   for(let t=0;t<20;t++)b(x+t*dir,y+t*delta+.025*t*t,1,Math.max(1,5*sin(t/6.2)),k);
 }
 function cane(x,y,h,w,tilt,bright){
   for(let j=0;j<h;j++){
    const u=x+j*tilt;
    b(u,y-j,w,1,pal[0]);b(u+2,y-j,w-3,1,pal[1]);b(u+w*.4,y-j,w*.45,1,pal[2]);b(u+w*.68,y-j,w*.3,1,pal[3]);
    if(bright)b(u+w-2,y-j,2,1,pal[4]);
    if(j%38===14){b(u-1,y-j,w+3,3,pal[0]);b(u,y-j,w+2,1,pal[4]);b(u+1,y-j+1,w*.6,1,pal[2])}
   }
   for(const s of [-1,1]){
     const u=x+h*tilt+w/2,v=y-h+13;
     l(u,v,u+24*s,v-15,pal[2],2);
     for(let j=0;j<4;j++){
       leaf(u+(6+j*6)*s,v-4-j*4,s,.22-rand(),pal[(j+1)%3+1]);
       leaf(u+(6+j*6)*s,v-6-j*4,s,rand()*.5,pal[1+j%2]);
     }
   }
 }
 function roof(x,y,w){
   for(let j=-w;j<=w;j++){
     const v=round(y+10-10*(j/w)**4);
     b(x+j,v,1,10,ink);b(x+j,v,1,1,warm);b(x+j,v+2,1,4,"#404170");
     if(j%4===0)b(x+j,v+6,1,4,"#b56947");
   }
   b(x-w+6,y+21,w*2-11,4,red);b(x-w+6,y+22,w*2-11,1,gold);
 }
 function shoji(x,y,w,h){
   b(x,y,w,h,plum);b(x+3,y+2,w-6,h-6,"#ed8e4a");
   for(let t=0;t<8;t++)b(x+4,y+t*h*.105+3,w-8,h*.11+1,t<4?"#ffe3a1":"#ffbd69");
   for(let t=6;t<w-2;t+=8)b(x+t,y,1,h,"#9d4240");
   for(let t=8;t<h;t+=13)b(x+3,y+t,w-6,2,"#9d4240");
   for(let t=0;t<4;t++)b(x+t*(w-5)/3,y,5,h,plum);
   b(x-4,y+h-3,w+8,4,gold);b(x-2,y+h,w+4,5,plum);
 }
 function grass(x,y){
   for(let j=0;j<11;j++){
     const u=x+rand()*25,q=rand()*21+18,v=u+rand()*24-12;
     l(u,y,v,y-q,j%2?"#935140":"#9f733d");
     if(j%3===0){
       for(let k=0;k<8;k++)l(v-k*.85,y-q-k,v-k*.85+4,y-q-k-5,j%2?warm:gold);
     }
   }
 }
 // The mountain appears behind the lake, never as an overlay on the actors.
 if(i===7){
   layer("moon");
   for(let t=84;t<=516;t++){
     const u=(t-300)/216,h=113*(1-u*u)**.5;
     for(let j=0;j<6;j++)b(t,round(155-h*(1-j/6)),1,Math.ceil(h/6)+2,["#414880","#75568f","#96538e","#dd7184","#fe9c78","#fcd592"][j]);
   }
   d(376,91,31,"#ffd089");d(376,90,29,"#ffe5ab");d(371,93,22,"#ffedbd");
   mist(160,106,84,"#ed9c89","#ffe09c");mist(346,123,115,"#ffbb8b",light);
   layer("ridge");
   for(let x=85;x<=515;x++){
     const f=Math.min(1,Math.max(0,(Math.abs(x-300)-13)/192)),y=round(90+92*f**.78);
     b(x,y,1,191-y,x<300?"#434077":"#73619c");
     const dy=(1-f)**2*(15+8*sin(x*.21)+rand()*9);
     b(x,y,1,dy+4,x<300?"#8b85c2":"#edb3ac");
     b(x,y,1,dy*(.75+.27*sin(.48*x)),x<300?"#d6d9f4":"#fff0be");
     b(x,y,1,1,warm);
     if(x%17===2)l(x,y+dy,x+(x-300)*.27,179,"#9586c080",3);
   }
   for(let k=0;k<3;k++)for(let j=0;j<4;j++)mist(131+j*94,166+12*k-8*sin(j+k),87,["#af8bad","#847daa","#545990"][k],["#ffcfba","#c299bd","#a18ab3"][k]);
 }else if(i===0){
   layer("ridge");
   for(let n=0;n<18;n++){
    const x=91+n*24;
    cane(x,190,100+54*rand()-(200-Math.abs(x-300))*.32,5+rand()*6,(rand()-.5)*.23,false);
   }
   for(let j=0;j<12;j++)star(110+rand()*364,84+rand()*95,warm);
 }else if(indoor||i===3){
   layer("ridge",false);
   const w=i===3?94:i===5?109:134;
   for(const v of [0,1]){
     g.save();if(v){g.translate(600,0);g.scale(-1,1)}
     shoji(96,80,w,107);roof(96+w/2,51,w/2+19);
     for(let j=0;j<5;j++){
       b(96+j*w/5,76,w/5-2,18+j%2*4,red);
       b(96+j*w/5,77,w/5-2,2,gold);d(96+(j+.5)*w/5,86,3,warm);
     }
     b(93,173,118,4,red);b(93,171,118,1,gold);
     for(let j=0;j<9;j++)b(93+j*14,176,4,14,plum);
     g.restore();
   }
 }else if(i===4){
   layer("ridge",false);
   b(90,164,420,28,"#2e4873");
   for(let n=0;n<220;n++){
     const x=90+rand()*407;
     b(x,165+rand()*26,2+rand()*9,1,Math.abs(x-300)<36?warm:"#7792b7");
   }
 }else if(i===6){
   layer("ridge");
   for(let j=0;j<5;j++)mist(120+71*j,167+11*sin(j*2.7),79,"#c2858c","#ffe6bb");
   for(let j=0;j<9;j++){shoji(108+43*j,171+j%3*5,40,24);roof(128+43*j,147+j%3*5,26)}
 }
 for(const side of [0,1]){
   layer(side?"right":"left");g.save();
   if(side){g.translate(600,0);g.scale(-1,1)}
   if([0,4,7].includes(i)){
     for(let n=0;n<4;n++)cane(92+n*23,208,[108,152,128,89][n]-(i===7?38:0),n%2?10:14,(rand()-.5)*.27,true);
   }else if(i===6){
     for(let n=0;n<3;n++)mist(95+n*20,168+n*19,72,"#ffba92","#fff4bd");
   }else{
     for(let j=0;j<3;j++){
       const x=97+j*28,y=128+sin(j*2+i)*21;
       b(x,76,2,y-76,ink);d(x,y,14,plum,18);d(x,y,12,red,16);d(x,y,9,"#ff873b",15);d(x-2,y,6,warm,14);
       for(let k=-3;k<=3;k++)b(x-11,y+k*4,23,1,"#812e316b");
       b(x-7,y+15,15,4,plum);b(x,y+19,1,16,gold);b(x-2,y+26,5,11,red);
     }
   }
   b(78,204,108,6,ink);b(78,203,108,1,gold);
   g.restore();
 }
 layer("foot");
 for(const side of [0,1]){
   g.save();if(side){g.translate(600,0);g.scale(-1,1)}
   if(i===6||i===7){
     for(let j=0;j<3;j++)mist(96+j*26,211+j*12,91-j*15,i===7?"#988ec4":"#f4be9a",light);
   }else{
     for(let j=0;j<16;j++){
       const x=85+8*j,y=215+13*rand(),h=round(16-9*j/16);
       b(x-8,y,17,236-y,ink);d(x,y,h,ink);
       d(x,y-4,h-1,pal[1]);d(x,y-7,h-4,pal[2]);
       if(j%2===1)star(x,y-7,warm);
     }
     if(i===4||i===0)for(let j=0;j<3;j++)grass(104+31*j,233);
     if(i===0)leaf(209,224,1,-.9,pal[2]);
   }
   b(87,235,127,4,ink);b(87,235,126,1,gold);
   g.restore();
 }
}
const item=(what,x,y,w=15,extra="")=>{
 const attr='class="moon-object '+extra+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%"';
 if(what.startsWith("set-")||["letter","lamp","feather","fire","vial"].includes(what))
   return '<img '+attr+' alt="" draggable="false" src="'+prop(what)+'">';
 return '<canvas class="moon-object '+extra+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%" data-piece="'+what+'" width="72" height="72"></canvas>';
};
function cast(guest,i,beat){
 const lady=(a,b,x,h=58,cls="",base=22)=>guest("moon-"+(beat?b:a),x,h,cls,base);
 switch(i){
 case 0:return guest(beat?"offer":"lamp",39,49,"on-seat",21)+item(beat?"set-child":"set-bud",60,57,23,"nursery");
 case 1:return lady("veil","invite",50,62)+item("lamp",34,49,9,"shoji-light")+item("lamp",66,49,9,"shoji-light");
 case 2:return lady("inspect","laugh",59)+item(beat?"set-jewels":"set-casket",41,58,22,"jewels");
 case 3:return lady("set_cup","invite",41)+item("letter",61,55,12,"post");
 case 4:return lady("call","veil",43,57)+item("grass",64,64,17);
 case 5:return lady("gather","gift",56,59)+item("set-tray",41,62,18);
 case 6:return '<span class="carriage">'+lady("veil","invite",50,56,"rising",25)+item("mist",50,72,25)+item("feather",60,37,9,"plume")+'</span>';
 case 7:return guest("lamp",41,35,"on-seat",18)+(beat?item("fire",50,26,6,"peak-fire")+'<i class="smoke"></i>':item("vial",59,72,7));
 }
}
function ornaments(root){
 for(const c of root.querySelectorAll("[data-piece]")){
  const {line:l,dot:d}=pen(c),k=c.dataset.piece;
  if(k==="mist"){
    for(let j=0;j<9;j++){
      const x=8+j*7,y=35+Math.round(4*sin(j*1.8));
      d(x,y,8,"#b3645a",4);d(x,y-1,8,"#ffe69f",4);d(x,y-2,6,light,3);
    }
  }else if(k==="grass"){
    for(let j=0;j<13;j++){
     const x=12+j*4,y=24+round(11*sin(j*2.7));
     l(34,60,x,y,"#a1673b");l(x,y,x+7,y-7,warm,2);l(x+2,y,x+9,y-4,gold);
    }
  }
 }
}
window.GmsMoon={scenery,cast,ornaments};
})();
