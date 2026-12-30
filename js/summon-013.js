/* 0.1.3 Summoning guide — tokens, strongholds, rules and exceptions. */
(() => {
  "use strict";

  const lang = window.GmsLang || { en: false, L: (zh) => zh };
  const L = (zh, en) => lang.L(zh, en);
  const tokens = Array.isArray(window.GmsTokens) ? window.GmsTokens : [];
  const stage = document.getElementById("summonStage");
  if (!stage) return;

  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const ITEMS = {
    "minecraft:gold_block": ["黃金方塊", "Block of Gold"],
    "minecraft:amethyst_shard": ["紫水晶碎片", "Amethyst Shard"],
    "minecraft:nether_star": ["地獄之星", "Nether Star"],
    "minecraft:end_crystal": ["終界水晶", "End Crystal"],
    "minecraft:glow_ink_sac": ["螢光墨囊", "Glow Ink Sac"],
    "minecraft:paper": ["紙", "Paper"],
    "minecraft:blue_dye": ["藍色染料", "Blue Dye"],
    "minecraft:red_wool": ["紅色羊毛", "Red Wool"],
    "minecraft:copper_ingot": ["銅錠", "Copper Ingot"],
    "minecraft:feather": ["羽毛", "Feather"],
    "minecraft:spider_eye": ["蜘蛛眼", "Spider Eye"],
    "minecraft:string": ["線", "String"],
    "minecraft:red_dye": ["紅色染料", "Red Dye"],
    "minecraft:snowball": ["雪球", "Snowball"],
    "minecraft:glass": ["玻璃", "Glass"],
    "minecraft:charcoal": ["木炭", "Charcoal"],
    "minecraft:stick": ["木棒", "Stick"],
    "minecraft:ink_sac": ["墨囊", "Ink Sac"],
    "minecraft:iron_nugget": ["鐵粒", "Iron Nugget"],
    "minecraft:book": ["書", "Book"],
    "minecraft:crying_obsidian": ["哭泣的黑曜石", "Crying Obsidian"],
    "minecraft:gold_ingot": ["金錠", "Gold Ingot"],
    "minecraft:bone": ["骨頭", "Bone"],
    "minecraft:sweet_berries": ["甜莓", "Sweet Berries"],
    "minecraft:blaze_powder": ["烈焰粉", "Blaze Powder"],
    "minecraft:iron_ingot": ["鐵錠", "Iron Ingot"],
    "minecraft:black_dye": ["黑色染料", "Black Dye"],
    "minecraft:bamboo": ["竹子", "Bamboo"]
  };

  const MOTIONS_EN = {
    phanes_cosmic_egg: "The shell unfolds to cradle the light core.",
    aoandon_token: "Lift the brass ring as the lantern opens section by section.",
    taro_maru_token: "Blow the whistle; the cords beside the paw mark sway.",
    jorogumo_token: "Spin open the parasol as the spider charm drops.",
    yuki_onna_token: "Ring the chime; the plum-blossom strip sways back.",
    momiji_token: "Flick open the folding fan as maple leaves join across its face.",
    kugutsushi_token: "Pull the strings and the wooden puppet dances with its blade.",
    yukino_token: "Unroll the scroll to reveal the character for snow.",
    reaper_token: "Raise and stamp the seal while its cord falls after.",
    orpheus_token: "Sweep the golden strings as broken strands mend one by one.",
    inugami_token: "Raise the bone flute and sound a note.",
    kyuubi_token: "Lift the fox mask as nine tails unfurl.",
    hachiman_yoroi_token: "Cup the war helm as its crest horns rise."
  };

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function link(href, text, cls) {
    const a = el("a", cls || "", text);
    a.href = href;
    return a;
  }

  function itemName(id) {
    const pair = ITEMS[id];
    if (pair) return L(pair[0], pair[1]);
    return id.replace(/^minecraft:/, "");
  }

  function mergeIngredients(ids) {
    const counts = new Map();
    for (const id of ids || []) {
      counts.set(id, (counts.get(id) || 0) + 1);
    }
    return Array.from(counts, ([id, count]) => ({ id, count }));
  }

  function sectionHeader(titleText, noteText) {
    const head = el("div", "sm-section-head");
    head.append(el("h2", "", titleText));
    if (noteText) head.append(el("p", "sm-section-note", noteText));
    return head;
  }

  /* ── 1. Opener ── */
  function buildHero() {
    const hero = el("section", "catalog-header mc-panel-gold sm-hero");
    hero.append(
      el("p", "sm-eyebrow", L("召喚篇", "Summoning")),
      el("h1", "", L("召喚・信物與據點", "Summoning · Tokens & Sites")),
      el(
        "p",
        "sm-lead",
        L(
          "拿信物對空或朝普通地面按一次使用鍵，頭目真的出現才扣一件。",
          "Use a token toward the sky or plain ground once; it is consumed only when the boss truly arrives."
        )
      )
    );
    const nav = el("nav", "guide-links");
    nav.setAttribute("aria-label", L("本頁章節", "Page sections"));
    nav.append(
      link("#smShowcase", L("信物陳列", "Tokens")),
      link("#smMethods", L("三種開戰方式", "Ways to fight")),
      link("#smRules", L("消耗與冷卻", "Rules")),
      link("#smExceptions", L("例外與新規", "Exceptions"))
    );
    hero.append(nav);
    return hero;
  }

  /* ── 2. Token Showcase ── */
  function buildShowcase() {
    const section = el("section", "sm-section sm-showcase");
    section.id = "smShowcase";
    section.append(
      sectionHeader(
        L("信物陳列", "Token Showcase"),
        L("十三件首領信物與一件竹取路引，點選或用方向鍵切換。", "Thirteen boss tokens and the Bamboo Pass. Click or use arrow keys to switch.")
      )
    );

    const grid = el("div", "sm-showcase-grid");
    const rail = el("div", "sm-token-rail");
    rail.setAttribute("role", "tablist");
    rail.setAttribute("aria-label", L("信物列表", "Summoning tokens"));

    const detail = el("div", "sm-token-stage");
    detail.setAttribute("role", "tabpanel");

    const buttons = [];
    let currentIndex = 0;
    let userGifOverride = null;

    function resolveIndexFromHash() {
      let raw = "";
      try {
        raw = decodeURIComponent(location.hash.slice(1));
      } catch {
        raw = "";
      }
      if (!raw) return -1;
      return tokens.findIndex((t) => t.id === raw);
    }

    function renderStage(token) {
      detail.replaceChildren();
      const tName = L(token.name, token.name_en || token.name);
      const bName = token.boss_name ? L(token.boss_name, token.boss_name_en || token.boss_name) : "";

      /* Media box */
      const mediaBox = el("div", "sm-media-box");
      const mediaFrame = el("div", "sm-media-frame");
      const shouldAutoPlay = !reducedQuery.matches;
      const playGif = Boolean(token.gif) && (userGifOverride !== null ? userGifOverride : shouldAutoPlay);

      if (token.gif) {
        if (playGif) {
          const img = el("img", "sm-gif");
          img.src = token.gif;
          img.width = 702;
          img.height = 252;
          img.loading = "lazy";
          img.alt = L(
            `${tName} 使用動作示意`,
            `${tName} summoning motion`
          );
          mediaFrame.append(img);
        } else {
          const stillWrap = el("div", "sm-still-wrap");
          if (token.icon) {
            const icon = el("img", "sm-still-icon");
            icon.src = token.icon;
            icon.width = 64;
            icon.height = 64;
            icon.loading = "lazy";
            icon.alt = tName;
            stillWrap.append(icon);
          }
          stillWrap.append(
            el(
              "p",
              "sm-still-note",
              reducedQuery.matches
                ? L("已依減少動態設定先顯示圖示，按下播放即可觀看動作。", "Showing the icon for reduced motion. Press Play to view the animation.")
                : L("已停在靜止圖示，可隨時切換回動作預覽。", "Paused on the item icon.")
            )
          );
          mediaFrame.append(stillWrap);
        }
        mediaBox.append(mediaFrame);

        const bar = el("div", "sm-media-bar");
        bar.append(
          el(
            "span",
            "sm-media-hint",
            playGif
              ? L("持握與使用動作", "Holding and use motion")
              : L("靜止圖示", "Static icon")
          )
        );
        const toggleBtn = el(
          "button",
          "mc-btn sm-btn-inline",
          playGif ? L("停在圖示", "Show icon") : L("播放動作", "Play motion")
        );
        toggleBtn.type = "button";
        toggleBtn.setAttribute("aria-pressed", String(playGif));
        toggleBtn.addEventListener("click", () => {
          userGifOverride = !playGif;
          renderStage(token);
        });
        bar.append(toggleBtn);
        mediaBox.append(bar);
      } else {
        const stillWrap = el("div", "sm-still-wrap");
        stillWrap.append(
          el("span", "sm-rail-seal", L("引", "Pass")),
          el(
            "p",
            "sm-still-note",
            L(
              "竹取路引不是首領信物，無頭目登場動態。",
              "Bamboo Pass is not a boss token and has no boss summoning animation."
            )
          )
        );
        mediaFrame.append(stillWrap);
        mediaBox.append(mediaFrame);
      }

      detail.append(mediaBox);

      /* Heading */
      const head = el("div", "sm-stage-head");
      const titleWrap = el("div", "sm-stage-title");
      if (token.icon) {
        const icon = el("img", "sm-stage-icon");
        icon.src = token.icon;
        icon.width = 52;
        icon.height = 52;
        icon.loading = "lazy";
        icon.alt = "";
        titleWrap.append(icon);
      } else {
        titleWrap.append(el("span", "sm-rail-seal", L("引", "Pass")));
      }
      const titleCopy = el("div");
      titleCopy.append(el("h3", "", tName));
      const sub = el("p", "sm-stage-sub");
      if (token.boss && bName) {
        sub.append(document.createTextNode(L("對應頭目：", "Boss: ")));
        sub.append(link("entities.html#" + encodeURIComponent(token.boss), bName, "sm-boss-link"));
      } else {
        sub.append(document.createTextNode(L("竹取之里入口道具（非首領信物）", "Passage item to Taketori Village (not a boss token)")));
      }
      titleCopy.append(sub);
      titleWrap.append(titleCopy);
      head.append(titleWrap);
      detail.append(head);

      /* Motion & Recipe */
      const body = el("div", "sm-stage-body");

      const leftCol = el("div");
      leftCol.append(el("p", "sm-block-label", L("使用與動作", "Action & motion")));
      if (token.motion) {
        const motionText = lang.en ? (MOTIONS_EN[token.id] || token.motion) : token.motion;
        leftCol.append(el("p", "sm-motion-line", motionText));
      } else {
        leftCol.append(
          el(
            "p",
            "sm-motion-line",
            L("對主世界的竹子或竹方塊使用，走過石橋前往竹取之里見輝夜。", "Use on bamboo or a bamboo block in the Overworld, then cross the stone bridge to meet Kaguya.")
          )
        );
      }
      const tips = lang.en ? token.tips_en : token.tips;
      if (Array.isArray(tips) && tips.length) {
        const ul = el("ul", "sm-tips-list");
        for (const tip of tips) ul.append(el("li", "", tip));
        leftCol.append(ul);
      }

      const rightCol = el("div");
      rightCol.append(el("p", "sm-block-label", L("合成材料", "Ingredients")));
      rightCol.append(
        el(
          "span",
          "sm-recipe-type",
          token.shapeless
            ? L("隨身合成欄・無序配方", "Inventory · Shapeless")
            : L("工作臺・有序配方（材料合併計數）", "Crafting Table · Shaped (merged counts)")
        )
      );

      const ingList = el("ul", "sm-ingredients");
      const merged = mergeIngredients(token.ingredients);
      for (const entry of merged) {
        const li = el("li");
        li.append(el("span", "", itemName(entry.id)));
        li.append(el("span", "sm-ing-count", "×" + entry.count));
        ingList.append(li);
      }
      rightCol.append(ingList);

      body.append(leftCol, rightCol);
      detail.append(body);
      detail.append(
        el(
          "p",
          "sm-kbd-hint",
          L("也可以用方向鍵一件件看。", "Arrow keys also turn from token to token.")
        )
      );
    }

    function selectIndex(idx, options) {
      if (!tokens.length) return;
      const opts = options || {};
      const next = (idx + tokens.length) % tokens.length;
      currentIndex = next;
      if (opts.resetMotion !== false) userGifOverride = null;

      buttons.forEach((btn, i) => {
        const on = i === next;
        btn.setAttribute("aria-selected", String(on));
        btn.tabIndex = on ? 0 : -1;
      });

      const token = tokens[next];
      renderStage(token);

      if (rail.scrollHeight > rail.clientHeight) rail.scrollTop = buttons[next].offsetTop - rail.offsetTop - 60;
      if (rail.scrollWidth > rail.clientWidth) rail.scrollLeft = buttons[next].offsetLeft - rail.offsetLeft - 60;
      if (opts.focusBtn) {
        buttons[next].focus();
        buttons[next].scrollIntoView({ block: "nearest", inline: "nearest" });
      }
      if (opts.updateHash) {
        try {
          history.replaceState(null, "", "#" + encodeURIComponent(token.id));
        } catch {
          /* ignore */
        }
      }
    }

    tokens.forEach((token, idx) => {
      const btn = el("button", "sm-rail-btn");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.dataset.tokenId = token.id;

      if (token.icon) {
        const icon = el("img", "sm-rail-icon");
        icon.src = token.icon;
        icon.width = 36;
        icon.height = 36;
        icon.loading = "lazy";
        icon.alt = "";
        btn.append(icon);
      } else {
        btn.append(el("span", "sm-rail-seal", L("引", "Pass")));
      }

      const copy = el("span", "sm-rail-copy");
      copy.append(
        el("strong", "", L(token.name, token.name_en || token.name)),
        el(
          "span",
          "",
          token.boss_name
            ? L(token.boss_name, token.boss_name_en || token.boss_name)
            : L("竹取之里路引", "Taketori Passage")
        )
      );
      btn.append(copy);

      btn.addEventListener("click", () => {
        selectIndex(idx, { updateHash: true });
      });

      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          selectIndex(idx + 1, { focusBtn: true, updateHash: true });
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          selectIndex(idx - 1, { focusBtn: true, updateHash: true });
        } else if (e.key === "Home") {
          e.preventDefault();
          selectIndex(0, { focusBtn: true, updateHash: true });
        } else if (e.key === "End") {
          e.preventDefault();
          selectIndex(tokens.length - 1, { focusBtn: true, updateHash: true });
        }
      });

      buttons.push(btn);
      rail.append(btn);
    });

    grid.append(rail, detail);
    section.append(grid);

    const initialHashIdx = resolveIndexFromHash();
    selectIndex(initialHashIdx >= 0 ? initialHashIdx : 0, { updateHash: false });
    addEventListener("load", () => selectIndex(currentIndex, { updateHash: false, resetMotion: false }), { once: true });

    window.addEventListener("hashchange", () => {
      const idx = resolveIndexFromHash();
      if (idx >= 0) {
        selectIndex(idx, { updateHash: false });
      }
    });

    if (typeof reducedQuery.addEventListener === "function") {
      reducedQuery.addEventListener("change", () => {
        userGifOverride = null;
        if (tokens[currentIndex]) renderStage(tokens[currentIndex]);
      });
    }

    return section;
  }

  /* ── 3. Three Ways to Start a Fight ── */
  function buildMethods() {
    const section = el("section", "sm-section sm-methods");
    section.id = "smMethods";
    section.append(
      sectionHeader(
        L("三種開戰方式", "Three Ways to Start a Fight"),
        L("隨身帶走、據點直觸，或照舊搭設祭壇。", "Carry a token, trigger a natural site directly, or build an altar as before.")
      )
    );

    const grid = el("div", "sm-methods-grid");

    /* 1) Primary: Portable tokens */
    const primary = el("article", "sm-method-primary");
    primary.append(
      el("p", "sm-block-label", L("其一・隨身召喚", "Method I · Portable Tokens")),
      el("h3", "", L("隨身信物", "Portable Tokens")),
      el(
        "p",
        "",
        L(
          "拿信物對空或朝普通地面按一次使用鍵即可開戰。最後一件也有完整手持動作，切換物品會收手；原有頭目登場動畫與信物動作一同開始。",
          "Use a token once toward the sky or plain ground. Even the last token plays its full animation, switching items lowers it, and the boss entrance begins alongside it."
        )
      )
    );
    const pList = el("ul");
    const primaryPoints = [
      L("十二種新信物都能在隨身合成欄無序製作，每種材料各一份，產出一件，最多堆疊十六件。", "All twelve new tokens can be crafted shapelessly in the inventory grid (one of each material, stack size 16)."),
      L("撿到第一項材料時，配方書就會自動提示該信物。", "Picking up the first ingredient unlocks the recipe book hint."),
      L("信物、祭壇與據點算同一場。打到一半走遠再回來，那一場還在。", "Tokens, altars and sites count as one fight. Walk away and come back, and it is still there.")
    ];
    for (const pt of primaryPoints) pList.append(el("li", "", pt));
    primary.append(pList);

    /* 2) Secondary: Natural strongholds */
    const stronghold = el("article", "sm-method-stronghold");
    stronghold.append(
      el("p", "sm-block-label", L("其二・直接觸發", "Method II · Natural Sites")),
      el("h3", "", L("天然據點", "Natural Strongholds")),
      el(
        "p",
        "",
        L(
          "到達天然結構後，直接用主手點指定物件即可開戰，拿著武器也行，不需再蹲下。普通村鐘、白鷺城事件與日常載書講台保留原本用途。",
          "Use the designated block with your main hand—even while holding a weapon, with no need to sneak. Ordinary village bells, Shirasagi events and regular lecterns keep their normal roles."
        )
      )
    );

    const wrap = el("div", "sm-table-wrap");
    const table = el("table", "sm-site-table");
    const thead = el("thead");
    const hRow = el("tr");
    hRow.append(
      el("th", "", L("地點", "Location")),
      el("th", "", L("指定物件", "Designated block"))
    );
    thead.append(hRow);
    const tbody = el("tbody");
    const sites = [
      [L("雪女宅邸", "Yuki-onna Manor"), L("供物石槽", "Stone basin")],
      [L("紅葉神社", "Momiji Shrine"), L("地爐", "Irori hearth")],
      [L("傀儡劇場", "Puppet Theatre"), L("鐘", "Bell")],
      [L("雪乃道場", "Yukino Dojo"), L("砂輪", "Grindstone")],
      [L("死神檔案館", "Reaper Archive"), L("講台", "Lectern")],
      [L("俄耳甫斯冥殿", "Orpheus Hall"), L("音階盒", "Note block")]
    ];
    for (const [place, obj] of sites) {
      const tr = el("tr");
      tr.append(el("td", "", place), el("td", "", obj));
      tbody.append(tr);
    }
    table.append(thead, tbody);
    wrap.append(table);
    stronghold.append(wrap);

    /* 3) Minor strip: Existing altars */
    const altar = el("aside", "sm-method-altar");
    const altarCopy = el("div", "sm-method-altar-copy");
    altarCopy.append(
      el("strong", "", L("其三・原有祭壇（仍可使用）", "Method III · Existing Altars (Still Valid)")),
      el(
        "span",
        "",
        L(
          "自己搭的祭壇擺法照舊。青行燈、絡新婦、傀儡師、雪乃、死神要蹲下再點，其餘不用。點的時候手上別拿方塊、水桶或信物。",
          "Altars you build keep their layouts. Sneak for Aoandon, Jorogumo, the puppeteer, Yukino and the reaper; the others need no sneaking. Do not hold a block, bucket or token when you use one."
        )
      )
    );
    altar.append(
      altarCopy,
      link("guide.html#blue", L("逐格看擺法 ›", "See the layouts ›"), "mc-btn sm-btn-inline")
    );

    grid.append(primary, stronghold, altar);
    section.append(grid);
    return section;
  }

  /* ── 4. Rules ── */
  function buildRules() {
    const section = el("section", "sm-section sm-rules");
    section.id = "smRules";
    section.append(
      sectionHeader(
        L("消耗與場次規則", "Consumption & Cooldown Rules"),
        L("不會因為站錯角落或手誤白白丟掉信物。", "You will not lose a token to tight terrain or a cooldown.")
      )
    );

    const compare = el("div", "sm-compare");

    const spendCol = el("div", "sm-compare-col is-spend");
    spendCol.append(el("h3", "", L("什麼時候會扣一件", "When a token is consumed")));
    const spendList = el("ul");
    for (const line of [
      L("在生存模式下使用，且頭目成功加入世界時。", "In Survival mode, when the boss successfully enters the world."),
      L("對空或對地成功開啟該場戰鬥後扣除一件；最後一件同樣會完成動作。", "One item is taken once the fight begins; even the last item plays its full animation.")
    ]) {
      spendList.append(el("li", "", line));
    }
    spendCol.append(spendList);

    const keepCol = el("div", "sm-compare-col is-keep");
    keepCol.append(el("h3", "", L("什麼時候不會扣", "When a token is kept")));
    const keepList = el("ul");
    for (const line of [
      L("召喚失敗、場地太小或空間不足時。", "When summoning fails or the space is too small."),
      L("附近已有同種頭目，或同一召喚者已開戰時（會改為指向現有頭目）。", "When the same boss is already nearby or your fight is active (points to the existing boss instead)."),
      L("正處於兩分鐘冷卻時間內時。", "During the two-minute cooldown."),
      L("處於創造模式時。", "In Creative mode."),
      L("手裡拿著別的信物去點天然據點的指定物件時。", "When clicking a natural site’s block while holding a different token.")
    ]) {
      keepList.append(el("li", "", line));
    }
    keepCol.append(keepList);

    compare.append(spendCol, keepCol);
    section.append(compare);

    const notes = el("div", "sm-rule-strip");
    const n1 = el("div", "sm-rule-note");
    n1.append(
      el("strong", "", L("勝利後冷卻兩分鐘", "Two-minute cooldown on victory")),
      el(
        "span",
        "",
        L(
          "擊敗頭目勝利後，同種頭目會進入兩分鐘冷卻。頭目無獎勵退場不計為勝利。",
          "Defeating a boss puts that boss type on a two-minute cooldown. Leaving without rewards does not count as a victory."
        )
      )
    );

    const n2 = el("div", "sm-rule-note");
    n2.append(
      el("strong", "", L("持有別的信物點擊據點", "Clicking a site while holding another token")),
      el(
        "span",
        "",
        L(
          "手裡拿著其他信物點擊天然據點的指定物件，這次只會啟動當地頭目，手上的信物完整保留。",
          "Using a stronghold’s designated block while holding a different token only starts the local boss and keeps your token intact."
        )
      )
    );

    notes.append(n1, n2);
    section.append(notes);
    return section;
  }

  /* ── 5. Exceptions & New 0.1.3 Encounters ── */
  function buildExceptions() {
    const section = el("section", "sm-section sm-exceptions");
    section.id = "smExceptions";
    section.append(
      sectionHeader(
        L("例外與新遇法", "Exceptions & New Encounters"),
        L("需要特殊天時、界線，或維持原本機關的遭遇。", "Encounters with special conditions, boundaries, or preserved routes.")
      )
    );

    const lead = el("div", "sm-exceptions-lead");

    /* Blind Mokugyo Monk */
    const monk = el("article", "sm-exc-feature");
    monk.append(
      el("p", "sm-block-label", L("0.1.3 新遇法", "0.1.3 Encounter")),
      el("h3", "", L("盲眼木魚僧的界線", "Blind Mokugyo Monk — The Boundary"))
    );
    const monkUl = el("ul");
    for (const line of [
      L("他平常是居民。拿著模組兵器靠近時，他會停下來側耳聽並往後退，地上出現一道界線。", "Normally a resident. Approaching with a mod weapon makes him stop to listen, step back and draw a boundary line on the ground."),
      L("把兵器收起來或走遠，他便放下戒心，不會開戰。", "Sheathing the weapon or stepping away eases his guard and avoids combat."),
      L("拿著兵器越過界線，他就會起身應戰；打他一下也會讓他先發出警告。創造模式與和平難度不會開戰。", "Crossing the line armed triggers the fight; striking him once draws a warning first. Peaceful difficulty and Creative mode do not fight."),
      L("事後會留下木魚與槌。把木魚帶到神社的賽錢箱或供物龕前按使用鍵，可消去暈眩與黑暗；拿著槌點他，也會消去暈眩。", "Afterward he leaves a wooden fish and mallet. Use the wooden fish at a shrine’s offertory box or altar niche to clear dizziness and darkness, or tap him with the mallet to clear dizziness.")
    ]) {
      monkUl.append(el("li", "", line));
    }
    monk.append(monkUl);

    /* Take Leaf */
    const pass = el("article", "sm-exc-pass");
    pass.append(
      el("p", "sm-block-label", L("0.1.3 新路引", "0.1.3 Passage")),
      el("h3", "", L("竹取路引", "Bamboo Pass")),
      el(
        "p",
        "",
        L(
          "以竹子、紙、紫水晶碎片各一份無序合成。它不是首領信物。",
          "Crafted shapelessly from Bamboo, Paper and Amethyst Shard (one each). It is not a boss token."
        )
      ),
      el(
        "p",
        "",
        L(
          "對主世界的竹子或竹方塊使用後，走過石橋，即可進入竹取之里見輝夜。",
          "Use it on bamboo or a bamboo block in the Overworld and cross the stone bridge to enter Taketori Village and meet Kaguya."
        )
      )
    );

    lead.append(monk, pass);
    section.append(lead);

    const list = el("div", "sm-exceptions-list");

    const inugami = el("article", "sm-exc-item");
    inugami.append(
      el("h3", "", L("犬神骨笛的條件", "Houndbone Flute")),
      el(
        "p",
        "",
        L(
          "骨笛可先製作。使用時需已取得村莊與地底兩段見聞，且必須在主世界夜間、遠離村莊的露天空地；召喚時會預留犬神變身所需空間。原本的旅誌儀式仍在。",
          "Can be crafted early, but requires both Village and Underground discoveries, Overworld night, and an open sky far from any village. Space is reserved for transformation. The journal ritual remains available."
        )
      )
    );

    const egg = el("article", "sm-exc-item");
    egg.append(
      el("h3", "", L("封光宇宙蛋", "Veiled Cosmic Egg")),
      el(
        "p",
        "",
        L(
          "法涅斯沿用工作臺有序配方與宇宙蛋，可對空自動尋找露天場地，或點方塊頂面指定位置，皆需開闊天穹。蛋殼展開後托出光核。",
          "Phanes keeps the shaped crafting-table recipe. Use in air to find an open clearing or click a block top to choose the spot; both require open sky."
        )
      )
    );

    const preserved = el("article", "sm-exc-item");
    preserved.append(
      el("h3", "", L("維持原流程的挑戰", "Preserved Routes")),
      el(
        "p",
        "",
        L(
          "前鬼後鬼的雙人登場、黃泉橫穴的開棺與取玉、依地牢房間推進的試煉維持原有流程，避免跳過機關與通關條件。九尾與八幡保留野外遭遇，八幡沿用近身甦醒；俄耳甫斯在野外會先尋臨時掩體，不改永久地形。",
          "Zenki & Goki’s dual entrance, Yomi Cavern’s coffin and magatama, and room-by-room dungeon trials keep their original flow. Nine-Tails and Hachiman also retain wild encounters; Orpheus places temporary cover without altering permanent terrain."
        )
      )
    );

    list.append(inugami, egg, preserved);
    section.append(list);
    return section;
  }

  /* ── Mount synchronously before atlas.js DOMContentLoaded ── */
  stage.replaceChildren(
    buildHero(),
    buildShowcase(),
    buildMethods(),
    buildRules(),
    buildExceptions()
  );

  document.addEventListener("DOMContentLoaded", () => {
    document.title = L(
      "召喚・信物與據點 — 神的瘋狂時節 0.1.3 Wiki",
      "Summoning · Tokens & Sites — God’s Mad Season 0.1.3 Wiki"
    );
  });
})();
