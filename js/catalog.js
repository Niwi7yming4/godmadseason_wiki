(() => {
  "use strict";
  const data = window.WIKI_DATA;
  const demonstrations = [{"id":"adonis","name":"阿多尼斯","actor":"玫瑰橫攔勾腕，反向旋柄纏肩，抽身帶倒","opponent":"抬手撥枝，腕被帶高，扭身跪地","file":"duel-adonis.gif","hits":2,"seconds":[1.7,2.4,3.1]},{"id":"amaterasu_sunblade","name":"天照","actor":"左鏡壓手，從盾緣內跨，右劍直貫","opponent":"拍盾沿滑開，反側胸口後仰","file":"duel-amaterasu-sunblade.gif","hits":1,"seconds":[1.6,2.25,3.25]},{"id":"ammit","name":"阿米特","actor":"低身鉗膝，拉向己方，抬顎撞上腹","opponent":"前腳被絆，雙臂撐下再受挑起","file":"duel-ammit.gif","hits":2,"seconds":[1.9,2.85,3.65]},{"id":"ankh","name":"安卡","actor":"反鉤前臂，橫跨一步，短刺肋側","opponent":"抽手受阻，被牽一步轉身側屈","file":"duel-ankh.gif","hits":2,"seconds":[1.7,2.35,3.35]},{"id":"avici","name":"阿鼻","actor":"右紅挑開前臂，左黑封退，重心壓前回剪","opponent":"擋後向右錯步試退，被左刃截住屈身","file":"duel-avici.gif","hits":2,"seconds":[1.55,2.3,3.25]},{"id":"brahma","name":"梵天","actor":"豎刃頂開兩臂，再沉胯斜劈","opponent":"雙腕交架，架勢自中線崩開","file":"duel-brahma.gif","hits":1,"seconds":[1.75,2.65,3.9]},{"id":"daikokuten","name":"大黑天","actor":"醉步晃開，刀背撥臂，踏進撞肩，轉腰斬落","opponent":"伸臂落空，撞後單膝跪下，肩背折向斜下","file":"duel-daikokuten.gif","hits":3,"seconds":[2.25,3.2,4.05]},{"id":"dojo_barbell","name":"道場槓鈴","actor":"雙手挺舉過頂，沉肩壓落，屈腿接回","opponent":"雙臂頂桿抗壓，兩膝先後跪地","file":"duel-dojo-barbell.gif","hits":1,"seconds":[1.9,2.6,3.95]},{"id":"duck_wrap","name":"鴨拳","actor":"閃入內側，左右晃拳誘防，停半拍反手勾拳","opponent":"交替擋拳，誤判放手被抬頜","file":"duel-duck-wrap.gif","hits":1,"seconds":[1.7,2.55,3.3]},{"id":"fangxiang","name":"方相","actor":"斜盾夾腕，踏地轉正推頂","opponent":"手陷盾緣，踵退背弓","file":"duel-fangxiang.gif","hits":1,"seconds":[1.55,2.35,3.1]},{"id":"fujin_gale_chakram","name":"風神","actor":"自腰側送輪，側轉避手，雙輪回夾","opponent":"縮腿躲過低輪，回身被橫撞旋跌","file":"duel-fujin-gale-chakram.gif","hits":1,"seconds":[1.85,2.65,3.55]},{"id":"hachiman_great_bow","name":"八幡大弓","actor":"側步讓過抓弓手，拉滿放一箭，弦震兩次回響","opponent":"探手抓空，胸肩受箭，回響逼退兩步","file":"duel-hachiman-great-bow.gif","hits":3,"seconds":[2.05,2.9,3.85]},{"id":"hachiman_odachi","name":"八幡大太刀","actor":"斜跨切入腰側，拔斬穿步納刀","opponent":"正面護頭，腰側失守，遲一拍回望","file":"duel-hachiman-odachi.gif","hits":1,"seconds":[1.55,2.4,3.2]},{"id":"hecate","name":"赫卡特","actor":"左燈晃向外側，借鏈牽臂，右手刺劍穿隙","opponent":"追燈格擋，肘被牽住而暴露脅下","file":"duel-hecate.gif","hits":1,"seconds":[1.9,2.95,4.1]},{"id":"hittite","name":"赫梯","actor":"沉肩踏進，在貼身距離抬腿踢開對手的防守","opponent":"前傾抱肘格腳，受踢離架","file":"duel-hittite.gif","hits":1,"seconds":[1.4,1.4,1.4]},{"id":"horus_set","name":"荷魯斯","actor":"高舉展肩，兩刃由上交剪","opponent":"抬腕接上架，雙手分開，向下沉","file":"duel-horus-set.gif","hits":1,"seconds":[1.65,2.4,3.3]},{"id":"horus_set_set","name":"賽特","actor":"沉身拖刃勾腿，錯步反撩","opponent":"抬膝太遲，單腳失重仰倒","file":"duel-horus-set-set.gif","hits":1,"seconds":[1.75,2.5,3.45]},{"id":"inari_kagura_staff","name":"稻荷","actor":"杖尾引視線，繞背用杖首叩肩","opponent":"逐步扭頭尋杖，回身慢一拍跪下","file":"duel-inari-kagura-staff.gif","hits":1,"seconds":[2.15,3.3,4.3]},{"id":"inugami_blackblood_odachi","name":"犬神","actor":"長步橫掃，壓到膝位，反撩收刀","opponent":"側身倒下，支肘欲起，被刀勢逼退","file":"duel-inugami-blackblood-odachi.gif","hits":3,"seconds":[2.1,2.8,3.8]},{"id":"kali","name":"迦梨","actor":"手腕連續換面短切，迴臂反斬","opponent":"連擋左右虛刃，最後反向失守","file":"duel-kali.gif","hits":1,"seconds":[1.95,2.75,3.7]},{"id":"kukurihime","name":"菊理媛","actor":"套腕收線，轉身借肩繃緊","opponent":"掙脫反把手纏住，肩先被扯回","file":"duel-kukurihime.gif","hits":2,"seconds":[1.8,2.7,3.35]},{"id":"norns_thread","name":"諾倫","actor":"交手織線，退半步，剪斷繃線","opponent":"偏頭移肩避線，斷線後蜷身捂胸","file":"duel-norns-thread.gif","hits":1,"seconds":[1.65,2.45,3.6]},{"id":"orochi","name":"八岐大蛇","actor":"上挑誘擋，蛇首後蓄，轉腕下噬","opponent":"手肘被向外拉開，掙扎後膝折","file":"duel-orochi.gif","hits":1,"seconds":[2.05,3.1,4.35]},{"id":"orpheus_lyre","name":"俄耳甫斯之琴","actor":"按弦側身閃過撲擊，背手放弦","opponent":"向前撲空，回頭時被音震推開","file":"duel-orpheus-lyre.gif","hits":1,"seconds":[2.0,2.8,3.75]},{"id":"parasite_axe","name":"寄生斧","actor":"斧咬肩卡住，踩胸借反作用拔斧","opponent":"雙掌抓柄，胸口受踹後鬆手","file":"duel-parasite-axe.gif","hits":2,"seconds":[1.7,2.5,3.5]},{"id":"parasite_spear","name":"寄生槍","actor":"壓桿點腹，滑手送槍挑背","opponent":"俯身抓桿，肩胛被挑起","file":"duel-parasite-spear.gif","hits":2,"seconds":[1.65,2.3,3.25]},{"id":"parasite_sword","name":"寄生劍","actor":"前探咬住，捲腕抽回手臂","opponent":"扳住刃背，跟著抽劍方向向前踉蹌","file":"duel-parasite-sword.gif","hits":2,"seconds":[1.8,2.55,3.4]},{"id":"peacock","name":"孔雀","actor":"展翅誘擋，繞背收屏，反切後肩","opponent":"遮眼回身找人，肩後受擊","file":"duel-peacock.gif","hits":1,"seconds":[2.2,3.35,4.55]},{"id":"samael","name":"薩邁爾","actor":"橫劍試壓，抬柄換刃下斬","opponent":"兩手扛劍，支撐側一沉，屈膝失衡","file":"duel-samael.gif","hits":1,"seconds":[1.85,2.75,3.55]},{"id":"sanqing","name":"三清","actor":"提鈴停步，收肘短掌震胸","opponent":"聞鈴短停，掌到胸前才後折","file":"duel-sanqing.gif","hits":1,"seconds":[1.55,2.25,3.0]},{"id":"sanshi","name":"三尸","actor":"探手點肩，側移轉向腹側下壓","opponent":"左肩抽動護頸，隨後按腹彎腰","file":"duel-sanshi.gif","hits":2,"seconds":[1.85,2.5,3.6]},{"id":"tsukuyomi_twin_moons","name":"月讀","actor":"主刃低掠引防，副刃高繞，弦月斜合","opponent":"沉腕低擋後仰頭，反側被交剪","file":"duel-tsukuyomi-twin-moons.gif","hits":2,"seconds":[1.85,2.55,3.5]},{"id":"yata","name":"八咫","actor":"斜鏡偏轉敵拳，翻鏡以緣回擊","opponent":"拳被滑開，抬手護臉胸前失守","file":"duel-yata.gif","hits":2,"seconds":[1.65,2.35,3.3]},{"id":"yomi","name":"黃泉","actor":"正手貫刺，前踏鎖柄，轉腕抽離","opponent":"雙臂扣住刀柄，隨抽刃失力前傾","file":"duel-yomi.gif","hits":2,"seconds":[2.05,2.85,3.9]}];
  data.catalog.executions = demonstrations.map(d=>{
    const weapon=data.catalog.weapons.find(v=>v.id===d.id);
    return {...d,nickname:d.name,name:weapon?.name||d.name,icon:weapon?.icon,category:["","單段","雙段","三段"][d.hits]||"多段",new:d.id!=="hittite"};
  });
  const printLines = r => [r?.name,r?.desc,r?.category,r?.verse?.join(" "),r?.lines?.map(l=>l.text).join(" "),r?.margin?.join(" "),r?.lost].join(" ");
  function bindClip(panel){
    const f=panel.querySelector("[data-clip]"), btn=panel.querySelector("[data-toggle-clip]");
    if(!f||!btn)return;
    function show(on){
      f.replaceChildren();
      if(on){
        const im=new Image();
        im.alt=f.dataset.alt;
        im.src=f.dataset.clip;
        f.append(im);
      }else f.textContent="選「播放動圖」觀看兩人的攻守。";
      btn.setAttribute("aria-pressed",String(on));btn.textContent=on?"停止動圖":"播放動圖";
    }
    btn.onclick=()=>show(!f.querySelector("img"));
    show(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  const $ = id => document.getElementById(id);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const text = (tag,value,css) => {const el=document.createElement(tag);el.textContent=value ?? "";if(css)el.className=css;return el;};
  function icon(record){
    const src=record.page==="world"&&window.GmsThreads?.scene("world/"+record.id)||record.icon;
    return src ? '<img class="catalog-icon" src="'+escape(src)+'" alt="" loading="lazy">' : '';
  }
  const {pretty,when}=GmsMoves;
  const links = {executions:"雙人處決",scrolls:"神器古卷",weapons:"神兵與連段",equipment:"裝備與服飾",entities:"角色與生物",world:"世界探索",items:"道具與符生",symbionts:"符生宿主",recipes:"配方",advancements:"進度",vfx:"粒子圖鑑"};
  const controls={"L+R":"左右鍵同按","sprint+L":"疾跑左鍵","sneak+L":"蹲下左鍵","air+L":"空中左鍵","sneak+R":"蹲下右鍵","slide+L":"滑鏟左鍵","slide+R":"滑鏟右鍵","L":"左鍵","R":"右鍵","Lhold":"蓄左鍵","Rhold":"蓄右鍵","SL":"蹲下左鍵","SR":"蹲下右鍵","G":"神器鍵","C":"滑鏟"};
  const pathFor = (page,id) => page+".html#"+encodeURIComponent(id);
  const searchValue = (record) => [record.id,record.name,record.name_en,record.searchOriginal,GmsLang.tr(record.name),GmsLang.tr(record.category),record.actor,record.opponent,record.nickname,record.nature,printLines(record),printLines(record.en),record.category,record.desc,record.status,record.slot,record.owner,record.resultId,record.boss,record.interaction,record.parent,record.cooked,...(record.hosts||[]).map(h=>h.name+" "+h.id),...(record.tips||[]),...(record.normals||[]),...(record.combo||[]).flatMap(x=>[x.name,pretty(x.name),...x.next.map(n=>when(n.condition))]),...Object.values(record.skills||{}),...(record.ingredients||[]),...Object.values(record.key||{}),...(record.biomes||[]),...(record.triggers||[]),...(record.moves||[]).map(move=>typeof move==="string"?move:move.name)].join(" ").toLowerCase();
  const markup = (title,content) => content ? '<section class="detail-section"><h3>'+escape(title)+'</h3>'+content+'</section>' : "";
  const list = values => values?.length ? "<ul>"+values.map(v=>"<li>"+escape(v)+"</li>").join("")+"</ul>" : "";
  const info = (rows) => '<dl class="detail-facts">'+rows.filter(([k,v])=>v!==undefined&&v!==null&&v!=="").map(([k,v])=>"<div><dt>"+escape(k)+"</dt><dd>"+escape(v)+"</dd></div>").join("")+"</dl>";
  const pills = items => (items&&items.length) ? '<div class="detail-pills">'+items.map(i=>'<span>'+escape(i)+'</span>').join("")+'</div>' : "";
  function table(headers,rows){
    if(!rows?.length)return "";
    return '<div class="detail-table"><table><thead><tr>'+headers.map(x=>"<th>"+escape(x)+"</th>").join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>"<td>"+escape(x)+"</td>").join("")+'</tr>').join("")+'</tbody></table></div>';
  }
  // One composited diagram at a time. Keep the actual text in the DOM for lookup.
  function bindPlate(panel,r){
    const plate=window.GmsPlates?.[r.id];
    if(!plate)return;
    const leaf=panel.querySelector(".leaf"),rows=Array.from(leaf.querySelectorAll("ol > li"));
    const figure=text("figure","","ink-figure"),caption=text("figcaption",""),frame=text("div","","ink-dial");
    const next=text("button","›"),previous=text("button","‹"),motion=text("button","暫停");
    previous.setAttribute("aria-label","上一式");next.setAttribute("aria-label","下一式");
    let current=0,playing=!matchMedia("(prefers-reduced-motion: reduce)").matches,stamp=0;
    const keys=rows.map((row,i)=>{
      const choose=text("button",row.textContent);
      choose.type="button";choose.onclick=()=>select(i);
      row.replaceChildren(choose);return choose;
    });
    const legend=text("span","");legend.setAttribute("aria-live","polite");
    caption.append(previous,legend,next);figure.append(frame,caption,motion);
    leaf.classList.add("illustrated");leaf.prepend(figure);
    function select(i){
      current=(i+rows.length)%rows.length;
      const [name,animated]=plate[current], token=++stamp;
      keys.forEach((b,index)=>b.setAttribute("aria-pressed",String(current===index)));
      previous.hidden=next.hidden=rows.length===1;
      motion.hidden=!animated;
      motion.textContent=playing?"暫停動作":"播放動作";
      legend.textContent=(animated?"動作":"圖解")+" "+(current+1)+" / "+rows.length;
      const im=new Image();im.alt=rows[current].textContent;im.decoding="async";
      im.onload=()=>{
        if(stamp!==token)return;
        if(playing||!animated){frame.replaceChildren(im);return;}
        const still=document.createElement("canvas");still.width=im.width;still.height=im.height;
        still.setAttribute("role","img");still.setAttribute("aria-label",im.alt);
        still.getContext("2d").drawImage(im,0,0);frame.replaceChildren(still);
      };
      im.onerror=()=>{if(stamp===token)frame.textContent="圖解未載入";};
      im.src="assets/tales/0.1.2/scrolls/"+name+".gif";
    }
    next.onclick=()=>select(current+1);previous.onclick=()=>select(current-1);
    motion.onclick=()=>{playing=!playing;select(current);};
    select(0);
  }
  const rangeNames = {
    spring:"春",summer:"夏",autumn:"秋",winter:"冬",day:"日間",night:"夜間",dusk:"黃昏至夜裡",
    FARM:"田園牧場",WOODS:"山林",CEDAR:"杉木林",SNOW:"雪坡",BAMBOO:"竹林",HIGH:"山道",
    BANK:"溪岸",FLOWERS:"花田",POOL:"靜水",STREAM:"清流",SILT:"淺泥灘",ESTUARY:"河口",
    SHORE:"近岸",REEF:"岩礁",OPEN:"外海",DEEP:"深海",COOL:"寒海"
  };
  const guideName = row => GmsLang.en && row.name_en || row.name;
  function guideLink(target){
    const {entities,food}=GmsGuide;
    const page=food.get(target.id)===target?"food":entities.get(target.id)===target?"entities":"items";
    const name=escape(GmsLang.en ? target.name_en || GmsLang.tr(target.name) : target.name);
    const image=target.icon ? '<img width="48" height="48" loading="lazy" src="'+escape(target.icon)+'" alt="">' : "";
    return '<a class="guide-link" href="'+pathFor(page,target.id)+'" aria-label="'+name+'">'+image+'<span>'+name+'</span></a>';
  }
  function guideDetails(record,page){
    if(!window.GmsGuide || (page!=="entities" && page!=="items"))return "";
    const guide=window.GmsGuide;
    const entity=page==="entities";
    const source=(entity?guide.entities:guide.objects).get(record.id);
    const book=entity && guide.wild[record.id];
    const motion=entity && guide.motion(record.id);
    const html=[];
    if(motion && !record.media){
      html.push('<figure class="detail-media guide-motion"><img loading="lazy" src="'+escape(motion)+'" alt="'+escape(guideName(record))+'"></figure>');
    }
    if(book){
      const [season,time,...places]=book.range;
      const labels=[rangeNames[season]||"四季",rangeNames[time]||"晝夜",...places.map(k=>rangeNames[k])];
      html.push('<p class="guide-range">'+labels.map(s=>'<span>'+escape(s)+'</span>').join(" · ")+'</p>');
      if(Object.keys(book.alts).length){
        const base=book.icon.slice(0,book.icon.lastIndexOf("/cards/"));
        html.push('<div class="guide-row guide-variants"><strong>變體</strong>'+Object.entries(book.alts).map(([key,label])=>
          '<a class="guide-link" href="'+base+'/moves/'+key+'.gif" aria-label="'+escape(label)+'"><img src="'+base+'/cards/'+key+'.png" alt="" loading="lazy"><span>'+escape(label)+'</span></a>').join("")+'</div>');
      }
    }
    for(const [label,targets] of guide.rows.get(source)||[]){
      const icons=Array.from(targets,guideLink);
      html.push('<div class="guide-row"><strong>'+escape(label)+'</strong>'+icons.slice(0,8).join(""));
      if(icons.length>8)html.push('<details><summary aria-label="展開其餘圖示">＋</summary>'+icons.slice(8).join("")+'</details>');
      html.push('</div>');
    }
    return html.join("");
  }

  function details(record,page){
    const out=[];
    out.push(guideDetails(record,page));
    if (page === "entities") {
      const guest = new Map(Object.entries({"npc_6_musashibo": "hosh2", "npc_2_chiyo": "hkom3", "npc_8_tanukichi": "hmeal2", "npc_3_ginji": "giftgj2", "aoandon": "aoandon-booknori", "yuki_onna": "yuki_onna-ice", "zashiki_warashi": "zashiki_warashi-sekihan", "kappa_sumotori": "kappa_sumotori-maki", "fox_witch": "fox_witch-inari", "shuten_doji": "shuten_doji-sake"})).get(record.id);
      if (window.GmsGuideWild?.[record.id]) out.push('<a class="mc-btn" href="wildlife.html#'+escape(record.id)+'">'+GmsLang.L("看生態演示","Watch wildlife")+'</a>');
      if (guest) out.push('<a class="mc-btn" href="residents.html#'+guest+'">'+GmsLang.L("看居民食堂","Watch town dining")+'</a>');
    }
    if(page==="recipes" && record.status==="0.1.3" && record.desc && !/^產出 /.test(record.desc))
      out.push('<p class="detail-description">'+escape(record.desc)+'</p>');
    if(record.desc&&page!=="scrolls"&&page!=="recipes")out.push('<p class="detail-description">'+escape(record.desc)+'</p>');
    if(record.scrollId)out.push('<a class="mc-btn" href="'+pathFor("scrolls",record.scrollId)+'">翻閱相關古卷</a>');
    if(page==="scrolls"){
      const copy=(r)=>'<div class="leaf"><h3>'+escape(r.name)+'</h3><p>'+escape(r.desc)+'</p><blockquote>'+r.verse.map(escape).join("<br>")+'</blockquote>'+
        '<ol>'+r.lines.map(l=>'<li>'+escape(l.text)+'</li>').join("")+'</ol>'+list(r.margin)+(r.lost?'<p class="trace">'+escape(r.lost)+'</p>':'')+'</div>';
      out.push('<p class="catalog-muted">'+(record.listed?'第 '+record.chapter+' 卷 · 卷內第 '+record.folio+' 篇':'舊物附錄 · 未收錄於遊戲卷目')+'</p>'+copy(GmsLang.en&&record.en||record));
      if(record.en&&!GmsLang.en)out.push('<details class="detail-section"><summary lang="en">English · '+escape(record.en.name)+'</summary><div lang="en">'+copy(record.en)+'</div></details>');
      const peers=data.catalog.scrolls.filter(r=>r.listed===record.listed), n=peers.findIndex(r=>r.id===record.id);
      const go=(t,label)=>t?'<a class="mc-btn" href="'+pathFor("scrolls",t.id)+'">'+label+' '+escape(t.name)+'</a>':'';
      out.push('<nav class="guide-links">'+go(peers[n-1],'‹')+go(peers[n+1],'›')+'</nav>');
      for(const key of ['weapons','equipment','symbionts']){
        const a=data.catalog[key].filter(x=>x.scrollId===record.id);
        if(a.length)out.push(markup(links[key],a.map(t=>'<a class="mc-btn" href="'+pathFor(key,t.id)+'">'+escape(t.name)+'</a>').join(" ")));
      }
    }
    if(page==="executions"){
      const f="assets/curseforge/0.1.2/"+record.file;
      out.push('<div class="duel-lead"><span>持有者</span><span>處決鏡頭</span></div><figure class="duel-frame" data-clip="'+escape(f)+'" data-alt="'+escape(record.name+'，'+record.actor+'。'+record.opponent)+'"></figure>'+
        '<nav class="guide-links"><button type="button" class="mc-btn" data-toggle-clip>播放動圖</button><a href="'+escape(f)+'">放大看</a></nav>'+
        '<p class="catalog-muted">左側為持有者的第一人稱視角，右側顯示雙方站位。</p>');
      out.push(info([["持有者",record.actor],["受招者",record.opponent],["接觸",record.hits+" 段"]]));
      out.push(markup("動作時間（秒）",table(["一般","強敵","頭目"],[record.seconds.map(n=>n.toFixed(2))])));
      out.push('<nav class="guide-links"><a class="mc-btn" href="'+pathFor("weapons",record.id)+'">查看武器連段</a><a href="versions.html#field">旁觀者視角</a></nav>');
    }
    if(page==="weapons"&&data.catalog.executions.some(x=>x.id===record.id))
      out.push('<a class="mc-btn" href="'+pathFor("executions",record.id)+'">看這把武器的處決</a>');

    if(page==="world"&&record.enemyIds?.length){
      const matches=record.enemyIds.map(id=>data.catalog.entities.find(r=>r.id===id)).filter(Boolean);
      if(matches.length)out.push(markup("相關對手",matches.map(t=>'<a class="mc-btn" href="'+pathFor("entities",t.id)+'">'+escape(t.name)+'</a>').join(" ")));
    }
    if(page==="entities"){
      const places=data.catalog.world.filter(r=>r.enemyIds?.includes(record.id));
      if(places.length)out.push(markup("挑戰地點",places.map(t=>'<a class="mc-btn" href="'+pathFor("world",t.id)+'">'+escape(t.name)+'</a>').join(" ")));
    }
    // The original exploration link covers the previous season only.
    if(page==="world" && record.status==="0.1.3")record={...record,new:false};
    if(page==="world"&&record.new)out.push('<nav class="guide-links"><a href="versions-0.1.1-to-0.1.2.html#topic-adventure">六處新地點的探索路線</a></nav>');

    if(record.media&&page!=="vfx")out.push('<figure class="detail-media"><img src="'+escape(record.media)+'" alt="'+escape(record.name)+'展示"><figcaption>'+escape(record.name)+'</figcaption></figure>');
    if(page==="entities" && window.GmsGuide?.omitTips.has(record.id))record={...record,tips:[]};
    const tips=(record.tips||[]).filter(x=>x!==record.desc);
    if(tips.length)out.push(markup("旅途提示",list(tips)));
    if(page==="weapons"){
      out.push(markup("武器手感",info([["基礎傷害",record.baseDamage],["攻速變化",record.attackSpeed],["可選招式",record.combo?.length||0]])));
      if(record.normals?.length)out.push(markup("普攻順序",pills(record.normals.map(pretty))));
      if(record.skills)out.push(markup("技法",info(Object.entries(record.skills).map(([k,v])=>[({light:"短按右鍵",hold:"蓄力右鍵",sneak:"潛行技能"}[k]||k),pretty(v)]).concat([["終極技",pretty(record.ultimate)]]))));
      if(record.combo?.length&&GmsLang.en)out.push('<details class="detail-section"><summary>Moves · '+record.combo.length+'</summary><p class="catalog-muted">Hits and misses can lead to different moves.</p>'+table(["Move","Next"],record.combo.map(r=>[pretty(r.name),r.next.map(n=>GmsLang.tr(controls[n.input]||n.input)+(n.condition?" ("+when(n.condition)+")":"")+" → "+pretty(n.name)).join(" · ")||"Finish"])).replace('<th>','<th style="width:34%">')+'</details>');
      else if(record.combo?.length)out.push('<details class="detail-section"><summary>翻閱招式表 · '+record.combo.length+' 招</summary><p class="catalog-muted">命中與揮空可能接出不同招式。英文招式或代號附上繁中導讀名，原名保留在括號內。</p>'+table(["目前招式","動作","下一步"],record.combo.map(r=>[pretty(r.name)===r.name?r.name:pretty(r.name)+"（"+r.name+"）",r.design||"—",r.next.map(n=>(controls[n.input]||n.input)+(n.condition?"（"+when(n.condition)+"）":"")+" → "+pretty(n.name)).join("　")||"收勢"]))+'</details>');
      if(record.id==="egui_true_blade")out.push(markup("取得方式",'<a class="mc-btn" href="recipes.html#egui_true_blade">查看真刀配方</a>'));
    }
    if(page==="equipment"){
      out.push(markup("穿上之後",info([["部位／類型",record.slot],["護甲值",record.defense],["被動效果",record.passive],["操作",record.active]])));
      out.push(markup("關聯招式",pills(record.moves)));
      if(data.weapons.some(w=>w.id===record.id))out.push('<a class="mc-btn" href="'+pathFor("weapons",record.id)+'">查看戰鬥連段</a>');
    }
    if(page==="entities"){
      if(record.moves?.length)out.push('<details class="detail-section"><summary>看穿攻擊節奏</summary>'+table(["出招","命中節拍","振刀"],record.moves.map(m=>[m.name,m.beats,m.parry.map(t=>({perfect:"完美",normal:"一般"})[t]||t).join("、")||"—"]))+'</details>');
    }
    if(page==="world"){
      out.push(markup("探索與挑戰",info([["生態域",record.biomes?.join("、")],["喚醒方式",record.interaction],["首領",record.boss]])));
      if(record.stations?.length)out.push(markup("居民工作站",table(["角色","工作設施","時段"],record.stations.map(s=>[s.role,s.block,s.when]))));
    }
    if(page==="recipes"){
      out.push(info([["一次製作",record.qty+" 件"],["所需時間",record.time?record.time/20+" 秒":null]]));
    }
    if(page==="advancements"){
      const parent=data.catalog.advancements.find(a=>("godsmadseason:"+a.id)===record.parent);
      const after=data.catalog.advancements.filter(a=>a.parent==="godsmadseason:"+record.id);
      const jump=r=>'<a href="'+pathFor("advancements",r.id)+'">'+escape(r.name)+'</a>';
      if(parent)out.push(markup("前一段旅程",jump(parent)));
      if(after.length)out.push(markup("接著去看看",after.map(jump).join("　")));
    }
    if(page==="items"){
      const recipes=data.catalog.recipes.filter(r=>r.resultId==="godsmadseason:"+record.id);
      if(recipes.length)out.push(markup("相關配方",recipes.map(r=>'<a class="mc-btn" href="'+pathFor("recipes",r.id)+'">'+escape(r.category)+'</a>').join(" ")));
      if(data.weapons.some(w=>w.id===record.id))out.push('<a class="mc-btn" href="'+pathFor("weapons",record.id)+'">查看連段</a>');
    }
    if(page==="symbionts"){
      out.push(markup("相容宿主",table(["武器／神器","宿主共生槽上限"],record.hosts.map(h=>[h.name,h.sockets??"—"]))));
      out.push(markup("寄生與培養",'<p>'+(record.fixed?'這是固有部件，無須另裝。':'主手持相容宿主、副手放入共生體，蹲下按右鍵嘗試寄入。')+'</p>'+record.hosts.filter(h=>data.weapons.some(w=>w.id===h.id)||data.equipment.some(w=>w.id===h.id)).map(h=>'<a class="mc-btn" href="'+pathFor(data.weapons.some(w=>w.id===h.id)?"weapons":"equipment",h.id)+'">'+escape(h.name)+'</a>').join(" ")));
      if(record.edible)out.push(markup("食用與烹調",info([["烤製品",record.cooked]])));
    }
    if(page==="vfx")out.push('<figure class="detail-vfx"><img src="'+escape(record.media)+'" alt="'+escape(record.name)+'"></figure>');
    const infoRows=[["代號",record.id]];
    if(record.command)infoRows.push(["尋路指令",record.command]);
    if(record.egg)infoRows.push(["生怪蛋","godsmadseason:"+record.egg]);
    if(page==="recipes")infoRows.push(["產物",record.resultId]);
    if(page==="advancements")infoRows.push(["觸發條件",record.triggers?.join("、")]);
    if(page==="symbionts"&&record.edible)infoRows.push(["生食效果",record.rawEffect],["烤製效果",record.cookedEffect]);
    out.push('<details class="technical"><summary>更多資訊</summary>'+info(infoRows)+'</details>');
    return out.join("");
  }
  function catalog() {
    const page=document.body.dataset.catalog;
    if(!page)return;
    const selector=$("catalog-category"),query=$("catalog-query"),grid=$("catalog-list"),panel=$("catalog-detail");
    if(!grid||!panel)return;
    const isGlobal=page==="search";
    const all=(isGlobal ? Object.entries(data.catalog).flatMap(([p,rows])=>rows.map(row=>({...row,folio:row.page,page:p,searchCategory:links[p]}))) : (data.catalog[page]||[]).map(row=>({...row,folio:row.page,page}))).map(row=>({...row,searchText:searchValue(row)}));
    const categoryOf = r => isGlobal ? r.searchCategory : r.category;
    const size=page==="vfx"||page==="executions"?12:page==="scrolls"?10:24;
    const split=grid.closest(".catalog-split"), narrow=matchMedia("(max-width: 740px)");
    const first={entities:"aoandon_boss",world:"japan/flower_street",items:"kaidan_codex",weapons:"avici",executions:"avici",advancements:"japan/flower_street"}[page];
    if(first){
      const i=all.findIndex(r=>r.id===first);
      if(i>0)all.unshift(...all.splice(i,1));
    }
    function reading(on){
      split.classList.toggle("reading",on);
      if(narrow.matches)requestAnimationFrame(()=>{
        const row=grid.querySelector(".selected");
        if(!on&&row&&row.offsetTop>innerHeight*.6)row.scrollIntoView({block:"center"});
        else split.scrollIntoView({block:"start"});
      });
    }
    let active="",offset=0,filtered=[];
    const requested = new URLSearchParams(location.search).get("q");
    query.value=requested||"";
    const opts=[...new Set(all.map(categoryOf))].filter(Boolean).sort((a,b)=>a.localeCompare(b,"zh-Hant"));
    if(page==="items" && window.GmsGuide){
      const meals=text("a","料理都收在食事篇","guide-food");
      meals.href="food.html";
      selector.closest("label").append(meals);
    }
    for(const group of opts){const option=text("option",group);option.value=group;selector.append(option);}
    let requestedHash="";
    try{requestedHash=decodeURIComponent(location.hash.slice(1));}catch{}
    if(page==="entities" && requestedHash==="phenomenon"){
      location.replace("world.html?category="+encodeURIComponent("世界天象"));return;
    }
    const legacyCategory=page==="entities" ? ({boss:"首領與強敵",gaki:"腐化與餓鬼"}[requestedHash]) : undefined;
    const requestedCategory=new URLSearchParams(location.search).get("category")||legacyCategory;
    if(requestedCategory&&opts.includes(requestedCategory))selector.value=requestedCategory;
    if(page==="entities"&&requestedHash==="pollen")query.value="pollen_";
    function stateKey(r){return r.page+"/"+r.id;}
    function show(record,updateHash,explicit=updateHash){
      if(!record){document.querySelector(".atlas-head .altar")?.remove();split.classList.remove("reading");panel.innerHTML='<div class="detail-empty">可以用武器名、地名，或古卷中的一句詩再找一次。</div>';return;}
      active=stateKey(record);
      panel.innerHTML='<div class="detail-heading">'+icon(record)+'<div><p class="catalog-muted">'+escape(categoryOf(record))+'</p><h2>'+escape(guideName(record))+'</h2></div></div>'+
        '<button type="button" class="mc-btn catalog-back" id="catalog-back">返回條目列表</button>'+
        '<div class="detail-badges">'+(record.new?'<span class="tag tag-jade">本季新增</span>':record.status==="保留舊版相容"?'<span class="tag tag-gold">舊版相容</span>':'')+'</div>'+
        (isGlobal?'<a class="mc-btn" href="'+pathFor(record.page,record.id)+'">前往 '+escape(links[record.page])+'</a>':'')+details(record,record.page);
      for(const more of panel.querySelectorAll(".guide-row details")){
        more.addEventListener("toggle",()=>{
          more.querySelector("summary").setAttribute("aria-label",more.open?"收起圖示":"展開其餘圖示");
        });
      }
      for(const variant of panel.querySelectorAll(".guide-variants a")){
        variant.addEventListener("click",event=>{
          if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
          const image=panel.querySelector(".guide-motion img");
          if(!image)return;
          event.preventDefault();
          const active=variant.getAttribute("aria-current")==="true";
          for(const link of panel.querySelectorAll(".guide-variants a"))link.removeAttribute("aria-current");
          if(!active)variant.setAttribute("aria-current","true");
          image.src=active ? GmsGuide.motion(record.id) : variant.href;
          image.alt=active ? guideName(record) : variant.getAttribute("aria-label");
        });
      }
      bindClip(panel);
      if(record.page==="scrolls")bindPlate(panel,record);
      window.GmsJourney?.detail(panel,record,record.page,controls);
      GmsAtlas.decorate(panel,record.page,record,explicit);
      if(explicit){
        reading(true);
        const header=panel.querySelector(".detail-heading");
        header.tabIndex=-1;
        if(updateHash)header.focus({preventScroll:true});
        if(!narrow.matches&&panel.getBoundingClientRect().top<0)panel.scrollIntoView({block:"start"});
      }
      grid.querySelectorAll("[data-record]").forEach(btn=>{
        const selected=btn.dataset.record===active;
        btn.classList.toggle("selected",selected);btn.setAttribute("aria-pressed",String(selected));
      });
      $('catalog-back').onclick=()=>{
        reading(false);grid.querySelector(".selected")?.focus({preventScroll:true});
        if(!isGlobal)try{history.replaceState(null,"",location.pathname+location.search)}catch{}
      };
      if(updateHash&&!isGlobal){try{history.replaceState(null,"","#"+encodeURIComponent(record.id));}catch{}}
    }
    function render(explicit=false){
      const pageCount=Math.max(1,Math.ceil(filtered.length/size));offset=Math.max(0,Math.min(offset,pageCount-1));
      const set=filtered.slice(offset*size,offset*size+size);
      grid.replaceChildren();
      for(const record of set){
        const button=text("button","","catalog-row mc-recess"+(active===stateKey(record)?" selected":""));
        button.type="button";button.dataset.record=stateKey(record);
        const slip=record.page==="scrolls"
          ? '<span aria-hidden="true" class="folio-seal">'+(record.listed?'卷'+('〇一二三四五六七八九'[record.chapter]||escape(record.chapter)):'附錄')+'</span>'
          :icon(record);
        button.innerHTML=(record.page==="vfx"?'<img class="vfx-preview" loading="lazy" src="'+escape(record.media)+'" alt="">':slip)+
          '<div class="catalog-row-copy"><strong>'+escape(guideName(record))+'</strong><span>'+escape(categoryOf(record))+'</span></div>'+(record.new?'<span class="catalog-new" aria-label="新條目">新</span>':'');
        button.addEventListener("click",()=>show(record,true));
        grid.append(button);
      }
      if(!set.length)grid.append(text("p","沒找到這一筆。試試只留兩個字，或把分類換回「全部分類」。","detail-empty"));
      const count=filtered.length+" 項 · 第 "+(offset+1)+" / "+pageCount+" 頁";
      $("catalog-count").textContent=count;
      if($("catalog-count-bottom"))$("catalog-count-bottom").textContent=count;
      $("catalog-prev").disabled=offset===0;$("catalog-next").disabled=offset>=pageCount-1;
      if($("catalog-prev-bottom"))$("catalog-prev-bottom").disabled=offset===0;
      if($("catalog-next-bottom"))$("catalog-next-bottom").disabled=offset>=pageCount-1;
      const selected=set.find(r=>stateKey(r)===active)||set[0];show(selected,false,explicit);
      grid.scrollTop=0;
      const current=grid.querySelector(".selected");
      if(current&&grid.scrollHeight>grid.clientHeight)grid.scrollTop=Math.max(0,current.offsetTop-grid.offsetTop-50);
    }
    function refresh(){
      split.classList.remove("reading");
      const q=query.value.trim().toLowerCase(),group=selector.value,terms=q.split(/\s+/);
      filtered=all.filter(r=>(group==="all"||categoryOf(r)===group)&&terms.every(term=>r.searchText.includes(term)));
      if(q)filtered.sort((a,b)=>Number(!a.name.toLowerCase().includes(q))-Number(!b.name.toLowerCase().includes(q)));
      active="";render();
    }
    $("catalog-prev").onclick=()=>{offset--;render();};
    $("catalog-next").onclick=()=>{offset++;render();};
    if($("catalog-prev-bottom"))$("catalog-prev-bottom").onclick=()=>{offset--;render();grid.scrollIntoView({behavior:"smooth",block:"start"});};
    if($("catalog-next-bottom"))$("catalog-next-bottom").onclick=()=>{offset++;render();grid.scrollIntoView({behavior:"smooth",block:"start"});};
    query.oninput=selector.onchange=()=>{
      offset=0;refresh();
      const url=new URL(location.href);url.hash="";
      for(const [k,v] of [["q",query.value.trim()],["category",selector.value==="all"?"":selector.value]]){
        if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
      }
      try{history.replaceState(null,"",url)}catch{}
    };
    if(requestedHash){
      const match=all.find(r=>r.id===requestedHash);
      if(match){
        query.value="";selector.value="all";active=stateKey(match);filtered=all;offset=Math.floor(all.indexOf(match)/size);render(true);

      }else refresh();
    } else refresh();
    window.addEventListener("hashchange",()=>{
      let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
      const match=all.find(r=>r.id===id);
      if(match){query.value="";selector.value="all";filtered=all;active=stateKey(match);offset=Math.floor(all.indexOf(match)/size);render(true);}
    });
  }
  function versions(){
    const el=$("version-changes");if(!el)return;
    const frozen=$('version-data');
    const d=frozen?JSON.parse(frozen.textContent):data.diff;
    const [prior,current]=Object.keys(d).filter(k=>/^0\.\d+\.\d+$/.test(k)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
    const counts=d.counts.map(r=>[r.name,r.old,r.new,(r.new-r.old>0?"+":"")+(r.new-r.old)]);
    counts.unshift(["JAR 檔案大小",Math.round(d[prior].bytes/1e5)/10+" MB",Math.round(d[current].bytes/1e5)/10+" MB",""],["武器招式設定檔",d.movesets.old,d.movesets.new,"+"+(d.movesets.new-d.movesets.old)]);
    if($("version-metrics"))$("version-metrics").innerHTML=table(["檔案項目",prior,current,"差異"],counts);
    const compare=(key,list0,headers,mapper) => {$(key).innerHTML=table(headers,list0.map(mapper))||"本版無變更。";};
    compare("version-structures",d.newWorld,["新增地點"],r=>[r.name]);
    if($("version-new-movesets"))compare("version-new-movesets",d.movesets.added,["新招式"],r=>[r.name]);
    compare("version-weapons",d.movesets.changes,["武器","變更項目","招式數 "+prior+" → "+current],r=>[r.name,r.fields.join("、"),r.oldNodes+" → "+r.newNodes]);
    compare("version-items",d.newItems,["物品與方塊","分類"],r=>[r.name,r.category]);
    compare("version-entities",d.newEntities,["角色與生靈","分類"],r=>[r.name,r.category]);
    if($("version-recipes"))compare("version-recipes",d.newRecipes||[],["新增配方","分類"],r=>[r.name,r.category]);
    if($("version-advancements"))compare("version-advancements",d.newAdvancements||[],["新增可見進度","分類"],r=>[r.name,r.category]);
    compare("version-renames",d.renamed,["原名稱","新名稱"],r=>[r.old,r.new]);
    if($("version-source"))$("version-source").textContent=current+" SHA-256 "+d[current].sha256+ "　·　"+prior+" SHA-256 "+d[prior].sha256;
    if($("version-summary"))$("version-summary").textContent="帶著古卷去找六處新地點。從同一招的兩個視角，看懂破勢、止水和最後一擊。";
  }
  function overview(){
    const list=$("catalog-overview");if(!list)return;
    const countLabel={executions:"雙人演武",scrolls:"古卷與附錄",weapons:"戰鬥流派",equipment:"服飾與裝備",entities:"神明與生靈",items:"物品與建材",symbionts:"符生",world:"地點與天象",recipes:"配方",advancements:"旅途進度",vfx:"招式光影"};
    for(const [page,rows]of Object.entries(data.catalog)){
      const a=text("a","","catalog-stat mc-panel");a.href=page+".html";
      const image=new Image();image.alt="";image.src=GmsAtlas.sections[page][1];
      a.append(image,text("span",countLabel[page]||links[page]),text("strong",String(rows.length)));
      list.append(a);
    }
    const all=text("a","","catalog-stat mc-panel");all.href="search.html";
    const glass=new Image();glass.alt="";glass.src=GmsAtlas.sections.search[1];
    all.append(glass,text("span","全站搜尋"),text("strong","›"));list.append(all);
  }
  document.addEventListener("DOMContentLoaded",()=>{catalog();versions();overview();});
})();
