(function () {
"use strict";
var doc = document;
var root = doc.documentElement;
var CONFIG = window.ASHFALL_CONFIG;
var Icons = window.AshfallIcons || { icon: function () { return ""; }, mark: "" };
var readyQueue = [];
function esc(value) {
return String(value == null ? "" : value)
.replace(/&/g, "&amp;")
.replace(/</g, "&lt;")
.replace(/>/g, "&gt;")
.replace(/"/g, "&quot;")
.replace(/'/g, "&#39;");
}
function get(path, fallback) {
var parts = String(path).split(".");
var cur = CONFIG;
for (var i = 0; i < parts.length; i++) {
if (cur == null) return fallback;
cur = cur[parts[i]];
}
return cur === undefined || cur === null || cur === "" ? fallback : cur;
}
function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
function icon(name, cls) { return Icons.icon(name, cls); }
function prefersReducedMotion() {
return (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
root.classList.contains("no-motion");
}
function isExternal(url) { return /^(https?:)?\/\//i.test(url || ""); }
function linkAttrs(url) {
return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
}
function warn(msg) {
if (window.console && console.warn) console.warn("[ASHFALL] " + msg);
}
function template(str, data) {
return String(str || "").replace(/\{(\w+)\}/g, function (m, key) {
return data[key] != null ? data[key] : m;
});
}
function slug(str) {
return String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function currentFile() {
var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
return file.indexOf(".") === -1 ? "index.html" : file;
}
function showConfigError(message) {
var box = doc.createElement("div");
box.className = "config-error";
box.setAttribute("role", "alert");
box.innerHTML = "<strong>ASHFALL configuration problem.</strong> " + esc(message) +
" See documentation/TROUBLESHOOTING.md.";
doc.body.appendChild(box);
}
function validateConfig() {
if (!CONFIG || typeof CONFIG !== "object") {
return "js/config.js did not load or contains a syntax error (check the browser console for the line number).";
}
if (!Array.isArray(CONFIG.servers)) warn("config.servers should be a list ([ ... ]).");
if (CONFIG.servers) {
var ids = {};
CONFIG.servers.forEach(function (s, i) {
if (!s || !s.id) warn("Server #" + (i + 1) + " has no id.");
else if (ids[s.id]) warn('Duplicate server id "' + s.id + '".');
else ids[s.id] = true;
if (s && (!s.ip || !s.port)) warn('Server "' + (s.id || i) + '" is missing ip or port.');
});
}
return null;
}
function locale() { return get("settings.locale", undefined); }
function formatNumber(n) {
try { return new Intl.NumberFormat(locale()).format(n); } catch (e) { return String(n); }
}
function formatPrice(amount) {
var cur = get("store.currency", "€");
var num;
try {
num = new Intl.NumberFormat(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
} catch (e) { num = Number(amount).toFixed(2); }
return get("store.currencyPosition", "before") === "after" ? num + " " + cur : cur + num;
}
function formatDate(date, opts) {
try { return new Intl.DateTimeFormat(locale(), opts).format(date); } catch (e) { return date.toUTCString(); }
}
function formatWipeDate(date) {
return formatDate(date, { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
function timeZoneLabel(date, tz) {
try {
var parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, timeZoneName: "short" }).formatToParts(date);
for (var i = 0; i < parts.length; i++) if (parts[i].type === "timeZoneName") return parts[i].value;
} catch (e) {  }
return tz || "UTC";
}
function localZoneLabel(date) {
try {
var parts = new Intl.DateTimeFormat(locale(), { timeZoneName: "short" }).formatToParts(date);
for (var i = 0; i < parts.length; i++) if (parts[i].type === "timeZoneName") return parts[i].value;
} catch (e) {  }
return "";
}
var DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
var WEEKS = { first: 1, second: 2, third: 3, fourth: 4, last: -1 };
var DAY_MS = 86400000;
function validZone(tz) {
try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch (e) { return false; }
}
function zoneOffset(ms, tz) {
var dtf = new Intl.DateTimeFormat("en-US", {
timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
hour: "2-digit", minute: "2-digit", second: "2-digit",
});
var p = {};
dtf.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
return asUtc - Math.floor(ms / 1000) * 1000;
}
function zonedToUtc(y, m, d, hh, mm, tz) {
var guess = Date.UTC(y, m, d, hh, mm);
var off = zoneOffset(guess, tz);
var t = guess - off;
var off2 = zoneOffset(t, tz);
if (off2 !== off) t = guess - off2;
return t;
}
function zonedToday(ms, tz) {
var p = {};
new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" })
.formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
return Date.UTC(+p.year, +p.month - 1, +p.day); // midnight UTC of the local calendar day
}
function parseTime(str) {
var m = /^(\d{1,2}):(\d{2})$/.exec(String(str || "00:00").trim());
return m ? { h: Math.min(23, +m[1]), m: Math.min(59, +m[2]) } : { h: 0, m: 0 };
}
function nthWeekdayOfMonth(year, month, dow, n) {
if (n === -1) {
var last = new Date(Date.UTC(year, month + 1, 0));
var back = (last.getUTCDay() - dow + 7) % 7;
return Date.UTC(year, month, last.getUTCDate() - back);
}
var first = new Date(Date.UTC(year, month, 1));
var add = (dow - first.getUTCDay() + 7) % 7;
return Date.UTC(year, month, 1 + add + (n - 1) * 7);
}
function nextWipe(schedule, fromMs) {
if (!schedule || typeof schedule !== "object") return null;
var now = fromMs == null ? Date.now() : fromMs;
var type = schedule.type;
if (type === "dates") {
var list = (schedule.dates || []).map(function (d) { return Date.parse(d); })
.filter(function (t) { return !isNaN(t) && t > now; }).sort(function (a, b) { return a - b; });
return list.length ? list[0] : null;
}
var tz = schedule.timezone || "UTC";
if (!validZone(tz)) { warn('Unknown timezone "' + tz + '" — using UTC.'); tz = "UTC"; }
var time = parseTime(schedule.time);
var today = zonedToday(now, tz);
var i, day, t;
function at(dayMs) {
var d = new Date(dayMs);
return zonedToUtc(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), time.h, time.m, tz);
}
if (type === "weekly") {
var days = (schedule.days || [schedule.day]).map(function (x) { return DAYS.indexOf(String(x).toLowerCase()); })
.filter(function (x) { return x >= 0; });
if (!days.length) return null;
for (i = -1; i <= 8; i++) {
day = today + i * DAY_MS;
if (days.indexOf(new Date(day).getUTCDay()) >= 0) {
t = at(day);
if (t > now) return t;
}
}
return null;
}
if (type === "biweekly") {
var a = /^(\d{4})-(\d{2})-(\d{2})$/.exec(schedule.anchor || "");
if (!a) { warn("Biweekly schedule needs anchor: \"YYYY-MM-DD\"."); return null; }
var anchor = Date.UTC(+a[1], +a[2] - 1, +a[3]);
for (i = -1; i <= 15; i++) {
day = today + i * DAY_MS;
var diff = Math.round((day - anchor) / DAY_MS);
if (((diff % 14) + 14) % 14 === 0) {
t = at(day);
if (t > now) return t;
}
}
return null;
}
if (type === "monthly") {
var dow = DAYS.indexOf(String(schedule.day || "thursday").toLowerCase());
var n = WEEKS[String(schedule.week || "first").toLowerCase()] || 1;
var base = new Date(today);
for (i = -1; i <= 3; i++) {
var y = base.getUTCFullYear();
var mo = base.getUTCMonth() + i;
var yy = y + Math.floor(mo / 12);
var mm = ((mo % 12) + 12) % 12;
t = at(nthWeekdayOfMonth(yy, mm, dow, n));
if (t > now) return t;
}
return null;
}
warn('Unknown wipe schedule type "' + type + '".');
return null;
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function describeSchedule(schedule) {
if (!schedule) return "";
if (schedule.label) return schedule.label;
var tz = validZone(schedule.timezone || "UTC") ? (schedule.timezone || "UTC") : "UTC";
var next = nextWipe(schedule) || Date.now();
var at = schedule.time ? " · " + schedule.time + " " + timeZoneLabel(new Date(next), tz) : "";
switch (schedule.type) {
case "weekly":
var days = (schedule.days || [schedule.day]).map(function (d) { return cap(String(d)); });
return "Every " + days.join(" & ") + at;
case "biweekly":
return "Every other " + cap(String(schedule.day || "thursday")) + at;
case "monthly":
return cap(String(schedule.week || "first")) + " " + cap(String(schedule.day || "thursday")) + " of the month" + at;
case "dates":
return "Scheduled dates";
default:
return "";
}
}
function recentWipe(schedule, hours) {
var windowMs = (hours || 6) * 3600000;
var t = nextWipe(schedule, Date.now() - windowMs);
return t && t <= Date.now() ? t : null;
}
function splitDuration(ms) {
ms = Math.max(0, ms);
var s = Math.floor(ms / 1000);
return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
function pad(n) { return n < 10 ? "0" + n : String(n); }
function shortCountdown(ms) {
var p = splitDuration(ms);
if (p.d > 0) return p.d + "d " + pad(p.h) + "h " + pad(p.m) + "m";
if (p.h > 0) return p.h + "h " + pad(p.m) + "m";
return p.m + "m " + pad(p.s) + "s";
}
var tickerStarted = false;
function tick() {
var now = Date.now();
$$("[data-countdown]").forEach(function (el) {
var target = +el.getAttribute("data-countdown");
var remaining = target - now;
if (remaining <= 0) {
el.dispatchEvent(new CustomEvent("ashfall:countdown-end", { bubbles: true }));
el.removeAttribute("data-countdown");
return;
}
if (el.hasAttribute("data-countdown-units")) {
var p = splitDuration(remaining);
["d", "h", "m", "s"].forEach(function (k) {
var n = el.querySelector('[data-unit="' + k + '"]');
if (n) n.textContent = k === "d" ? String(p[k]) : pad(p[k]);
});
} else {
el.textContent = shortCountdown(remaining);
}
});
}
function startTicker() {
if (tickerStarted) { tick(); return; }
tickerStarted = true;
tick();
setInterval(function () { if (!doc.hidden) tick(); }, 1000);
}
function servers() { return Array.isArray(CONFIG.servers) ? CONFIG.servers.filter(Boolean) : []; }
function serverById(id) {
var list = servers();
for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
return list[0] || null;
}
function address(server) { return server.ip + ":" + server.port; }
function connectUrl(server) {
return template(get("settings.connectUrl", "steam://connect/{ip}:{port}"), { ip: server.ip, port: server.port });
}
function copyValue(server) {
return template(get("settings.copyFormat", "client.connect {ip}:{port}"), { ip: server.ip, port: server.port });
}
function legacyCopy(text) {
var ta = doc.createElement("textarea");
ta.value = text;
ta.setAttribute("readonly", "");
ta.style.position = "fixed";
ta.style.top = "-1000px";
ta.style.opacity = "0";
doc.body.appendChild(ta);
ta.select();
var ok = false;
try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
doc.body.removeChild(ta);
return ok;
}
function copyText(text) {
if (navigator.clipboard && window.isSecureContext) {
return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
}
return Promise.resolve(legacyCopy(text));
}
var toastRegion;
function toast(message, type) {
if (!toastRegion) {
toastRegion = doc.createElement("div");
toastRegion.className = "toast-region";
toastRegion.setAttribute("role", "status");
toastRegion.setAttribute("aria-live", "polite");
doc.body.appendChild(toastRegion);
}
var el = doc.createElement("div");
el.className = "toast toast--" + (type || "info");
el.innerHTML = icon(type === "error" ? "alert" : type === "success" ? "check-circle" : "info") + "<span></span>";
el.querySelector("span").textContent = message;
toastRegion.appendChild(el);
setTimeout(function () {
el.classList.add("is-leaving");
setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
}, type === "error" ? 6000 : 2800);
}
function handleCopy(btn) {
var text = btn.getAttribute("data-copy");
var label = btn.querySelector("[data-copy-label]");
copyText(text).then(function (ok) {
if (ok) {
btn.classList.add("is-copied");
var original = label ? label.textContent : null;
if (label) label.textContent = "Copied";
toast("Copied: " + text, "success");
clearTimeout(btn._copyTimer);
btn._copyTimer = setTimeout(function () {
btn.classList.remove("is-copied");
if (label && original) label.textContent = original;
}, 1800);
} else {
toast("Couldn't access the clipboard. Address: " + text, "error");
}
});
}
function applyBranding() {
var accent = get("brand.accentColor");
if (accent) {
if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(accent)) root.style.setProperty("--accent", accent);
else warn('brand.accentColor "' + accent + '" is not a valid hex colour.');
}
var imgs = get("brand.images", {});
function cssUrl(p) { return 'url("' + new URL(p, location.href).href.replace(/"/g, "%22") + '")'; }
try {
if (imgs.hero) root.style.setProperty("--hero-image", cssUrl(imgs.hero));
if (imgs.heroMobile) root.style.setProperty("--hero-image-mobile", cssUrl(imgs.heroMobile));
if (imgs.page) root.style.setProperty("--page-image", cssUrl(imgs.page));
} catch (e) {  }
if (get("settings.animations", true) === false) root.classList.add("no-motion");
var name = get("brand.name", "ASHFALL");
var pageTitle = doc.body.getAttribute("data-title");
doc.title = pageTitle ? pageTitle + " — " + name : name + " — " + get("brand.tagline", "");
var meta = $('meta[name="description"]');
var desc = doc.body.getAttribute("data-description") || get("brand.description");
if (meta && desc) meta.setAttribute("content", desc);
var ogt = $('meta[property="og:title"]');
if (ogt) ogt.setAttribute("content", doc.title);
var ogs = $('meta[property="og:site_name"]');
if (ogs) ogs.setAttribute("content", name);
}
function brandMarkup(extraClass) {
var name = esc(get("brand.name", "ASHFALL"));
var logo = get("brand.logo", {});
var inner = logo.type === "image" && logo.image
? '<img class="brand__img" src="' + esc(logo.image) + '" alt="' + esc(logo.alt || get("brand.name")) + '" width="120" height="32">'
: '<span class="brand__mark">' + Icons.mark + '</span><span class="brand__name">' + name + "</span>";
return '<a class="brand ' + (extraClass || "") + '" href="index.html" aria-label="' + name + ' — home">' + inner + "</a>";
}
function isActive(href) {
var file = String(href || "").split("#")[0].split("?")[0].toLowerCase() || "index.html";
return file === currentFile();
}
function renderHeader() {
var mount = $("[data-site-header]");
if (!mount) return;
var nav = get("navigation", []);
var discord = get("links.discord");
var links = nav.map(function (item) {
var active = isActive(item.href);
return '<li><a class="nav__link" href="' + esc(item.href) + '"' + (active ? ' aria-current="page"' : "") + linkAttrs(item.href) + ">" + esc(item.label) + "</a></li>";
}).join("");
var mobileLinks = nav.map(function (item) {
var active = isActive(item.href);
return '<li><a class="mobile-menu__link" href="' + esc(item.href) + '"' + (active ? ' aria-current="page"' : "") + linkAttrs(item.href) + ">" + esc(item.label) + icon("arrow-right") + "</a></li>";
}).join("");
var socials = get("socials", []).map(function (s) {
return '<a class="icon-link" href="' + esc(s.url) + '" aria-label="' + esc(s.label) + '"' + linkAttrs(s.url) + ">" + icon(s.icon) + "</a>";
}).join("");
mount.outerHTML =
'<a class="skip-link" href="#main">Skip to content</a>' +
'<header class="site-header' + (doc.body.hasAttribute("data-solid-header") ? " is-solid" : "") + '" id="site-header">' +
'<div class="container site-header__inner">' +
brandMarkup() +
'<nav class="nav" aria-label="Primary"><ul class="nav__list">' + links + "</ul></nav>" +
'<div class="header-actions">' +
(discord ? '<a class="btn btn--sm btn--discord" href="' + esc(discord) + '"' + linkAttrs(discord) + ">" + icon("discord") + '<span class="btn--discord-label">Discord</span><span class="sr-only"> (opens in a new tab)</span></a>' : "") +
'<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">' +
'<span class="nav-toggle__bar"></span><span class="nav-toggle__bar"></span><span class="nav-toggle__bar"></span>' +
"</button>" +
"</div>" +
"</div>" +
"</header>" +
'<div class="mobile-menu" id="mobile-menu" aria-label="Menu" inert>' +
'<nav aria-label="Mobile"><ul class="mobile-menu__list">' + mobileLinks + "</ul></nav>" +
'<div class="mobile-menu__foot">' +
(discord ? '<a class="btn btn--primary btn--block" href="' + esc(discord) + '"' + linkAttrs(discord) + ">" + icon("discord") + "Join Discord</a>" : "") +
(socials ? '<div class="mobile-menu__socials">' + socials + "</div>" : "") +
"</div>" +
"</div>";
}
function initMenu() {
var toggle = $(".nav-toggle");
var menu = $("#mobile-menu");
if (!toggle || !menu) return;
function setOpen(open, returnFocus) {
toggle.setAttribute("aria-expanded", String(open));
toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
menu.classList.toggle("is-open", open);
doc.body.classList.toggle("menu-open", open);
if (open) {
menu.removeAttribute("inert");
var first = menu.querySelector("a");
if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
} else {
menu.setAttribute("inert", "");
if (returnFocus) toggle.focus();
}
}
toggle.addEventListener("click", function () {
setOpen(toggle.getAttribute("aria-expanded") !== "true");
});
menu.addEventListener("click", function (e) {
if (e.target.closest("a")) setOpen(false);
});
doc.addEventListener("keydown", function (e) {
if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false, true);
if (e.key === "Tab" && menu.classList.contains("is-open")) {
var items = [toggle].concat($$("a, button", menu));
var idx = items.indexOf(doc.activeElement);
if (e.shiftKey && idx <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
else if (!e.shiftKey && idx === items.length - 1) { e.preventDefault(); items[0].focus(); }
}
});
var mq = window.matchMedia("(min-width: 1025px)");
var onChange = function () { if (mq.matches) setOpen(false); };
if (mq.addEventListener) mq.addEventListener("change", onChange); else mq.addListener(onChange);
}
function initHeaderScroll() {
var header = $("#site-header");
if (!header) return;
var btt = $(".back-to-top");
var ticking = false;
function update() {
var y = window.scrollY || window.pageYOffset;
header.classList.toggle("is-scrolled", y > 24);
if (btt) btt.classList.toggle("is-visible", y > window.innerHeight * 0.9);
ticking = false;
}
window.addEventListener("scroll", function () {
if (!ticking) { ticking = true; requestAnimationFrame(update); }
}, { passive: true });
update();
}
function renderFooter() {
var mount = $("[data-site-footer]");
if (!mount) return;
var nav = get("navigation", []);
var socials = get("socials", []);
var legal = get("legal", []);
var year = new Date().getFullYear();
var half = Math.ceil(nav.length / 2);
function list(items) {
return "<ul>" + items.map(function (i) {
return '<li><a href="' + esc(i.href) + '"' + linkAttrs(i.href) + ">" + esc(i.label) + "</a></li>";
}).join("") + "</ul>";
}
var community = [];
if (get("links.discord")) community.push({ label: "Discord", href: get("links.discord") });
if (get("links.store")) community.push({ label: "Store", href: get("links.store") });
if (get("links.steamGroup")) community.push({ label: "Steam group", href: get("links.steamGroup") });
socials.forEach(function (s) { if (s.icon !== "discord" && s.icon !== "steam") community.push({ label: s.label, href: s.url }); });
mount.outerHTML =
'<footer class="site-footer">' +
'<div class="container">' +
'<div class="footer-grid">' +
'<div class="footer-brand">' + brandMarkup() +
"<p>" + esc(get("brand.tagline", "")) + "</p>" +
(socials.length ? '<div class="footer-socials">' + socials.map(function (s) {
return '<a class="icon-link" href="' + esc(s.url) + '" aria-label="' + esc(s.label) + '"' + linkAttrs(s.url) + ">" + icon(s.icon) + "</a>";
}).join("") + "</div>" : "") +
"</div>" +
'<div class="footer-col"><h2 class="footer-col__title">Explore</h2>' + list(nav.slice(0, half)) + "</div>" +
'<div class="footer-col"><h2 class="footer-col__title">Information</h2>' + list(nav.slice(half)) + "</div>" +
'<div class="footer-col"><h2 class="footer-col__title">Community</h2>' + list(community) + "</div>" +
"</div>" +
(get("brand.disclaimer") ? '<p class="footer-disclaimer">' + esc(get("brand.disclaimer")) + "</p>" : "") +
'<div class="footer-bottom">' +
"<span>" + esc(template(get("brand.copyright", "© {year}"), { year: year })) + "</span>" +
(legal.length ? '<nav aria-label="Legal"><ul>' + legal.map(function (l) {
return '<li><a href="' + esc(l.href) + '"' + linkAttrs(l.href) + ">" + esc(l.label) + "</a></li>";
}).join("") + "</ul></nav>" : "") +
"</div>" +
"</div>" +
"</footer>" +
'<button class="back-to-top" type="button" aria-label="Back to top">' + icon("arrow-up") + "</button>";
var btt = $(".back-to-top");
if (btt) btt.addEventListener("click", function () {
window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
var skip = $("#main");
if (skip) skip.focus({ preventScroll: true });
});
}
function bind(ctx) {
$$("[data-icon]", ctx).forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
$$("[data-bind]", ctx).forEach(function (el) {
var v = get(el.getAttribute("data-bind"));
if (v != null) el.textContent = v;
else if (el.hasAttribute("data-hide-empty")) el.hidden = true;
});
$$("[data-src]", ctx).forEach(function (el) {
var v = get(el.getAttribute("data-src"));
if (v) el.setAttribute("src", v);
});
$$("[data-alt]", ctx).forEach(function (el) {
el.setAttribute("alt", get(el.getAttribute("data-alt"), ""));
});
$$("[data-href]", ctx).forEach(function (el) {
var v = get(el.getAttribute("data-href"));
if (v) {
el.setAttribute("href", v);
if (isExternal(v)) { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); }
} else if (el.hasAttribute("data-hide-empty")) el.hidden = true;
});
}
var observer = null;
function reveal(ctx) {
var items = $$("[data-reveal]:not(.is-visible)", ctx);
if (!items.length) return;
if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
items.forEach(function (el) { el.classList.add("is-visible"); });
return;
}
if (!observer) {
observer = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
entry.target.classList.add("is-visible");
observer.unobserve(entry.target);
}
});
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
}
items.forEach(function (el) { observer.observe(el); });
}
function initTransitions() {
window.addEventListener("pageshow", function () { doc.body.classList.remove("is-leaving"); });
doc.addEventListener("click", function (e) {
if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
var a = e.target.closest("a[href]");
if (!a || a.target || a.hasAttribute("download")) return;
var href = a.getAttribute("href");
if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|steam:|javascript:)/i.test(href)) return;
var url;
try { url = new URL(a.href, location.href); } catch (err) { return; }
if (url.origin !== location.origin && location.protocol !== "file:") return;
if (url.pathname === location.pathname && url.hash) return;
if (prefersReducedMotion()) return;
e.preventDefault();
doc.body.classList.add("is-leaving");
setTimeout(function () { location.href = url.href; }, 170);
});
}
function initActions() {
doc.addEventListener("click", function (e) {
var copyBtn = e.target.closest("[data-copy]");
if (copyBtn) { e.preventDefault(); handleCopy(copyBtn); return; }
var connect = e.target.closest("[data-connect]");
if (connect) {
var hint = connect.getAttribute("data-connect");
toast("Opening Steam… If nothing happens, press F1 in Rust and run: " + hint, "info");
}
});
}
function accordion(container, options) {
options = options || {};
function triggers() { return $$(".accordion__trigger", container).filter(function (t) { return !t.closest("[hidden]"); }); }
function set(trigger, open) {
var panel = doc.getElementById(trigger.getAttribute("aria-controls"));
trigger.setAttribute("aria-expanded", String(open));
if (panel) panel.classList.toggle("is-open", open);
}
container.addEventListener("click", function (e) {
var t = e.target.closest(".accordion__trigger");
if (!t || !container.contains(t)) return;
var open = t.getAttribute("aria-expanded") !== "true";
if (open && options.single) triggers().forEach(function (o) { if (o !== t) set(o, false); });
set(t, open);
if (options.onToggle) options.onToggle(t, open);
});
container.addEventListener("keydown", function (e) {
var t = e.target.closest(".accordion__trigger");
if (!t) return;
var list = triggers();
var i = list.indexOf(t);
var next = null;
if (e.key === "ArrowDown") next = list[(i + 1) % list.length];
else if (e.key === "ArrowUp") next = list[(i - 1 + list.length) % list.length];
else if (e.key === "Home") next = list[0];
else if (e.key === "End") next = list[list.length - 1];
if (next) { e.preventDefault(); next.focus(); }
});
return {
open: function (t) { set(t, true); },
close: function (t) { set(t, false); },
setAll: function (open) { triggers().forEach(function (t) { set(t, open); }); },
triggers: triggers,
};
}
var STATE_LABEL = {
loading: "Checking…",
online: "Online",
offline: "Offline",
error: "Status unavailable",
unconfigured: "Status unavailable",
};
function statusMarkup(status) {
var s = status || { state: "unconfigured" };
var title = s.state === "unconfigured" ? "Live status is not connected for this server"
: s.state === "error" ? "Live status could not be loaded" + (s.message ? ": " + s.message : "")
: s.source ? "Source: " + s.source : "";
return '<span class="status" data-state="' + esc(s.state) + '"' + (title ? ' title="' + esc(title) + '"' : "") + ">" +
'<span class="status__dot" aria-hidden="true"></span>' + esc(STATE_LABEL[s.state] || s.state) +
(s.isDemo ? '<span class="status__tag">Sample data</span>' : "") + "</span>";
}
function playersMarkup(status, server) {
var s = status || { state: "unconfigured" };
var max = s.state === "online" && s.maxPlayers ? s.maxPlayers : server.maxPlayers;
var maxText = max ? formatNumber(max) : "—";
if (s.state === "loading") {
return '<div class="players"><div class="players__text"><span class="skeleton" aria-label="Loading player count"></span></div><div class="players__bar"><i></i></div></div>';
}
if (s.state === "online" && typeof s.players === "number") {
var pct = max ? Math.min(100, Math.round((s.players / max) * 100)) : 0;
return '<div class="players"><div class="players__text"><b>' + formatNumber(s.players) + "</b> <span>/ " + maxText + "</span>" +
(s.queued ? ' <span>· ' + formatNumber(s.queued) + " queued</span>" : "") + "</div>" +
'<div class="players__bar" role="img" aria-label="' + pct + '% full"><i style="--fill:' + pct + '%"></i></div></div>';
}
return '<div class="players"><div class="players__text"><b>—</b> <span>/ ' + maxText + "</span></div>" +
'<div class="players__bar" aria-hidden="true"><i></i></div></div>';
}
function serverButtons(server, opts) {
opts = opts || {};
var size = opts.size === "sm" ? " btn--sm" : "";
var copy = copyValue(server);
return '<button class="btn' + size + '" type="button" data-copy="' + esc(copy) + '" aria-label="Copy connect command for ' + esc(server.name) + '">' +
icon("copy") + '<span data-copy-label>Copy IP</span></button>' +
'<a class="btn btn--primary' + size + '" href="' + esc(connectUrl(server)) + '" data-connect="' + esc(copy) + '" aria-label="Connect to ' + esc(server.name) + '">' +
icon("play") + "Connect</a>";
}
var Ashfall = window.Ashfall = {
config: CONFIG,
get: get,
esc: esc,
icon: icon,
$: $,
$$: $$,
slug: slug,
warn: warn,
template: template,
toast: toast,
copyText: copyText,
reveal: reveal,
bind: bind,
accordion: accordion,
prefersReducedMotion: prefersReducedMotion,
linkAttrs: linkAttrs,
isExternal: isExternal,
format: { number: formatNumber, price: formatPrice, date: formatDate, wipeDate: formatWipeDate, localZone: localZoneLabel },
wipe: { next: nextWipe, describe: describeSchedule, recent: recentWipe, split: splitDuration, short: shortCountdown, startTicker: startTicker },
server: { all: servers, byId: serverById, address: address, connectUrl: connectUrl, copyValue: copyValue },
ui: { status: statusMarkup, players: playersMarkup, serverButtons: serverButtons, stateLabel: STATE_LABEL },
onReady: function (fn) { readyQueue.push(fn); },
};
function boot() {
var problem = validateConfig();
if (problem) {
showConfigError(problem);
CONFIG = window.ASHFALL_CONFIG = Ashfall.config = {};
}
try { applyBranding(); } catch (e) { warn("Branding: " + e.message); }
renderHeader();
renderFooter();
initMenu();
initHeaderScroll();
initTransitions();
initActions();
bind();
readyQueue.forEach(function (fn) {
try { fn(Ashfall); } catch (e) {
if (window.console) console.error("[ASHFALL] A page module failed:", e);
}
});
reveal();
startTicker();
}
if (doc.readyState === "complete") boot();
else doc.addEventListener("DOMContentLoaded", boot);
})();
