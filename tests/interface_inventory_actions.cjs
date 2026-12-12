// Run the real inventory handlers against delayed, local-only responses.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "../openprinttag_app/static");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const elements = new Map(), requests = [], replies = [];
class Element {
  constructor() {
    this.dataset = {}; this.events = {}; this.classList = {add() {}, remove() {}, toggle() {}};
  }
  addEventListener(name, fn) { this.events[name] = fn; }
  click() { if (!this.disabled) this.events.click({currentTarget: this}); }
  setAttribute(name, value) { this[name] = value; }
  showModal() { this.open = true; }
  close() { this.open = false; }
}
for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) elements.set(id, new Element());
const el = id => { assert.ok(elements.has(id), id); return elements.get(id); };
const document = {
  getElementById: el, createElement: () => new Element(), querySelectorAll: () => [],
  addEventListener() {}, dispatchEvent() {}, visibilityState: "visible",
};
const window = {addEventListener() {}, OPT_I18N: {
  init() {}, locale: () => "fr-FR", messages: value => value, message: value => value,
  msg: (text, ...args) => text.replace(/\{(\d+)\}/g, (_, n) => args[n]),
  text: (element, value) => { element.textContent = String(value); },
  attribute: (element, name, value) => element.setAttribute(name, value),
}};
const source = fs.readFileSync(path.join(root, "app.js"), "utf8").replace("  start();", `
  window.test = {state, completionButton, openSpoolAction, updateSpoolNotes, renderSpoolNotes, refreshStock, refreshStatus};
  renderInventory = renderLoadedSpools = renderStatus = showDetail = () => {};
`);
vm.runInNewContext(source, {
  window, document, Intl, AbortController, CustomEvent: class {},
  setTimeout() {}, clearTimeout() {}, setInterval() {}, clearInterval() {},
  fetch: async (url, options) => {
    requests.push({url, body: JSON.parse(options.body || "{}")});
    assert.ok(replies.length, url);
    const reply = await replies.shift();
    return {ok: !reply.error, status: reply.error || 200, text: async () => JSON.stringify(reply)};
  },
});
const tick = () => new Promise(resolve => setImmediate(resolve));
const {state, completionButton, openSpoolAction, updateSpoolNotes, renderSpoolNotes, refreshStock, refreshStatus} = window.test;
const a = {id: "a", version: 3, spool_number: "B0042", main: {material_name: "PLA"}, in_stock: true, notes: "A", notes_revision: 1};
const b = {...a, id: "b", spool_number: "B0043", notes: "B", connect_manual_hold: true};
state.status = {local_station: true, station_access: true, inventory_revision: 1, library_revision: 0,
  inventory_notes_revision: 0, reader: {connected: true}};
state.schema.main = [{}];
state.notesRevision = state.libraryRevision = 0;
const confirm = el("spool-action-confirm"), cancel = el("spool-action-cancel");
(async () => {
  completionButton(a).click();
  assert.equal(el("spool-action-item").textContent, "B0042 · PLA");
  cancel.click();
  openSpoolAction("remove", a);
  el("spool-action-dialog").events.cancel({preventDefault() {}});
  assert.equal(requests.length, 0);
  let release;
  const delayed = () => new Promise(resolve => { release = resolve; });
  replies.push(delayed(), {items: [b]});
  completionButton(a).click();
  state.detailItem = b;
  confirm.click(); confirm.click();
  assert.ok(cancel.disabled);
  assert.deepEqual(requests, [{url: "/api/inventory/a/complete", body: {version: 3}}]);
  release({error: 409, detail: "Conflit"}); await tick();
  assert.equal(el("spool-action-error").textContent, "Conflit");
  assert.ok(confirm.disabled);
  cancel.click();
  state.status.station_access = false;
  openSpoolAction("resume", b);
  assert.equal(state.spoolAction, null);
  state.status.station_access = true;
  replies.push({item: b}, {items: [b]});
  openSpoolAction("resume", b); confirm.click(); await tick();
  assert.deepEqual(requests[2], {url: "/api/printer/connect/resume/b", body: {version: 3}});
  assert.equal(el("spool-action-dialog").open, false);

  // Neither saving nor reloading A may overwrite B's open draft.
  el("detail-dialog").showModal();
  for (const save of [false, true]) {
    state.detailItem = a; renderSpoolNotes(a);
    replies.push(delayed());
    if (save) replies.push({items: [a, b]});
    const pending = updateSpoolNotes(save);
    state.detailItem = b; renderSpoolNotes(b);
    el("spool-notes").value = "Draft B"; el("spool-notes").events.input();
    release({...a, notes: "Updated A"}); await pending;
    assert.equal(state.detailItem.id, b.id);
    assert.equal(el("spool-notes").value, "Draft B");
  }
  replies.push(delayed(), {items: [b]});
  const old = refreshStock();
  await refreshStock();
  release({items: [a]}); await old;
  assert.equal(state.inventory[0].id, b.id);
  const next = {...state.status, inventory_revision: 2};
  replies.push(next, {error: 503, detail: "Offline"}, next, {items: [a]});
  await refreshStatus();
  assert.equal(state.inventoryRevision, 1);
  await refreshStatus();
  assert.equal(state.inventoryRevision, 2);
  assert.equal(state.inventory[0].id, a.id);
  assert.equal(replies.length, 0);
  console.log("Inventory confirmations, conflicts, access, notes, late responses and retry verified.");
})().catch(error => { console.error(error); process.exitCode = 1; });
