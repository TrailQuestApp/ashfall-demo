(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var esc = A.esc;
var icon = A.icon;
function products() { return (A.get("store.products", []) || []).filter(Boolean); }
function categoryName(id) {
var c = (A.get("store.categories", []) || []).filter(function (x) { return x.id === id; })[0];
return c ? c.name : "";
}
function packageMarkup(p, i) {
var url = p.url || A.get("links.store", "");
var cta = url
? '<a class="btn btn--block ' + (p.featured ? "btn--primary" : "btn--light") + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-product="' + esc(p.id) + '">' +
"Purchase" + icon("arrow-up-right", "btn__arrow") + '<span class="sr-only"> ' + esc(p.name) + " (opens the external store in a new tab)</span></a>"
: '<span class="btn btn--block" aria-disabled="true">Store link not set</span>';
var price = typeof p.price === "number" ? A.format.price(p.price) : esc(p.price || "");
return '<article class="package' + (p.featured ? " package--featured" : "") + '" data-reveal style="--i:' + (i % 3) + '" data-category="' + esc(p.category || "") + '">' +
'<div class="package__head">' +
"<div>" +
(categoryName(p.category) ? '<div class="package__category">' + esc(categoryName(p.category)) + "</div>" : "") +
'<h3 class="package__name">' + esc(p.name) + "</h3>" +
"</div>" +
(p.badge ? '<span class="badge badge--accent">' + esc(p.badge) + "</span>" : "") +
"</div>" +
(p.description ? '<p class="package__desc">' + esc(p.description) + "</p>" : "") +
'<div class="package__price"><span class="package__amount">' + price + "</span>" +
(p.period ? '<span class="package__period">' + esc(p.period) + "</span>" : "") + "</div>" +
(p.features && p.features.length
? '<ul class="package__features">' + p.features.map(function (f) { return "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>"; }).join("") + "</ul>"
: "") +
'<div class="package__cta">' + cta + "</div>" +
"</article>";
}
function noteMarkup() {
var note = A.get("store.note");
return note ? '<p class="store-note">' + icon("lock") + "<span>" + esc(note) + "</span></p>" : "";
}
function renderPreview(mount) {
var ids = A.get("home.store.featured", []) || [];
var all = products();
var list = ids.length
? ids.map(function (id) { return all.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean)
: all.slice(0, 3);
if (!list.length) {
mount.innerHTML = '<div class="state">' + icon("bag") + '<p class="state__title">No packages yet</p><p>Add products to <code>store.products</code> in js/config.js.</p></div>';
return;
}
mount.innerHTML = '<div class="packages">' + list.map(packageMarkup).join("") + "</div>" + noteMarkup();
}
function renderStore(mount) {
var all = products();
var cats = (A.get("store.categories", []) || []).filter(function (c) {
return all.some(function (p) { return p.category === c.id; });
});
var uncategorised = all.filter(function (p) { return !cats.some(function (c) { return c.id === p.category; }); });
if (uncategorised.length) cats.push({ id: "__other", name: "More", description: "" });
function inCat(c) {
return c.id === "__other" ? uncategorised : all.filter(function (p) { return p.category === c.id; });
}
if (!all.length) {
mount.innerHTML = '<div class="state">' + icon("bag") + '<p class="state__title">The store is being restocked</p><p>Check back soon, or ask in our Discord.</p></div>';
return;
}
var chips = cats.length > 1
? '<div class="filters"><div class="filters__group" role="group" aria-label="Filter by category">' +
'<button class="chip" type="button" data-cat="" aria-pressed="true">All <span class="chip__count">' + all.length + "</span></button>" +
cats.map(function (c) {
return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="false">' + esc(c.name) + ' <span class="chip__count">' + inCat(c).length + "</span></button>";
}).join("") +
"</div></div>"
: "";
var blocks = cats.length
? cats.map(function (c) {
return '<section class="category-block" id="' + esc(A.slug(c.id)) + '" data-cat-block="' + esc(c.id) + '" aria-labelledby="cat-' + esc(A.slug(c.id)) + '">' +
'<div class="category-block__head"><h2 class="category-block__title" id="cat-' + esc(A.slug(c.id)) + '">' + esc(c.name) + "</h2>" +
(c.description ? '<p class="category-block__desc">' + esc(c.description) + "</p>" : "") + "</div>" +
'<div class="packages">' + inCat(c).map(packageMarkup).join("") + "</div>" +
"</section>";
}).join("")
: '<div class="packages">' + all.map(packageMarkup).join("") + "</div>";
mount.innerHTML = chips + blocks + noteMarkup();
mount.addEventListener("click", function (e) {
var chip = e.target.closest(".chip[data-cat]");
if (!chip) return;
var id = chip.getAttribute("data-cat");
A.$$(".chip[data-cat]", mount).forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
A.$$("[data-cat-block]", mount).forEach(function (b) {
b.hidden = !!id && b.getAttribute("data-cat-block") !== id;
A.$$("[data-reveal]", b).forEach(function (el) { el.classList.add("is-visible"); });
});
});
}
A.onReady(function () {
A.$$("[data-store-preview]").forEach(renderPreview);
var store = A.$("[data-store]");
if (store) renderStore(store);
});
})();
