"use strict";
(() => {
  const key = value => String(value ?? "").trim().toLocaleLowerCase("fr");
  function values(items, field) {
    const unique = new Map();
    for (const item of items) {
      const value = String(item.main?.[field] ?? "").trim();
      if (!unique.has(key(value))) unique.set(key(value), value);
    }
    return [...unique].sort((a, b) => a[1].localeCompare(b[1], "fr"));
  }
  function groupOf(item, brands, materials) {
    if (brands.size && !brands.has(key(item.main?.brand_name))) return null;
    if (materials.size && !materials.has(key(item.main?.material_type))) return null;
    if (item.completed_at) return "completed";
    if (!item.in_stock) return null;
    return item.usage_state === "stock" ? "stock" : item.usage_state === "in_service" ? "production" : "all";
  }
  function matches(item, view, brands, materials) {
    const group = groupOf(item, brands, materials);
    return Boolean(group && (view === "all" || view === group));
  }
  const normalize = value => key(value).normalize("NFD").replace(/\p{M}/gu, "");
  function searchPredicate(search) {
    const query = normalize(search);
    if (!query) return () => true;
    // A reference in another spool's notes must never count as a number match.
    if (/^b\d{1,18}$/.test(query)) {
      const id = "b" + query.slice(1).replace(/^0+(?=\d)/, "").padStart(4, "0");
      return item => key(item.spool_number) === id;
    }
    const words = query.split(/\s+/);
    return item => {
      const text = normalize([item.spool_number, item.notes, item.uid,
        ...Object.values(item.main || {}), ...Object.values(item.aux || {})].join(" "));
      return words.every(word => text.includes(word));
    };
  }
  function select(items, view, brands, materials, search) {
    const found = searchPredicate(search);
    const counts = {production: 0, stock: 0, completed: 0, all: 0};
    const visible = [];
    for (const item of items) {
      const group = groupOf(item, brands, materials);
      if (!group || !found(item)) continue;
      if (group !== "all") counts[group]++;
      counts.all++;
      if (view === "all" || view === group) visible.push(item);
    }
    if (view === "completed") visible.sort((a, b) => b.completed_at.localeCompare(a.completed_at));
    return {visible, counts};
  }
  window.OPT_INVENTORY_FILTERS = {values, matches, select};
})();
