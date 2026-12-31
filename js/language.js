/* Language selection is local. Deep links and the static download also work
   when the browser denies storage. Keep Chinese names searchable in both modes. */
(() => {
"use strict";
const storageKey="gms.wiki.language",query=new URL(location.href);
const selected=query.searchParams.get("lang"),valid=v=>v==="en"||v==="zh";
let saved;
try{saved=localStorage.getItem(storageKey)}catch{}
const en=(valid(selected)?selected:saved)==="en";
const L=(zh,english)=>en?english:zh;
const first=!valid(saved)&&!valid(selected);
const tour=query.searchParams.has("tour"),welcome=query.searchParams.has("welcome");
document.documentElement.lang=L("zh-Hant","en");
function remember(value){
 try{localStorage.setItem(storageKey,value);return localStorage.getItem(storageKey)===value}catch{return false}
}
let persistent=valid(saved);
if(valid(selected))persistent=remember(selected);
if(tour||welcome){
 query.searchParams.delete("welcome");
 query.searchParams.delete("tour");
 try{history.replaceState(null,"",query.href)}catch{}
}
function change(value,watch=false){
 const url=new URL(location.href);
 remember(value);url.searchParams.set("lang",value);
 if(watch)url.searchParams.set("tour","1");
 location.replace(url.href);
}
const names=window.GmsNames;
const T=Object.assign(Object.create(null),names);
function add(s){
 for(const line of s.trim().split("\n")){
   const i=line.indexOf("|"); if(i>0)T[line.slice(0,i)]=line.slice(i+1);
 }
}
add(`天照走出岩戶的那一刻，日輪化成一柄劍，烈陽沿著刃口燃起。|When Amaterasu stepped out of the cave, the sun became a sword. Daylight blazed along its edge.
烈日出於刃尖，一劍照亮整條山路。|A single stroke lights the mountain path.
符生：日輪之光化為金焰，附於刃上，灼燒靠近的敵人。|The symbiont wreathes the blade in golden fire that burns nearby enemies.
閃避後以日輪之斬追擊，讓烈光追上逃遁的影子。|Follow a dodge with a sweeping strike to pursue a retreating foe.
太陽歸位之時，整片天地被金色的光一併照亮。|When the sun returns, the field is bathed in golden light.
起手式|Opening move
起手|Opening
普攻順序|Attack sequence
技法|Techniques
短按右鍵|Tap Use
蓄力右鍵|Hold Use
潛行技能|Sneak skill
從哪一招開始|Opening move
這一招在此收勢。退回前一步，試試別的刀路。|End of this branch. Step back to try another move.
這張配方可以任意排列。點材料可標記備齊。|Place the ingredients in any order. Tick each one you have.
點材料可標記備齊。|Tick each ingredient you have.
標記材料|Mark ingredient
全站搜尋與索引|Search the Wiki
輸入名稱、代號、招式或效果|Name, ID, move or effect
訪客與奇遇|Visitors & encounters
腐化與餓鬼|Corruption & hungry ghosts
衛士與傀儡|Guards & puppets
首領祭壇與世界|Boss sites & altars
首領據點與世界|Boss sites & world
已收藏|Bookmarked
澪燈的立體書|Miodo’s pop-up book
紙芝居・雪夜回信|Kamishibai · A Winter Letter
看穿攻擊節奏|Read the attack
武器手感|Handling
基礎傷害|Base damage
攻速變化|Attack speed
可選招式|Moves
目前招式|Current move
下一步|Next
收勢|Finish
左鍵|Attack
右鍵|Use
神器鍵|Relic
滑鏟|Slide
蓄左鍵|Hold Attack
蓄右鍵|Hold Use
左右鍵同按|Attack + Use
蹲下左鍵|Sneak + Attack
蹲下右鍵|Sneak + Use
疾跑左鍵|Sprint + Attack
空中左鍵|Air + Attack
滑鏟左鍵|Slide + Attack
滑鏟右鍵|Slide + Use
中土・巡夜|Night Watch
日本・岩戶內外|Japan · The Cave
印度・真言與舞|India · Mantras and Dance
別錄・黃泉四遺|Four Relics of Yomi
希臘與北地・冥途經緯|Greece and the North
卷末・共生十性|Symbiotic Traits
卷首・授手八儀|The Eight Rites
埃及・秤與沙|Egypt · Scales and Sand
寄生與無名・散葉|The Unnamed
舊物附錄・卷目未收錄|Legacy appendix
搜尋篇名、招式與原文|Title, move or verse
物品分類|Item categories
備好材料|Gather ingredients
按圖擺放，點材料可標記備齊。|Match the pattern and tick each ingredient you have.
金方塊|Block of Gold
紫水晶碎片|Amethyst Shard
地獄之星|Nether Star
終界水晶|End Crystal
書|Book
皮革|Leather
墨囊|Ink Sac
只記得一句「風記直行者之踵」？|Remember just one line?
用詩句找古卷|Search the scrolls by verse
，也能從| or follow
一張殘頁|a torn leaf
查回它的用途。| to its uses.
在講台周圍放至少五個靈魂燈籠或藍色蠟燭方塊。蹲下，用主手右鍵點講台。|Place five soul lanterns or blue candle blocks around a lectern. Sneak and use it with your main hand.
帶著百物語青燈，對空按一次使用鍵。想照舊搭祭壇，就在講台周圍放五個靈魂燈籠或藍色蠟燭方塊，蹲下再點。|Use the Lantern of a Hundred Tales once toward the sky. To build the altar instead, put five soul lanterns or blue candle blocks around a lectern, then sneak and use it.
玫瑰橫攔勾腕，反向旋柄纏肩，抽身帶倒|Catch the wrist with the rose, turn the shaft around the shoulder and pull away.
抬手撥枝，腕被帶高，扭身跪地|The wrist rises while brushing the branch away. A twist brings the defender to one knee.
左鏡壓手，從盾緣內跨，右劍直貫|Pin the hand with the mirror, step inside the rim and thrust with the sword.
拍盾沿滑開，反側胸口後仰|The hand slips off the rim and the opposite shoulder rocks back.
低身鉗膝，拉向己方，抬顎撞上腹|Catch the knee, draw it in and drive the jaws upward.
前腳被絆，雙臂撐下再受挑起|The front foot catches. Both arms brace before the lift.
反鉤前臂，橫跨一步，短刺肋側|Hook the forearm, cross-step and thrust at the ribs.
抽手受阻，被牽一步轉身側屈|The arm catches, pulling the defender into a turning side bend.
右紅挑開前臂，左黑封退，重心壓前回剪|Lift with the red blade, close the escape with the black blade and cut inward.
擋後向右錯步試退，被左刃截住屈身|A sidestep meets the left blade and folds the guard.
豎刃頂開兩臂，再沉胯斜劈|Split the crossed arms with a vertical blade and cut diagonally from the hips.
雙腕交架，架勢自中線崩開|Both wrists brace together before the guard opens down the middle.
醉步晃開，刀背撥臂，踏進撞肩，轉腰斬落|Sway aside, brush the arm with the blade’s spine, shoulder in and turn into the cut.
伸臂落空，撞後單膝跪下，肩背折向斜下|A missed reach leads to a stumble, a dropped knee and a diagonal collapse.
雙手挺舉過頂，沉肩壓落，屈腿接回|Press the bar overhead and drive down, bending the legs to catch it.
雙臂頂桿抗壓，兩膝先後跪地|Both arms strain against the bar. The knees buckle one at a time.
閃入內側，左右晃拳誘防，停半拍反手勾拳|Feint left and right inside the guard. Delay the returning hook by half a beat.
交替擋拳，誤判放手被抬頜|The alternating guard drops early. The hook lifts the chin.
斜盾夾腕，踏地轉正推頂|Trap the wrist with the angled shield and step through to press forward.
手陷盾緣，踵退背弓|The hand catches on the rim. The heels slide back and the spine arches.
自腰側送輪，側轉避手，雙輪回夾|Send the rings from hip height, turn away from the hand and bring both rings back in.
縮腿躲過低輪，回身被橫撞旋跌|The low ring misses the leg. Its return sends the defender spinning.
側步讓過抓弓手，拉滿放一箭，弦震兩次回響|Evade the reaching hand, draw fully and release. The string echoes twice.
探手抓空，胸肩受箭，回響逼退兩步|The grasp misses. The arrow strikes the shoulder and the echoes force two steps back.
斜跨切入腰側，拔斬穿步納刀|Step diagonally to the waist, cut on the draw and sheath on the passing step.
正面護頭，腰側失守，遲一拍回望|A high guard leaves the waist open. The defender turns a beat too late.
左燈晃向外側，借鏈牽臂，右手刺劍穿隙|Swing the lantern out, pull the arm with the chain and thrust through the gap.
追燈格擋，肘被牽住而暴露脅下|The guard follows the lantern. A trapped elbow exposes the ribs.
沉肩踏進，在貼身距離抬腿踢開對手的防守|Lower the shoulder and kick through the guard at close range.
前傾抱肘格腳，受踢離架|The elbows tuck in to catch the foot, but the kick breaks the stance.
高舉展肩，兩刃由上交剪|Open both shoulders and cross the blades from overhead.
抬腕接上架，雙手分開，向下沉|Both wrists rise to block, then split as the defender sinks.
沉身拖刃勾腿，錯步反撩|Drag the blade low, hook the leg and step through into a rising cut.
抬膝太遲，單腳失重仰倒|The knee rises too late and the defender tips backwards.
杖尾引視線，繞背用杖首叩肩|Draw the eye to the staff’s butt, slip behind and tap the shoulder with its head.
逐步扭頭尋杖，回身慢一拍跪下|The defender turns after the staff and sinks to a knee a beat late.
長步橫掃，壓到膝位，反撩收刀|Stride into a sweep at knee height and reverse into a rising cut.
側身倒下，支肘欲起，被刀勢逼退|The defender falls sideways, props up on one elbow and recoils.
手腕連續換面短切，迴臂反斬|Switch edges through short cuts, then reverse the returning arm.
連擋左右虛刃，最後反向失守|The guard follows alternating feints and misses the last reversal.
套腕收線，轉身借肩繃緊|Loop the wrist, draw the thread in and tighten it over the shoulder.
掙脫反把手纏住，肩先被扯回|Trying to escape tightens the loop and pulls the shoulder back.
交手織線，退半步，剪斷繃線|Weave the thread, retreat half a step and cut it under tension.
偏頭移肩避線，斷線後蜷身捂胸|The head and shoulder tilt away. The defender clutches the chest as the thread snaps.
上挑誘擋，蛇首後蓄，轉腕下噬|Draw the guard high, coil the head back and turn the wrist into a downward bite.
手肘被向外拉開，掙扎後膝折|The elbow pulls outwards. The knees give after a struggle.
按弦側身閃過撲擊，背手放弦|Hold the strings, sidestep the lunge and release behind the back.
向前撲空，回頭時被音震推開|The lunge misses. A sound wave knocks the defender back on turning.
斧咬肩卡住，踩胸借反作用拔斧|Lodge the axe at the shoulder and push off the chest to free it.
雙掌抓柄，胸口受踹後鬆手|Both hands grip the shaft until the kick breaks their hold.
壓桿點腹，滑手送槍挑背|Lower the shaft towards the stomach, slide the grip and lift at the back.
俯身抓桿，肩胛被挑起|The defender bends to grab the shaft and the shoulder rises.
前探咬住，捲腕抽回手臂|Reach forward, catch the arm and draw back with a turn of the wrist.
扳住刃背，跟著抽劍方向向前踉蹌|A grip on the blade’s spine pulls the defender into a stumble.
展翅誘擋，繞背收屏，反切後肩|Open the fan of feathers, circle behind and cut back at the shoulder.
遮眼回身找人，肩後受擊|A hand shields the eyes as the defender turns and takes the strike from behind.
橫劍試壓，抬柄換刃下斬|Test the guard with a level blade, lift the hilt and cut with the other edge.
兩手扛劍，支撐側一沉，屈膝失衡|Both hands brace. The supporting side drops and the knees fold.
提鈴停步，收肘短掌震胸|Lift the bell, stop short and drive a compact palm strike into the chest.
聞鈴短停，掌到胸前才後折|The bell draws a pause. The palm strike bends the defender backwards.
探手點肩，側移轉向腹側下壓|Touch the shoulder, sidestep and press down towards the abdomen.
左肩抽動護頸，隨後按腹彎腰|The left shoulder flinches to cover the neck. The defender doubles over.
主刃低掠引防，副刃高繞，弦月斜合|Lead low with the main blade, circle high with the other and close diagonally.
沉腕低擋後仰頭，反側被交剪|The wrists lower to block. The head rises into the crossing cut.
斜鏡偏轉敵拳，翻鏡以緣回擊|Deflect the punch with the tilted mirror, then reverse it for a rim strike.
拳被滑開，抬手護臉胸前失守|The fist glances away. The hand rises to cover the face and leaves the chest exposed.
正手貫刺，前踏鎖柄，轉腕抽離|Thrust with a forward grip, lock the hilt with a step and turn the wrist to withdraw.
雙臂扣住刀柄，隨抽刃失力前傾|Both hands close on the hilt. The defender pitches forward as the blade comes free.
八咫・曙光初斬|Dawn Slash
八咫・紅玉返照|Ruby Reflection
八咫・白陽穿心|White Sun Thrust
八咫・金羽連閃|Golden Feather Flurry
八咫・天岩戶破曉|Dawn at the Cave
鏡守・逆光格斬|Backlight Parry
鏡守・金烏掠羽|Sun Crow Sweep
鏡守・日曜迴天|Solar Return
天冕・烈陽疾斬|Blazing Rush
天冕・雙輪焚脈|Twin Suns
天冕・高天原裁決|Judgement of the Heavens
耀陽・光羽散華|Scattered Feathers
耀陽・紅玉裂空|Ruby Sky Splitter
耀陽・大御神墜日|Falling Sun
耀陽・日輪聖火陣|Solar Flame Circle
耀陽・天鏡眩目閃|Mirror Flash
八咫耀陽・神鏡雙極滅|Twin Poles
八咫・懸浮金片絞|Whirling Gold
八咫・幻羽殘陽步|Sunset Step
神鏡・天照返光斬|Reflected Radiance
天照・淨世斷罪斬|Purifying Cut
八咫・破曉疾馳斬|Dawn Rush
八咫・金烏墜空斬|Falling Crow
八咫・太陽耀斑墜|Solar Flare
鏡門・日輪蓄勢|Store Sunlight
解放・高天原萬羽淨化|Purifying Feathers
解放・八咫神鏡極光界|Mirror Aurora
解放・天岩戶重開之日|Cave Reopened
神威奧義・天照大御神・極晝耀斑｜神降|Amaterasu’s Midnight Sun
天鏡・第一折光|First Refraction
天鏡・第一聚焦|First Focus
日輪・第二追斬|Second Pursuit
日輪・第二貫日|Second Sun Pierce
金羽・第三連閃|Third Flash
白陽・第三穿心|Third Heart Thrust
耀斑・第四回折|Fourth Refraction
耀斑・第四天貫|Fourth Heaven Thrust
天照・極晝耀斑|Polar Flare
歸鏡・餘燼回授|Ember Return
收割|Harvest
行旅動畫導覽|Animated field guide
帶著古卷去找六處新地點。從同一招的兩個視角，看懂破勢、止水和最後一擊。|Explore six new places. Watch a fight from both sides to learn when to break, parry and finish.
赫卡特|Hecate
鴨拳|Duck Wraps
八幡大太刀|Hachiman Odachi
看大天狗如何轉扇，或跟著九尾的步子看衣袖落下。|Follow the turn of Daitengu’s fan and the fall of the Nine-Tails’ sleeves.
料理|Meals
搜尋武器、地點、掉落或操作|Search weapons, places, loot or controls
全部類型|All changes
重設篩選|Reset filters
條目 / Category|Category
逐項對照表|Detailed comparison
新增地點|New locations
新招式|New moves
招式與刀路|Weapons and moves
物品與方塊|Items and blocks
新面孔|New faces
新增配方|New recipes
新增可見進度|New visible advancements
熟悉的事物，新名字|Renamed entries
0.1.1 典藏|0.1.1 archive
0.1.2 典藏|0.1.2 archive
前一版差異|Previous comparison
繁中日誌|Chinese changelog
變更項目|Changes
武器|Weapon
招式數 0.1.1 → 0.1.2|Moves 0.1.1 → 0.1.2
招式數 0.1.0 → 0.1.1|Moves 0.1.0 → 0.1.1
持握／動作展示設定|Grip and motion
普攻|Basic attacks
技能|Skills
終極技|Ultimate
連段與分支|Combos and branches
情境變式|Situational moves
反擊|Counters
蓄力|Charge
姿態|Stance
基礎傷害設定|Base damage
其他招式|Other moves
投擲|Throws
節奏|Rhythm
其他生怪蛋|Spawn eggs
和式建材|Japanese building blocks
探索與關鍵道具|Exploration and keys
祭品與素材|Offerings and materials
角色與生靈|Characters and creatures
衍生實體與特殊角色|Special entities
原名稱|Old name
新名稱|New name
本版無變更。|No changes in this release.
旅途提示|Field notes
本季新增|New this season
新|New
返回條目列表|Back to list
六處新地點的探索路線|Explore the six new locations
前鬼、後鬼|Zenki and Goki
機巧傀儡師、武士傀儡|Puppet Master and Samurai Puppet
挑戰地點|Where to find them
神明、首領與生態|Gods, bosses and creatures
旅人澪燈在村裡收故事。想跟她交手，先在講台旁點好五盞燈。|Miodo collects tales in villages. To challenge her, arrange five lights around a lectern.
旅人澪燈在村裡收故事。想跟她交手，帶一盞百物語青燈，對空按一次就好。|Miodo collects tales in villages. To challenge her, use a Lantern of a Hundred Tales once toward the sky.
演練召喚|Practise summoning
道具、符生與建材|Items, symbionts and blocks
還缺哪一件？在工作台點選手邊已有的材料。同一種材料會一起標記，備齊後成品會亮起。|Tick the ingredients you have. Matching slots light up and the result appears when you have everything.
異聞行旅誌與進度|Chronicle and advancements
一張|A
可以在鐵砧上附到武器。湊滿四張，再添一本書，就能做成| can be applied to a weapon at an anvil. Combine four pages with a book to make a
從|Start with
起手，試接兩次左鍵，再沿剛才的招式退回去。換右鍵，看看刀路在哪裡分岔。|. Try two attacks, undo a step and use your other button to explore a different branch.
回頭找，會讀到「出門順便聽八卦」。沿著旅程的分支，查下一個還沒去過的地方。|. Follow the branches back to the beginning or choose your next destination.
「地記俯身者之衣，風記直行者之踵。」翻開|Open
，點卷上的招式，對照墨影的腳步。九卷六十篇，另有兩篇舊物附錄。| and select a line to see the footwork. Nine books, sixty chapters and two appendices.
翻閱相關古卷|Read the related scroll
看這把武器的處決|Watch this weapon’s finisher
查看武器連段|Weapon combos
處決鏡頭|Finisher view
人物誌|Characters
立體書演出|Pop-up book
闔上書|Close book
澪燈|Miodo
小玉|Kotama
神樂|Kagura
座敷童子|Zashiki-warashi
雨降小僧|Rain Child
雪女|Snow Maiden
紫之上|Murasaki
絡新婦|Jorogumo
旅人澪燈|Miodo the traveller
怪談抄本|Kaidan Codex
‹ 試煉地圖|‹ Trials
返回演練|Back to practice
繼續演出|Resume
暫停演出|Pause
側面視角|Side view
正面視角|Front view
點亮|Relight
向鬼手揮擊|Strike the fingers
擊亮熄滅的燈|Relight the dark lamp
持續揮擊手指，留意掌心的魂火。|Keep hitting the fingers. Watch the flame in the palm.
魂火變密，繼續朝手指揮擊。|The flames gather. Hit the fingers again.
手指開始鬆開，再揮擊一次。|The grip is loosening. One more hit.
旅記　百物語|Field notes · Hundred Tales
百物語　青行燈|Hundred Tales · Aoandon
壹|I
貳|II
參|III
肆|IV
伍|V
陸|VI
柒|VII
捌|VIII
查閱青行燈圖鑑　›|View entry ›
澪燈|Miodo
燈下讀本|Reading by lamplight
推眼鏡|Adjust glasses
把旅途中遇過的怪事說給澪燈聽。她會將這些經歷編進百物語。|Tell Miodo about your encounters and she may weave them into the Hundred Tales.
查閱小玉圖鑑　›|View entry ›
招福|Good luck
籤筒旁的小憩|Beside the fortune sticks
招招手|Wave
找小玉試手氣，抽籤時也別忘了看一眼她尾巴底下。|Ask Kotama for a fortune. Look beneath her tail while you draw.
查閱神樂圖鑑　›|View entry ›
巫女|Shrine maiden
簷下春困|Drowsy beneath the eaves
喚醒神樂|Wake Kagura
要請神樂祓除身上的病厄，記得先備好一枚罪孽幣。|Bring a Sin Coin when asking Kagura to cleanse an affliction.
查閱座敷童子圖鑑　›|View entry ›
小鞠|Komari
手鞠遊戲|The guest room
接過手鞠|Play ball
在屋裡遇見小鞠，可以陪她玩球。她有時會躲在櫃子裡往外看。|Play ball with Komari indoors. She sometimes peeks out from a cupboard.
查閱雨降小僧圖鑑　›|View entry ›
雨鈴|Amari
笠間聽雨|Under the straw hat
搖一搖鈴|Ring the bell
等到下雨再去找雨鈴。遠遠望見一頂寬大的斗笠，就留意笠下的孩子。|Wait for rain. Look for a child beneath a broad straw hat.
查閱雪女圖鑑　›|View entry ›
雪澄|Yukisumi
雪中燈火|A lamp in the snow
輕撥鬢髮|Brush aside a lock
想靠近雪澄，可以在附近放一盞燈籠。她怕熱，燈火得隔開一些。|Leave a lantern nearby, but keep its heat away from Yukisumi.
查閱紫之上圖鑑　›|View entry ›
女官|Court lady
隔扇私語|Behind the screen
理一理髮簪|Adjust hairpin
想打聽附近的奇聞，找紫之上坐一會兒。她熟悉這一帶的人情與傳聞。|Sit with Murasaki for a while to learn about local rumours.
查閱絡新婦圖鑑　›|View entry ›
綾絡|Ayara
花街茶席|Tea on Lantern Street
輕拂流蘇|Touch the tassel
綾絡奉上的茶可以喝。入座時留意她手邊的紅線，小心別牽動它。|You can drink Ayara’s tea. Mind the red thread by her hand as you sit.
查閱太郎丸圖鑑　›|View entry ›
應援|Cheers
夏夜祭拍|Summer festival
跟著拍手|Clap along
跟太郎丸一起打拍子。拍到最後一下，記得蹲下。|Keep time with Taro-maru. Crouch on the final beat.
竹取路引|Bamboo Pass
輝夜|Kaguya
月宴|Moon Feast
竹下望月|Moon over bamboo
向她行禮|Bow to her
帶著竹取路引去找她。金竹每打中你一次就長一節，擋得乾淨，竹節才會斷。|Take the Bamboo Pass to find her. Her stalk grows each time it hits you. A clean block breaks a joint.
鬼相紅葉|Momiji, Unbound
鬼化|Oni form
紅葉焚風|Burning maples
舉刀相迎|Raise your blade
把紅葉鬼女逼到第二型態，刀會從她的右臂長出來。留意背後那隻楓葉靈手。|Push Kijo Momiji into her second form and the blade grows from her right arm. Mind the maple spirit hand behind her.
大天狗收扇再展翼。右側扇面在胸前合攏，舉到頭頂時重新打開。|Daitengu folds his fan against his chest, then opens it overhead as his wings spread.
九尾向前撲，兩臂張開。看右側的金邊袖口、斜襟與分開的裙襬。兩邊都以衣裝為中心。|The Nine-Tails lunges. Look for the gold cuffs, crossing collar and divided hem on the right.
第一形態的伊邪那美同時抬臂。右側的金冠、交領和兩道長袖隨轉身展開。兩版依人物高度對齊。|Izanami raises both arms. Watch the crown, collar and long sleeves in the new version on the right.
兩版提亞瑪特同步睜眼。右側可見環繞潮口的金色小眼，以及兩側成簇開合的眼睛。|Tiamat opens her eyes. Watch the small golden eyes around the mouth of the tide on the right.
お靜垂首、收身。兩版同時開始，舊版 2.2 秒後停在末格，新版用 4.4 秒完成。下方細線顯示各自的播放進度。|Oshizu lowers her head. The old motion ends at 2.2 seconds and the new one at 4.4.
犬神俯身，刀尖慢慢抬高。舊版 2.8 秒後停在末格，新版在低身時多停一拍，共 4.2 秒。下方細線顯示各自的播放進度。|Inugami lifts the blade. The old motion ends at 2.8 seconds. The new one holds the crouch and lasts 4.2.
右手握劍，日輪盾在左前臂。左圖看盾緣，右圖看舉盾、前刺與對手後仰。|Sword on the right, shield on the left. Compare the shield rim in first person with the thrust and recoil on the right.
切換主手後，劍和盾對調。盾仍在副手一側。|Switching the main hand moves the shield to the opposite forearm.
一手提燈，一手執劍。左圖由眼位切入處決鏡頭，右圖保留另一位玩家的視線。|A lantern in one hand and a sword in the other. The spectator keeps their viewpoint as the attacker enters the finisher.
晃拳逼出格擋後再抬拳。比較兩側重心變化與對手受擊。|A feint draws a block before the rising punch. Compare the weight shift and impact.
看雙方交錯時的前腳和腰側刀路。左圖跟隨處決，旁觀者的視角保留在原地。|Follow the leading foot and waist-high cut. The spectator stays put as the other camera moves in.
遊戲內的英文古卷。左側的墨線人演示墊步，文字跟著選中的動作換色。|In the English scroll the ink figure steps as the selected line changes colour.
大天狗奮力振翼，再落回地面，低頭收扇。鏡頭在最後幾拍拉近。|Daitengu beats his wings, lands and closes his fan. The camera draws near at the end.
九尾低身，骨尾向內合攏，隨她重新起身向兩側張開。節錄重燃動作的後半段。|The Nine-Tails crouches. Her tails fold in and spread as she rises during Rekindling.
伊邪那美在彼岸花中站起，白衣展開，長髮向身後揚起。節錄第三形態的起身動作。|Izanami rises among spider lilies. Her white robes unfold and her hair lifts in the third form.
提亞瑪特身上的群眼一起張大，隨後沉入暗紅色的潮水，再次浮現。|Tiamat’s many eyes open, vanish into the dark red tide and rise again.
左手托住料理，右手夾起拉麵或蘸壽司。兩段預演都採用 70° 第一人稱視野和標準手臂。|The left hand holds the dish. The right lifts noodles or dips sushi. Both use a 70° first-person view.
神的瘋狂時節|God’s Mad Season
神的瘋狂時節首頁|God’s Mad Season home
官方百科　·　0.1.2|Official Wiki · 0.1.2
官方百科　·　0.1.3|Official Wiki · 0.1.3
竹取月宴 0.1.3|The Moon Feast 0.1.3
0.1.3 竹取月宴|0.1.3 The Moon Feast
食事篇|Dining
料理特效篇|Food Effects
居民食堂|Town Dining
山海生態|Wildlife
召喚篇|Summoning
減負篇|Less trouble
動畫演出|Animations
封面典藏|Cover gallery
神的瘋狂時節　·　Minecraft 1.20.1　/　Forge|God’s Mad Season · Minecraft 1.20.1 / Forge
主要分類|Navigation
試煉地圖|Trials
神兵|Weapons
古卷|Scrolls
首領|Bosses
世界|World
配方|Recipes
翻頁劇場|Theatre
全站搜尋|Search
搜尋圖鑑|Search
書籤與紀錄|Bookmarks & history
全站目錄|Contents
目錄|Menu
關閉|Close
輸入名稱或代號|Name or ID
搜尋結果|Search results
常用條目|Quick links
開啟全站搜尋　›|Search all entries ›
戰鬥|Combat
探索|Exploration
製作|Crafting
版本與說明|Releases & help
歷代典藏|Archives
旅人須知|Traveller’s notes
版本差異|What’s new
版本更新|Patch notes
0.1.0 回歸指南|Returning from 0.1.0
0.1.2 版本差異|0.1.2 changes
歷代版本典藏|Previous releases
像素字授權|Unifont licence
芫荽授權|Iansui licence
首領試煉|Boss trials
九處試煉|Nine trials
上座島|Previous island
上一座島|Previous island
下一座島|Next island
拖曳切換|Drag to browse
暫停動態|Pause
繼續動態|Resume
進入百物語|Hundred Tales
進入試煉|Try the trial
地點圖鑑|Location
首領圖鑑|Boss entry
返回試煉地圖　↑|Back to the islands ↑
行旅圖鑑|Field index
全站搜尋　›|Search the Wiki ›
神兵連段|Weapon combos
關聯星圖|Connections
從玫瑰找到共生體。|Trace a rose to its host.
阿鼻雙刀|Avici blades
選招式，試接連段。|Build a combo.
破勢・止水|Break & parry
雙人處決|Paired finishers
對照攻守雙方動作。|See both fighters.
神器古卷|Relic Scrolls
履塵篇|The Dust Underfoot
逐式看墊步與滑鏟。|Learn dashes and slides.
預設按鍵|Default controls
以下為預設按鍵，可於 Minecraft 控制選單自訂。各武器的招式提示以遊戲內為準。|Change these keys in Minecraft’s Controls menu. Check each weapon’s in-game prompts.
按鍵|Key
動作|Action
說明|Notes
管理員指令|Admin commands
指令|Command
權限|Permission
用途|Purpose
裝備服飾|Equipment
神明與生態|Gods & creatures
世界與祭壇|World & altars
物品圖鑑|Items
製作配方|Crafting
符生宿主|Symbionts
行旅進度|Advancements
招式光影|Visual effects
雙人演武|Finishers
古卷與附錄|Scrolls
戰鬥流派|Weapons
服飾與裝備|Equipment
神明與生靈|Creatures
物品與建材|Items & blocks
符生|Symbionts
地點與天象|Places & skies
旅途進度|Advancements
搜尋條目|Search
全部分類|All categories
分類|Category
全站檢索|All entries
名稱、招式或效果|Name, move or effect
‹ 上一頁|‹ Previous
下一頁 ›|Next ›
條目詳細資料|Entry details
世界探索與祭壇|World & altars
神兵與連段|Weapons & combos
神明與生物|Deities & creatures
角色與生物|Characters & creatures
服飾與穿戴神器|Outfits & relics
裝備與服飾|Equipment & outfits
世界探索|World
道具與符生|Items & symbionts
進度|Advancements
粒子圖鑑|Particles
新增地點對照|New locations
探索與挑戰|Exploration
生態域|Biomes
喚醒方式|Trigger
詳細資料|Details
更多資訊|More information
相關對手|Encounters
居民工作站|Workstations
角色|Character
工作設施|Station
時段|Time
收藏|Bookmark
取消收藏|Unbookmark
最近瀏覽|Recent entries
書籤|Bookmarks
清空紀錄|Clear history
使用方式|How to use
新增|New
舊版|Legacy
0.1.2 新增|New in 0.1.2
0.1.1 新增|New in 0.1.1
0.1.0 已有|Since 0.1.0
雙人處決演武錄|Paired finishers
34 組 · 右主手示範 · 同一動作兩個視角|34 finishers · Right-handed · Two viewpoints
先打崩架勢，對同一敵人成功止水。這一次止水也可以同時破勢。站穩，在三格內對準目標，看見提示時短按使用鍵。只有末擊能致命。靠牆會縮短步距，若找不到安全位置就不發動。|Break posture and parry the same foe. One parry may do both. At the prompt, stand firm within three blocks and tap Use. Only the final blow can kill. Leave room for safe footing.
單段|One hit
雙段|Two hits
三段|Three hits
持有者|Attacker
受招者|Defender
接觸|Hits
動作時間（秒）|Duration (seconds)
一般|Normal
強敵|Elite
頭目|Boss
左側為持有者的第一人稱視角，右側顯示雙方站位。|First-person view on the left, both fighters on the right.
放大看|Enlarge
播放動圖|Play GIF
停止動圖|Stop GIF
看動圖|Show GIF
收起動圖|Hide GIF
播放動作|Play
暫停動作|Pause
暫停|Pause
上一式|Previous move
下一式|Next move
合成方式|Crafting
一次製作|Output
所需時間|Time
材料|Ingredients
工作台・無序|Crafting · Shapeless
工作台・有序|Crafting · Shaped
營火|Campfire
熔爐|Furnace
高爐|Blast furnace
煙燻爐|Smoker
切石機|Stonecutter
其他地點|Other sites
首領據點|Boss sites
異獸遭遇地|Creature haunts
聚落|Settlements
首領祭壇|Boss altars
首領據點|Boss sites
地牢|Dungeons
特殊維度|Dimensions
世界天象|World events
一般進度|Advancements
隱藏進度|Hidden advancements
首領與強敵|Bosses & elites
妖靈與精怪|Spirits
旅人與職業|Travellers
神明|Gods
村落居民|Villagers
異獸與敵對生物|Hostile creatures
動物與特殊生物|Wildlife
其他道具|Other items
一般方塊|Blocks
刀刃與近戰|Melee
拳具・扇盾・重器|Fists, fans & heavy arms
術式・樂器・法器|Magic & instruments
遠程・奇兵|Ranged & exotic
寄生兵器|Parasitic weapons
專屬活體妖刃|Living blades
穿戴型神器|Wearable relics
衍生／設定條目|Other entries
衣裝|Outfits
神話穿戴神器|Wearable relics
前一段旅程|Previous
接著去看看|Next
0.1.1 → 0.1.2　破勢・止水|0.1.1 → 0.1.2 · Break & parry
從 0.1.0 回來|From 0.1.0
頭目身法|Boss motions
旁觀者視角|Spectator view
34 組處決|34 finishers
逐項更新|Patch notes
行旅見聞|Discoveries
兵器變化|Weapon changes
青燈下的故事|Lantern tales
同一招，兩個版本|One move across two releases
左側為 0.1.1，右側為 0.1.2。看扇骨怎麼張開，狐尾又是何時追上腳步的。|0.1.1 on the left, 0.1.2 on the right. Watch how the fan opens and the fox tails follow each step.
大天狗|Daitengu
九尾|Nine-Tails
伊邪那美|Izanami
提亞瑪特|Tiamat
お靜|Oshizu
犬神|Inugami
同一場戰鬥，兩位玩家|One fight, two views
左邊借持兵者的眼睛看，右邊退開兩步，觀察兩人如何錯身。|Watch the attacker on the left and both fighters on the right.
天照 · 右主手|Amaterasu · Right hand
天照 · 左主手|Amaterasu · Left hand
新版演出|New animations
調整|Changed
修正|Fixed
全部|All
全部展開|Expand all
主手持環，或主手留空、副手裝環，以腿使兵。|Hold the ring in your main hand, or leave it empty with the ring in your off hand, and fight with your legs.
代號|ID
取得方式|How to get
查看真刀配方|View recipe
獨立活體妖刀。五段連斬、餓鬼協戰、技能切換與飢餓／魂魄機制。|A living demon blade: five-hit combos, hungry ghosts at your side, switchable skills, and a hunger and soul gauge.
荷魯斯與賽特雙面刃的賽特型態。|The Set side of the two-faced blade of Horus and Set.
共生體寄入原版斧後的戰鬥招式。|Moves for a vanilla axe that hosts a symbiont.
共生體寄入原版三叉戟後的戰鬥招式。|Moves for a vanilla trident that hosts a symbiont.
共生體寄入原版劍後的戰鬥招式。|Moves for a vanilla sword that hosts a symbiont.
修驗・天狗飛緣索的鉤頭招式設定。|Hook moves for the Tengu Flying Tether.
全部收起|Collapse all
清除|Clear
物品|Items
世界與建築|World & structures
目標|Target
試接一招|Try a combo
退一招|Undo
回到起手式|Return to opening move
重新開始|Restart
看遊戲內的古卷動圖|See the scroll in action
五個位置都已放好，現在可以使用講台。|Five lights are in place. Use the lectern.
紅燈籠一路引進|Follow the red lanterns to the
。沿山道穿過注連繩，則是|. Climb through the sacred ropes to
前鬼與後鬼的地盤|Zenki and Goki
。尋路指令收在「更多資訊」。|. See More information for commands.
青行燈圖鑑|Aoandon entry
翻開旅記|Field notes
召喚條件|Summoning
鬼手掙脫|Escape
燈火機制|Relight
戰利品|Loot
揮擊|Strike
觀看巨鬼出招|Watch the giant
百物語|Hundred Tales
初光|First Light
古戰場|Battlefield
冥府琴殿|Orpheus
應援團|Cheer Squad
青行燈|Aoandon
太郎丸|Taro-maru
前鬼與後鬼|Zenki and Goki
法涅斯|Phanes
俄耳甫斯|Orpheus
八幡失格大鎧|Hachiman
`);
add(`互動設施與裝飾|Interactive blocks and decorations
吉原建材|Yoshiwara building materials
常世建材|Tokoyo building materials
溫泉設施|Hot spring facilities
貨幣與福引|Currency and prize draws
飲食|Food and drink
黃泉建材|Yomi building materials
砧板|Cutting board
配方圖鑑|Recipe guide
探索地點|Explore locations
神話武器|Mythic weapons
符生與寄生|Symbionts and parasites
來源|Source
掉落|Drops
做成|Makes
相關|Related
物產|Harvest
上桌|Dishes
邀牠吃|Offer
料理都收在食事篇|Find all dishes in the food guide
展開其餘圖示|Show more icons
收起圖示|Show fewer icons
變體|Variants
山林|Woodlands
杉木林|Cedar groves
田園牧場|Farmland
雪坡|Snowy slopes
溪岸|Stream banks
山道|Mountain trails
竹林|Bamboo groves
花田|Flower fields
清流|Clear streams
淺泥灘|Mudflats
河口|Estuaries
近岸|Coastal waters
岩礁|Rocky reefs
外海|Open sea
寒海|Cold seas
靜水|Still waters
深海|Deep sea
四季|All seasons
春|Spring
夏|Summer
秋|Autumn
冬|Winter
晝夜|Day and night
日間|Daytime
夜間|Night
黃昏至夜裡|Dusk to night
冬毛|Winter coat
母雉|Hen
上鞍|Saddled
掛箱|Pack saddle
結繭|Cocoon
鵜繩|Fishing tether
秋鮭|Autumn run
黑金|Black and gold
`);
window.GmsGuideDictionary = entries => Object.assign(T, entries);
function tr(s){
 if(!s||!/[一-鿿]/.test(s))return s;
 const v=s.trim();
 let value=T[v];
 if(v.startsWith("天照日輪與八咫鏡以踏步銜接斬勢逼近"))value="Step in behind the cut. The mirror, sun disc and golden feathers turn and return in rhythm with the next stroke.";
 if(v==="身上養熟的部件一次收割，每把武器的收法各不相同。")value="Release your stored charge in a single Harvest. Each weapon has its own finish.";
 if(!value&&v.startsWith("翻閱招式表"))value="Moves · "+v.replace(/[^0-9]/g,"");
 if(!value&&v.startsWith("標記材料"))value="Mark "+tr(v.slice(4).trim());
 if(!value&&v.startsWith("前往 "))value="Go to "+tr(v.slice(3));
 if(!value&&/^(‹|›) /.test(v)&&T[v.slice(2)])value=v.slice(0,2)+T[v.slice(2)];
 if(!value&&v.includes(" × ")){
   const [item,count]=v.split(" × ");if(T[item])value=T[item]+" × "+count;
 }
 if(!value&&v.includes("、")&&v.split("、").every(k=>T[k]))value=v.split("、").map(k=>T[k]).join(", ");
 if(!value){
   value=v.replace(/^相關條目\s*(\d+)$/,"Related · $1").replace(/^(\d+) 段$/,"$1").replace(/^(\d+) 項 · 第 (\d+) \/ (\d+) 頁$/,"$1 results · $2 / $3")
   .replace(/^第 (\d+) 卷 · 卷內第 (\d+) 篇$/,"Book $1 · Entry $2")
   .replace(/^還要放 (\d+) 個燈籠。$/,"Lights remaining · $1")
   .replace(/^放置第(\d+)盞燈$/,"Place lantern $1")
   .replace(/^產出 (\d+) 件$/,"Makes $1").replace(/^1 件$/,"1 item").replace(/^(\d+) 件$/,"$1 items").replace(/^([\d.]+) 秒$/,"$1 s")
   .replace(/^動作 (\d+ \/ \d+)$/,"Move $1")
   .replace(/^首領試煉　(.+)\s+›$/,(_,t)=>"Trial · "+(T[t.trim()]||t.trim())+" ›")
   .replace(/^全文搜尋「(.*)」　›$/,(_,t)=>"Search all for “"+t+"” ›");
 }
 if(["一張","從","「地記俯身者之衣，風記直行者之踵。」翻開","只記得一句「風記直行者之踵」？","，也能從","紅燈籠一路引進","。沿山道穿過注連繩，則是"].includes(v))value+=" ";
 return s.replace(v,()=>value);
}
const ignore="script,style,code,textarea,pre,canvas,[data-copy-lang],#copy-article,#change-groups,#change-summary,#change-topic,.field-guide,.field-welcome,[data-original]";
function translate(node){
 if(node.nodeType===3){
  if(node.parentElement?.closest(ignore))return;
  const s=tr(node.data);if(s!==node.data)node.data=s;
 }else if(node.nodeType===1&&!node.closest(ignore)){
  for(const a of ["aria-label","title","placeholder","alt"]){
   const v=node.getAttribute(a),t=tr(v);if(t!==v)node.setAttribute(a,t);
  }
  for(const child of node.childNodes)translate(child);
 }
}
function linkLanguage(a){
 if(persistent||!a?.getAttribute("href")||a.getAttribute("href").startsWith("#"))return;
 const u=new URL(a.href);
 if(u.origin===location.origin&&u.pathname.endsWith(".html")){u.searchParams.set("lang",L("zh","en"));a.href=u.href}
}
function init(){
 if(en){
  document.title=(document.querySelector(".stage h1")?.textContent.trim()&&tr(document.querySelector(".stage h1").textContent.trim())||"God’s Mad Season")+" · Wiki 0.1.3";
  if(document.body.dataset.page==="home")document.title="God’s Mad Season · Official Wiki";
  translate(document.body);
  new MutationObserver(changes=>{
   for(const m of changes){
    if(m.type==="childList"){for(const n of m.addedNodes)translate(n)}
    else translate(m.target);
   }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["aria-label","title","placeholder","alt"]});
 }
 if(!persistent)document.addEventListener("click",e=>linkLanguage(e.target.closest("a")),true);
}
window.GmsLang={en,L,tr,first,tour,welcome,change,remember,init};
})();
