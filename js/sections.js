(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var esc = A.esc;
var icon = A.icon;
function hero() {
var title = A.$("[data-hero-title]");
if (title) {
var t = String(A.get("home.hero.title", "Built to survive"));
var dot = /[.!?]$/.test(t) ? "" : '<span class="accent-dot">.</span>';
title.innerHTML = esc(t) + dot;
}
var connect = A.$("[data-primary-connect]");
if (connect) {
var server = A.server.byId(A.get("home.hero.primaryServerId"));
if (server) {
connect.setAttribute("href", A.server.connectUrl(server));
connect.setAttribute("data-connect", A.server.copyValue(server));
connect.setAttribute("aria-label", (A.get("home.hero.primaryButton", "Connect")) + " — " + server.name);
} else {
connect.setAttribute("href", "servers.html");
}
}
}
function features(mount) {
var list = A.get(mount.getAttribute("data-features"), []) || [];
if (!list.length) { mount.hidden = true; return; }
mount.innerHTML = list.map(function (f, i) {
return '<article class="feature" data-reveal style="--i:' + (i % 3) + '">' +
'<div class="feature__head"><span class="feature__icon">' + icon(f.icon || "sparkle") + "</span>" +
'<span class="index-label">' + (i < 9 ? "0" : "") + (i + 1) + "</span></div>" +
'<h3 class="feature__title">' + esc(f.title) + "</h3>" +
'<p class="feature__text">' + esc(f.text) + "</p>" +
"</article>";
}).join("");
}
function wipe(mount) {
var server = A.server.byId(A.get("home.hero.primaryServerId"));
if (!server) { mount.hidden = true; return; }
var next = A.wipe.next(server.wipe);
var bpNext = server.blueprints ? A.wipe.next(server.blueprints) : null;
var recent = A.wipe.recent(server.wipe, 6);
var zone = A.format.localZone(new Date(next || Date.now()));
var main = next
? '<p class="wipe__date">Next map wipe on <strong>' + esc(server.name) + "</strong><br><strong>" +
esc(A.format.date(new Date(next), { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })) + "</strong>" +
(zone ? " " + esc(zone) : "") + "</p>" +
'<div class="countdown" data-countdown="' + next + '" data-countdown-units role="timer" aria-label="Time until next wipe">' +
["d", "h", "m", "s"].map(function (k, i) {
return '<div class="countdown__unit"><span class="countdown__num" data-unit="' + k + '">' + (i ? "00" : "0") + '</span><span class="countdown__label">' +
["Days", "Hours", "Minutes", "Seconds"][i] + "</span></div>";
}).join("") +
"</div>"
: '<p class="wipe__date">The next wipe date for <strong>' + esc(server.name) + "</strong> will be announced in Discord.</p>";
var items = [
{ icon: "calendar", title: "Map wipe", text: A.wipe.describe(server.wipe) || "To be announced" },
];
if (server.blueprints) {
items.push({
icon: "layers", title: "Blueprint wipe",
text: A.wipe.describe(server.blueprints) + (bpNext ? " — next on " + A.format.date(new Date(bpNext), { weekday: "short", day: "numeric", month: "long" }) : ""),
});
}
(A.get("wipeNotes", []) || []).forEach(function (n) { items.push(n); });
mount.innerHTML =
'<div class="wipe__main">' +
"<div>" + (recent
? '<span class="eyebrow">Fresh wipe · ' + esc(A.wipe.short(Date.now() - recent)) + " ago</span>"
: '<span class="eyebrow eyebrow--plain index-label">Countdown</span>') + "</div>" +
main +
"</div>" +
'<div class="wipe__side">' + items.map(function (it) {
return '<div class="wipe-item"><span class="wipe-item__icon">' + icon(it.icon || "info") + "</span><div>" +
'<p class="wipe-item__title">' + esc(it.title) + '</p><p class="wipe-item__text">' + esc(it.text) + "</p></div></div>";
}).join("") + "</div>";
A.wipe.startTicker();
}
function socials(mount) {
var list = A.get("socials", []) || [];
if (!list.length) { mount.hidden = true; return; }
mount.innerHTML = list.map(function (s) {
return '<li><a class="social-link" href="' + esc(s.url) + '"' + A.linkAttrs(s.url) + ">" + icon(s.icon) +
"<span>" + esc(s.label) + (s.handle ? "<br><small>" + esc(s.handle) + "</small>" : "") + "</span>" +
icon("arrow-up-right", "social-link__arrow") + '<span class="sr-only"> (opens in a new tab)</span></a></li>';
}).join("");
}
function paragraphs(mount) {
var list = A.get(mount.getAttribute("data-paragraphs"), []) || [];
mount.innerHTML = list.map(function (p) { return "<p>" + p + "</p>"; }).join("");
}
function facts(mount) {
var list = A.get("about.facts", []) || [];
if (!list.length) { mount.hidden = true; return; }
mount.innerHTML = list.map(function (f, i) {
return '<div class="stat" data-reveal style="--i:' + i + '"><span class="stat__value">' + esc(f.value) + '</span><span class="stat__label">' + esc(f.label) + "</span></div>";
}).join("");
}
function values(mount) {
var list = A.get("about.values", []) || [];
if (!list.length) { mount.closest("section") ? (mount.closest("section").hidden = true) : (mount.hidden = true); return; }
mount.innerHTML = list.map(function (v, i) {
return '<li class="value" data-reveal><span class="value__num">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
'<h3 class="value__title">' + esc(v.title) + '</h3><p class="value__text">' + esc(v.text) + "</p></li>";
}).join("");
}
function team(mount) {
var list = A.get("about.team", []) || [];
if (!list.length) { var sec = mount.closest("section"); if (sec) sec.hidden = true; return; }
mount.innerHTML = list.map(function (m, i) {
var initials = m.initials || String(m.name || "?").slice(0, 2).toUpperCase();
return '<div class="member" data-reveal style="--i:' + i + '">' +
(m.image ? '<img class="member__avatar" src="' + esc(m.image) + '" alt="" width="48" height="48" loading="lazy">'
: '<span class="member__avatar" aria-hidden="true">' + esc(initials) + "</span>") +
'<div><div class="member__name">' + esc(m.name) + '</div><div class="member__role">' + esc(m.role) + "</div></div></div>";
}).join("");
}
A.onReady(function () {
hero();
A.$$("[data-features]").forEach(features);
var w = A.$("[data-wipe]");
if (w) {
wipe(w);
w.addEventListener("ashfall:countdown-end", function () { wipe(w); });
}
A.$$("[data-socials]").forEach(socials);
A.$$("[data-paragraphs]").forEach(paragraphs);
var f = A.$("[data-facts]");
if (f) facts(f);
var v = A.$("[data-values]");
if (v) values(v);
var t = A.$("[data-team]");
if (t) team(t);
});
})();
