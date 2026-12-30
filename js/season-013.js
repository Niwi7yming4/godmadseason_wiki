/* The 0.1.3 season page. */
(() => {
  "use strict";
  const stage=document.getElementById("season");if(!stage)return;
  const L=(zh,en)=>GmsLang.L(zh,en),A="assets/curseforge/0.1.3/";
  const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  const pic=(src,w,h,alt)=>{const i=make("img");i.src=src;i.width=w;i.height=h;i.alt=alt||"";if(w<500)i.loading="lazy";return i;};
  const cover=make("figure","cv-frame"),cap=make("figcaption"),h=make("h1","",L("0.1.3　竹取月宴","0.1.3 · The Moon Feast"));
  cover.append(pic(A+"moon-feast.gif",1024,464,L("滿月之下，輝夜執扇伸手，鬼相紅葉以刀相指，桌前擺滿宴席","Kaguya with her fan under a full moon, Momiji’s blade pointing at her across a laden table")));
  cap.append(h,make("p","",L("灶火先點起來，再去找人打架。這一季有三座城的飯菜、竹林裡的公主，還有一只裝得下整場決鬥的小燈籠。","Light the stove first, then go looking for a fight. This season brings the food of three towns, a princess in the bamboo, and a small lantern that holds a whole duel.")));
  cover.append(cap);
  const list=make("ol","cv-chapters");
  for(const [url,icon,zh,en,a,b] of [
    ["food.html",A+"food/kaidan_richramen.png","食事篇","Dining","三百二十道料理，十七種廚具。先看今天吃什麼。","320 dishes and 17 stations. Start with today’s dish."],
    ["summon.html",A+"tokens/aoandon_token.png","召喚篇","Summoning","拿著信物按一次，就能見到首領。據點也不用再蹲下。","Use a token once to meet a boss. No more crouching at their sites."],
    ["ease.html",A+"tokens/yukino_token.png","減負篇","Less Trouble","祭壇、材料、配方，少走的冤枉路都記在這裡。","Altars, materials, recipes: every detour you can now skip."],
    ["show-013.html",A+"tokens/momiji_token.png","動畫演出篇","Animations","輝夜、紅葉、木魚僧與鐵匠，看他們怎麼動。","Kaguya, Momiji, the blind monk and the smith in motion."],
    ["covers.html",A+"tokens/kyuubi_token.png","封面典藏","Cover Gallery","從第一隻眼到竹取月宴，四季封面都掛著。","Four seasons of covers, from the first eye to the moon feast."],
    ["",A+"isles/moon.gif","新地牢・竹宮","New dungeon: the Bamboo Palace","林子裡要是有一根比樹還高的竹子，門口又亮著燈，就走進去往下看。底下有月池、藥房，還有一桌沒人動過的宴席。","If a stalk stands taller than the trees and its door is lit, step in and look down. There is a moon pool, an apothecary and a feast nobody has touched."]
  ]){const li=make("li"),x=make("a"),w=make("span");if(url)x.href=url;w.append(make("strong","",L(zh,en)),make("span","",L(a,b)));x.append(pic(icon,64,64),w);li.append(x);list.append(li);}
  stage.replaceChildren(cover,list);
  document.addEventListener("DOMContentLoaded",()=>{document.title=L("竹取月宴 — 神的瘋狂時節 0.1.3 Wiki","The Moon Feast — God’s Mad Season 0.1.3 Wiki");});
})();
