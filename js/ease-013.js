/* 0.1.3 減負・少走的冤枉路 */
(() => {
  "use strict";

  const L = (zh, en) => window.GmsLang.L(zh, en);

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function makeImg(src, alt, w, h, cls) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.width = w;
    img.height = h;
    img.loading = "lazy";
    if (cls) img.className = cls;
    return img;
  }

  const LEDGER_ITEMS = [
    {
      num: ["壹", "01"],
      old: [
        "你不用再為了開戰到處搭祭壇。",
        "You no longer have to build an altar before every fight."
      ],
      now: [
        "現在十二位首領各有一件隨身信物，加上原有的封光宇宙蛋，對空或朝普通地面按一次使用鍵就開戰。",
        "Now twelve bosses each have a portable token, alongside the Veiled Cosmic Egg—press Use once toward open air or plain ground to start the battle."
      ]
    },
    {
      num: ["貳", "02"],
      old: [
        "你不用再怕條件沒對上就白白浪費道具。",
        "You no longer lose your item if summoning conditions fail."
      ],
      now: [
        "現在頭目沒有成功出現、場地太小、尚在冷卻或附近已有同種頭目，都不會扣除信物。",
        "Now the token stays in your hand whenever the boss fails to appear, space is too tight, a cooldown is active, or the same boss is already nearby."
      ]
    },
    {
      num: ["參", "03"],
      old: [
        "你不用再走到天然據點還得收起兵器、蹲下點祭壇。",
        "You no longer have to stow your weapon and crouch at natural boss sites."
      ],
      now: [
        "現在六座天然據點直接用主手點指定物件即可開戰，手裡拿著武器也行。",
        "Now at the six natural sites, a main-hand click on the marked block starts the encounter directly, even with a weapon drawn."
      ],
      detail: [
        "六處指定物件：雪女宅邸（供物石槽）、紅葉神社（地爐）、傀儡劇場（鐘）、雪乃道場（砂輪）、死神檔案館（講台）、俄耳甫斯冥殿（音階盒）。",
        "Six marked objects: Snow Maiden’s Manor (Stone basin), Momiji Shrine (Irori hearth), Puppet Theatre (Bell), Yukino’s Dojo (Grindstone), Reaper Archives (Lectern), Hall of Orpheus (Note block)."
      ]
    },
    {
      num: ["肆", "04"],
      old: [
        "你不用再另外查配方表，也不必特地帶工作臺出門。",
        "You no longer need to look up outside charts or carry a crafting table."
      ],
      now: [
        "現在撿到關鍵材料，配方書就會提示那一件信物；十二種新信物在隨身合成欄無序放入各一份材料就能做。",
        "Now picking up the key ingredient unlocks that token in your recipe book, and all twelve new tokens craft shapelessly in your inventory grid with one of each material."
      ]
    },
    {
      num: ["伍", "05"],
      old: [
        "你不用再把整套祭壇方塊塞進背包帶著走。",
        "You no longer need to haul full sets of altar blocks across the map."
      ],
      now: [
        "現在隨身召喚信物每疊最多可放十六件。",
        "Now portable summon tokens stack up to sixteen in a single slot."
      ]
    },
    {
      num: ["陸", "06"],
      old: [
        "你不用再每次下廚都全程緊盯節拍手動點按。",
        "You no longer have to tap through every single cooking beat by hand."
      ],
      now: [
        "現在下廚長按使用鍵就會自己做完，想動手玩時再一下一下短按，自己抓翻面、落刀或夾麵的時機。",
        "Now holding Use finishes the dish automatically, while tapping lets you time every flip, slice, or noodle lift yourself."
      ]
    },
    {
      num: ["柒", "07"],
      old: [
        "你不用再怕中途停手或錯過節拍就把食材做壞。",
        "You no longer lose ingredients if you stop early or miss the timing."
      ],
      now: [
        "現在中斷料理會保留投入的食材，錯過節拍做出來的失手料理也仍然能吃。",
        "Now stepping away preserves your ingredients, and a missed beat still leaves an edible mishap rather than wasting the meal."
      ]
    },
    {
      num: ["捌", "08"],
      old: [
        "你不用再把熱菜先收進背包，另外騰出手一道道裝盒。",
        "You no longer have to stash finished meals in your pack before boxing them."
      ],
      now: [
        "現在副手拿著便當盒下廚，料理做好後會直接裝進盒裡。",
        "Now holding a bento box in your off-hand packs each finished dish straight into the box."
      ]
    },
    {
      num: ["玖", "09"],
      old: [
        "你不用擔心原本學會的自建祭壇與舊世界據點就此失效。",
        "You do not lose the old altar layouts or earlier world setups you already built."
      ],
      now: [
        "現在原有的自建祭壇擺法、蹲下條件與據點流程都還能用，舊世界自建的祭壇照舊運作。",
        "Now traditional altar layouts, sneak triggers, and site rituals all continue to work just as before."
      ]
    }
  ];

  const UNCHANGED_ITEMS = [
    [
      "信物不會跳過地牢裡的寶箱、場景機關與首次到訪。前鬼與後鬼的雙人登場、黃泉橫穴的開棺與取玉，以及依地牢房間進度推進的試煉，仍照原本的方式走。",
      "Tokens never bypass dungeon chests, room mechanisms, or first-visit routes. Zenki and Goki’s arrival, opening coffins and taking jade in the Mound, and room-by-room labyrinth trials still run as normal."
    ],
    [
      "首領的強度與招式沒有因為信物而變低。同種頭目在勝出後仍有兩分鐘冷卻，若未拿獎勵就退場則不計為勝利。",
      "Boss strength and movesets are unchanged by tokens. Defeating a boss places that kind on a two-minute cooldown, while leaving without rewards does not count as a win."
    ],
    [
      "竹取路引只用來對主世界的竹子或竹方塊開啟前往竹取之里的道路，它不是首領信物。犬神骨笛也仍需要具備村莊與地底兩段見聞，並在主世界夜間、遠離村莊的露天空地使用。",
      "The Bamboo Pass only opens the road to the Bamboo Grove on overworld bamboo and is not a boss token. Inugami’s Bone Flute still requires both village and underground field notes and open night sky away from villages."
    ]
  ];

  const RELATED_LINKS = [
    {
      href: "summon.html",
      label: ["十三件隨身召喚信物", "Thirteen Summon Tokens"]
    },
    {
      href: "food.html",
      label: ["三城開飯與料理", "Town Dining & Cooking"]
    },
    {
      href: "show-013.html",
      label: ["0.1.3 實機展示", "0.1.3 Showcase"]
    }
  ];

  function buildHead() {
    const head = el("section", "catalog-header mc-panel-gold ez-head");
    const canvas = el("canvas", "panorama");
    canvas.setAttribute("aria-hidden", "true");
    if (window.GmsArt?.landscape) {
      window.GmsArt.landscape(canvas, 1040, 230, false, { banner: true, chapter: "ease" });
    }
    head.classList.add("atlas-head");
    head.append(canvas);

    const mark = el("span", "ez-version-mark", "0.1.3");
    const h1 = el("h1", "", L("減負・少走的冤枉路", "Less Legwork · Shorter Roads"));
    const lead = el(
      "p",
      "",
      L(
        "這一版把開戰前的繁瑣擺法、怕耗損的顧慮，以及灶台前非得從頭按到尾的手續一併收短。省下的腳程拿去對付眼前那一刀。",
        "This update trims away pre-fight block layouts, wasted summons, and forced step-by-step cooking. Save your steps for the fight itself."
      )
    );
    head.append(mark, h1, lead);

    if (!window.GmsLang.en && window.GmsArt?.title) {
      window.GmsArt.title(h1);
    }
    return head;
  }

  function buildRitualGrid() {
    const wrap = el("div", "ez-ritual-stage");
    const board = el("div", "ez-ritual-board");
    board.setAttribute("role", "img");
    board.setAttribute(
      "aria-label",
      L(
        "講台在右側中央，五個靈魂燈籠分別排在四個斜角與左外側",
        "One lectern surrounded by five soul lanterns on the four diagonals and one outer slot"
      )
    );

    const soulCoords = new Set(["-1,-1", "1,-1", "-3,1", "-1,1", "1,1"]);
    for (let z = -1; z <= 1; z++) {
      for (let x = -3; x <= 1; x++) {
        const key = x + "," + z;
        if (x === 0 && z === 0) {
          const cell = el("div", "ez-cell ez-cell-core");
          cell.append(
            makeImg("assets/icons/ritual/lectern.png", L("講台", "Lectern"), 48, 48),
            el("span", "ez-cell-label", L("蹲點", "Sneak"))
          );
          board.append(cell);
        } else if (soulCoords.has(key)) {
          const cell = el("div", "ez-cell ez-cell-light");
          cell.append(makeImg("assets/icons/ritual/soul.png", L("靈魂燈籠", "Soul lantern"), 48, 48));
          board.append(cell);
        } else {
          board.append(el("div", "ez-cell ez-cell-empty"));
        }
      }
    }

    const cap = el(
      "p",
      "ez-board-caption",
      L(
        "講台 × 1　＋　靈魂燈籠（或藍色蠟燭方塊）× 5　·　蹲下主手點擊",
        "Lectern × 1 + Soul Lantern (or Blue Candle Block) × 5 · Sneak + main-hand Use"
      )
    );
    wrap.append(board, cap);
    return wrap;
  }

  function buildNowStage() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let playing = !reduced.matches;

    const wrap = el("div", "ez-now-stage");
    const plaque = el("div", "ez-token-plaque");
    plaque.append(
      makeImg(
        "assets/curseforge/0.1.3/tokens/aoandon_token.png",
        L("百物語青燈", "Lantern of a Hundred Tales"),
        64,
        64
      ),
      el("strong", "", L("百物語青燈", "Lantern of a Hundred Tales")),
      el("span", "", L("螢光墨囊＋紙＋藍色染料", "Glow Ink Sac + Paper + Blue Dye"))
    );

    const motionBox = el("div", "ez-motion-box");
    const frame = el("div", "ez-motion-frame");
    const bar = el("div", "ez-motion-bar");
    const toggle = el("button", "mc-btn", "");
    toggle.type = "button";
    const note = el(
      "span",
      "ez-motion-note",
      L("對空或普通地面按一次使用鍵", "Press Use once toward air or plain ground")
    );

    function syncFrame() {
      frame.replaceChildren();
      if (playing) {
        frame.append(
          makeImg(
            "assets/curseforge/0.1.3/theater/tokens/aoandon.gif",
            L("提起銅環，百物語青燈燈身舒展的召喚動作", "Raising the copper ring as the Lantern of a Hundred Tales opens"),
            380,
            214
          )
        );
        toggle.textContent = L("暫停動態", "Pause motion");
        toggle.setAttribute("aria-pressed", "true");
      } else {
        frame.append(
          makeImg(
            "assets/curseforge/0.1.3/tokens/aoandon_token.png",
            L("百物語青燈靜態圖示", "Static icon of the Lantern of a Hundred Tales"),
            64,
            64,
            "ez-still-token"
          ),
          el(
            "p",
            "ez-motion-status",
            L("動態已暫停，可按下方按鈕播放動作。", "Motion paused. Use the button below to play.")
          )
        );
        toggle.textContent = L("播放動態", "Play motion");
        toggle.setAttribute("aria-pressed", "false");
      }
    }

    toggle.addEventListener("click", () => {
      playing = !playing;
      syncFrame();
    });

    reduced.addEventListener("change", () => {
      if (reduced.matches && playing) {
        playing = false;
        syncFrame();
      }
    });

    syncFrame();
    bar.append(toggle, note);
    motionBox.append(frame, bar);
    wrap.append(plaque, motionBox);
    return wrap;
  }

  function buildCompare() {
    const section = el("section", "ez-compare mc-panel-gold");
    section.setAttribute("aria-labelledby", "ez-compare-heading");

    const bar = el("div", "ez-compare-bar");
    const headingWrap = el("div");
    headingWrap.append(
      el("p", "ez-kicker", L("BEFORE / NOW · 青行燈・澪燈為例", "BEFORE / NOW · AOANDON MIODO")),
      Object.assign(el("h2", "ez-section-title", L("以前／現在", "Before and Now")), { id: "ez-compare-heading" })
    );

    const tabs = el("div", "ez-tabs");
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", L("切換以前與現在的召喚方式", "Switch between before and now"));

    const tabBefore = el("button", "ez-tab", L("01　以前 · 搭壇蹲點", "01  Before · Altar & Sneak"));
    tabBefore.type = "button";
    tabBefore.id = "ez-tab-before";
    tabBefore.setAttribute("role", "tab");
    tabBefore.setAttribute("aria-controls", "ez-panel-before");

    const tabNow = el("button", "ez-tab", L("02　現在 · 持燈直喚", "02  Now · Lantern in Hand"));
    tabNow.type = "button";
    tabNow.id = "ez-tab-now";
    tabNow.setAttribute("role", "tab");
    tabNow.setAttribute("aria-controls", "ez-panel-now");

    tabs.append(tabBefore, tabNow);
    bar.append(headingWrap, tabs);

    const panelBefore = el("div", "ez-scene");
    panelBefore.id = "ez-panel-before";
    panelBefore.setAttribute("role", "tabpanel");
    panelBefore.setAttribute("aria-labelledby", "ez-tab-before");

    const beforeCopy = el("div", "ez-scene-copy");
    beforeCopy.append(
      el("h3", "", L("講台、五盞燈與蹲下點按", "A lectern, five lights, and a crouch")),
      el(
        "p",
        "",
        L(
          "以前想邀青行燈・澪燈現身，得先放好一座講台，再在周圍擺五個靈魂燈籠或藍色蠟燭方塊，騰出地面後蹲下點講台。",
          "To summon Aoandon Miodo before, you had to place a lectern, arrange five soul lanterns or blue candle blocks around it, clear space, and crouch-use the lectern."
        )
      )
    );
    const beforeFacts = el("ul", "ez-fact-list");
    for (const [zh, en] of [
      ["要帶講台與五個發光方塊才湊得齊陣勢。", "Requires carrying both a lectern and five light blocks."],
      ["斜角與外格不能放錯，還得先清空地面。", "Corner and outer slots had to match on clear ground."],
      ["蹲下用主手點擊才能啟動儀式。", "Required sneaking while using the lectern with your main hand."]
    ]) {
      beforeFacts.append(el("li", "", L(zh, en)));
    }
    beforeCopy.append(beforeFacts);
    panelBefore.append(buildRitualGrid(), beforeCopy);

    const panelNow = el("div", "ez-scene");
    panelNow.id = "ez-panel-now";
    panelNow.setAttribute("role", "tabpanel");
    panelNow.setAttribute("aria-labelledby", "ez-tab-now");

    const nowCopy = el("div", "ez-scene-copy");
    nowCopy.append(
      el("h3", "", L("拿百物語青燈對空按一次", "Raise the Lantern of a Hundred Tales")),
      el(
        "p",
        "",
        L(
          "現在只要在隨身合成欄放螢光墨囊、紙與藍色染料各一份，做出百物語青燈。對空或朝普通地面按一次使用鍵，澪燈現身後才扣一件。",
          "Now craft the Lantern of a Hundred Tales in your inventory with one glow ink sac, paper, and blue dye. Press Use once toward air or plain ground; it is only spent if she arrives."
        )
      )
    );
    const nowFacts = el("ul", "ez-fact-list");
    for (const [zh, en] of [
      ["十二位首領皆有各自隨身信物，可一疊帶十六件。", "Twelve bosses each have a portable token stacking to sixteen."],
      ["場地太小、冷卻中或附近已有同種頭目，都不扣信物。", "Insufficient space, cooldowns, or an active nearby boss keep the token safe."],
      ["舊有的講台擺法仍保留，喜歡搭壇也能照舊。", "The original lectern ritual remains intact if you still prefer building it."]
    ]) {
      nowFacts.append(el("li", "", L(zh, en)));
    }
    nowCopy.append(nowFacts);
    panelNow.append(buildNowStage(), nowCopy);

    function activate(mode) {
      const showNow = mode === "now";
      tabBefore.setAttribute("aria-selected", String(!showNow));
      tabNow.setAttribute("aria-selected", String(showNow));
      tabBefore.tabIndex = showNow ? -1 : 0;
      tabNow.tabIndex = showNow ? 0 : -1;
      panelBefore.hidden = showNow;
      panelNow.hidden = !showNow;
    }

    tabBefore.addEventListener("click", () => activate("before"));
    tabNow.addEventListener("click", () => activate("now"));
    tabs.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const next = e.key === "ArrowRight" ? (tabBefore.getAttribute("aria-selected") === "true" ? "now" : "before") : (tabNow.getAttribute("aria-selected") === "true" ? "before" : "now");
        activate(next);
        (next === "now" ? tabNow : tabBefore).focus();
      }
    });

    activate("now");
    section.append(bar, panelBefore, panelNow);
    return section;
  }

  function buildLedger() {
    const section = el("section", "ez-ledger");
    section.setAttribute("aria-labelledby", "ez-ledger-heading");

    const head = el("div", "ez-ledger-head");
    head.append(
      el("p", "ez-kicker", L("LEDGER · 九件省下的麻煩", "LEDGER · NINE THINGS TRIMMED")),
      Object.assign(el("h2", "ez-section-title", L("省下的事", "What You Can Skip Now")), { id: "ez-ledger-heading" }),
      el(
        "p",
        "ez-ledger-sub",
        L("左欄是往常要多繞的路，右欄是這一版留給你的捷徑。", "The old detour on the left, the direct way on the right.")
      )
    );

    const sheet = el("div", "ez-ledger-sheet");
    const cols = el("div", "ez-ledger-cols");
    cols.setAttribute("aria-hidden", "true");
    cols.append(
      el("span", "", L("目", "#")),
      el("span", "", L("不用再", "Old detour")),
      el("span", "", L("現在", "Now"))
    );

    const list = el("ol", "ez-ledger-list");
    for (const item of LEDGER_ITEMS) {
      const row = el("li", "ez-ledger-row");
      const num = el("span", "ez-num", L(item.num[0], item.num[1]));
      const oldCol = el("p", "ez-old", L(item.old[0], item.old[1]));
      const newWrap = el("div", "ez-new-wrap");
      newWrap.append(el("p", "ez-new", L(item.now[0], item.now[1])));
      if (item.detail) {
        newWrap.append(el("p", "ez-detail-note", L(item.detail[0], item.detail[1])));
      }
      row.append(num, oldCol, newWrap);
      list.append(row);
    }

    sheet.append(cols, list);
    section.append(head, sheet);
    return section;
  }

  function buildUnchanged() {
    const section = el("section", "ez-unchanged");
    section.setAttribute("aria-labelledby", "ez-unchanged-heading");

    const title = el("h2", "ez-unchanged-title", L("仍然要自己來", "What Remains Yours to Brave"));
    title.id = "ez-unchanged-heading";

    const ul = el("ul", "ez-unchanged-list");
    for (const [zh, en] of UNCHANGED_ITEMS) {
      ul.append(el("li", "", L(zh, en)));
    }

    section.append(title, ul);
    return section;
  }

  function buildLinks() {
    const nav = el("nav", "ez-links");
    nav.setAttribute("aria-label", L("延伸閱讀", "Related pages"));
    nav.append(el("h2", "ez-links-title", L("接著去看看", "Continue Reading")));

    const strip = el("div", "ez-link-strip");
    for (const item of RELATED_LINKS) {
      const a = el("a", "mc-btn ez-link-btn", L(item.label[0], item.label[1]) + " ›");
      a.href = item.href;
      strip.append(a);
    }
    nav.append(strip);
    return nav;
  }

  function render() {
    const stage = document.getElementById("ease-stage");
    if (!stage) return;

    document.title = L(
      "減負・少走的冤枉路 — 神的瘋狂時節 0.1.3 Wiki",
      "Less Legwork · Shorter Roads — God’s Mad Season 0.1.3 Wiki"
    );

    const versionSmall = document.querySelector("#topbar .site-brand small");
    if (versionSmall) {
      versionSmall.textContent = L("官方百科　·　0.1.3", "Official Wiki · 0.1.3");
    }

    const root = el("div", "ez-root");
    root.append(buildHead(), buildCompare(), buildLedger(), buildUnchanged(), buildLinks());
    stage.replaceChildren(root);
  }

  document.addEventListener("DOMContentLoaded", render);
})();
