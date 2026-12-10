(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var esc = A.esc;
var icon = A.icon;
A.onReady(function () {
var mount = A.$("[data-rules]");
if (!mount) return;
var cfg = A.get("rules", {});
var cats = (cfg.categories || []).filter(function (c) { return c && c.title; });
var punishments = cfg.punishments || [];
var navMount = A.$("[data-rules-nav]");
if (!cats.length) {
mount.innerHTML = '<div class="state">' + icon("book") + '<p class="state__title">Rules coming soon</p><p>Add categories to <code>rules.categories</code> in js/config.js.</p></div>';
if (navMount) navMount.hidden = true;
return;
}
var sections = cats.map(function (c, i) {
return { id: A.slug(c.id || c.title), title: c.title, desc: c.description, rules: c.rules || [], n: i + 1 };
});
if (punishments.length) sections.push({ id: "punishments", title: "Punishments", desc: cfg.punishmentsNote, table: punishments, n: sections.length + 1 });
function pad(n) { return n < 10 ? "0" + n : String(n); }
var items = sections.map(function (s) {
var body;
if (s.table) {
body = '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Offence</th><th scope="col">First offence</th><th scope="col">Repeat offence</th></tr></thead><tbody>' +
s.table.map(function (r) { return "<tr><td>" + esc(r.offence) + "</td><td>" + esc(r.first) + "</td><td>" + esc(r.repeat) + "</td></tr>"; }).join("") +
"</tbody></table></div>" + (s.desc ? '<p style="margin-top:16px">' + esc(s.desc) + "</p>" : "");
} else {
body = (s.desc ? "<p>" + esc(s.desc) + "</p>" : "") +
'<ol class="rule-list">' + s.rules.map(function (r, j) {
return '<li class="rule"><span class="rule__id">' + s.n + "." + (j + 1) + "</span><div>" +
(r.title ? '<p class="rule__title">' + esc(r.title) + "</p>" : "") +
'<p class="rule__text">' + esc(r.text) + "</p></div></li>";
}).join("") + "</ol>";
}
var count = s.table ? s.table.length + " offences" : s.rules.length + (s.rules.length === 1 ? " rule" : " rules");
return '<div class="accordion__item" id="' + esc(s.id) + '">' +
'<h2 class="accordion__heading">' +
'<button class="accordion__trigger" type="button" aria-expanded="false" aria-controls="panel-' + esc(s.id) + '" id="trigger-' + esc(s.id) + '">' +
'<span class="accordion__title"><span class="accordion__num">' + pad(s.n) + "</span><span>" + esc(s.title) + '</span><span class="accordion__meta">' + count + "</span></span>" +
'<span class="accordion__icon" aria-hidden="true"></span>' +
"</button>" +
"</h2>" +
'<div class="accordion__panel" id="panel-' + esc(s.id) + '" role="region" aria-labelledby="trigger-' + esc(s.id) + '"><div><div class="accordion__body">' + body + "</div></div></div>" +
"</div>";
}).join("");
mount.innerHTML =
'<div class="toolbar">' +
'<p class="muted" style="margin:0;font-size:14px">' + sections.length + " sections" +
(cfg.lastUpdated ? " · Last updated " + esc(A.format.date(new Date(cfg.lastUpdated + "T12:00:00Z"), { day: "numeric", month: "long", year: "numeric" })) : "") + "</p>" +
'<div style="display:flex;gap:8px">' +
'<button class="btn btn--sm" type="button" data-expand="true">Expand all</button>' +
'<button class="btn btn--sm" type="button" data-expand="false">Collapse all</button>' +
"</div>" +
"</div>" +
'<div class="accordion accordion--lg">' + items + "</div>";
var acc = A.accordion(A.$(".accordion", mount));
if (navMount) {
navMount.innerHTML =
'<p class="doc-nav__title">Sections</p>' +
'<ul class="doc-nav__list">' + sections.map(function (s) {
return '<li><a class="doc-nav__link" href="#' + esc(s.id) + '" data-target="' + esc(s.id) + '">' + esc(s.title) +
"<span>" + (s.table ? "" : s.rules.length) + "</span></a></li>";
}).join("") + "</ul>" +
'<div class="doc-nav__box"><strong>Need to report someone?</strong><span>Open a ticket in Discord with clips and the time of the incident.</span>' +
(A.get("links.discord") ? '<a class="link-arrow" href="' + esc(A.get("links.discord")) + '" target="_blank" rel="noopener noreferrer">Open Discord' + icon("arrow-right") + "</a>" : "") +
"</div>";
}
function openById(id, scroll) {
var trigger = document.getElementById("trigger-" + id);
if (!trigger) return;
acc.open(trigger);
setActive(id);
if (scroll) {
var item = document.getElementById(id);
if (item) item.scrollIntoView({ behavior: A.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
trigger.focus({ preventScroll: true });
}
}
function setActive(id) {
A.$$(".doc-nav__link").forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("data-target") === id); });
}
mount.addEventListener("click", function (e) {
var b = e.target.closest("[data-expand]");
if (b) acc.setAll(b.getAttribute("data-expand") === "true");
var t = e.target.closest(".accordion__trigger");
if (t) setActive(t.id.replace("trigger-", ""));
});
if (navMount) navMount.addEventListener("click", function (e) {
var link = e.target.closest("[data-target]");
if (!link) return;
e.preventDefault();
var id = link.getAttribute("data-target");
if (history.replaceState) history.replaceState(null, "", "#" + id);
openById(id, true);
});
var hash = decodeURIComponent(location.hash.replace("#", ""));
if (hash && document.getElementById("trigger-" + hash)) {
openById(hash, false);
setTimeout(function () { var el = document.getElementById(hash); if (el) el.scrollIntoView(); }, 50);
} else {
openById(sections[0].id, false);
}
window.addEventListener("hashchange", function () {
var h = decodeURIComponent(location.hash.replace("#", ""));
if (h) openById(h, true);
});
var introEl = A.$("[data-rules-intro]");
if (introEl && cfg.intro) introEl.textContent = cfg.intro;
});
})();
