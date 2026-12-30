{
const main = document.getElementById("main");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ready = p => p.paused ? [] : (p.downloads || []).filter(d => p.repo && d.file);
const systems = p => [...new Set([...(p.play ? ["Browser"] : []), ...ready(p).map(d => d.system || d.name)])];
const status = p => systems(p).join(", ") + (p.paused ? `${p.play ? ". " : ""}Downloads paused` : "") || "No downloads yet";
const file = (p, d) => d.file.replace("{v}", p.version);
const link = (p, d) => `https://github.com/${p.repo}/releases/download/v${encodeURIComponent(p.version)}/${encodeURIComponent(file(p, d))}`;
const items = list => list.map(s => `<li>${esc(s)}</li>`).join("");

const icon = p => p.image ? `<img class="icon" src="${esc(p.image)}" alt="" width="256" height="256">` : `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[p.icon] || ICONS.wrench}</svg>`;

const card = p => `<li><a href="#${p.id}">${icon(p)}<div><h3>${esc(p.name)}</h3><span>${esc(status(p))}</span></div></a></li>`;

const home = () => `<section class="hero"><div class="wrap"><div><h1>${esc(INTRO.title)}</h1><p>${esc(INTRO.text)}</p></div></div></section>
<div class="wrap">${CATEGORIES.map(c => {
  const list = PROJECTS.filter(p => p.category === c.name);
  return list.length ? `<section><h2>${esc(c.name)}</h2><p class="soft">${esc(c.about)}</p><ul class="cards">${list.map(card).join("")}</ul></section>` : "";
}).join("")}</div>`;

const button = (p, d) => p.repo && d.file && !p.paused
  ? `<li><a href="${esc(link(p, d))}"><b>${esc(d.name)}</b><span>${esc(d.note || "Download")}</span></a></li>`
  : `<li><div><b>${esc(d.name)}</b><span>${p.paused ? "Paused" : "Not out yet"}</span></div></li>`;

const play = p => `<h2>Play or download</h2><div class="dl"><a class="wide" href="${esc(p.play.url)}" target="_blank" rel="noopener"><b>Play in browser</b><span>Opens in a new tab</span></a></div>
<div class="notes">${p.play.notes.map(n => `<p>${esc(n)}</p>`).join("")}</div>`;

const page = p => `<section class="hero small"><div class="wrap"><div><a href="#home">All projects</a><h1>${esc(p.name)}</h1></div>${icon(p)}</div></section><div class="wrap read">
<p>${esc(p.intro || "There are no downloads for this project yet.")}</p>${p.needs ? `<p>${esc(p.needs)}</p>` : ""}
${p.play ? play(p) : ""}
${p.paused ? `<p class="paused" role="status">${esc(p.paused)}</p>` : ""}
${ready(p).length ? `${p.play ? "" : "<h2>Downloads</h2>"}<p class="soft">Version ${esc(p.version)}. <a href="https://github.com/${esc(p.repo)}">See the project on GitHub</a></p>` : ""}
${p.downloads ? `<ul class="dl" aria-label="Downloads">${p.downloads.map(d => button(p, d)).join("")}</ul>` : ""}
${p.install ? `<h2>How to install</h2><ul>${items(p.install)}</ul>` : ""}
${p.features ? `<h2>What's different</h2><ul>${items(p.features)}</ul>` : ""}
${p.credits ? `<h2>Credits</h2>${p.credits.map(([name, url, before = "", after = ""]) => `<p>${esc(before)} <a href="${esc(url)}">${esc(name)}</a> ${esc(after)}</p>`).join("")}` : ""}</div>`;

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

addEventListener("hashchange", () => {
  show();
  // Keyboard and screen reader users continue from the new page's title
  const title = main.querySelector("h1");
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
});
show();

// Move the buttons to a newer release, if it has every file. Without an answer from GitHub, they stay as they are.
for (const p of PROJECTS.filter(p => ready(p).length)) {
  fetch(`https://api.github.com/repos/${p.repo}/releases/latest`).then(r => r.ok ? r.json() : null).then(release => {
    const version = String(release?.tag_name || "").replace(/^v/, "");
    if (!version || version === p.version || !release.tag_name.startsWith("v")) return;
    const names = release.assets.map(x => x.name);
    if (!ready(p).every(d => names.includes(d.file.replace("{v}", version)))) return;
    p.version = version;
    if (location.hash === "#" + p.id) main.innerHTML = page(p);
  }).catch(() => {});
}
}
