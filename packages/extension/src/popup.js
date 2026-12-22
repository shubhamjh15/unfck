import { search, byId, toolUrl, categoryUrl, categoryName, TOTAL, SITE } from "./search.js";
import { CATEGORIES, POPULAR } from "./catalog.js";

const $ = (id) => document.getElementById(id);
const q = $("q");
const list = $("list");
const shelves = $("shelves");
const ext = typeof chrome !== "undefined" && chrome.tabs?.create;

/* ---------- storage (falls back to localStorage when previewed as a plain page) ---------- */
const store = {
  async get() {
    if (ext) return (await chrome.storage.local.get("recent")).recent ?? [];
    try { return JSON.parse(localStorage.getItem("recent") ?? "[]"); } catch { return []; }
  },
  async set(v) {
    if (ext) return chrome.storage.local.set({ recent: v });
    localStorage.setItem("recent", JSON.stringify(v));
  },
};
let recent = [];

/* ---------- opening pages ---------- */
function open(url, background = false) {
  if (ext) {
    chrome.tabs.create({ url, active: !background });
    if (!background) window.close();
  } else window.open(url, "_blank", "noopener");
}

async function openTool(id, background) {
  recent = [id, ...recent.filter((r) => r !== id)].slice(0, 5);
  await store.set(recent);
  open(toolUrl(id), background);
}

/* ---------- rendering ---------- */
let rows = [];
let active = 0;

function option(t, i) {
  const el = document.createElement("div");
  el.className = "opt";
  el.id = `o${i}`;
  el.setAttribute("role", "option");
  el.dataset.i = i;
  const name = document.createElement("span");
  name.className = "opt__name";
  name.textContent = t.name;
  const cat = document.createElement("span");
  cat.className = "opt__cat";
  cat.textContent = categoryName(t.cat);
  const desc = document.createElement("span");
  desc.className = "opt__desc";
  desc.textContent = t.desc;
  el.append(name, cat, desc);
  return el;
}

function group(label, tools) {
  if (!tools.length) return;
  const h = document.createElement("div");
  h.className = "label group";
  h.setAttribute("role", "presentation");
  h.textContent = label;
  list.append(h);
  for (const t of tools) {
    list.append(option(t, rows.length));
    rows.push(t);
  }
}

function render() {
  const query = q.value.trim();
  list.replaceChildren();
  rows = [];
  if (query) {
    const hits = search(query);
    shelves.hidden = true;
    if (hits.length) group(`${hits.length === 40 ? "Top 40" : hits.length} ${hits.length === 1 ? "match" : "matches"}`, hits);
    else {
      const p = document.createElement("p");
      p.className = "empty";
      const a = document.createElement("a");
      a.href = `${SITE}/tools`;
      a.dataset.open = "";
      a.textContent = `Browse all ${TOTAL} tools`;
      p.append("No tool matches that yet. ", a);
      list.append(p);
    }
  } else {
    shelves.hidden = false;
    group("Recent", recent.map((id) => byId.get(id)).filter(Boolean));
    group("Common tasks", POPULAR.map((id) => byId.get(id)).filter((t) => t && !recent.includes(t.id)).slice(0, 8));
  }
  setActive(0, false);
}

function setActive(i, scroll = true) {
  if (!rows.length) {
    q.removeAttribute("aria-activedescendant");
    return;
  }
  active = (i + rows.length) % rows.length;
  for (const el of list.querySelectorAll(".opt")) el.setAttribute("aria-selected", String(Number(el.dataset.i) === active));
  const el = $(`o${active}`);
  q.setAttribute("aria-activedescendant", el.id);
  if (scroll) el.scrollIntoView({ block: "nearest" });
}

/* ---------- shelves ---------- */
function renderShelves() {
  const ul = $("shelf-list");
  for (const [id, [name, n]] of Object.entries(CATEGORIES)) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = categoryUrl(id);
    a.dataset.open = "";
    const label = document.createElement("span");
    label.textContent = name;
    const count = document.createElement("span");
    count.className = "n";
    count.textContent = n;
    a.append(label, count);
    li.append(a);
    ul.append(li);
  }
}

/* ---------- events ---------- */
q.addEventListener("input", render);
q.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
  else if (e.key === "Enter" && rows[active]) { e.preventDefault(); openTool(rows[active].id, e.ctrlKey || e.metaKey); }
  else if (e.key === "Escape" && q.value) { e.preventDefault(); q.value = ""; render(); }
});
list.addEventListener("mousemove", (e) => {
  const el = e.target.closest(".opt");
  if (el && Number(el.dataset.i) !== active) setActive(Number(el.dataset.i), false);
});
list.addEventListener("click", (e) => {
  const el = e.target.closest(".opt");
  if (el) openTool(rows[Number(el.dataset.i)].id, e.ctrlKey || e.metaKey || e.button === 1);
});
list.addEventListener("auxclick", (e) => {
  const el = e.target.closest(".opt");
  if (el && e.button === 1) openTool(rows[Number(el.dataset.i)].id, true);
});
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-open]");
  if (!a) return;
  e.preventDefault();
  open(a.href, e.ctrlKey || e.metaKey);
});

/* ---------- start ---------- */
$("count").textContent = `${TOTAL} tools`;
q.placeholder = `Search ${TOTAL} tools`;
renderShelves();
recent = await store.get();
// popup.html#q=text opens with a query filled in (used for the store screenshots)
if (location.hash.startsWith("#q=")) q.value = decodeURIComponent(location.hash.slice(3));
render();
q.focus();
