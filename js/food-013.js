(() => {
  "use strict";

  const lang = window.GmsLang;
  const L = (zh, en) => (lang ? lang.L(zh, en) : zh);
  const isEn = Boolean(lang && lang.en);
  const BATCH_SIZE = 60;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function makeImg(src, alt, cls, size) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.className = cls || "";
    img.loading = "lazy";
    img.width = size;
    img.height = size;
    return img;
  }

  function dateDishIndex(total) {
    if (!total) return 0;
    const now = new Date();
    const dayKey = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const hashed = Math.imul(dayKey, 2654435761) >>> 0;
    return hashed % total;
  }

  function init() {
    const opener = document.getElementById("fd-opener");
    const stage = document.getElementById("fd-stage");
    if (!opener || !stage) return;

    document.title = L(
      "食事・三城開飯 — 神的瘋狂時節 0.1.3 Wiki",
      "Three Towns · Dining — God’s Mad Season 0.1.3 Wiki"
    );
    const brandSub = document.querySelector("#topbar .site-brand small");
    if (brandSub) {
      brandSub.textContent = L("官方百科　·　0.1.3", "Official Wiki · 0.1.3");
    }

    const allFood = Array.isArray(window.GmsFood) ? window.GmsFood : [];
    const dishes = allFood.filter((d) => d.kind === "料理");

    // 彙整 17 種廚具與資料中出現的 station，確保不漏掉任何 station
    const stationMap = new Map();
    for (const item of allFood) {
      if (item.kind === "廚具" && item.name && !stationMap.has(item.name)) {
        stationMap.set(item.name, {
          key: item.name,
          zh: item.name,
          en: item.name_en || item.name,
          icon: item.icon || "",
          count: 0
        });
      }
    }
    for (const item of allFood) {
      if (!item.station) continue;
      if (!stationMap.has(item.station)) {
        stationMap.set(item.station, {
          key: item.station,
          zh: item.station,
          en: item.station,
          icon: "",
          count: 0
        });
      }
      stationMap.get(item.station).count += 1;
    }
    const stations = Array.from(stationMap.values());

    // 以 GmsFood 中的食材與名稱做雙語與圖示對照
    const itemByZh = new Map();
    for (const item of allFood) {
      if (item.name && !itemByZh.has(item.name)) {
        itemByZh.set(item.name, item);
      }
    }

    function itemTitle(item) {
      return isEn && item.name_en ? item.name_en : item.name;
    }

    function itemSubTitle(item) {
      return isEn ? item.name : (item.name_en || "");
    }

    function itemDesc(item) {
      return isEn && item.desc_en ? item.desc_en : (item.desc || "");
    }

    function stationLabel(stationKey) {
      if (!stationKey) return "";
      const st = stationMap.get(stationKey);
      return st ? L(st.zh, st.en) : stationKey;
    }

    function kindLabel(kind) {
      const map = {
        "料理": ["料理", "Dishes"],
        "廚具": ["廚具", "Stations"],
        "食材": ["食材", "Ingredients"],
        "裝飾": ["裝飾", "Decor"]
      };
      const pair = map[kind];
      return pair ? L(pair[0], pair[1]) : kind;
    }

    const VANILLA = {"小麥": "Wheat", "海帶": "Kelp", "海帶乾": "Dried Kelp", "雞蛋": "Egg", "馬鈴薯": "Potato", "胡蘿蔔": "Carrot", "生鱈魚": "Raw Cod", "雪球": "Snowball", "糖": "Sugar", "甜莓": "Sweet Berries", "玻璃瓶": "Glass Bottle", "蘋果": "Apple", "生雞肉": "Raw Chicken", "黑色染料": "Black Dye", "甜菜根": "Beetroot", "木棒": "Stick", "青金石": "Lapis Lazuli", "苔蘚方塊": "Moss Block", "生鮭魚": "Raw Salmon", "棕色蘑菇": "Brown Mushroom", "可可豆": "Cocoa Beans", "生豬肉": "Raw Porkchop", "熱帶魚": "Tropical Fish", "竹子": "Bamboo", "生牛肉": "Raw Beef", "粉瓣花": "Pink Petals", "蜂巢": "Honeycomb", "南瓜": "Pumpkin", "河豚": "Pufferfish", "史萊姆球": "Slimeball", "生羊肉": "Raw Mutton", "烈焰粉": "Blaze Powder", "骨頭": "Bone", "鐵粒": "Iron Nugget", "海磷晶體": "Prismarine Crystals", "蜘蛛眼": "Spider Eye", "夜魅皮膜": "Phantom Membrane", "凋零玫瑰": "Wither Rose", "金胡蘿蔔": "Golden Carrot", "金粒": "Gold Nugget"};

    function ingredientLabel(ing) {
      if (VANILLA[ing]) return L(ing, VANILLA[ing]);
      const matched = itemByZh.get(ing);
      if (matched && matched.name_en) {
        return L(ing, matched.name_en);
      }
      if (lang && typeof lang.tr === "function") {
        const translated = lang.tr(ing);
        if (translated && translated !== ing) {
          return L(ing, translated);
        }
      }
      return ing;
    }

    function buildSearchBlob(item) {
      const st = item.station ? stationMap.get(item.station) : null;
      const ingParts = (item.ingredients || []).map((ing) => {
        const matched = itemByZh.get(ing);
        return ing + " " + (matched ? matched.name_en || "" : VANILLA[ing] || "");
      });
      return [
        item.id,
        item.name,
        item.name_en,
        item.kind,
        kindLabel(item.kind),
        item.station,
        st ? st.en : "",
        ...ingParts,
        item.desc,
        item.desc_en
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
    }

    const searchIndex = new Map(allFood.map((item) => [item.id, buildSearchBlob(item)]));

    // 狀態管理
    let dailyIdx = dateDishIndex(dishes.length);
    let activeStation = "";
    let activeKind = "全部";
    let queryText = "";
    let limit = BATCH_SIZE;
    let selectedId = "";

    // =========================================================================
    // 1. 開場：標題、一句話、三步驟 ＋ 今日一品
    // =========================================================================
    const existingCanvas = opener.querySelector("canvas.panorama");
    const openerGrid = el("div", "fd-opener-grid");
    const openerCopy = el("div", "fd-opener-copy");

    const titleEl = document.getElementById("fd-title") || el("h1");
    titleEl.id = "fd-title";
    titleEl.textContent = L("三城開飯", "Three Towns · Dining");
    if (!isEn && window.GmsArt && typeof window.GmsArt.title === "function") {
      window.GmsArt.title(titleEl);
    }

    const leadEl = el(
      "p",
      "fd-lead",
      L(
        "白鷺城、潮見與杉峠的灶火正溫著；拿好材料站到廚具前，就能親手開飯。",
        "In Shirasagi, Shiomi, and Sugitoge, the stoves stay lit; hold an ingredient at any station to start cooking."
      )
    );

    const stepsEl = el("ol", "fd-steps");
    const stepsData = [
      [
        "01",
        L("主手備料", "Main-hand prep"),
        L("主手拿一種材料，其餘所需材料放在背包裡即可。", "Hold one ingredient in your main hand and keep the rest in your pack.")
      ],
      [
        "02",
        L("Ctrl 滾輪選菜", "Ctrl-scroll to pick"),
        L("對著廚具按住 Ctrl 並滾動滾輪，切換當下可做的菜色。", "Aim at a station and hold Ctrl while scrolling to switch dishes.")
      ],
      [
        "03",
        L("長按或抓時機", "Hold or time it"),
        L("長按右鍵做到成菜，也可短按自己抓準翻面、落刀與夾麵的節拍。", "Hold right-click to finish steadily, or tap to time every flip, slice, and lift.")
      ]
    ];
    for (const [num, heading, body] of stepsData) {
      const li = el("li", "fd-step");
      li.append(el("span", "fd-step-num", num));
      const wrap = el("span", "fd-step-body");
      wrap.append(el("strong", "", heading), document.createTextNode(body));
      li.append(wrap);
      stepsEl.append(li);
    }
    openerCopy.append(titleEl, leadEl, stepsEl);
    const theater = el("a", "mc-btn", L("料理特效篇 · 看第一人稱演示", "Food effects · Watch in first person"));
    theater.href = "food-effects.html";
    openerCopy.append(theater);

    // 今日一品容器
    const dailyBox = el("section", "fd-daily");
    dailyBox.setAttribute("aria-label", L("今日一品", "Dish of the Day"));
    const dailyHead = el("div", "fd-daily-head");
    dailyHead.append(el("span", "fd-daily-kicker", L("今日一品", "Dish of the Day")));
    const rerollBtn = el("button", "mc-btn fd-reroll-btn", L("換一道", "Another dish"));
    rerollBtn.type = "button";
    dailyHead.append(rerollBtn);

    const dailyMain = el("div", "fd-daily-main");
    const dailyDesc = el("p", "fd-daily-desc");
    const dailyFoot = el("div", "fd-daily-foot");
    const dailyInspectBtn = el("button", "mc-btn", L("在食帖翻開", "Open in cookbook"));
    dailyInspectBtn.type = "button";
    dailyFoot.append(dailyInspectBtn);
    dailyBox.append(dailyHead, dailyMain, dailyDesc, dailyFoot);

    function renderDaily() {
      dailyMain.replaceChildren();
      const dish = dishes[dailyIdx];
      if (!dish) {
        dailyDesc.textContent = L("未收錄", "Not recorded");
        dailyInspectBtn.hidden = true;
        return;
      }
      dailyInspectBtn.hidden = false;

      if (dish.icon) {
        const iconBox = el("div", "fd-daily-icon-box");
        iconBox.append(makeImg(dish.icon, itemTitle(dish), "fd-daily-icon", 96));
        dailyMain.append(iconBox);
      }

      const info = el("div", "fd-daily-info");
      info.append(el("h2", "fd-daily-name", itemTitle(dish)));
      const sub = itemSubTitle(dish);
      if (sub) info.append(el("div", "fd-daily-sub", sub));
      if (dish.station) {
        info.append(
          el("div", "fd-daily-station", L("廚具：", "Station: ") + stationLabel(dish.station))
        );
      }
      if (dish.ingredients && dish.ingredients.length) {
        const ingRow = el("div", "fd-daily-ings");
        for (const ing of dish.ingredients) {
          const btn = el("button", "fd-ing-btn fd-ing-btn--dark", ingredientLabel(ing));
          btn.type = "button";
          btn.title = L("搜尋此食材：" + ing, "Search ingredient: " + ingredientLabel(ing));
          btn.addEventListener("click", () => searchIngredient(ing, true));
          ingRow.append(btn);
        }
        info.append(ingRow);
      }

      dailyMain.append(info);
      dailyDesc.textContent = itemDesc(dish);
      dailyInspectBtn.onclick = () => jumpToItem(dish.id);
    }

    rerollBtn.addEventListener("click", () => {
      if (dishes.length <= 1) return;
      dailyIdx = (dailyIdx + 37) % dishes.length;
      renderDaily();
    });

    openerGrid.append(openerCopy, dailyBox);
    opener.replaceChildren();
    if (existingCanvas) opener.append(existingCanvas);
    opener.append(openerGrid);
    renderDaily();

    // =========================================================================
    // 2. 廚具列：17 種廚具＋未列在廚具中的 station
    // =========================================================================
    const stationsSec = el("section", "fd-stations-sec");
    stationsSec.setAttribute("aria-labelledby", "fd-stations-h");
    const stationsHead = el("div", "fd-sec-head");
    const stationsTitle = el("h2", "", L("十七座廚具", "Kitchen Stations"));
    stationsTitle.id = "fd-stations-h";
    stationsHead.append(
      stationsTitle,
      el("span", "fd-sec-note", L("點一座器具篩出對應料理，再點一次取消", "Select a station to filter its dishes; click again to clear"))
    );

    const stationBar = el("div", "fd-station-bar");
    stationBar.setAttribute("role", "group");
    stationBar.setAttribute("aria-label", L("廚具篩選", "Filter by kitchen station"));
    const stationButtons = new Map();

    for (const st of stations) {
      const btn = el("button", "fd-station-btn");
      btn.type = "button";
      btn.setAttribute("aria-pressed", "false");
      if (st.icon) {
        btn.append(makeImg(st.icon, "", "fd-station-icon", 28));
      }
      btn.append(
        el("span", "fd-station-label", L(st.zh, st.en)),
        el("span", "fd-station-count", String(st.count))
      );
      btn.addEventListener("click", () => {
        if (activeStation === st.key) {
          activeStation = "";
        } else {
          activeStation = st.key;
          if (activeKind !== "全部" && activeKind !== "料理") {
            activeKind = "料理";
          }
        }
        limit = BATCH_SIZE;
        syncFiltersUI();
        renderCookbook(true);
      });
      stationButtons.set(st.key, btn);
      stationBar.append(btn);
    }
    stationsSec.append(stationsHead, stationBar);

    // =========================================================================
    // 3. 食帖：搜尋、種類切換、結果數、物品欄圖示格、紙頁、60 筆分批、hash
    // =========================================================================
    const cookbookSec = el("section", "fd-cookbook-sec");
    cookbookSec.id = "fd-cookbook";
    cookbookSec.setAttribute("aria-labelledby", "fd-cookbook-h");

    const cookbookHead = el("div", "fd-sec-head");
    const cookbookTitle = el("h2", "", L("食帖圖鑑", "Cookbook Index"));
    cookbookTitle.id = "fd-cookbook-h";
    cookbookHead.append(
      cookbookTitle,
      el("span", "fd-sec-note", L("點選或以鍵盤聚焦任一格，於紙頁查閱詳情", "Click or focus any slot to read its recipe on the sheet"))
    );

    const toolbar = el("div", "fd-toolbar");
    const searchLabel = el("label", "fd-search-label");
    searchLabel.append(document.createTextNode(L("搜尋中英名、食材或廚具", "Search name, ingredient, or station")));
    const queryInput = el("input", "fd-search-input");
    queryInput.id = "fd-query";
    queryInput.type = "search";
    queryInput.placeholder = L("例如：蕎麥麵、小麥、土灶", "e.g. Soba, Rice, Clay Hearth");
    searchLabel.append(queryInput);

    const kindGroup = el("div", "fd-kind-tabs");
    kindGroup.setAttribute("role", "group");
    kindGroup.setAttribute("aria-label", L("種類篩選", "Filter by kind"));
    const kinds = [
      ["全部", L("全部", "All")],
      ["料理", L("料理", "Dishes")],
      ["廚具", L("廚具", "Stations")],
      ["食材", L("食材", "Ingredients")],
      ["裝飾", L("裝飾", "Decor")]
    ];
    const kindButtons = new Map();
    for (const [kVal, kLabel] of kinds) {
      const btn = el("button", "fd-kind-btn", kLabel);
      btn.type = "button";
      btn.setAttribute("aria-pressed", kVal === activeKind ? "true" : "false");
      btn.addEventListener("click", () => {
        activeKind = kVal;
        if (kVal !== "全部" && kVal !== "料理") {
          activeStation = "";
        }
        limit = BATCH_SIZE;
        syncFiltersUI();
        renderCookbook(true);
      });
      kindButtons.set(kVal, btn);
      kindGroup.append(btn);
    }

    const toolbarMeta = el("div", "fd-toolbar-meta");
    const resultCount = el("span", "fd-result-count");
    resultCount.setAttribute("role", "status");
    const clearBtn = el("button", "mc-btn fd-clear-btn", L("清除篩選", "Reset"));
    clearBtn.type = "button";
    clearBtn.hidden = true;
    clearBtn.addEventListener("click", () => {
      activeStation = "";
      activeKind = "全部";
      queryText = "";
      queryInput.value = "";
      limit = BATCH_SIZE;
      syncFiltersUI();
      renderCookbook(true);
    });
    toolbarMeta.append(resultCount, clearBtn);
    toolbar.append(searchLabel, kindGroup, toolbarMeta);

    const split = el("div", "fd-split");
    const gridWrap = el("div", "fd-grid-wrap");
    const gridEl = el("div", "fd-grid");
    gridEl.setAttribute("role", "list");
    gridEl.setAttribute("aria-label", L("食事物品欄", "Culinary inventory grid"));
    const emptyEl = el("div", "fd-empty", L("沒有符合條件的項目。", "No entries match the current filters."));
    emptyEl.hidden = true;
    const moreWrap = el("div", "fd-more-wrap");
    const moreBtn = el("button", "mc-btn fd-more-btn");
    moreBtn.type = "button";
    moreBtn.hidden = true;
    moreWrap.append(moreBtn);
    gridWrap.append(gridEl, emptyEl, moreWrap);

    const sheetEl = el("article", "fd-sheet");
    sheetEl.setAttribute("aria-label", L("料理紙頁", "Dish details"));
    sheetEl.setAttribute("aria-live", "polite");

    split.append(gridWrap, sheetEl);
    cookbookSec.append(cookbookHead, toolbar, split);

    // 目前顯示中的節點對照，讓點擊或聚焦時不必重建網格也不會失去焦點
    let slotNodes = new Map();
    let currentFiltered = [];

    function syncFiltersUI() {
      for (const [k, btn] of stationButtons.entries()) {
        btn.setAttribute("aria-pressed", String(activeStation === k));
      }
      for (const [k, btn] of kindButtons.entries()) {
        btn.setAttribute("aria-pressed", String(activeKind === k));
      }
      clearBtn.hidden = !activeStation && activeKind === "全部" && !queryText.trim();
    }

    function getFiltered() {
      const q = queryText.trim().toLowerCase();
      return allFood.filter((item) => {
        if (activeStation && item.station !== activeStation) return false;
        if (activeKind !== "全部" && item.kind !== activeKind) return false;
        if (q) {
          const blob = searchIndex.get(item.id) || "";
          if (!blob.includes(q)) return false;
        }
        return true;
      });
    }

    function updateHash(id) {
      if (!id) return;
      const targetHash = "#" + encodeURIComponent(id);
      if (location.hash === targetHash) return;
      try {
        history.replaceState(null, "", targetHash);
      } catch {
        // 忽略在極少數環境中 replaceState 的限制
      }
    }

    function renderSheet(item) {
      sheetEl.replaceChildren();
      if (!item) {
        sheetEl.append(el("p", "fd-sheet-desc", L("從左側格位選一道料理或器具查看。", "Choose a slot to read its entry.")));
        return;
      }

      const head = el("div", item.icon ? "fd-sheet-head" : "fd-sheet-head no-icon");
      if (item.icon) {
        const iconBox = el("div", "fd-sheet-icon-box");
        iconBox.append(makeImg(item.icon, itemTitle(item), "fd-sheet-icon", 64));
        head.append(iconBox);
      }
      const headCopy = el("div");
      headCopy.append(el("span", "fd-sheet-badge", kindLabel(item.kind)));
      headCopy.append(el("h3", "fd-sheet-title", itemTitle(item)));
      const sub = itemSubTitle(item);
      if (sub) headCopy.append(el("div", "fd-sheet-alt", sub));
      head.append(headCopy);
      sheetEl.append(head);
      if (item.kind === "料理") {
        const watch = el("a", "mc-btn", L("看取食與下廚演示", "Watch eating and cooking"));
        watch.href = "food-effects.html#" + item.id;
        sheetEl.append(watch);
      }

      const hasStation = Boolean(item.station);
      const hasIngredients = Boolean(item.ingredients && item.ingredients.length);
      if (hasStation || hasIngredients) {
        const meta = el("div", "fd-sheet-meta");
        if (hasStation) {
          const row = el("div", "fd-sheet-row");
          row.append(
            el("span", "fd-sheet-label", L("廚具", "Station")),
            el("span", "fd-sheet-val", stationLabel(item.station))
          );
          meta.append(row);
        }
        if (hasIngredients) {
          const row = el("div", "fd-sheet-row");
          row.append(el("span", "fd-sheet-label", L("食材", "Ingredients")));
          const ingWrap = el("div", "fd-ing-list");
          for (const ing of item.ingredients) {
            const btn = el("button", "fd-ing-btn");
            btn.type = "button";
            const matched = itemByZh.get(ing);
            if (matched && matched.icon) {
              btn.append(makeImg(matched.icon, "", "fd-ing-mini-icon", 18));
            }
            btn.append(document.createTextNode(ingredientLabel(ing)));
            btn.title = L("搜尋此食材：" + ing, "Search ingredient: " + ingredientLabel(ing));
            btn.addEventListener("click", () => searchIngredient(ing, false));
            ingWrap.append(btn);
          }
          row.append(ingWrap);
          meta.append(row);
        }
        sheetEl.append(meta);
      }

      const desc = itemDesc(item);
      if (desc) {
        sheetEl.append(el("p", "fd-sheet-desc", desc));
      }
      sheetEl.append(el("p", "fd-sheet-id", item.id));
    }

    function selectItem(item, shouldUpdateHash) {
      if (!item) {
        selectedId = "";
        renderSheet(null);
        return;
      }
      selectedId = item.id;
      for (const [id, node] of slotNodes.entries()) {
        const isCurrent = id === selectedId;
        node.classList.toggle("is-selected", isCurrent);
        node.setAttribute("aria-pressed", String(isCurrent));
      }
      renderSheet(item);
      if (shouldUpdateHash) updateHash(item.id);
    }

    function renderCookbook(updateHashOnPick) {
      currentFiltered = getFiltered();
      const total = currentFiltered.length;
      const visible = currentFiltered.slice(0, limit);

      const stationNote = activeStation ? " · " + stationLabel(activeStation) : "";
      resultCount.textContent = L(
        "共 " + total + " 項" + stationNote,
        total + " entries" + stationNote
      );

      gridEl.replaceChildren();
      slotNodes = new Map();
      gridEl.hidden = total === 0;
      emptyEl.hidden = total > 0;

      if (total > 0) {
        let selectedItem = currentFiltered.find((d) => d.id === selectedId);
        if (!selectedItem) {
          selectedItem = visible[0];
          selectedId = selectedItem.id;
        } else {
          const idx = currentFiltered.indexOf(selectedItem);
          if (idx >= limit) {
            limit = Math.ceil((idx + 1) / BATCH_SIZE) * BATCH_SIZE;
          }
        }
        const finalVisible = currentFiltered.slice(0, limit);

        for (const item of finalVisible) {
          const btn = el("button", "fd-slot");
          btn.type = "button";
          btn.dataset.kind = item.kind || "";
          btn.dataset.id = item.id;
          const label = itemTitle(item);
          btn.title = label;
          btn.setAttribute("aria-label", label);
          const isCurrent = item.id === selectedId;
          if (isCurrent) btn.classList.add("is-selected");
          btn.setAttribute("aria-pressed", String(isCurrent));

          if (item.icon) {
            btn.append(makeImg(item.icon, label, "fd-slot-icon", 40));
          } else {
            btn.append(el("span", "fd-no-icon", label.slice(0, 1) || "◆"));
          }
          btn.append(el("span", "fd-slot-kind"));

          btn.addEventListener("click", () => selectItem(item, true));
          btn.addEventListener("focus", () => selectItem(item, true));

          slotNodes.set(item.id, btn);
          gridEl.append(btn);
        }

        const remaining = total - finalVisible.length;
        if (remaining > 0) {
          moreBtn.hidden = false;
          moreBtn.textContent = L(
            "再看一些（還有 " + remaining + " 項）",
            "Show more (" + remaining + " left)"
          );
        } else {
          moreBtn.hidden = true;
        }

        renderSheet(selectedItem);
        if (updateHashOnPick) updateHash(selectedItem.id);
      } else {
        moreBtn.hidden = true;
        renderSheet(null);
      }
    }

    moreBtn.addEventListener("click", () => {
      limit += BATCH_SIZE;
      renderCookbook(false);
    });

    // 鍵盤左右鍵在物品欄格位間移動
    gridEl.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const focused = document.activeElement;
      if (!focused || !focused.classList.contains("fd-slot")) return;
      const next = e.key === "ArrowRight" ? focused.nextElementSibling : focused.previousElementSibling;
      if (next && next.classList.contains("fd-slot")) {
        e.preventDefault();
        next.focus();
      }
    });

    queryInput.addEventListener("input", () => {
      queryText = queryInput.value;
      limit = BATCH_SIZE;
      syncFiltersUI();
      renderCookbook(false);
    });

    function searchIngredient(ing, scrollToCookbook) {
      activeStation = "";
      activeKind = "全部";
      queryText = ing;
      queryInput.value = ing;
      limit = BATCH_SIZE;
      syncFiltersUI();
      renderCookbook(true);
      if (scrollToCookbook) {
        cookbookSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function jumpToItem(id) {
      const target = allFood.find((d) => d.id === id);
      if (!target) return;
      const inCurrent = getFiltered().some((d) => d.id === id);
      if (!inCurrent) {
        activeStation = "";
        activeKind = "全部";
        queryText = "";
        queryInput.value = "";
        syncFiltersUI();
      }
      selectedId = id;
      const idx = getFiltered().findIndex((d) => d.id === id);
      if (idx >= limit) {
        limit = Math.ceil((idx + 1) / BATCH_SIZE) * BATCH_SIZE;
      }
      renderCookbook(true);
      const slot = slotNodes.get(id);
      if (slot) {
        slot.focus({ preventScroll: true });
      }
      sheetEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // =========================================================================
    // 4. 吃的規矩：五件最值得知道的事（對應 GmsFood 圖示，找不到就不放圖）
    // =========================================================================
    const rulesSec = el("section", "fd-rules-sec");
    rulesSec.setAttribute("aria-labelledby", "fd-rules-h");
    const rulesHead = el("div", "fd-sec-head");
    const rulesTitle = el("h2", "", L("吃的規矩", "Rules of the Table"));
    rulesTitle.id = "fd-rules-h";
    rulesHead.append(
      rulesTitle,
      el("span", "fd-sec-note", L("下廚前與開動時，五件不可不知的規矩", "Five things to mind before you cook or take a seat"))
    );

    const rulesData = [
      {
        match: (d) => d.name.includes("讚岐"),
        title: L("讚岐烏龍要踩麵", "Tread the Dough for Sanuki Udon"),
        action: L(
          "在砧板前備好小麥、海帶與雞蛋，包好麵團後左右腳交替踩麵，折回再踩再擀平切條。",
          "Set wheat, kelp, and egg at the board, wrap the dough, tread with alternating feet, fold, tread again, then roll and cut."
        ),
        see: L(
          "飯屋裡能看見居民在檯面上示範踩麵，隨時都能接手。",
          "At the inn, townsfolk demonstrate noodle-treading right on the counter."
        )
      },
      {
        match: (d) => d.name.includes("盛岡"),
        title: L("盛岡蕎麥麵添碗", "Second Helpings of Wanko Soba"),
        action: L(
          "在土灶備小麥、海帶乾與竹子做成蕎麥麵放進背包，到能添麵的空閒居民身旁開吃。",
          "Cook the noodles on a clay hearth with wheat, dried kelp, and bamboo, keep them in your pack, and eat beside an idle server."
        ),
        see: L(
          "碗一空他便從背包遞上下一份，碗蓋越疊越高，吃到第十碗後可得玉露。",
          "Each empty bowl draws another portion while lids stack beside you, yielding gyokuro tea after the tenth bowl."
        )
      },
      {
        match: (d) => d.name.includes("人魚刺身"),
        title: L("人魚刺身的鮮度", "Freshness of Mermaid Sashimi"),
        action: L(
          "留意帶在身上的遊戲時間，就算收進便當盒再拿出來也會繼續計算經過的時間。",
          "Mind the in-game hours passing; even inside a bento box, it keeps tracking elapsed time."
        ),
        see: L(
          "隔夜後魚肉會浮出不同的幽光，入口後的反應與臉側的鱗片也跟著不同。",
          "Overnight, the flesh shifts in glow, and its aftereffect and cheek scales change with freshness."
        )
      },
      {
        match: (d) => d.name.includes("彼岸花毒膳"),
        title: L("彼岸花毒膳先飲酒", "Drink Before the Yomi Lily Banquet"),
        action: L(
          "先飲酒能護住下一份，或吃完立刻飲酒解去那一份的餘毒；倒下時同伴可空手扶起。",
          "Drink alcohol beforehand to shield the next serving, or right after to clear its toxin; an ally can lift you empty-handed if you fall."
        ),
        see: L(
          "若不配酒，毒膳會讓傷口難以痊癒；被扶起來後餘毒仍需另外處理。",
          "Without drink, wounds refuse to close, and even after being helped up the lingering toxin remains."
        )
      },
      {
        match: (d) => d.name.includes("不請自來"),
        title: L("不請自來的小客人", "An Uninvited Small Guest"),
        action: L(
          "煮好這道特盛殘菜鍋並吃到見底，留在原地稍等片刻。",
          "Finish eating this crowded leftover hotpot and wait quietly in place for a moment."
        ),
        see: L(
          "有時身旁會多出一位戴著斗笠的小客人，記得多擺副碗筷。",
          "Now and then a small straw-hatted guest appears beside you—better set out an extra pair of chopsticks."
        )
      }
    ];

    const rulesList = el("div", "fd-rules-list");
    for (const rule of rulesData) {
      const dish = allFood.find(rule.match);
      const hasIcon = Boolean(dish && dish.icon);
      const row = el("article", hasIcon ? "fd-rule-row" : "fd-rule-row no-icon");
      if (hasIcon) {
        const iconBox = el("div", "fd-rule-icon-box");
        iconBox.append(makeImg(dish.icon, itemTitle(dish), "fd-rule-icon", 48));
        row.append(iconBox);
      }
      const copy = el("div", "fd-rule-copy");
      copy.append(
        el("h3", "", rule.title),
        el("p", "fd-rule-do", rule.action),
        el("p", "fd-rule-see", rule.see)
      );
      row.append(copy);

      if (dish) {
        const jumpBtn = el("button", "mc-btn fd-rule-jump", itemTitle(dish));
        jumpBtn.type = "button";
        jumpBtn.addEventListener("click", () => jumpToItem(dish.id));
        row.append(jumpBtn);
      }
      rulesList.append(row);
    }
    rulesSec.append(rulesHead, rulesList);

    // =========================================================================
    // 5. 最後一行
    // =========================================================================
    const closing = el(
      "p",
      "fd-closing",
      L(
        "錯過節拍仍有能填肚子的失手料理；做到一半停手會保留食材；副手拿著便當盒下廚可直接裝盒。",
        "Missing the beat still yields an edible mishap; stepping away mid-cook keeps your ingredients; holding a bento box in your off-hand packs finished dishes straight inside."
      )
    );

    stage.append(stationsSec, cookbookSec, rulesSec, closing);

    // 初始化 hash 或預設第一項
    function readHashId() {
      if (!location.hash || location.hash.length < 2) return "";
      try {
        return decodeURIComponent(location.hash.slice(1));
      } catch {
        return "";
      }
    }

    const initialHash = readHashId();
    const initialTarget = initialHash ? allFood.find((d) => d.id === initialHash) : null;
    if (initialTarget) {
      selectedId = initialTarget.id;
      const idx = allFood.indexOf(initialTarget);
      if (idx >= limit) {
        limit = Math.ceil((idx + 1) / BATCH_SIZE) * BATCH_SIZE;
      }
    }

    syncFiltersUI();
    renderCookbook(false);

    window.addEventListener("hashchange", () => {
      const nextId = readHashId();
      if (nextId && nextId !== selectedId) {
        jumpToItem(nextId);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
