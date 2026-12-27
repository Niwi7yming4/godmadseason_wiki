/* The field guide only references finished films. Every scene has a self-contained
   instruction, so it is also useful with animation turned off. */
window.GmsRoutes=function(en){
 const l=value=>value.split("|")[en?1:0];
 const sites=[],rituals=[],chapters=[];
 const film=(src,label,copy,link="",button="")=>({src,label:l(label),copy:l(copy),link,button:l(button)||""});
 const row=(id,title,steps,extra={})=>({id,title:l(title),steps,...extra});
 const page=(type,id)=>type+".html#"+encodeURIComponent(id);
 const place=(id,world,title,find,go,inside,boss,action,tell)=>{
   const entry=WIKI_DATA.catalog.world.find(r=>r.id===world);
   const steps=[film("@"+id,"辨認地標|Spot the landmark",find,page("world",world),"地點圖鑑|Location")];
   steps.push(film(inside||"@"+id,"進入現場|Find your way in",go,
        boss?page("entities",boss):page("world",world),boss?"首領圖鑑|Boss entry":"地點圖鑑|Location"));
   if(action)steps.push(film(action,"遇敵時機|The encounter",tell,page("entities",boss),"首領圖鑑|Boss entry"));
   sites.push(row(id,title,steps,{world,entry,boss}));
 };
 place("flower","japan/flower_street","常夜遊郭|Street of Endless Night",
  "在平原、草甸或櫻花林找圍牆。牆內的紅燈籠沿著筆直的花街，串起兩排茶屋。|Scan plains, meadows and cherry groves for a walled district with two rows of teahouses and strings of red lights.",
  "進朱門，沿紅燈籠走向高臺。鼓響時牆上的能面會轉向你，戴上能面或借陰影通過。|Enter the vermilion gate and follow the lanterns uphill. When the drum sounds, hide in shadow or wear a Noh mask.", "flower-street","jorogumo_boss","jorogumo",
  "高臺上有一把大紅傘。太夫倒懸時，沿發亮的蛛絲找到支撐她的蛛足，趁她失衡出手。|Find the red parasol on the terrace. When the tayu hangs upside down, trace the shining thread and hit the leg bearing her weight.");
 place("mound","japan/kofun","黃泉橫穴|The Mound and the River",
  "在主世界的草甸、樺木林或平原找一圈水。中間是前方後圓的土丘，橋盡頭有石門。|Look for a moat in meadows, birch forests or plains in the Overworld. A bridge leads to the entrance of a keyhole-shaped mound.",
  "過橋進石室，轉動銅鏡把光送上朱砂紋。沿亮起的紋路找藏在假牆後面的路。|Cross the bridge. Turn the bronze mirrors to light the cinnabar signs, then follow them to the hidden passage.","kofun","haniwa_boss","haniwa",
  "在守衛附近開石棺或取走供台上的勾玉會驚醒荒魂。光束從胸前亮起時，舉盾或銅鏡反射。|Open a sarcophagus near the guardian or take the jade from the offering stand. Raise a shield or bronze mirror to return its chest beam.");
 place("mountain","japan/omine_okugake","大峰奧駈|Omine Okugake",
  "在針葉林、風蝕丘陵和石峰找峭壁上的棧道。兩座鳥居之間有一方凌空架起的行場。|Search taiga, windswept hills and stony peaks for a cliff walk. Two gates frame the high training ground.",
  "循地藏像、瀑布和鐵鎖上山。起霧時吹法螺，留意腳下腐朽的木板。|Follow the Jizo statues, falls and chains. Blow a horagai in the mist and watch for rotten planks.","omine","zenki_boss","twin-oni",
  "前鬼持斧、後鬼甩鏈。借木樁卡住水鏈，再把兩鬼引進同一圈注連繩。|Zenki wields the axe. Catch Goki’s chain on a wooden post, then lure both guardians into the same roped circle.");
 place("lyre","underworld/orpheus_hall","俄耳甫斯冥殿|Hall of Orpheus",
  "到地獄荒地、靈魂砂谷等地找粉紅火光。冥殿從 Y 38 至 62 之間起建，殿內有巨大的琴弦。|Search the Nether for pink flames in the wastes or a soul sand valley. The structure starts between Y 38 and 62. Look for the huge lyre.",
  "順著兩排石柱走到殿心，用主手右鍵點琴弦前的音階盒。殿內已有喚醒用的方塊。|Walk between the pillars. Use the note block in front of the strings with your main hand. The hall already has the required blocks.","orpheus-hall","orpheus_boss","orpheus",
  "退到石柱後避開第一波音刃。看準下一波，把音刃打回心口。樂聲停下時保持面向他。|Shelter behind a pillar for the first wave. Bat the next sound blade back at his heart. Keep facing him when the music stops.");
 place("field","japan/forsaken_field","失格大鎧的古戰場|The Forfeited Armour’s Battlefield",
  "在平原、莽原或雪原找朱紅鳥居。白幕圍出一片深色圓場，四周立著墓標與殘旗。|Scan plains, savannas and snowy plains for a red gate and a dark circular arena enclosed by white screens and grave markers.",
  "從空鎧看得見的方向靠近。鈴聲一響就準備側閃，避開拔刀後的突進與迴斬。|Approach within sight of the seated armour. When the bells ring, prepare to sidestep the charge and the returning cut.","yoroi","hachiman_yoroi");
 place("stairs","japan/lantern_stair_town","萬燈階街|Street of Ten Thousand Lanterns",
  "走進森林、櫻花林或風蝕丘陵，留意一層層沿著坡面往上走的暖色燈火。|Look for tiers of warm lights climbing a slope in a forest, cherry grove or windswept hills.",
  "沿石階和紅白串燈往高處走，在掛著家紋暖簾的屋舍找補給。這裡是城鎮。|Take the stone stairs towards the red and white lights. Search the houses with crested curtains for supplies. This is a town.");
 for(const [id,title,find,depth]of [
  ["tokoyo","常世地牢|Tokoyo Labyrinth","到雪原或針葉林，找金色層頂、朱柱和屋簷下的雙燈。|Scan snowy plains or taiga for a tiered golden roof, red posts and twin hanging lamps.",-20],
  ["yoshiwara","吉原地牢|Yoshiwara Labyrinth","在森林、平原或草甸找深瓦小屋。兩邊紅格窗亮著燈，門前鋪了紅白相間的地面。|Find the dark tiled pavilion in a forest, meadow or plains. Lit red lattice windows frame the checked entrance.",-20],
  ["yomi","黃泉地牢|Yomi Labyrinth","在主世界的惡地、莽原或沙漠找白色肋骨狀拱門。正中懸著一盞青燈。|Look for rib-like white arches in Overworld badlands, savannas or deserts. A single cyan lamp hangs in the middle.",-30]
 ]){
  place(id,"rogue_"+id,title,find,
   "從門樓正中的井口沿螺旋梯下行。第一間房從 Y "+depth+" 起建，後方房間每次生成的排列都可能不同。|Take the spiral stair through the centre of the gatehouse. The first room starts at Y "+depth+". The rooms beyond can vary.","!"+id);
 }
 function ritual(id,title,boss,trigger,quantity,materials,use,show,tip,site){
  const steps=[film("+"+id,trigger,materials),film("+"+id,"主手啟動|Use your main hand",use)];
  if(show)steps.push(film(show,"迎戰|First exchange",tip,page("entities",boss),"首領圖鑑|Boss entry"));
  rituals.push(row(id,title,steps,{boss,quantity,site}));
 }
 ritual("blue","青行燈・澪燈|Aoandon Miodo","aoandon_boss","講台與五盞燈|Lectern and five lights",5,
  "先放講台。四個斜角各放一盞靈魂燈籠，第五盞從左前角再往左兩格。藍色蠟燭方塊也算。|Place a lectern. Put a soul lantern at each diagonal corner, then one two blocks farther left from the front-left lantern. Blue candle blocks also count.",
  "蹲下，用主手右鍵點講台。留出首領現身的空間。燈的位置要對準示範亮起的格子。|Sneak and use the lectern with your main hand. Leave space for the boss. Match the highlighted squares exactly.",
  "hundred-tales","木框紙燈變灰時，打亮熄滅的那一盞。巨鬼抓住你時，朝手指連打四下。|Hit a dark paper lamp to relight it. If the giant catches you, strike its fingers four times.");
 ritual("web","絡新婦・極樂太夫|Jorogumo","jorogumo_boss","織布機與蛛網|Loom and cobwebs",5,
  "放下織布機，四個斜角各放一張蜘蛛網。從其中一張再隔一格補第五張，也可以混用紅色羊毛。|Put cobwebs on the four diagonal corners of a loom. Add a fifth two blocks out from one corner. Red wool also works.",
  "蹲下，用主手右鍵點織布機。也可以直接到常夜遊郭深處找太夫。|Sneak and use the loom with your main hand, or seek the tayu on the terrace in the lantern district.",
  "jorogumo","低絲跳過去。她倒懸時，順著發亮的蛛絲找承重的腿。|Jump over the low thread. When she hangs from the ceiling, trace the bright silk to the leg holding her up.","flower");
 ritual("drum","應援團長・太郎丸|Captain Taro-maru","taro_maru_boss","標靶與六塊羊毛|Target and six wool blocks",6,
  "放好標靶。四個斜角各放一塊羊毛，兩側再隔一格各補一塊。紅色、白色都算。|Place a target. Put wool on its four diagonals and add two more, two blocks outward as shown. Both red and white count.",
  "主手右鍵點標靶。只需使用標靶，手上不必拿弓。|Use the target with your main hand. You can leave your bow in your pack.",
  "~festival","跟應援棒揮三下、三下、七下。最後七拍跟上五拍，就能讓團長感動落淚。|Swing in groups of three, three and seven. Match at least five of the final seven beats to move the captain to tears.");
 ritual("music","俄耳甫斯|Orpheus","orpheus_boss","音階盒與四塊黑石|Note block and four stones",4,
  "在音階盒四個斜角各放一塊哭泣的黑曜石，也可換成浮雕拋光黑石。|Place a note block and four crying obsidian blocks on the diagonals. Chiseled polished blackstone also counts.",
  "主手右鍵點音階盒。冥殿現成的音階盒也能直接使用。|Use the note block with your main hand. The one in the Hall of Orpheus is ready to play.",
  "orpheus","音刃能打回心口。沒把握時，先借殿內的石柱掩護。|Bat a sound blade back into his heart, or take cover behind a pillar in the hall.","lyre");
 ritual("egg","法涅斯|Phanes","phanes","清出九格見方|Clear a 9 × 9 square",0,
  "選露天平地，中央九格見方、七格高都要是空氣。四周二十四格內也要開闊，頭頂到建築上限要超過一百零八格。|Clear a 9 × 9 area seven blocks high. Choose open sky for 24 blocks around it, with more than 108 blocks below the build limit.",
  "手持封光宇宙蛋，對準中央方塊頂面使用。避開樹冠與高山，附近已有法涅斯也會失敗。|Use the Veiled Cosmic Egg on the top face of the centre block. Avoid trees and high peaks. Another Phanes nearby prevents summoning.",
  "phanes","六座光稜共用光幕。集中攻擊正在蓄光的那一座，可打斷攻勢並多破兩重。|All six prisms share the veils. Focus on the charging prism to interrupt it and strip two extra veils.");
 // These are the published character reels. Point out the matching half of each diptych.
 const oldCast={
   ice:["^03-snow-and-maple","左側的白霧|Snow Maiden on the left","冰會沿著你走過的腳印追來。繞到暖燈旁解凍，燈被吹熄就再點亮。|Ice follows your footprints. Thaw out beside a warm lantern. Relight it if she blows it out."],
   maple:["^03-snow-and-maple","右側的紅葉鬼女|Kijo Momiji on the right","紅葉逐片亮起，預告刀會從哪裡掃過。打掉一片，從缺口穿過，再避開晚一拍的左袖。|The leaves light up along the coming cut. Strike one away to open a gap. Watch for her left sleeve one beat later."],
   puppet:["^04-puppet-theater","左邊牽線，右邊出刀|Master on the left, puppet on the right","看左邊傀儡師的手指。光沿著線跑向右邊的武士，趁線還亮著，靠近武士斬斷它。|Watch the master’s fingers. As light travels towards the samurai on the right, cut the glowing thread near the puppet."],
   dojo:["^05-dojo-and-archives","左側的神代雪乃|Yukino on the left","疾跑、飲用或揮空都會引她拔刀。她會追著你的步伐修正刀路，等到刀快落下再側閃。|A sprint, a drink or a missed swing draws her blade. She tracks your movement, so sidestep just before impact."],
   archive:["^05-dojo-and-archives","右側的殘班死神|Office Reaper on the right","他手中的咖啡還剩多少，就是他的體力。紙角開始焦黑時，趁整張紙燒完前打回去。|The coffee level in his mug shows his stamina. When a sheet starts to singe at the corners, hit it back before it burns away."]
 };
 for(const [id,world,title,find,art,rid,boss,name,qty,mat,use]of [
  ["ice","yuki_onna_manor","雪女宅邸|Snow Maiden’s Manor","雪原或積雪針葉林裡，越過水渠找雪白大屋和朱紅風車。|In snowy plains or snowy taiga, look across the water for a white manor and red windmill.","snow-manor","frost","yuki_onna_boss","雪女・白霧|Snow Maiden",4,"供物石槽周圍放四塊冰磚或藍冰。從石槽往兩個方向各走兩格，放在這四處。|Set four packed or blue ice blocks around a stone basin. Each is two blocks out on both axes.","用主手右鍵點供物石槽。|Use the stone basin with your main hand."],
  ["maple","momiji_shrine","紅葉神社|Momiji Shrine","找森林裡的朱紅鳥居與多層塔，過橋沿紅楓走進主殿。|Look for a red gate and pagoda in a forest. Cross the bridge and follow the maples to the main hall.","maple-shrine","autumn","kijo_momiji_boss","紅葉鬼女|Kijo Momiji",5,"圍爐裏地爐四角放紅色混凝土或緋紅蕈木材，從一角往外兩格再放第五塊。|Place red concrete or crimson planks at the four diagonal corners of the hearth, plus a fifth two blocks out.","用主手右鍵點圍爐裏地爐。|Use the irori hearth with your main hand."],
  ["puppet","puppet_theater","傀儡劇場|Puppet Theatre","在平原或櫻花林找紅白戲樓，紅毯從大門一路鋪到舞臺。|Look for a red and white theatre in plains or cherry groves. Follow the red carpet towards the stage.","","bell","kugutsushi_boss","機巧傀儡師|Puppet Master",6,"舞臺的鐘旁放六塊紅色羊毛或紅色地毯。四個斜角放好，再往外兩格補兩塊。|Place six red wool or red carpet blocks by the bell. Start on the diagonals and add two more as shown.","蹲下，用主手右鍵點鐘。當心一同現身的武士傀儡。|Sneak and use the bell with your main hand. Watch for the samurai puppet."],
  ["dojo","yukino_dojo","雪乃道場|Yukino’s Dojo","在櫻花林或竹林找藍瓦屋頂，過水渠上的小橋，進入敞開的道場。|Look for a blue tiled roof in a cherry grove or bamboo jungle. Cross the little bridge and enter the open dojo.","","grind","kamishiro_yukino_boss","神代雪乃|Kamishiro Yukino",4,"砂輪四個斜角各放一塊閃長岩或平滑石英方塊。|Place diorite or smooth quartz on the four diagonal corners of the grindstone.","蹲下，用主手右鍵點砂輪。|Sneak and use the grindstone with your main hand."],
  ["archive","reaper_archives","死神檔案館|Reaper Archives","在沼澤或黑森林找高聳的方塔，頂樓窗燈下就是檔案館。|Look for a square tower with a lit window above a dark archive in swamps or dark forests.","","desk","office_reaper_boss","殘班死神|Office Reaper",5,"在講台旁放五塊書櫃或暗海磷石。別同時湊齊青行燈的五盞燈。|Place five bookshelves or dark prismarine blocks around a lectern. Keep Aoandon’s five lights away.","蹲下，用主手右鍵點講台。兩套條件都滿足時會先召出青行燈。|Sneak and use the lectern with your main hand. If both rituals are ready, Aoandon comes first."]
 ]){
   const [reel,who,tip]=oldCast[id];
   const inside={
     ice:"穿過風車邊的水渠，到宅邸內找冰磚圍住的供物石槽。|Cross the channel by the windmill. Inside the manor, find the ice blocks around the stone basin.",
     maple:"過鳥居後沿楓樹走到主殿，找紅色方塊圍住的地爐。|Beyond the gate, follow the maples to the main hall. Look for a hearth surrounded by red blocks."
   }[id];
   const ready=film("+"+rid,"啟動祭壇|Wake the boss",use,page("entities",boss),"首領圖鑑|Boss entry");
   ready.copy=l("建築內已備好祭壇。|The altar inside is ready to use. ")+ready.copy;
   place(id,world,title,find,inside||use,art||"+"+rid,boss);
   const site=sites.at(-1);
   if(inside)site.steps.push(ready);else site.steps[1]=ready;
   ritual(rid,name,boss,"祭壇擺法|Block layout",qty,mat,use,reel,tip,id);
   rituals.at(-1).steps[2].label=l(who);
 }
 for(const s of sites){
  const r=rituals.find(q=>q.site===s.id);
  if(r)s.ritual=r.id;
 }
 function encounter(id,title,wake,tip){
   const s=sites.find(q=>q.id===id);
   const opening=s.steps.at(-1).src;
   rituals.push(row("meet-"+id,title,[
     film("@"+id,"在地點內相遇|Find them in the wild",wake,page("world",s.world),"地點圖鑑|Location"),
     film(opening,"迎戰|First exchange",tip,page("entities",s.boss),"首領圖鑑|Boss entry")
   ],{boss:s.boss,site:id}));
 }
 encounter("mountain","前鬼與後鬼|Zenki and Goki",
   "沿大峰奧駈的石階登上行場。走近守門的兩尊石像，前鬼和後鬼就會甦醒。|Climb the steps of Omine to the training ground. Approach the two stone guardians at the gate to wake Zenki and Goki.",
   "赤鬼舉斧時，留意繞向側面的青鬼。鳴鐘或吹法螺能打斷攻勢，木樁可以卡住水鏈。|As the red guardian raises his axe, watch the blue one on your flank. Ring a bell or blow a horagai to interrupt. Catch the chain on a post.");
 encounter("mound","埴輪荒魂|Haniwa Aratama",
   "過橋進黃泉橫穴，找到石棺旁的守衛。在附近打開石棺或從供台取走勾玉，就會驚醒它。|Cross the bridge into the mound. Find the guardian by the sarcophagus. Open the coffin nearby or take the jade from the offering stand to wake it.",
   "盯住胸口的鏡子。舉盾或銅鏡反射光束，等守衛走到千引石前，再把石頭推向它。|Watch the mirror in its chest. Reflect the beam with a shield or bronze mirror. Once it lines up with a Sengoku Stone, roll the stone into it.");
 encounter("field","八幡失格大鎧|Hachiman",
   "走進白幕圍住的古戰場，從正面接近坐著的空鎧。它一看見你，鈴聲就會先響，接著鎧甲自己站起來。|Enter the battlefield behind the white screens. Walk into the seated armour’s sight. Listen for the bells just before it rises.",
   "拔刀後留意迴斬。面具碎裂後它出刀更快，但最後的拖刀會讓它失去平衡，趁它站穩前反擊。|Watch for the returning cut. Once the mask breaks, the armour strikes faster. Evade the dragging cut and counter before it regains its footing.");
 chapters.push(row("news","破勢・止水|What’s new",[
   film("00-break-counter","破勢之後，等反撲|Wait for the counter","0.1.2 加入雙人處決。打崩架勢後，對同一敵人的反撲使出止水。這一次止水也能同時破勢。|Paired finishers are new in 0.1.2. Break posture and parry the same foe’s counter. Still Water can also break posture in one move.","guide.html#finish","學雙人處決|Learn finishers"),
   film("@flower","六處新地標|Six new places","從 0.1.1 回來，可以先找紅燈籠花街。還有萬燈階街、橫穴、大峰、古戰場和地獄的冥殿。|Returning from 0.1.1? Follow the lanterns into the flower district. Five more sites span the hills, mound, mountain, battlefield and Nether.","guide.html#flower","看地標與入口|Find the entrances"),
   film("hundred-tales","九位新首領|Nine new bosses","沒找到地牢，也可以從講台開始。五盞靈魂燈籠就能邀來百物語的主人青行燈。|You can meet Aoandon without finding a dungeon. Start with a lectern and five soul lanterns.","guide.html#blue","看祭壇擺法|Watch the ritual"),
   film("play-scroll","古卷會動了|A book of movements","書、皮革、墨囊各一份，無序合成神器古卷。翻到履塵篇，跟著墨影練第一步。|Craft the Relic Scrolls with a book, leather and an ink sac in any order. Follow the ink figure in The Dust Underfoot.","recipes.html#artifact_scrolls","看古卷配方|View recipe"),
   film("showcase-meal","二十一道料理的新動作|New motions for 21 dishes","左看狐火拉麵夾起麵條，右看龍宮壽司舟蘸醬。用餐時間和飽食度都沒變。若想關掉額外點頭，將視野效果調到零。|Watch the noodles rise on the left and the sushi dip on the right. Eating time and hunger are unchanged. Set FOV Effects to zero to stop the extra nod.","items.html#gourmet_kitsune_ramen","查狐火拉麵|Kitsune Ramen"),
   film("compare-kyuubi","兩個版本的九尾|The Nine-Tails, side by side","左邊是 0.1.1，右邊是 0.1.2。看她轉身時，衣袖和尾巴如何跟著腳步落下。|0.1.1 is on the left, 0.1.2 on the right. Follow the sleeves and tails as she turns.","versions.html","完整更新日誌|Full patch notes")
 ]));
 chapters.push(row("finish","雙人處決|Paired finishers",[
   film("%rite_chain_0","先打崩架勢|Break posture","持支援處決的武器連擊同一名敵人。末擊前保留站位，等它反擊。|Use a weapon with a finisher. Chain hits on one enemy, keep your footing and wait for its counter."),
   film("%rite_stillwater_0","滑鼠側鍵 4　止水|Mouse 4 · Still Water","敵招將至時按止水，預設為滑鼠側鍵。止水本身打崩架勢也成立，無須再接一次。|Parry just before the blow lands. If Still Water breaks posture, the same parry counts for both conditions.","scrolls.html#rite_stillwater","看止水古卷|Parry scroll"),
   film("duel-amaterasu-sunblade","站穩，短按右鍵|Stand firm and tap Use","提示出現時，瞄準三格內沒有遮擋的對手，短按使用鍵。左側看持劍者，右側看兩人站位。|When the prompt appears, aim within three blocks with a clear line of sight and tap Use. Watch both fighters on the right."),
   film("duel-daikokuten","最後一擊才致命|Only the final hit can kill","大黑天分成撥架、撞肩、轉腰斬落三拍。對手可能活下來，同一目標有十二秒冷卻。|Daikokuten deflects, shoulders in, then turns to cut. The target may survive. Each foe has a 12-second cooldown.","executions.html#daikokuten","看 34 組處決|All 34 finishers")
 ]));
 chapters.push(row("move","墊步與滑鏟|Dodging and sliding",[
   film("%rite_steps_0","W ＋ C　前閃|W + C · Dash","持武器，先停止疾跑。按住前進，再點 C。|Hold a weapon and stop sprinting. Hold Forward, then tap C."),
   film("%rite_steps_1","方向鍵 ＋ C　墊步|Direction + C · Dodge","不疾跑時，按住 A、D 或 S 再按 C，側閃或後撤。|While walking, hold A, D or S and tap C to sidestep or retreat."),
   film("%rite_steps_2","站定按 C　滑鏟|C at rest · Slide","站定，或向前疾跑時按 C。滑行中點左鍵或右鍵可直接接招。|Press C while standing still or sprinting forward. Tap Attack or Use during the slide to follow up."),
   film("%rite_steps_3","空中按 C　突進|C in midair · Lunge","跳起後按 C 會向前突進。翻開古卷可逐式重看。|Tap C after jumping for a forward lunge. Replay any move in the scroll.","scrolls.html#rite_steps","翻開履塵篇|Open the scroll")
 ]));
 chapters.push(row("blade","天照劍盾|Sword and shield",[
   film("play-right","主手持劍，副手留空|Sword in your main hand","天照・日輪神劍會把日輪盾掛到另一側前臂。面向來招，按住止水守住正面。|Leave the other hand empty. Amaterasu equips a shield on that forearm. Face the blow and hold Still Water to guard."),
   film("play-left","換慣用手看盾位|Try the other hand","改用左主手，盾會換到右臂。一般守勢下按攻擊會盾刺，按使用鍵會盾擊。|With a left-handed grip, the shield moves right. Attack from guard for a thrust, or press Use to bash."),
   film("duel-amaterasu-sunblade","從盾後出劍|Strike from behind the shield","格擋後十二刻內按使用鍵可重反擊。若止水時破勢並出現處決提示，就站穩、瞄準對手，短按使用鍵接上畫面中的處決。|Press Use within 12 ticks of a block to counter. If a parry breaks posture and the finisher prompt appears, stand still, aim at the foe and tap Use for the move shown.","weapons.html#amaterasu_sunblade","天照招式|Amaterasu moves")
 ]));
 chapters.push(row("hands","雙視角看出招|Two views of a strike",[
   film("play-blade","大太刀落步沉肩|The Odachi’s weight","左邊看持刀者的視野，右邊看同一次出刀。先看刀尖掃過哪裡，再看右邊落腳與沉肩的時機。|On the left, follow the blade from the wielder’s view. On the right, watch the same swing from outside. Find the moment the foot plants and the shoulder drops.","weapons.html#hachiman_odachi","八幡大太刀|Hachiman Odachi"),
   film("play-lamp","提燈與刺劍|Lantern and rapier","看左邊哪隻手托著燈。換看右邊，手腕先動，劍尖沿直線逼近。想仔細看握法，遊戲中可按 V 檢視。|On the left, check which hand holds the lantern. On the right, follow the wrist as it leads the thrust. Press V in game to inspect the grip.","weapons.html#hecate","赫卡忒|Hecate"),
   film("play-wrap","手纏近身拳|Close in with wraps","主手裝備鴨宗手纏，靠近到拳頭能碰到對手的距離。左看雙拳交替，右看拳頭碰到對手的瞬間。|Equip Duck Wraps in your main hand and close to punching range. Follow the alternating fists on the left, then check the moment of contact on the right.","weapons.html#duck_wrap","鴨宗手纏|Duck Wraps")
 ]));
 chapters.push(row("return","從 0.1.0 回來|Back from 0.1.0",[
   film("@ice","0.1.1　雪女宅邸|0.1.1 · Snow Maiden’s Manor","從雪地的風車開始。0.1.1 多了五處首領據點，可以直接在裡頭啟動祭壇。|Start at the windmill in the snow. 0.1.1 added five boss sites with ready-made altars.","guide.html#ice","找雪女|Find the manor"),
   film("@yoshiwara","0.1.2　沿井梯下行|0.1.2 · Stairways below","常世、吉原和黃泉地牢的地表門樓，現在有螺旋梯接到地下第一間房。|The surface gates of Tokoyo, Yoshiwara and Yomi now lead down spiral stairs to the first room.","guide.html#yoshiwara","認三座門樓|See the gates"),
   film("@lyre","0.1.2　地獄的粉色火光|0.1.2 · Pink fire in the Nether","兩季合計多了十一處地點。在巨大琴弦前敲響音階盒，就能迎戰俄耳甫斯。|Eleven places across two releases. Play the note block before the huge lyre to challenge Orpheus.","versions-0.1.0-to-0.1.2.html","兩版完整差異|Both releases")
 ]));
 const tour=row("start","初次行旅|First steps",[
  film("@flower","先認地標|Read the landscape","在平原找紅燈籠沿街排開的常夜遊郭。「地牢尋路」能看入口、所在世界和生態域。|Look for rows of red lanterns on the plains. Open Locations for animated entrances, dimensions and biomes.","guide.html#flower","去常夜遊郭|Find the street"),
  film("+blue","在家搭一座祭壇|Build your first altar","講台四個斜角各一盞靈魂燈籠，再往外兩格補第五盞。蹲下，用主手右鍵點講台。|Put a soul lantern on each diagonal of a lectern, then a fifth two blocks farther out. Sneak and use the lectern.","guide.html#blue","逐格看擺法|Build step by step"),
  film("hundred-tales","青行燈的百物語|Aoandon’s Hundred Tales","打亮熄滅的紙燈，就能收回逃出的怪談。首頁的首領試煉可以先練一回。|Strike a dark lamp to seal the escaping tale. Practise in the boss trials on the home page.","index.html#aoandon_boss","練習打燈|Practise the trial"),
  film("duel-amaterasu-sunblade","破勢，止水，處決|Break, parry, finish","打崩架勢，對同一敵人成功止水。看見提示，三格內站穩，瞄準後短按使用鍵。|Break posture and parry the same enemy with Still Water. At the prompt, steady your feet, aim within three blocks and tap Use.","guide.html#finish","學處決|Learn finishers"),
  film("play-scroll","把招式帶進旅程|Take the scroll with you","書、皮革與墨囊就能合成神器古卷。想查武器或掉落物，點頂端放大鏡，或按 / 搜尋。|Craft the Relic Scrolls with a book, leather and an ink sac. Use the magnifier or press / to search the Wiki for weapons and loot.","scrolls.html#rite_steps","翻開古卷|Open the scroll")
 ]);
 return [{id:"start",name:l("初次導覽|First steps"),rows:[tour]},{id:"news",name:l("版本與玩法|What’s new"),rows:chapters},{id:"flower",name:l("地牢尋路|Locations"),rows:sites},{id:"blue",name:l("首領召喚|Summoning"),rows:rituals}];
};
