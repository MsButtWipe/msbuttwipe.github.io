{
const main = document.getElementById("main");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ready = p => (p.downloads || []).filter(d => p.repo && d.file);
const status = p => ready(p).length ? ready(p).map(d => d.name).join(", ") : "No downloads yet";
const link = (p, d) => `https://github.com/${p.repo}/releases/latest/download/${encodeURIComponent(d.file)}`;
const items = list => list.map(s => `<li>${esc(s)}</li>`).join("");

const icon = p => `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[p.icon] || ICONS.wrench}</svg>`;

const card = p => `<li><a href="#${p.id}">${icon(p)}<div><h3>${esc(p.name)}</h3><span>${esc(status(p))}</span></div></a></li>`;

const home = () => `<section class="hero"><div class="wrap"><div><h1>${esc(INTRO.title)}</h1><p>${esc(INTRO.text)}</p></div></div></section>
<div class="wrap">${CATEGORIES.map(c => {
  const list = PROJECTS.filter(p => p.category === c.name);
  return list.length ? `<section><h2>${esc(c.name)}</h2><p class="soft">${esc(c.about)}</p><ul class="cards">${list.map(card).join("")}</ul></section>` : "";
}).join("")}</div>`;

const button = (p, d) => p.repo && d.file
  ? `<li><a href="${esc(link(p, d))}"><b>${esc(d.name)}</b><span>Download</span></a></li>`
  : `<li><div><b>${esc(d.name)}</b><span>Not out yet</span></div></li>`;

const page = p => `<section class="hero small"><div class="wrap"><div><a href="#home">All projects</a><h1>${esc(p.name)}</h1></div>${icon(p)}</div></section><div class="wrap read">
<p>${esc(p.intro || "There are no downloads for this project yet.")}</p>${p.needs ? `<p>${esc(p.needs)}</p>` : ""}
${p.downloads ? `<ul class="dl" aria-label="Downloads">${p.downloads.map(d => button(p, d)).join("")}</ul>` : ""}
${p.install ? `<h2>How to install</h2><ol>${items(p.install)}</ol>` : ""}
${p.features ? `<h2>What's different</h2><ul>${items(p.features)}</ul>` : ""}
${p.credits ? `<h2>Credits</h2><p>Built with ${p.credits.map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join(", ")}.</p>` : ""}</div>`;

const show = () => {
  const id = location.hash.slice(1);
  const p = PROJECTS.find(x => x.id === id);
  main.innerHTML = p ? page(p) : home();
  document.title = p ? `${p.name} | MsButtWipe` : "MsButtWipe";
  scrollTo(0, 0);
};
// Settings: light or dark. Follows the device until the visitor picks one.
const root = document.documentElement;
const settings = document.getElementById("settings");
settings.addEventListener("toggle", () => {
  if (settings.open) document.getElementById(getComputedStyle(root).colorScheme === "dark" || (getComputedStyle(root).colorScheme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches) ? "mode-dark" : "mode-light").checked = true;
});
settings.addEventListener("change", e => {
  root.dataset.mode = e.target.value;
  try { localStorage.setItem("mode", e.target.value); } catch {}
});
addEventListener("click", e => { if (!settings.contains(e.target)) settings.open = false; });
addEventListener("keydown", e => { if (e.key === "Escape" && settings.open) { settings.open = false; settings.querySelector("summary").focus(); } });

addEventListener("hashchange", show);
show();
}
