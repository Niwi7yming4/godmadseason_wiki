(() => {
  "use strict";

  const { L } = window.GmsLang;

  const SHOWS = [
    {
      group: "輝夜",
      group_en: "Kaguya",
      id: "kaguya_unfurl",
      title: "從竹節裡走出來",
      title_en: "Out of the bamboo",
      note: "竹節張開，袖子先出來，人才站直。",
      note_en: "The stalk opens, sleeves first, then she stands.",
      link: "entities.html",
      gif: "assets/curseforge/0.1.3/theater/shows/kaguya_unfurl.gif",
      w: 640,
      h: 400
    },
    {
      group: "輝夜",
      group_en: "Kaguya",
      id: "kaguya_moon",
      title: "望月",
      title_en: "Looking at the moon",
      note: "對決之外，她會停下來看月亮。",
      note_en: "Between duels she stops for the moon.",
      link: "entities.html",
      gif: "assets/curseforge/0.1.3/theater/shows/kaguya_moon.gif",
      w: 640,
      h: 400
    },
    {
      group: "輝夜",
      group_en: "Kaguya",
      id: "kaguya_sweep",
      title: "金竹掃",
      title_en: "The golden bamboo",
      note: "金竹槍跟著腰轉，袖子慢半拍才落下。",
      note_en: "The spear turns with her waist; the sleeves land half a beat later.",
      link: "entities.html",
      gif: "assets/curseforge/0.1.3/theater/shows/kaguya_sweep.gif",
      w: 640,
      h: 400
    },
    {
      group: "紅葉鬼女",
      group_en: "Kijo Momiji",
      id: "momiji_arc",
      title: "高揭斬",
      title_en: "The high cut",
      note: "舉刀、換腳、落刀，腳步帶著刀走。",
      note_en: "Raise, change feet, cut. The feet carry the blade.",
      link: "entities.html#kijo_momiji_boss",
      gif: "assets/curseforge/0.1.3/theater/shows/momiji_arc.gif",
      w: 640,
      h: 400
    },
    {
      group: "紅葉鬼女",
      group_en: "Kijo Momiji",
      id: "momiji_hidden",
      title: "袖中藏刀",
      title_en: "Hidden behind the sleeve",
      note: "左袖遮住刀身，看肩膀才知道刀從哪邊來。",
      note_en: "The left sleeve hides the blade. Watch the shoulder.",
      link: "entities.html#kijo_momiji_boss",
      gif: "assets/curseforge/0.1.3/theater/shows/momiji_hidden.gif",
      w: 640,
      h: 400
    },
    {
      group: "紅葉鬼女",
      group_en: "Kijo Momiji",
      id: "momiji_oni",
      title: "鬼化",
      title_en: "The oni form",
      note: "第二型態，刀從右臂長出來，背後的楓葉靈手跟著動。",
      note_en: "Second form: the blade grows from her arm and the maple spirit hand follows.",
      link: "entities.html#kijo_momiji_boss",
      gif: "assets/curseforge/0.1.3/theater/shows/momiji_oni.gif",
      w: 640,
      h: 400
    },
    {
      group: "盲眼木魚僧",
      group_en: "The Blind Monk",
      id: "monk_three",
      title: "三連敲",
      title_en: "Three strokes",
      note: "聽聲辨位，三下敲在三個方向。",
      note_en: "He listens, then strikes three ways.",
      link: "entities.html",
      gif: "assets/curseforge/0.1.3/theater/shows/monk_three.gif",
      w: 640,
      h: 400
    },
    {
      group: "獨眼鐵匠",
      group_en: "The One-Eyed Smith",
      id: "smith_work",
      title: "肩上的砂輪",
      title_en: "A grindstone on the shoulder",
      note: "活塞、齒輪與砂輪連成一支，磨刀時整個人壓上去。",
      note_en: "Piston, gears and stone in one tool. He leans his weight in to grind.",
      link: "entities.html",
      gif: "assets/curseforge/0.1.3/theater/shows/smith_work.gif",
      w: 640,
      h: 400
    },
    {"group": "人物演出", "group_en": "Characters", "id": "yuki_onna", "title": "冰雪與幽魂・雪女・雪澄", "title_en": "Yuki Onna", "note": "暴雪迴旋", "note_en": "Blizzard turn", "link": "entities.html#yuki_onna", "gif": "assets/curseforge/0.1.3/theater/shows/yuki_onna.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "yukino", "title": "神代・雪乃", "title_en": "Kamishiro Yukino", "note": "五式連斬", "note_en": "Five forms", "link": "entities.html#kamishiro_yukino", "gif": "assets/curseforge/0.1.3/theater/shows/yukino.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "inugami", "title": "犬神", "title_en": "Inugami", "note": "三連斬", "note_en": "Triple slash", "link": "entities.html#inugami", "gif": "assets/curseforge/0.1.3/theater/shows/inugami.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "oshizu", "title": "時鐘人柱・お靜", "title_en": "Oshizu, Pillar of the Hour Bell", "note": "羽掃", "note_en": "Feather sweep", "link": "entities.html#oshizu", "gif": "assets/curseforge/0.1.3/theater/shows/oshizu.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "kugutsushi", "title": "傀儡師", "title_en": "Kugutsushi", "note": "交錯牽線", "note_en": "Crossed strings", "link": "entities.html#kugutsushi", "gif": "assets/curseforge/0.1.3/theater/shows/kugutsushi.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "samurai_puppet", "title": "武士木偶", "title_en": "Samurai Puppet", "note": "雙刀", "note_en": "Twin blades", "link": "entities.html#samurai_puppet", "gif": "assets/curseforge/0.1.3/theater/shows/samurai_puppet.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "reaper", "title": "憂鬱的社畜・黑色死神", "title_en": "Office Reaper", "note": "整理領帶", "note_en": "Straightening his tie", "link": "entities.html#office_reaper", "gif": "assets/curseforge/0.1.3/theater/shows/reaper.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "ginji", "title": "銀次", "title_en": "Ginji", "note": "醉斬", "note_en": "Drunken cut", "link": "entities.html#npc_3_ginji", "gif": "assets/curseforge/0.1.3/theater/shows/ginji.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "kagura", "title": "神樂", "title_en": "Kagura", "note": "旋身橫掃", "note_en": "Spinning sweep", "link": "entities.html#npc_4_kagura", "gif": "assets/curseforge/0.1.3/theater/shows/kagura.gif", "w": 640, "h": 400},
    {"group": "人物演出", "group_en": "Characters", "id": "duck", "title": "拳鬥肌肉鴨", "title_en": "Buff Duck", "note": "三連拳", "note_en": "Three punches", "link": "entities.html#buff_duck_brawler", "gif": "assets/curseforge/0.1.3/theater/shows/duck.gif", "w": 640, "h": 400},
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "phanes_cosmic_egg",
      title: "封光宇宙蛋",
      title_en: "Veiled Cosmic Egg",
      note: "蛋殼展開，托出光核。",
      note_en: "",
      link: "summon.html#phanes_cosmic_egg",
      gif: "assets/curseforge/0.1.3/theater/tokens/phanes.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "aoandon_token",
      title: "百物語青燈",
      title_en: "Lantern of a Hundred Tales",
      note: "提起銅環，燈身一節節撐開。",
      note_en: "",
      link: "summon.html#aoandon_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/aoandon.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "taro_maru_token",
      title: "三三七應援哨",
      title_en: "Rally Whistle",
      note: "吹哨，爪印旁的繫帶跟著擺。",
      note_en: "",
      link: "summon.html#taro_maru_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/taro_maru.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "jorogumo_token",
      title: "緋蛛小傘",
      title_en: "Scarlet Spider Parasol",
      note: "轉開小傘，蛛飾垂落。",
      note_en: "",
      link: "summon.html#jorogumo_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/jorogumo.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "yuki_onna_token",
      title: "初雪風鈴",
      title_en: "First Snow Chime",
      note: "搖鈴，梅花短冊回擺。",
      note_en: "",
      link: "summon.html#yuki_onna_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/yuki_onna.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "momiji_token",
      title: "紅葉火扇",
      title_en: "Maplefire Fan",
      note: "抖開摺扇，楓葉在扇面連成一幅。",
      note_en: "",
      link: "summon.html#momiji_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/momiji.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "kugutsushi_token",
      title: "牽絲木偶",
      title_en: "Stringbound Warrior",
      note: "提線，木偶舞刀。",
      note_en: "",
      link: "summon.html#kugutsushi_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/kugutsushi.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "yukino_token",
      title: "雪乃的試合狀",
      title_en: "Yukino’s Letter of Challenge",
      note: "拉開卷軸，露出雪字。",
      note_en: "",
      link: "summon.html#yukino_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/yukino.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "reaper_token",
      title: "催命公章",
      title_en: "Final Notice Stamp",
      note: "抬印落章，印繩跟著落下。",
      note_en: "",
      link: "summon.html#reaper_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/reaper.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "orpheus_token",
      title: "冥河斷弦琴",
      title_en: "Broken Lyre of the Styx",
      note: "撥過金弦，斷弦一根根接上。",
      note_en: "",
      link: "summon.html#orpheus_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/orpheus.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "inugami_token",
      title: "犬神骨笛",
      title_en: "Houndbone Flute",
      note: "舉笛吹奏。",
      note_en: "",
      link: "summon.html#inugami_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/inugami.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "kyuubi_token",
      title: "九尾狐面",
      title_en: "Nine-Tailed Fox Mask",
      note: "舉起狐面，九尾展開。",
      note_en: "",
      link: "summon.html#kyuubi_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/kyuubi.gif",
      w: 702,
      h: 252
    },
    {
      group: "召喚信物",
      group_en: "Summoning tokens",
      id: "hachiman_yoroi_token",
      title: "八幡陣兜",
      title_en: "Hachiman’s War Helm",
      note: "捧起陣兜，鍬形立起。",
      note_en: "",
      link: "summon.html#hachiman_yoroi_token",
      gif: "assets/curseforge/0.1.3/theater/tokens/hachiman_yoroi.gif",
      w: 702,
      h: 252
    }
  ];

  const TOKEN_NOTES_EN = {
    phanes_cosmic_egg: "The shell opens to lift the core of light.",
    aoandon_token: "Lift the brass ring and the lantern unfolds section by section.",
    taro_maru_token: "Blow the whistle; the cord beside the paw print sways.",
    jorogumo_token: "Twirl the small parasol open and the spider ornaments drop.",
    yuki_onna_token: "Ring the chime and the plum-blossom strip swings back.",
    momiji_token: "Snap the folding fan open; maple leaves join across its face.",
    kugutsushi_token: "Pull the strings and the puppet dances with its blade.",
    yukino_token: "Unroll the scroll to reveal the mark for snow.",
    reaper_token: "Raise and press the seal; its cord drops after it.",
    orpheus_token: "Pluck the golden strings; the broken ones mend one by one.",
    inugami_token: "Raise the flute and play.",
    kyuubi_token: "Lift the fox mask and nine tails fan out.",
    hachiman_yoroi_token: "Raise the war helm and its horns stand upright."
  };

  const SMALL_GESTURES = [
    {
      code: "01",
      title: "蹲下讓庭貓聞手",
      title_en: "Crouch so a yard cat can sniff",
      body: "下雨去船塢找木桶，冬天看看洗衣熱桶旁。先蹲下，空手讓庭貓聞，熟了可以看牠洗臉、跳過小碟回到腳邊。老宅月夜可以多看一眼尾巴。",
      body_en: "Look beside dock barrels in the rain, or near warm laundry tubs in winter. Crouch empty-handed so the cat can sniff first; once familiar, it washes its face and hops back to your feet. On moonlit nights at an old house, watch its tail."
    },
    {
      code: "02",
      title: "雨天布會重新淋濕",
      title_en: "Cloth wets again in the rain",
      body: "在井邊汲水、搓洗、擰乾，再掛上竹竿。雨天布會重新淋濕，可搬到爐邊。洗舊衣時，也可能露出家紋或衣縫裡的紙片。",
      body_en: "Draw water at a well, scrub, wring, and hang cloth on a bamboo pole. In rain, hanging cloth wets again and can be moved beside a hearth. Washing old clothes may also uncover a family crest or a slip of paper in the seam."
    },
    {
      code: "03",
      title: "端碗看得到湯面",
      title_en: "Broth shows inside the bowl",
      body: "在三城備好食材動手做飯，端起碗時低頭看得到湯面。吃到一半停下來，還看得出已經夾走了哪一口。",
      body_en: "Cook a dish in the three towns and lift the bowl to see the broth inside. Pause halfway through a meal, and you can tell which bite was already taken."
    }
  ];

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  const stage = document.getElementById("showStage");
  if (!stage) return;

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isPlaying = !reducedQuery.matches;
  let activeIdx = 0;
  let loadToken = 0;
  let currentImg = null;

  const initialHash = decodeURIComponent(location.hash.replace(/^#/, ""));
  const foundInitial = SHOWS.findIndex((s) => s.id === initialHash);
  if (foundInitial >= 0) activeIdx = foundInitial;

  // 頁首（供 atlas.js decorate 繪製像素標題與背景）
  const header = el("section", "catalog-header mc-panel-gold sh-head");
  const versionLine = el("p", "sh-version", L("0.1.3 · 生活與竹取", "0.1.3 · Life & Taketori"));
  const h1 = el("h1", "", L("動畫演出", "Animations · Watch them move"));
  const lead = el(
    "p",
    "",
    L(
      "從竹取、鬼女到袖間信物，挑一段站定細看。動作裡藏著起手與破綻。",
      "Pick a piece from Taketori, the oni, or the sleeve tokens and watch how each motion begins and lands."
    )
  );
  header.append(versionLine, h1, lead);
  const more = el("nav", "guide-links");
  for (const [url, zh, english] of [
    ["food-effects.html", "料理特效篇", "Food Effects"],
    ["residents.html", "居民食堂", "Town Dining"],
    ["wildlife.html", "山海生態", "Wildlife"]
  ]) {
    const a = el("a", "mc-btn", L(zh, english));
    a.href = url;
    more.append(a);
  }
  header.append(more);

  // 主區：戲台 + 戲單
  const theatre = el("section", "sh-theatre");
  theatre.setAttribute("aria-label", L("戲台與戲單", "Stage and programme"));

  // 1. 戲台
  const stageCard = el("div", "sh-stage-card mc-panel-gold");
  const screenWrap = el("div", "sh-screen-wrap");
  const screen = el("div", "sh-screen");
  const stateBadge = el("span", "sh-state-badge");
  screenWrap.append(screen, stateBadge);

  const controls = el("div", "sh-controls");
  const playBtn = el("button", "mc-btn sh-play-btn");
  playBtn.type = "button";

  const stepGroup = el("div", "sh-step-group");
  const prevBtn = el("button", "mc-btn", L("‹ 上一段", "‹ Prev"));
  prevBtn.type = "button";
  const nextBtn = el("button", "mc-btn", L("下一段 ›", "Next ›"));
  nextBtn.type = "button";
  stepGroup.append(prevBtn, nextBtn);

  const counter = el("span", "sh-counter");
  controls.append(playBtn, stepGroup, counter);

  const caption = el("div", "sh-caption");
  const captionMeta = el("div", "sh-caption-meta");
  const groupTag = el("span", "sh-group-tag");
  captionMeta.append(groupTag);
  const captionTitle = el("h2", "sh-caption-title");
  const captionNote = el("p", "sh-caption-note");
  const captionActions = el("div", "sh-caption-actions");
  const codexLink = el("a", "mc-btn sh-codex-link", L("翻到圖鑑", "Open entry"));
  captionActions.append(codexLink);
  caption.append(captionMeta, captionTitle, captionNote, captionActions);

  stageCard.append(screenWrap, controls, caption);

  // 2. 戲單
  const playlistPanel = el("aside", "sh-playlist-panel mc-panel");
  playlistPanel.setAttribute("aria-label", L("演出戲單", "Programme"));
  const playlistHead = el("div", "sh-playlist-head");
  const playlistTitle = el("h2", "", L("戲單", "Programme"));
  const playlistHint = el("span", "sh-playlist-hint", L("方向鍵上下切換", "Up / Down to switch"));
  playlistHead.append(playlistTitle, playlistHint);

  const playlist = el("nav", "sh-playlist");
  playlist.setAttribute("aria-label", L("動作目錄", "Animation list"));

  const itemButtons = [];
  const groupsOrder = [];
  const byGroup = new Map();
  SHOWS.forEach((item, idx) => {
    if (!byGroup.has(item.group)) {
      byGroup.set(item.group, []);
      groupsOrder.push(item.group);
    }
    byGroup.get(item.group).push({ item, idx });
  });

  groupsOrder.forEach((groupName) => {
    const entries = byGroup.get(groupName);
    const groupBox = el("section", "sh-group");
    const gTitle = el("h3", "sh-group-title", L(entries[0].item.group, entries[0].item.group_en));
    const ul = el("ul", "sh-item-list");
    entries.forEach(({ item, idx }) => {
      const li = el("li");
      const btn = el("button", "sh-item");
      btn.type = "button";
      btn.dataset.id = item.id;
      btn.dataset.index = String(idx);
      const mark = el("span", "sh-item-mark");
      mark.setAttribute("aria-hidden", "true");
      const label = el("span", "sh-item-label", L(item.title, item.title_en));
      btn.append(mark, label);
      btn.addEventListener("click", () => selectIndex(idx, { focusButton: false, updateHash: true }));
      li.append(btn);
      ul.append(li);
      itemButtons.push({ idx, btn });
    });
    groupBox.append(gTitle, ul);
    playlist.append(groupBox);
  });

  itemButtons.sort((a, b) => a.idx - b.idx);
  const buttonsByIndex = itemButtons.map((entry) => entry.btn);

  playlist.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    let next = activeIdx;
    if (e.key === "ArrowDown") next = (activeIdx + 1) % SHOWS.length;
    else if (e.key === "ArrowUp") next = (activeIdx - 1 + SHOWS.length) % SHOWS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SHOWS.length - 1;
    selectIndex(next, { focusButton: true, updateHash: true });
  });

  playlistPanel.append(playlistHead, playlist);
  theatre.append(stageCard, playlistPanel);

  // 4. 三件進遊戲可以自己找的小動作
  const detailsSec = el("section", "sh-details");
  detailsSec.setAttribute("aria-label", L("進遊戲可以自己找的小動作", "Small gestures to find in-game"));
  const detailsHead = el("div", "sh-details-head");
  detailsHead.append(
    el("h2", "", L("進遊戲可以自己找的小動作", "Small gestures to find in-game")),
    el("p", "sh-details-sub", L("不急著趕路時，停下來看一眼。", "Slow down and watch closely."))
  );

  const detailsList = el("div", "sh-details-list");
  SMALL_GESTURES.forEach((g) => {
    const item = el("article", "sh-detail-item");
    item.append(
      el("span", "sh-detail-index", g.code),
      el("h3", "", L(g.title, g.title_en)),
      el("p", "", L(g.body, g.body_en))
    );
    detailsList.append(item);
  });
  detailsSec.append(detailsHead, detailsList);

  stage.append(header, theatre, detailsSec);

  function itemAlt(item) {
    const title = L(item.title, item.title_en);
    const group = L(item.group, item.group_en);
    const note = L(item.note, item.note_en || TOKEN_NOTES_EN[item.id] || "");
    return note ? group + " · " + title + " — " + note : group + " · " + title;
  }

  function paintStillToCanvas(img, item) {
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || item.w;
    canvas.height = img.naturalHeight || item.h;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", itemAlt(item));
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
    return canvas;
  }

  function syncControls() {
    playBtn.textContent = isPlaying ? L("暫停", "Pause") : L("播放", "Play");
    playBtn.setAttribute("aria-pressed", String(!isPlaying));
    playBtn.setAttribute("aria-label", isPlaying ? L("暫停成靜止圖", "Pause to still frame") : L("播放動態演出", "Play animation"));
    stateBadge.textContent = isPlaying ? L("動態播放", "Playing") : L("靜止圖", "Still frame");
    stateBadge.classList.toggle("is-still", !isPlaying);
  }

  function loadClip(item) {
    const token = ++loadToken;
    currentImg = null;
    const status = el("p", "sh-status-msg", L("載入畫面中…", "Loading clip…"));

    const img = document.createElement("img");
    img.loading = "lazy";
    img.width = item.w;
    img.height = item.h;
    img.alt = itemAlt(item);
    img.className = "sh-img-fetching";

    img.addEventListener("load", () => {
      if (token !== loadToken) return;
      currentImg = img;
      img.classList.remove("sh-img-fetching");
      if (isPlaying) {
        screen.replaceChildren(img);
      } else {
        screen.replaceChildren(paintStillToCanvas(img, item));
      }
    });

    img.addEventListener("error", () => {
      if (token !== loadToken) return;
      currentImg = null;
      screen.replaceChildren(el("p", "sh-status-msg", L("無法載入這段畫面。", "Could not load this clip.")));
    });

    screen.replaceChildren(status, img);
    img.src = item.gif;
  }

  function togglePlayback() {
    const item = SHOWS[activeIdx];
    isPlaying = !isPlaying;
    syncControls();
    if (!currentImg) {
      loadClip(item);
      return;
    }
    if (isPlaying) {
      screen.replaceChildren(currentImg);
    } else {
      screen.replaceChildren(paintStillToCanvas(currentImg, item));
    }
  }

  function selectIndex(idx, options) {
    const opts = options || {};
    if (idx < 0 || idx >= SHOWS.length) return;
    activeIdx = idx;
    const item = SHOWS[idx];

    buttonsByIndex.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });

    if (opts.focusButton) {
      buttonsByIndex[idx].focus({ preventScroll: true });
    }
    const btn = buttonsByIndex[idx];
    const btnTop = btn.offsetTop - playlist.offsetTop;
    const btnBottom = btnTop + btn.offsetHeight;
    if (btnTop < playlist.scrollTop) {
      playlist.scrollTop = btnTop;
    } else if (btnBottom > playlist.scrollTop + playlist.clientHeight) {
      playlist.scrollTop = btnBottom - playlist.clientHeight;
    }

    if (opts.updateHash) {
      const nextHash = "#" + encodeURIComponent(item.id);
      if (location.hash !== nextHash) {
        try {
          history.replaceState(null, "", nextHash);
        } catch {
          location.hash = item.id;
        }
      }
    }

    groupTag.textContent = L(item.group, item.group_en);
    captionTitle.textContent = L(item.title, item.title_en);
    captionNote.textContent = L(item.note, item.note_en || TOKEN_NOTES_EN[item.id] || "");
    counter.textContent = (idx + 1) + " / " + SHOWS.length;

    if (item.link) {
      codexLink.hidden = false;
      codexLink.href = item.link;
    } else {
      codexLink.hidden = true;
      codexLink.removeAttribute("href");
    }

    syncControls();
    loadClip(item);
  }

  playBtn.addEventListener("click", togglePlayback);
  prevBtn.addEventListener("click", () => {
    selectIndex((activeIdx - 1 + SHOWS.length) % SHOWS.length, { focusButton: false, updateHash: true });
  });
  nextBtn.addEventListener("click", () => {
    selectIndex((activeIdx + 1) % SHOWS.length, { focusButton: false, updateHash: true });
  });

  window.addEventListener("hashchange", () => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ""));
    const found = SHOWS.findIndex((s) => s.id === id);
    if (found >= 0 && found !== activeIdx) {
      selectIndex(found, { focusButton: false, updateHash: false });
    }
  });

  reducedQuery.addEventListener("change", (e) => {
    if (e.matches && isPlaying) {
      isPlaying = false;
      syncControls();
      if (currentImg) {
        screen.replaceChildren(paintStillToCanvas(currentImg, SHOWS[activeIdx]));
      }
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    document.title = L(
      "動畫演出・看動作 — 神的瘋狂時節 0.1.3 Wiki",
      "Animations · Watch them move — God’s Mad Season 0.1.3 Wiki"
    );
  });

  selectIndex(activeIdx, { focusButton: false, updateHash: false });
})();
