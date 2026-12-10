(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var esc = A.esc;
var icon = A.icon;
function norm(s) {
s = String(s || "").toLowerCase();
return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s;
}
function stripHtml(html) {
var d = document.createElement("div");
d.innerHTML = html;
return d.textContent || "";
}
function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function highlight(text, words) {
var safe = esc(text);
if (!words.length) return safe;
var re = new RegExp("(" + words.map(function (w) { return escapeRegExp(esc(w)); }).join("|") + ")", "gi");
return safe.replace(re, "<mark>$1</mark>");
}
A.onReady(function () {
var mount = A.$("[data-faq]");
if (!mount) return;
var cfg = A.get("faq", {});
var items = (cfg.items || []).filter(function (i) { return i && i.question; });
var cats = (cfg.categories || []).filter(function (c) { return items.some(function (i) { return i.category === c.id; }); });
var other = items.filter(function (i) { return !cats.some(function (c) { return c.id === i.category; }); });
if (other.length) cats.push({ id: "__other", title: "General", icon: "info" });
if (!items.length) {
mount.innerHTML = '<div class="state">' + icon("info") + '<p class="state__title">No questions yet</p><p>Add entries to <code>faq.items</code> in js/config.js.</p></div>';
return;
}
var data = items.map(function (it, i) {
var cat = cats.some(function (c) { return c.id === it.category; }) ? it.category : "__other";
return {
id: "q-" + (A.slug(it.question).slice(0, 60) || i),
cat: cat,
q: it.question,
a: it.answer || "",
hay: norm(it.question + " " + stripHtml(it.answer || "")),
};
});
function groupMarkup(c) {
var list = data.filter(function (d) { return d.cat === c.id; });
return '<section class="faq-group" data-group="' + esc(c.id) + '" aria-labelledby="g-' + esc(A.slug(c.id)) + '">' +
'<h2 class="faq-group__title" id="g-' + esc(A.slug(c.id)) + '">' + icon(c.icon || "info") + esc(c.title) + "</h2>" +
'<div class="accordion">' + list.map(function (d) {
return '<div class="accordion__item" id="' + esc(d.id) + '" data-item>' +
'<h3 class="accordion__heading"><button class="accordion__trigger" type="button" aria-expanded="false" aria-controls="p-' + esc(d.id) + '" id="t-' + esc(d.id) + '">' +
'<span class="accordion__title"><span data-q>' + esc(d.q) + "</span></span>" +
'<span class="accordion__icon" aria-hidden="true"></span></button></h3>' +
'<div class="accordion__panel" id="p-' + esc(d.id) + '" role="region" aria-labelledby="t-' + esc(d.id) + '"><div><div class="accordion__body">' +
"<p>" + d.a + "</p>" + // answers are trusted, owner-authored HTML from config.js
"</div></div></div></div>";
}).join("") + "</div></section>";
}
mount.innerHTML =
'<div class="faq-tools">' +
'<label class="search">' + icon("search") + '<span class="sr-only">Search the FAQ</span>' +
'<input type="search" placeholder="Search questions…" autocomplete="off" data-faq-search aria-describedby="faq-result">' +
'<button class="search__clear" type="button" aria-label="Clear search" data-faq-clear hidden>' + icon("x") + "</button>" +
"</label>" +
(cats.length > 1
? '<div class="filters__group" role="group" aria-label="Filter by category">' +
'<button class="chip" type="button" data-cat="" aria-pressed="true">All <span class="chip__count">' + data.length + "</span></button>" +
cats.map(function (c) {
return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="false">' + esc(c.title) +
' <span class="chip__count">' + data.filter(function (d) { return d.cat === c.id; }).length + "</span></button>";
}).join("") +
"</div>"
: "") +
'<p class="faq-result" id="faq-result" aria-live="polite" data-faq-result></p>' +
"</div>" +
'<div data-faq-groups>' + cats.map(groupMarkup).join("") + "</div>" +
'<div class="state" data-faq-empty hidden>' + icon("search") +
'<p class="state__title">No matching questions</p>' +
"<p>Try a different word, or ask the community directly in our Discord.</p>" +
'<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px">' +
'<button class="btn btn--sm" type="button" data-faq-reset>Clear search</button>' +
(A.get("links.discord") ? '<a class="btn btn--sm btn--primary" href="' + esc(A.get("links.discord")) + '" target="_blank" rel="noopener noreferrer">' + icon("discord") + "Ask on Discord</a>" : "") +
"</div>" +
"</div>";
var acc = A.accordion(A.$("[data-faq-groups]", mount));
var input = A.$("[data-faq-search]", mount);
var clearBtn = A.$("[data-faq-clear]", mount);
var result = A.$("[data-faq-result]", mount);
var empty = A.$("[data-faq-empty]", mount);
var state = { q: "", cat: "" };
var timer;
function apply() {
var words = norm(state.q).split(/\s+/).filter(Boolean);
var rawWords = state.q.trim().split(/\s+/).filter(Boolean);
var shown = 0;
data.forEach(function (d) {
var el = document.getElementById(d.id);
var ok = (!state.cat || d.cat === state.cat) && words.every(function (w) { return d.hay.indexOf(w) !== -1; });
el.hidden = !ok;
el.querySelector("[data-q]").innerHTML = highlight(d.q, rawWords);
if (ok) shown++;
});
A.$$("[data-group]", mount).forEach(function (g) {
g.hidden = !A.$$("[data-item]", g).some(function (i) { return !i.hidden; });
});
if (words.length) {
data.forEach(function (d) {
var t = document.getElementById("t-" + d.id);
if (shown <= 3 && !document.getElementById(d.id).hidden) acc.open(t); else acc.close(t);
});
}
empty.hidden = shown > 0;
clearBtn.hidden = !state.q;
A.$$(".chip[data-cat]", mount).forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-cat") === state.cat)); });
result.textContent = state.q || state.cat
? shown + (shown === 1 ? " question" : " questions") + (state.q ? " match “" + state.q.trim() + "”" : "")
: data.length + " questions";
}
input.addEventListener("input", function () {
clearTimeout(timer);
timer = setTimeout(function () { state.q = input.value; apply(); }, 120);
});
input.addEventListener("keydown", function (e) {
if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; state.q = ""; apply(); }
});
function reset() { input.value = ""; state.q = ""; state.cat = ""; apply(); input.focus(); }
clearBtn.addEventListener("click", reset);
empty.addEventListener("click", function (e) { if (e.target.closest("[data-faq-reset]")) reset(); });
mount.addEventListener("click", function (e) {
var chip = e.target.closest(".chip[data-cat]");
if (chip) { state.cat = chip.getAttribute("data-cat"); apply(); }
});
document.addEventListener("keydown", function (e) {
var tag = (e.target.tagName || "").toLowerCase();
if (e.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select" && !e.target.isContentEditable) {
e.preventDefault();
input.focus();
}
});
apply();
function openFromHash() {
var hash = decodeURIComponent(location.hash.replace("#", ""));
var target = hash && document.getElementById("t-" + hash);
if (!target) return;
if (document.getElementById(hash).hidden) reset();
acc.open(target);
setTimeout(function () { document.getElementById(hash).scrollIntoView(); target.focus({ preventScroll: true }); }, 60);
}
openFromHash();
window.addEventListener("hashchange", openFromHash);
});
})();
