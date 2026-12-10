(function () {
"use strict";
var A = window.Ashfall;
if (!A) return;
var providers = {};
var cache = {};      // serverId → { status, at }
var inflight = {};   // serverId → Promise
var watchers = {};   // serverId → [callback]
var refreshTimer = null;
function settings() {
return {
timeoutMs: Math.max(2000, +A.get("integrations.timeoutMs", 8000) || 8000),
refreshMs: Math.max(30, +A.get("integrations.refreshSeconds", 60) || 60) * 1000,
};
}
function register(name, impl) {
if (!name || !impl || typeof impl.fetch !== "function") {
A.warn("Integration provider \"" + name + "\" must have a fetch() function.");
return;
}
providers[name] = impl;
}
function fetchJSON(url, opts) {
opts = opts || {};
var ms = opts.timeoutMs || settings().timeoutMs;
if (!window.fetch) return Promise.reject(new Error("This browser does not support fetch"));
var controller = window.AbortController ? new AbortController() : null;
var timer;
var timeout = new Promise(function (_, reject) {
timer = setTimeout(function () {
if (controller) controller.abort();
reject(new Error("Request timed out after " + Math.round(ms / 1000) + "s"));
}, ms);
});
var req = fetch(url, {
method: "GET",
headers: Object.assign({ Accept: "application/json" }, opts.headers || {}),
signal: controller ? controller.signal : undefined,
credentials: "omit",
cache: "no-store",
}).then(function (res) {
if (!res.ok) throw new Error("HTTP " + res.status);
return res.json().catch(function () { throw new Error("Response was not valid JSON"); });
}, function (err) {
if (err && err.name === "AbortError") throw new Error("Request timed out");
throw new Error("Network or CORS error");
});
return Promise.race([req, timeout]).then(function (v) { clearTimeout(timer); return v; },
function (e) { clearTimeout(timer); throw e; });
}
function isCount(n) { return typeof n === "number" && isFinite(n) && n >= 0; }
function normalize(raw, provider) {
if (!raw || typeof raw.online !== "boolean") {
return { state: "error", message: "Provider returned an invalid response", source: provider.label };
}
if (!raw.online) return { state: "offline", source: provider.label, isDemo: !!raw.isDemo, updatedAt: Date.now() };
return {
state: "online",
players: isCount(raw.players) ? Math.round(raw.players) : null,
maxPlayers: isCount(raw.maxPlayers) && raw.maxPlayers > 0 ? Math.round(raw.maxPlayers) : null,
queued: isCount(raw.queued) ? Math.round(raw.queued) : 0,
source: provider.label,
isDemo: !!raw.isDemo,
updatedAt: Date.now(),
};
}
function getStatus(server, force) {
var opts = server && server.status;
if (!opts || !opts.provider) return Promise.resolve({ state: "unconfigured" });
var provider = providers[opts.provider];
if (!provider) {
A.warn('Unknown status provider "' + opts.provider + '" for server "' + server.id + '". Is its script included?');
return Promise.resolve({ state: "error", message: "Unknown provider" });
}
var cached = cache[server.id];
if (!force && cached && Date.now() - cached.at < settings().refreshMs - 1000) return Promise.resolve(cached.status);
if (inflight[server.id]) return inflight[server.id];
var ctx = { fetchJSON: fetchJSON, timeoutMs: settings().timeoutMs, server: server };
var p;
try { p = Promise.resolve(provider.fetch(opts, server, ctx)); } catch (e) { p = Promise.reject(e); }
inflight[server.id] = p.then(function (raw) { return normalize(raw, provider); }, function (err) {
A.warn("Status for \"" + server.id + "\" unavailable (" + (provider.label || opts.provider) + "): " + (err && err.message ? err.message : err));
return { state: "error", message: err && err.message ? err.message : "Request failed", source: provider.label };
}).then(function (status) {
cache[server.id] = { status: status, at: Date.now() };
delete inflight[server.id];
return status;
});
return inflight[server.id];
}
function notify(server, status) {
(watchers[server.id] || []).forEach(function (cb) {
try { cb(status, server); } catch (e) { if (window.console) console.error(e); }
});
}
function refreshAll() {
if (document.hidden) return;
A.server.all().forEach(function (server) {
if (watchers[server.id] && server.status && server.status.provider) {
getStatus(server, true).then(function (s) { notify(server, s); });
}
});
}
function watch(server, cb) {
if (!server) return;
(watchers[server.id] = watchers[server.id] || []).push(cb);
var configured = server.status && server.status.provider;
var cached = cache[server.id];
cb(cached ? cached.status : { state: configured ? "loading" : "unconfigured" }, server);
if (!configured) return;
getStatus(server).then(function (s) { cb(s, server); });
if (!refreshTimer) {
refreshTimer = setInterval(refreshAll, settings().refreshMs);
document.addEventListener("visibilitychange", function () { if (!document.hidden) refreshAll(); });
}
}
A.integrations = {
register: register,
getStatus: getStatus,
watch: watch,
fetchJSON: fetchJSON,
providers: providers,
_normalize: normalize, // exposed for testing
};
})();
