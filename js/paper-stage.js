/* Die-cut scenery for the folding book. Each layer has a real crease on the spread. */
(() => {
"use strict";
const {seed,board}=GmsArt, pi=Math.PI, sin=Math.sin,cos=Math.cos,round=Math.round;
const palettes=[
 // sky, distant ridge, near ridge, dark ink, leaves, blossom, highlights, moon
 "795182 6877a0 225875 152138 993750 e88087 ffb19a ffe4a7",
 "b66645 bd7557 793452 351b3c ca4323 ff9627 ffce53 fff1b4",
 "ab4555 965180 553051 2b1c39 a92633 e95553 ffa78c ffd293",
 "b44b58 b8716c 743852 311831 c65645 fca084 ffd6ac ffe097",
 "306598 527aaa 22566a 12273f 127173 43a7a0 b7df9a dcfbe1",
 "3679a8 6c98be 335789 15264d 6479b6 a1d8f2 f6ffff eefaff",
 "7e4d96 97639a 45416c 211b38 7e3893 d48da9 ffc4c1 ffddaf",
 "ac3042 914957 622241 271527 8b1526 e33338 ff9d6d ffc384",
 "395890 5d5893 3e3668 171a35 cb3724 f76b37 ffd36b ffe1aa",
 "2f5c8a 4f7f9c 2b5b62 11283c 2c7a55 8fc26a e4e79b eafbe9",
 "8e2f3a a3483f 5c1f34 2a1024 9c2519 f0602b ffb45c ffd9a0",
 "9e4734 bb6847 743633 351c2d a52921 ec5523 ffa948 ffe9bd",
 "694276 886491 483654 201b32 b63129 e65b48 ffd179 ffe7a2",
 "407393 84a4bd 496a91 172e4a 537dae b1def1 eafaff f5ffff",
 "933640 a6584d 672e48 2e1528 c33236 ff7650 ffcc76 ffe7ba",
 "743339 873744 591f29 251522 bd4120 f8631a ffc34c ffec91",
 "503453 735275 392345 1e1630 732938 e72943 ff8580 ffd2bc",
 "494781 816998 413960 221b3c 8c5443 d79261 ffce7b ffe4bc",
 "245576 477388 16455d 0b2039 248597 58bcae ffc669 fff5c9",
 "af6153 c08174 765267 372439 9f533d eb9471 ffde98 fff1cf",
 "a4443b a25552 673449 311c32 a72532 eb6242 ffba61 ffe6ac",
 "467da0 6a9ec7 365483 14254d 3e7591 ed9273 ffc099 fff1ce",
 "222854 3b4476 212b50 10152c 24446e 697bb2 ffe49c cbeaff",
 "945238 aa754f 664239 2e1e2c 9b252c e24932 f7b85b ffe9be",
 "37234c 57345b 32243f 130f25 942745 d34466 f095a9 ffdacd"
].map(s=>s.split(" ").map(c=>"#"+c));
function decorate(root,n,act=-1,backdrop){
 const landscape=backdrop===undefined?n:11+backdrop;
 const [sky,ridge,near,ink,leaf,petal,bright,ivory]=palettes[landscape],rng=seed(11334+n*715);
 const gold="#efb866",hot="#ffebb0",red="#b5362d",dark="#451e2a";
 root.style.setProperty("--dusk",sky);
 root.style.setProperty("--petal",bright);
 root.style.setProperty("--disc",ivory);
 let c,g;
 function sheet(name){
  c=root.querySelector("."+name+"-paper");
  c.width=600;c.height=300;g=c.getContext("2d");g.imageSmoothingEnabled=false;
 }
 const b=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(round(x),round(y),round(w),round(h))};
 function l(x,y,u,v,col,width=1){
  const t=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))));
  for(let i=0;i<=t;i++)b(x+(u-x)*i/t,y+(v-y)*i/t,width,width,col);
 }
 function arc(x,y,r,start,end,col,dy=1){
  const s=1/(r*1.6);
  for(let a=start;a<end;a+=s)b(x+r*cos(a),y+r*dy*sin(a),1,1,col);
 }
 // Four ranks of foliage. A blossom is a cluster of connected lobes, with a lit crown.
 function bloom(x,y,r){
  const phase=round((x+2*y)*.48);
  function tuft(cx,cy,w,h,tint){
    w=Math.max(2,round(w));h=Math.max(2,round(h));
    for(let v=-h;v<=h;v++){
      const half=round(w*Math.sqrt(1-(v/(h+.22))**2));
      b(cx-half,cy+v,2*half+1,1,tint);
    }
  }
  const lobes=[[-.59,.02,.52],[-.22,-.22,.58],[.46,-.09,.63],[.10,.15,.57]];
  const shapes=lobes.map(([dx,dy,w],i)=>[x+r*dx,y+r*dy+sin(phase+i)*r*.09,r*w]);
  for(const [u,v,w] of shapes)tuft(u,v+2,w+.5,w*.73,ink);
  for(const [u,v,w] of shapes)tuft(u,v+1,w,w*.73,leaf);
  for(const [u,v,w] of shapes){
    tuft(u-w*.08,v-.9,w*.92,w*.57,petal);
    tuft(u-w*.27,v-w*.35-1,w*.54,w*.29,bright);
  }
  if(r>=8){
    const u=round(x-r*.12),v=round(y-r*.37);
    b(u-3,v,7,2,bright);b(u-1,v-2,3,6,bright);b(u,v,2,2,ivory);
    b(x+r*.55,y-1,3,2,bright);
  }
 }
 function cloud(x,y,w,col){
  for(const [dx,dy,ww] of [[-5,4,.71],[5,3,.59],[18,2,.54],[11,0,.46],[7,1,.62],[14,-1,.22],[19,-2,.14]])
    b(x+dx*w/63,y+dy,w*ww,1,col);
  b(x+w*.78,y+4,w*.19,1,col);b(x-w*.22,y+1,w*.21,1,col);
 }
 function rim(light=hot){
  const a=board(600,300);a.getContext("2d").drawImage(c,0,0);
  g.fillStyle=light;
  const q=a.getContext("2d");q.globalCompositeOperation="source-in";
  q.fillStyle=light;q.fillRect(0,0,600,300);
  g.globalCompositeOperation="destination-over";
  for(const [x,y] of [[0,-1],[-1,0],[1,0]])g.drawImage(a,x,y);
  g.globalCompositeOperation="source-over";
 }
 function lamp(x,y,k=1,sun=red){
  b(x-2*k,y-2*k,k*5,k*11,dark);b(x-3*k,y,k*7,k*7,sun);b(x-4*k,y+2*k,k*9,k*3,sun);
  b(x-2*k,y,k*3,k*7,"#ff8538");b(x-k,y+k,k*2,k*5,hot);
  for(let j=1;j<7;j+=2)b(x-3*k,y+j*k,7*k,1,"#80203877");
  b(x-2*k,y-2*k,5*k,1,gold);b(x,y+9*k,1,k*4,gold);b(x-k,y+12*k,k*2,2*k,red);
 }
 function roof(x,y,w,col=ink){
  for(let h=-w;h<=w;h++){
   const t=Math.abs(h)/w,a=round(9*t-(t**6)*5);
   b(x+h,y+a,1,4,col);b(x+h,y+a-1,1,1,t>.92?hot:gold);
   if(h%3===0)b(x+h,y+a+3,1,2,"#984135");
   if(h%4===0)b(x+h,y+a+1,1,1,near);
  }
  b(x-5,y-2,11,2,col);b(x-4,y-2,9,1,hot);
 }
 function tower(x,y,levels=4,w=12){
  for(let i=0;i<levels;i++){
   const v=y-i*14,a=w-i;
   b(x-a,v-13,2*a+1,14,ink);b(x-a-2,v-2,2*a+5,2,dark);
   b(x-a,v-4,2*a,1,gold);
   for(let p=2-a;p<a;p+=3){
    b(x+p,v-9,2,5,rng()>.34?"#ff994b":"#904342");b(x+p,v-8,1,3,ivory);
   }
   roof(x,v-17,a+8);
  }
  const z=y-levels*14-5;
  b(x,z-18,1,19,gold);
  for(let i=1;i<=6;i++)b(x-3+i*.4,z-i*2,6-i*.8,1,gold);
  b(x-1,z-16,3,2,hot);
 }
 function gate(x,y,w){
  for(const dir of [-1,1]){
   const p=x+dir*w*.61;
   l(p,y-w*1.12,p+dir*3,y-6,"#771f32",6);
   l(p+1,y-w*1.12,p+dir*3+1,y-6,"#ed5531",3);
   b(p+dir*3-2,y-7,10,7,ink);b(p+dir*3-2,y-9,10,2,gold);
   b(p-2,y-w-2,10,4,ink);b(p-1,y-w-1,8,1,gold);
   l(x+2,y-w*.54,p+3,y-w*.72,gold,2);
   for(let j=1;j<=3;j++){
    const X=x+2+dir*j*w*.15,Y=y-w*(.54+j*.045);
    b(X,Y+2,3,4,hot);b(X+dir*2,Y+5,2,4,hot);
   }
  }
  b(x-w*.88,y-w*.82,w*1.8,4,red);b(x-w*.88,y-w*.82,w*1.8,1,"#ff8944");
  for(let t=-w;t<=w;t++){
   const v=y-1.13*w-5*(t/w)**6;
   b(x+2+t,v,1,7,Math.abs(t)<w*.91?red:dark);b(x+2+t,v,1,3,ink);b(x+2+t,v+3,1,1,gold);
  }
  b(x-3,y-w*1.05,11,15,gold);b(x-2,y-w*1.05+1,9,13,ink);
  b(x+2,y-w*1.05+3,1,8,gold);b(x,y-w*1.05+6,5,1,gold);
 }
 function tree(x,y,h,snow=false){
  b(x-1,y-h,3,h,ink);
  for(let i=1;i<9;i++){
   const w=2+i*h/32,v=y-h+i*h/10;
   for(let j=-w;j<w;j++){
    const t=v+Math.floor(Math.abs(j)/4)*1.7;
    b(x+j,t,1,4,ink);b(x+j,t,1,2,snow?bright:near);
   }
  }
 }
 function branch(x,y,dir,len){
  const tw=(x,y,angle,w,d)=>{
    const u=Math.max(67,cos(angle)*w+x),v=y+sin(angle)*w;
    l(x,y,u,v,ink,d+1);l(x,y,u,v,"#6f3941");
    if(d>0){
     tw(u,v,angle+.45+rng()*.25,w*(.58+rng()*.3),d-1);
     tw(u,v,angle-.67,w*.69,d-1);
    }
    if(d<3){
     bloom(u,v,5+d*3.7);
    }
  };
  tw(x,y,-pi*.5+dir*.27,len,4);
 }
 // Side wings are mirrored, leaving the centre clear for the performer.
 function wing(kind){
  const x=150+round(rng()*16),y=194;
  function frame(top,w){
   for(const dx of [-w,w]){
    b(x+dx-4,top,9,y-top,ink);b(x+dx-2,top,3,y-top,leaf);
    b(x+dx-6,y-7,13,7,near);
   }
   b(x-w-5,top,2*w+10,7,ink);
   roof(x,top-6,w+19);
  }
  function windows(u,v,cols,rows){
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    b(u+i*9,v+j*11,6,8,rng()<.36?near:bright);
   }
  }
  switch(kind){
   case 0:
    branch(99,203,1,49);
    for(let j=0;j<10;j++){
     b(114+j*8,149+j*5,26,6,ink);b(114+j*8,149+j*5,26,2,bright);
     bloom(113+j*7,146+j*5,5+rng()*5);
    }
    break;
   case 1:
    for(let j=0;j<11;j++){
     b(x-19-j*2,139+j*5,38+4*j,6,near);b(x-19-j*2,139+j*5,38+4*j,2,ivory);
    }
    gate(x,148,51);
    break;
   case 2:
    b(x-41,124,82,70,ivory);frame(116,42);
    for(let j=-36;j<=36;j+=9)b(x+j,125,2,66,near);
    for(let j=0;j<5;j++)b(x-40,131+j*12,80,2,near);
    b(x-50,190,100,6,bright);tree(97,200,103,true);
    for(let j=0;j<46;j++)b(94+rng()*125,66+rng()*115,2,2,ivory);
    break;
   case 3:
    frame(81,43);
    for(let j=0;j<7;j++){
     b(x-42+j*12,88,12,18+5*(j%2),leaf);b(x-42+j*12,104,12,2,gold);
    }
    for(const dx of [-24,0,24])l(x+dx,92,x+dx*.7,145,gold);
    b(x-7,133,14,15,ivory);b(x-9,130,18,5,ink);
    b(x-9,148,18,24,red);l(x,150,x-19,141,ink,4);l(x,150,x+17,141,ink,4);
    b(x-50,174,100,20,ink);b(x-50,174,100,3,gold);
    break;
   case 4:
    b(x-15,85,30,70,ink);b(x-39,138,78,57,near);
    for(let j=-34;j<=34;j+=10)b(x+j,139,2,54,ink);
    b(x-25,152,50,42,ink);
    for(let j=0;j<40;j++){
     const h=rng()*27+6;
     b(x-20+j,191-h,1,h,petal);b(x-20+j,191-h*.54,1,h*.54,ivory);
     b(x+rng()*46-23,112+rng()*49,2,3,bright);
    }
    roof(x,133,48);
    break;
   case 5:
    for(let j=0;j<4;j++){
     const u=105+j*28,v=134+rng()*28;
     b(u,v,17,197-v,ink);b(u,v,17,3,near);b(u-4,188,25,8,ink);
     b(u+7,v+6,2,17,gold);
    }
    for(let j=0;j<15;j++){
     const u=98+rng()*118,v=166+rng()*26;
     l(u,207,u+3,v,leaf,2);
     for(let k=-2;k<=2;k++){
      l(u+3,v,u+3+6*k,v-13+2*k*k,petal,2);
      b(u+2+6*k,v-14+2*k*k,3,2,bright);
     }
    }
    break;
   case 6:
    frame(88,38);b(x-3,91,6,20,gold);
    for(let j=0;j<52;j++){
     const w=14+round(10*(j/52)**4);
     b(x-w,108+j,w*2,1,leaf);b(x-w+3,108+j,4,1,petal);
    }
    for(const v of [116,143,157])b(x-22,v,44,3,gold);
    b(x+14,124,55,8,ink);b(x+19,125,49,2,bright);
    break;
   case 7:
    for(let j=0;j<24;j++)b(89+rng()*119,171+rng()*34,8+rng()*26,2,j%3?near:bright);
    for(let j=0;j<16;j++)b(x-50+j,173+j,100-j*2,1,ink);
    b(x-50,173,101,3,gold);b(x,97,3,77,ink);
    l(x,99,x-34,167,ivory);l(x,99,x+34,167,ivory);
    b(x-27,133,55,6,ink);lamp(x-19,140,2);lamp(x+19,140,2);
    break;
   case 8:
    b(x-44,155,88,39,leaf);b(x-50,151,100,7,gold);
    for(let j=-40;j<44;j+=12)b(x+j,159,3,35,ink);
    for(let j=-1;j<=1;j++)for(let k=0;k<58;k++)
     b(x+j*24+6*sin(k*.14+j),145-k,4,2,ivory);
    b(x-50,189,100,5,bright);
    break;
   case 9:
    b(x-41,111,82,82,ink);windows(x-35,115,8,3);
    roof(x,102,51);roof(x,146,50);
    for(let j=0;j<5;j++){
     b(x-38+j*16,155,14,22,leaf);b(x-35+j*16,159,6,7,ivory);
    }
    lamp(x+36,151,2);
    break;
   case 10:
    b(x-50,154,111,41,near);b(x-54,149,118,6,ink);
    b(x-34,88,68,62,ink);b(x-36,86,72,4,bright);
    windows(x-29,100,7,4);
    for(let j=0;j<4;j++)arc(x+19,76,11+j,0,2*pi,ivory);
    l(x+18,76,x+18,68,ink,2);l(x+18,76,x+24,78,ink,2);
    for(let j=0;j<12;j++)b(x-49+j*10,122,2,28,bright);
    b(x-49,121,112,2,bright);
    break;
   case 11:
    for(let j=0;j<3;j++){
     const u=92+j*39,v=65+round(rng()*60);
     b(u,v,37,195-v,ink);b(u+13,v-10,12,10,ink);b(u+18,v-27,1,17,bright);
     windows(u+2,v+4,4,Math.floor((191-v)/11));
    }
    break;
   case 12:
    for(let j=0;j<4;j++){
     const u=101+j*29,v=62+round(rng()*56);
     l(u,v,u+7,198,ink,4);b(u-3,v,37,3,gold);
     b(u+5,v+3,25,64,leaf);b(u+8,v+5,2,60,bright);
     for(let k=0;k<15;k++)b(u+17-k,v+22+k,2*k+1,2,ivory);
     l(u+5,v+60,u+29,v+60,gold,2);
    }
    break;
   case 13:
    for(let j=0;j<7;j++){
     const u=94+j*16,v=86+j*13+rng()*7;
     b(u,v,18,201-v,ink);b(u,v,18,3,petal);b(u+3,v+6,2,27,near);
     if(j%2===0)lamp(u+8,v-20,1,leaf);
    }
    for(let j=0;j<5;j++)cloud(100+j*18,151+j*10,59,bright);
    break;
  }
 }
 sheet("night");
 for(let i=0;i<62;i++){
  const x=30+540*rng(),y=4+207*rng();
  b(x,y,1,1,rng()>.38?"#fff4c575":"#fff0bb42");
  if(i%14===0){b(x-2,y,5,1,"#f1a8668a");b(x,y-2,1,5,"#f1a8668a");b(x,y,1,1,hot)}
 }
 if(n===8){
  for(const [x,y,r] of [[175,55,30],[407,68,40],[457,32,16]]){
   for(let i=0;i<26;i++){
     const a=i*pi/13,t=(.7+rng()*.35)*r;
     l(x+cos(a)*t*.44,y+sin(a)*t*.44,x+cos(a)*t,y+sin(a)*t,i%3?bright:red);
   }
  }
 }
 sheet("moon");
 const mx=300,my=108,mr=87;
 for(let j=0;j<3;j++)arc(mx,my,mr+4+j*4,pi*.88,pi*2.12,j===1?gold:"#ffdc955e");
 for(let j=-mr;j<=mr;j++){
  const w=round(Math.sqrt(mr*mr-j*j));
  b(mx-w,my+j,2*w+1,1,ivory);b(mx-w,my+j,2*w+1,1,"rgba(201,90,49,"+(.39*(j+mr)/(2*mr))+")");
 }
 for(let j=0;j<150;j++){
  const t=rng()*pi*2,r=(mr-7)*Math.sqrt(rng());
  b(mx+r*cos(t),my+r*sin(t),rng()*9,1,rng()>.5?"#ffd3877d":"#fffff343");
 }
 for(let i=0;i<38;i++){
  const a=pi+pi*i/37;
  l(mx+92*cos(a),my+92*sin(a),mx+98*cos(a),my+98*sin(a),i%3?"#fff2c55d":gold);
 }
 for(const [x,y,w] of [[152,74,101],[191,51,59],[341,66,95],[398,89,64],[96,118,90],[223,103,102],[319,94,66]])cloud(x,y,w,iColor());
 function iColor(){return rng()>.45?hot:"#efb370"}
 for(let i=0;i<5;i++){
  const x=181+i*13,y=63-16*sin(i*.69);
  l(x,y,x+4,y+3,ink);l(x+4,y+3,x+9,y-1,ink);
 }
 sheet("ridge");
 for(let j=0;j<3;j++){
   const first=84-j*4,end=600-first;
   let dz=0;
   for(let x=first;x<=end;x++){
    dz=dz*.83+rng()*3-1.5;
    const yy=Math.min(184,round(161+13*j-30*Math.abs(sin(x*.023+j+n))*Math.sin((x-first)/(end-first)*pi)-19*sin(x*.049+j*4+n*.7)+dz));
    const col=[ridge,near,ink][j];
    b(x,yy,1,191-yy,col);b(x,yy,1,1,j===2?near:ivory);
    if(j===0&&yy<126)b(x,yy,1,12*rng(),n===5?ivory:"#e9b4a8");
    if(rng()<.6){const h=yy+rng()*16;b(x,h,1,Math.max(0,Math.min(190-h,rng()*14)),"#18132a25");}
   }
 }
 for(let j=0;j<11;j++){
  const x=90+j*39,y=166+rng()*16;
  b(x-12,y,24,190-y,ink);roof(x,y-8,18);
  for(let i=0;i<5;i++)b(x-9+i*4,y+rng()*3,2,3,i%3?gold:ivory);
 }
 for(const [x,y,w] of [[110,135,99],[341,128,90],[179,160,100],[429,163,68]])cloud(x,y,w,"#ffe6aeab");
 if([0,2,6,7].includes(n))tower(n===2?183:401,180,n===6?5:4,12);
 if([1,3,4,8].includes(n))tower(n===3?418:200,174,3,10);
 if(n===5)for(const x of [111,148,188,379,411,444])tree(x,190,60+rng()*53,true);
 // A second row of scenery changes as the characters travel.
 if(act===0||act===7){
  for(let side=0;side<2;side++){
   g.save();
   if(side){g.translate(600,0);g.scale(-1,1)}
   b(90,75,142,116,dark);
   for(let j=0;j<3;j++){
    b(104+41*j,83,36,99,ivory);
    for(let a=0;a<4;a++)b(105+41*j,92+a*22,33,9,"#ffbc5a");
    for(let a=0;a<10;a++)b(104+41*j,84+10*a,36,1,"#a93221");
    b(119+41*j,82,3,103,dark);
    b(102+41*j,82,2,104,gold);
   }
   b(85,72,149,8,ink);b(84,70,152,3,gold);b(83,76,155,1,"#c64f2a");
   for(let j=0;j<7;j++){
    b(92+j*21,80,15,23+(j%2)*6,red);b(92+j*21,98,15,2,gold);
   }
   b(225,70,7,120,dark);b(226,72,2,118,"#b34b35");
   b(207,78,2,20,dark);lamp(207,98,3);
   g.restore();
  }
  b(124,180,353,12,dark);b(124,179,353,2,gold);
 }
 if(act===2||act===4){
   for(let x=151;x<450;x++){
     const t=(x-300)/150,deck=round(157+t*t*28);
     b(x,deck,1,11,"#471c37");b(x,deck,1,6,"#c0422a");
     b(x,deck-2,1,2,"#ffd394");b(x,deck-13,1,3,"#b7372a");
     b(x,deck-24,1,5,"#d44434");b(x,deck-25,1,2,"#fff0ca");
     if((x-151)%25<4)b(x,deck-25,1,25,red);
     if((x-151)%50<6){
       b(x,deck-31,1,31,dark);b(x,deck-24,1,19,red);
       b(x,deck-30,1,3,gold);b(x,deck-32,1,2,hot);
     }
   }
   for(let x=218;x<393;x+=3)b(x,181+Math.floor(rng()*9),3,1,rng()>.6?ivory:"#639cc9");
 }
 if(act===4){
   for(let t=0;t<95;t++){
     const x=180+Math.floor(rng()*245),y=57+Math.floor(rng()*128);
     l(x,y,x-12,y+4,t%2?"#d9ebff85":"#b7d3ed77");
   }
   for(let j=0;j<3;j++)arc(221,135,4+j,0,pi*2,j===0?hot:gold);b(218,132,7,7,ivory);
 }
 if(act===5||act===6){
   for(const x of [173,198,227,389,412,445])tree(x,189,45+rng()*62,true);
   for(let j=0;j<4;j++){
    const x=207+j*60;
    b(x,184-j%2*3,67,9,"#d5ddeb");b(x,183-j%2*3,68,2,hot);
   }
 }
 rim();
 for(const d of [-1,1]){
  sheet(d<0?"left":"right");
  if(d>0){g.translate(600,0);g.scale(-1,1)}
  const alt=d<0;
  if(n===6||n===3||n===7){
    const w=alt?43:35,x=137,y=178;
    b(x-w,120,2*w,76,dark);b(x-w+3,125,2*w-6,53,n===7?"#b84d32":"#ffaf67");
    for(let j=0;j<2*w;j+=5)b(x-w+j,122,1,56,ink);
    for(let j=0;j<10;j++)b(x-w,130+j*5,2*w,1,dark);
    for(let j=0;j<3;j++)b(x-w+j*w-2,120,5,74,red);
    roof(x,112,w+12);b(x-w-4,y,w*2+9,4,gold);
    l(x+w-14,121,x+w-14,129,dark);lamp(x+w-14,129,2);
    if(n===7){
     for(let j=0;j<7;j++){
       const a=pi*1.5+j*.24;
       l(100,169,100+116*cos(a),169+116*sin(a),"#ffaf8b97");
     }
     for(let j=0;j<3;j++)arc(100,169,42+j*21,pi*1.5,pi*1.96,"#ffaf8b97");
    }
  }
  if([0,1,2,4,8].includes(n)&&(alt||n===2||n===8)){
    if(n===0)tower(158,198,5,17);
    else if(n===8){
      tower(137,194,2,23);
      for(let j=0;j<3;j++){
       const x=108+j*33,y=109+12*sin(j*1.6);
       if(j<2)l(x,y,x+33,109+12*sin((j+1)*1.6),dark,2);
       lamp(x,y,2);
      }
    }else gate(alt?157:134,204,n===2?54:44);
  }
  if(n===1&&!alt)gate(172,211,56);
  if(n===5||n===4)for(let i=0;i<5;i++)tree(88+19*i,209,47+rng()*62,n===5);
  if(backdrop!==undefined)wing(backdrop);
  else branch(93,209,1,(alt?29:37)+rng()*13);
  if(n===0&&!alt){
   gate(128,212,42);
   l(124,92,124,111,dark,2);lamp(124,109,2);
  }
  if(n===4){
    for(let j=0;j<56;j++){const x=105+rng()*123,y=83+100*rng();l(x,y,x-2,y+6,"#a6e1f791")}
  }
  b(77,199,111,10,ink);b(87,198,93,2,gold);
  for(let i=0;i<11;i++)tree(81+11*i,210,17+rng()*21,n===5);
  g.resetTransform();rim("#ffe2a0");
 }
 sheet("foot");
 for(const d of [-1,1]){
  if(d>0){g.translate(600,0);g.scale(-1,1)}
  for(let i=0;i<13;i++){
   const x=78+11*i,h=3+(13-i)*1.2+rng()*9;
   b(x,237-h,12,h,ink);
   bloom(x+4,235-h,9);
  }
  const j=166;
  b(j-6,201,13,32,ink);b(j-10,228,21,5,ink);b(j-8,203,17,4,gold);
  b(j-11,199,23,4,dark);b(j-9,181,19,18,ink);b(j-6,182,13,15,"#ff9441");b(j-4,183,9,12,hot);
  b(j,181,1,17,dark);b(j-8,190,17,1,dark);
  roof(j,174,17);b(j-1,167,3,8,ink);b(j-2,167,5,2,gold);
  const endX=act>=0?218:240;
  for(let x=190;x<=endX;x+=4){
   b(x,239,5,2,ink);b(x,238,5,1,gold);
   if(x%8===0)b(x,230,2,11,red);
  }
  b(189,230,endX-184,2,red);b(189,229,endX-184,1,gold);
  g.resetTransform();
 }
 rim();
}
// Gold leaf cover. The sheet is seen from its back when the book is closed.
function bindCover(book){
 const c=board(608,636),g=c.getContext("2d"),rand=seed(41198);
 g.translate(c.width,0);g.scale(-1,1);
 const background=g.createLinearGradient(0,0,555,578);
 for(const [t,color] of [[0,"#2e1226"],[.36,"#822737"],[.68,"#57122a"],[1,"#321326"]])background.addColorStop(t,color);
 g.fillStyle=background;g.fillRect(0,0,c.width,c.height);
 for(let j=0;j<11500;j++){
   g.fillStyle=rand()<.5?"#fdb8681c":"#160c1738";
   g.fillRect(rand()*608,rand()*636,1+rand()*6,2);
 }
 const ring=(x,y,r,a,b,color,w=1)=>{
  g.lineWidth=w;g.strokeStyle=color;g.beginPath();g.arc(x,y,r,a,b);g.stroke()
 };
 const red="#511423",warm="#d2894c",gold="#ffdd86";
 for(let j=0;j<22;j++){
   for(let i=-1;i<13;i++){
     const x=i*54+j%2*27,y=636-j*29;
     for(let k=1;k<=4;k++)ring(x,y,6*k,pi,2*pi,"#ebb25135",1.7);
   }
 }
 for(const [x,c,w] of [[10,gold,2],[17,warm,6],[24,red,6],[30,gold,2],[45,warm,1],[52,gold,1]]){
   g.strokeStyle=c;g.lineWidth=w;g.strokeRect(x,x,608-2*x,636-2*x);
 }
 g.fillStyle="#300f22";g.fillRect(564,0,40,636);
 for(let j=0;j<7;j++){
   g.fillStyle=gold;g.fillRect(566,52+j*88,36,9);g.fillStyle=warm;g.fillRect(573,57+j*88,22,7);
 }
 for(const x of [54,530])for(const y of [53,583]){
   for(let k=0;k<8;k++)ring(x+17*cos(k*pi/4),y+17*sin(k*pi/4),10,0,pi*2,gold,2.5);
   ring(x,y,14,0,pi*2,warm,5);
 }
 g.fillStyle="#201529";g.beginPath();g.arc(290,314,201,0,pi*2);g.fill();
 for(let m=0;m<3;m++)ring(290,314,195+8*m,0,pi*2,m===2?gold:warm,m===1?6:2);
 for(let j=0;j<32;j++){
    const a=j*pi/16;
    ring(290+171*cos(a),314+171*sin(a),14,0,pi*2,j%2?warm:gold,2);
    ring(290+171*cos(a),314+171*sin(a),6,0,pi*2,j%2?gold:warm,3);
 }
 for(let j=0;j<8;j++){
   const a=j*pi/4;g.strokeStyle="#cf965f77";g.lineWidth=2;
   g.beginPath();g.moveTo(290+145*cos(a),314+145*sin(a));g.lineTo(290+145*cos(a+pi*.75),314+145*sin(a+pi*.75));g.stroke();
 }
 const words=board(1,1);GmsArt.brush(words,"百鬼夜讀","t");
 g.drawImage(words,63,272,460,115);
 book.style.setProperty("--album","url("+c.toDataURL("image/png")+")");
}
// A painted 192 x 96 book block. Reuse one stock and spine between takes.
let leaves,edge;
function codex(root){
 if(!leaves){
   const rng=seed(19916),c=board(192,96),p=c.getContext("2d");
   const fill=(x,y,w,h,col)=>{p.fillStyle=col;p.fillRect(x,y,w,h)};
   for(const d of [0,1]){
     p.save();if(d){p.translate(192,0);p.scale(-1,1)}
     fill(0,0,96,96,"#653a2e");
     fill(1,1,95,94,"#a56a3f");
     fill(2,1,92,92,"#dba66a");fill(3,2,90,90,"#f3cc8d");
     fill(4,3,84,87,"#f5dcaa");
     fill(9,5,72,84,"#ffe5b0");
     for(let j=0;j<87;j++){
       fill(4,j+3,2+Math.floor(rng()*6),1,"#eac188");
       fill(81+Math.floor(rng()*6),j+3,6,1,"#edc489");
     }
     for(let i=0;i<115;i++)fill(7+Math.floor(rng()*73),4+Math.floor(rng()*86),Math.ceil(4*rng()),1,rng()<.6?"#f5d29a":"#f9e8bd");
     fill(88,3,3,88,"#ddb379");fill(91,4,2,89,"#c08353");fill(93,3,2,91,"#9d5c3f");
     fill(95,2,1,93,"#613430");
     for(const v of [7,86]){
       fill(9,v,74,1,"#c38950");fill(8,v-1,4,3,"#bd8248");
       fill(81,v-1,3,3,"#bd8248");
       fill(11,v,70,1,"#daa063");
     }
     fill(9,8,1,79,"#cf925a");
     for(const k of [9,82]){fill(11,k,2,3,"#cc884d");fill(13,k+1,2,1,"#cc884d")}
     for(let j=0;j<4;j++){
      const y=73+3*j,x=19+(j%2)*3;
      for(let a=x;a<x+33;a+=Math.floor(3+rng()*8))fill(a,y,1+Math.floor(5*rng()),1,rng()>.4?"#c79b6b":"#ddae78");
     }
     for(let x=0;x<4;x++)fill(4,x+91,87-x,1,["#fff1c3","#c98955","#edbe7b","#855036"][x]);
     p.restore();
   }
   leaves="url("+c.toDataURL()+")";
   const e=board(192,12),g=e.getContext("2d");
   for(let y=0;y<12;y++){
    for(let x=0;x<192;x++){
     g.fillStyle=(x<3||x>188||Math.abs(x-95.5)<2)?"#723928":(["#c18c58","#ffd68d","#be7e48","#e6aa6f","#edbf83","#ae693d","#e0b378","#ffe5a0","#aa6847","#c9925f","#7e4736","#5c2728"][y]);
     g.fillRect(x,y,1,1);
    }
    for(let j=0;j<9;j++){
      g.fillStyle=rng()<.4?"#66312855":"#ffe4af5e";g.fillRect(Math.floor(rng()*170)+4,y,Math.floor(rng()*10),1)
    }
   }
   edge="url("+e.toDataURL()+")";
 }
 const el=root.querySelector(".volume");
 el.style.setProperty("--paper-map",leaves);el.style.setProperty("--book-edge",edge);
}
window.GmsPaper={decorate,bindCover,codex};
})();
