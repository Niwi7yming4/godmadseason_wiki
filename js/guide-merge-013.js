(() => {
  "use strict";
  const data = window.WIKI_DATA;
  const catalog = data.catalog;
  const life = GmsGuideLife, items = GmsGuideItems, pictures = GmsGuidePictures;
  const wild = GmsGuideWild;
  const allowed = id => !id.startsWith("phanes");
  const index = rows => new Map(rows.map(row => [row.id, row]));
  // The standalone food page loads its own dishes after the catalogue scripts.
  const food = index(window.GmsFood || []);
  const names = {};
  // Recipes also contain arrays of ingredients and pattern strings. Only bilingual pairs collapse.
  function local(value) {
    if (Array.isArray(value)) {
      if (typeof value[0] === "string" && value.length === 2 && /[一-鿿]/.test(value[0]) && !/[一-鿿]/.test(value[1])) {
        names[value[0]] = value[1];
        return value[0];
      }
      return value.map(local);
    }
    if (value && typeof value === "object")
      return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, local(v)]));
    return value;
  }
  function fill(row, source, icon) {
    if (!row.desc && source?.desc) row.desc = local(source.desc);
    if (!row.tips?.length && source?.tips?.length) row.tips = source.tips.map(local);
    if (!row.icon && icon) row.icon = icon;
  }
  function append(rows, entries) {
    const existing = index(rows);
    for (const [id, source] of Object.entries(entries)) {
      if (!allowed(id) || existing.has(id)) continue;
      const row = {id, name:local(source.name), category:source.category, status:"0.1.3", new:true};
      if (source.id) {
        Object.assign(row, local(source));
        if (row.icon?.includes(":")) delete row.icon;
        row.icon ||= pictures.icons[row.resultId?.split(":")[1]] || food.get(row.resultId?.split(":")[1])?.icon;
      } else {
        // A creature and its ingredient can share a Chinese name but differ in English.
        row.name_en = source.name[1];
        row.tips = [];
        if (entries === life.add) row.moves = [];
        const book = entries === life.add && wild[id];
        // Shared wildlife IDs use a creature card for the source and an inventory sprite for the ingredient.
        const sprite = entries === items.add && wild[id]
          ? "assets/curseforge/0.1.3/guide/icons/item_" + id + ".png"
          : pictures.icons[id];
        fill(row, book || source, book?.icon || sprite);
      }
      rows.push(row);
      existing.set(id, row);
    }
  }
  for (const rows of new Set([catalog.entities, data.entities, data.bosses])) {
    for (const row of rows) if (allowed(row.id)) fill(row, life.fill[row.id], pictures.icons[row.id]);
    if (rows !== data.bosses) append(rows, life.add);
  }
  for (const row of catalog.items) if (allowed(row.id)) fill(row, GmsGuideFill.items[row.id], pictures.icons[row.id]);
  append(catalog.items, items.add);
  for (const page of ["recipes","world","advancements"]) append(catalog[page], GmsGuideFill[page]);
  if (data.advancements !== catalog.advancements) append(data.advancements, GmsGuideFill.advancements);

  const entities = index(catalog.entities), objects = index(catalog.items);
  const rows = new Map();
  function connect(source, label, target) {
    if (!source || !target || !allowed(source.id) || !allowed(target.id)) return;
    if (!rows.has(source)) rows.set(source, new Map());
    const groups = rows.get(source);
    if (!groups.has(label)) groups.set(label, new Set());
    groups.get(label).add(target);
  }
  function drop(animal, item) {
    connect(animal, wild[animal?.id] ? "物產" : "掉落", item);
    connect(item, "來源", animal);
  }
  for (const [id, entry] of Object.entries(life.add)) {
    const animal = entities.get(id), book = wild[id];
    for (const key of [...new Set([...(book?.drops || []), ...entry.drops])]) drop(animal, objects.get(key));
    for (const key of entry.near) connect(animal, "相關", entities.get(key));
    for (const key of book?.dishes || []) connect(animal, "上桌", food.get(key));
    for (const key of book?.picnic || []) connect(animal, "邀牠吃", food.get(key));
  }
  for (const [id, entry] of Object.entries(items.add)) {
    const item = objects.get(id);
    for (const key of entry.from) drop(entities.get(key), item);
    for (const key of entry.makes) connect(item, "做成", objects.get(key) || food.get(key));
  }
  for (const dish of food.values()) names[dish.name] ??= dish.name_en;
  Object.assign(GmsNames, life.categories, items.categories, names);
  GmsGuideDictionary({...life.categories, ...items.categories, ...names});
  // The book replaces the entire wildlife tip set. Other hints include interaction advice.
  const omitTips = new Set(Object.keys(wild));
  window.GmsGuide = {wild, rows, entities, objects, food, omitTips,
    motion:id => wild[id]?.motion || pictures.life[id]};
})();
