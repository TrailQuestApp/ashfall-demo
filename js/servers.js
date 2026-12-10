(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var esc = A.esc;
var icon = A.icon;
function watchInto(server, ctx) {
if (!A.integrations) return;
A.integrations.watch(server, function (status) {
A.$$('[data-status-slot="' + server.id + '"]', ctx).forEach(function (el) { el.innerHTML = A.ui.status(status); });
A.$$('[data-players-slot="' + server.id + '"]', ctx).forEach(function (el) { el.innerHTML = A.ui.players(status, server); });
A.$$('[data-players-text="' + server.id + '"]', ctx).forEach(function (el) {
if (status.state === "online" && typeof status.players === "number") {
var max = status.maxPlayers || server.maxPlayers;
el.innerHTML = A.format.number(status.players) + " <small>/ " + A.format.number(max) + "</small>" +
(status.isDemo ? ' <span class="status__tag">Sample</span>' : "");
el.classList.remove("statusbar__value--muted");
} else if (status.state === "loading") {
el.innerHTML = '<span class="skeleton"></span>';
} else {
el.innerHTML = "— <small>/ " + (server.maxPlayers ? A.format.number(server.maxPlayers) : "—") + "</small>";
el.classList.add("statusbar__value--muted");
}
});
});
}
function nextWipeText(server) {
var t = A.wipe.next(server.wipe);
return t ? { at: t, text: A.format.wipeDate(new Date(t)) } : null;
}
function renderStatusbar(mount) {
var server = A.server.byId(A.get("home.hero.primaryServerId"));
if (!server) {
mount.innerHTML = '<div class="state">' + icon("server") + '<p class="state__title">No servers configured</p><p>Add a server to the <code>servers</code> list in js/config.js.</p></div>';
return;
}
var wipe = nextWipeText(server);
mount.innerHTML =
'<div class="statusbar" role="group" aria-label="Server status overview">' +
'<div class="statusbar__cell statusbar__cell--server">' +
'<span class="statusbar__label">Server</span>' +
'<span class="statusbar__value" title="' + esc(server.name) + '">' + esc(server.name) + "</span>" +
'<span data-status-slot="' + esc(server.id) + '"></span>' +
"</div>" +
'<div class="statusbar__cell">' +
'<span class="statusbar__label">Players</span>' +
'<span class="statusbar__value" data-players-text="' + esc(server.id) + '"></span>' +
"</div>" +
'<div class="statusbar__cell">' +
'<span class="statusbar__label">Map size</span>' +
'<span class="statusbar__value">' + (server.mapSize ? A.format.number(server.mapSize) : "—") + "</span>" +
"</div>" +
'<div class="statusbar__cell">' +
'<span class="statusbar__label">Next wipe</span>' +
(wipe
? '<span class="statusbar__value" data-countdown="' + wipe.at + '" title="' + esc(wipe.text) + '">' + esc(A.wipe.short(wipe.at - Date.now())) + "</span>"
: '<span class="statusbar__value statusbar__value--muted">To be announced</span>') +
"</div>" +
'<div class="statusbar__cell statusbar__cell--ip">' +
'<span class="statusbar__label">Server IP</span>' +
'<div class="statusbar__ip">' +
'<span class="mono">' + esc(A.server.address(server)) + "</span>" +
'<button class="btn btn--sm" type="button" data-copy="' + esc(A.server.copyValue(server)) + '" aria-label="Copy server address">' +
icon("copy") + "<span data-copy-label>Copy IP</span></button>" +
"</div>" +
"</div>" +
"</div>";
watchInto(server, mount);
mount.addEventListener("ashfall:countdown-end", function () { renderStatusbar(mount); });
}
function rowMarkup(server, i) {
return '<article class="server-row" data-reveal style="--i:' + i + '">' +
'<div class="server-row__main">' +
'<h3 class="server-row__name">' + esc(server.name) + "</h3>" +
'<div class="server-row__tags">' +
(server.mode ? '<span class="badge">' + esc(server.mode) + "</span>" : "") +
(server.region ? '<span class="badge">' + esc(server.region) + "</span>" : "") +
"</div>" +
"</div>" +
'<div class="server-row__cell server-row__cell--status">' +
'<span class="server-row__label">Status</span>' +
'<span data-status-slot="' + esc(server.id) + '"></span>' +
"</div>" +
'<div class="server-row__cell server-row__cell--players">' +
'<span class="server-row__label">Players</span>' +
'<div data-players-slot="' + esc(server.id) + '"></div>' +
"</div>" +
'<div class="server-row__actions">' + A.ui.serverButtons(server, { size: "sm" }) + "</div>" +
"</article>";
}
function renderList(mount) {
var all = A.server.all();
var limit = +mount.getAttribute("data-limit") || +A.get("home.servers.limit", 3) || all.length;
var list = all.slice(0, limit);
if (!list.length) {
mount.innerHTML = '<div class="state">' + icon("server") + '<p class="state__title">No servers yet</p><p>Servers added in js/config.js appear here.</p></div>';
return;
}
mount.innerHTML = list.map(rowMarkup).join("");
list.forEach(function (s) { watchInto(s, mount); });
}
function cardMarkup(server, i) {
var wipe = nextWipeText(server);
var bp = server.blueprints ? A.wipe.describe(server.blueprints) : "";
var tags = (server.tags || []).map(function (t) { return '<span class="badge">' + esc(t) + "</span>"; }).join("");
return '<article class="server-card" id="server-' + esc(server.id) + '" data-reveal style="--i:' + (i % 4) + '"' +
' data-mode="' + esc(server.mode || "") + '" data-region="' + esc(server.region || "") + '"' +
' data-search="' + esc([server.name, server.description, server.mode, server.region, server.location].concat(server.tags || []).join(" ").toLowerCase()) + '">' +
'<div class="server-card__top">' +
'<div class="server-row__tags">' + (server.mode ? '<span class="badge badge--accent">' + esc(server.mode) + "</span>" : "") + tags + "</div>" +
'<span data-status-slot="' + esc(server.id) + '"></span>' +
"</div>" +
"<div>" +
'<h2 class="server-card__title">' + esc(server.name) + "</h2>" +
"</div>" +
(server.description ? '<p class="server-card__desc">' + esc(server.description) + "</p>" : "") +
'<dl class="server-card__specs">' +
'<div class="server-card__spec"><dt>Region</dt><dd title="' + esc(server.location || "") + '">' + esc(server.location || server.region || "—") + "</dd></div>" +
'<div class="server-card__spec"><dt>Map size</dt><dd>' + (server.mapSize ? A.format.number(server.mapSize) : "—") + "</dd></div>" +
'<div class="server-card__spec"><dt>Group limit</dt><dd>' + esc(server.groupLimit || "—") + "</dd></div>" +
"</dl>" +
'<div class="server-row__cell"><span class="server-row__label">Players</span><div data-players-slot="' + esc(server.id) + '"></div></div>' +
'<div class="server-card__address">' +
'<code aria-label="Server address">' + esc(A.server.address(server)) + "</code>" +
'<button class="btn btn--sm" type="button" data-copy="' + esc(A.server.copyValue(server)) + '" aria-label="Copy connect command for ' + esc(server.name) + '">' +
icon("copy") + "<span data-copy-label>Copy IP</span></button>" +
"</div>" +
'<div class="server-card__foot">' +
'<div class="server-card__wipe">' + icon("calendar") +
"<span>" + esc(A.wipe.describe(server.wipe) || "Wipe schedule TBA") +
(wipe ? '<br><span class="muted">Next: ' + esc(wipe.text) + ' · in <span data-countdown="' + wipe.at + '">' + esc(A.wipe.short(wipe.at - Date.now())) + "</span></span>" : "") +
(bp ? '<br><span class="muted">Blueprints: ' + esc(bp) + "</span>" : "") +
"</span>" +
"</div>" +
'<div class="server-card__actions">' +
'<a class="btn btn--primary btn--sm" href="' + esc(A.server.connectUrl(server)) + '" data-connect="' + esc(A.server.copyValue(server)) + '" aria-label="Connect to ' + esc(server.name) + '">' + icon("play") + "Connect</a>" +
"</div>" +
"</div>" +
"</article>";
}
function unique(list, key) {
var seen = {};
var out = [];
list.forEach(function (s) {
var v = s[key];
if (v && !seen[v]) { seen[v] = 0; out.push(v); }
if (v) seen[v]++;
});
return out.map(function (v) { return { value: v, count: seen[v] }; });
}
function renderGrid(grid) {
var all = A.server.all();
if (!all.length) {
grid.outerHTML = '<div class="state">' + icon("server") + '<p class="state__title">No servers configured</p><p>Add servers to js/config.js to list them here.</p></div>';
return;
}
grid.innerHTML = all.map(cardMarkup).join("");
all.forEach(function (s) { watchInto(s, grid); });
var filterMount = A.$("[data-server-filters]");
var min = +A.get("settings.serverFiltersMinimum", 4);
if (!filterMount || all.length < min) {
if (filterMount) filterMount.hidden = true;
return;
}
var modes = unique(all, "mode");
var regions = unique(all, "region");
var state = { mode: "", region: "", q: "" };
filterMount.innerHTML =
'<div class="filters__group" role="group" aria-label="Filter by game mode">' +
'<button class="chip" type="button" data-mode="" aria-pressed="true">All modes <span class="chip__count">' + all.length + "</span></button>" +
modes.map(function (m) {
return '<button class="chip" type="button" data-mode="' + esc(m.value) + '" aria-pressed="false">' + esc(m.value) + ' <span class="chip__count">' + m.count + "</span></button>";
}).join("") +
"</div>" +
(regions.length > 1
? '<label class="select"><span class="sr-only">Filter by region</span><select data-region-select>' +
'<option value="">All regions</option>' +
regions.map(function (r) { return '<option value="' + esc(r.value) + '">' + esc(r.value) + " (" + r.count + ")</option>"; }).join("") +
"</select>" + icon("chevron-down") + "</label>"
: "") +
'<span class="filters__spacer"></span>' +
'<label class="search search--sm filters__search">' + icon("search") +
'<span class="sr-only">Search servers</span><input type="search" placeholder="Search servers" data-server-search autocomplete="off"></label>' +
'<span class="filters__count" aria-live="polite" data-filter-count></span>';
filterMount.hidden = false;
var empty = document.createElement("div");
empty.className = "state";
empty.hidden = true;
empty.innerHTML = icon("search") + '<p class="state__title">No servers match these filters</p><p>Try another game mode or region.</p>' +
'<button class="btn btn--sm" type="button" data-reset-filters>Reset filters</button>';
grid.parentNode.insertBefore(empty, grid.nextSibling);
function apply() {
var shown = 0;
A.$$(".server-card", grid).forEach(function (card) {
var ok = (!state.mode || card.getAttribute("data-mode") === state.mode) &&
(!state.region || card.getAttribute("data-region") === state.region) &&
(!state.q || state.q.split(/\s+/).every(function (w) { return card.getAttribute("data-search").indexOf(w) !== -1; }));
card.hidden = !ok;
if (ok) { shown++; card.classList.add("is-visible"); }
});
A.$$(".chip[data-mode]", filterMount).forEach(function (c) {
c.setAttribute("aria-pressed", String(c.getAttribute("data-mode") === state.mode));
});
A.$("[data-filter-count]", filterMount).textContent = "Showing " + shown + " of " + all.length;
empty.hidden = shown !== 0;
grid.hidden = shown === 0;
}
filterMount.addEventListener("click", function (e) {
var chip = e.target.closest(".chip[data-mode]");
if (chip) { state.mode = chip.getAttribute("data-mode"); apply(); }
});
var sel = A.$("[data-region-select]", filterMount);
if (sel) sel.addEventListener("change", function () { state.region = sel.value; apply(); });
var input = A.$("[data-server-search]", filterMount);
input.addEventListener("input", function () { state.q = input.value.trim().toLowerCase(); apply(); });
empty.addEventListener("click", function (e) {
if (!e.target.closest("[data-reset-filters]")) return;
state = { mode: "", region: "", q: "" };
input.value = "";
if (sel) sel.value = "";
apply();
});
apply();
}
A.onReady(function () {
var bar = A.$("[data-statusbar]");
if (bar) renderStatusbar(bar);
A.$$("[data-server-list]").forEach(renderList);
var grid = A.$("[data-server-grid]");
if (grid) renderGrid(grid);
if (A.server.all().some(function (s) { return !s.status || !s.status.provider; }) && window.console && console.info) {
console.info("[ASHFALL] Some servers have no live status integration — they show \"Status unavailable\". See documentation/INTEGRATIONS.md.");
}
});
})();
