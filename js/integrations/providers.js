(function () {
"use strict";
var A = window.Ashfall;
if (!A || !A.integrations) return;
var I = A.integrations;
I.register("battlemetrics", {
label: "BattleMetrics",
fetch: function (opts, server, ctx) {
var id = String(opts.serverId || "").replace(/[^0-9]/g, "");
if (!id) return Promise.reject(new Error("Missing BattleMetrics serverId"));
return ctx.fetchJSON("https://api.battlemetrics.com/servers/" + id).then(function (json) {
var a = json && json.data && json.data.attributes;
if (!a || typeof a.status !== "string") throw new Error("Unexpected BattleMetrics response");
var details = a.details || {};
return {
online: a.status === "online",
players: a.players,
maxPlayers: a.maxPlayers,
queued: details.rust_queued_players,
};
});
},
});
I.register("json", {
label: "Server query",
fetch: function (opts, server, ctx) {
if (!opts.url) return Promise.reject(new Error("Missing url for json provider"));
return ctx.fetchJSON(opts.url).then(function (json) {
if (json && json.error) throw new Error(String(json.error));
return {
online: json && json.online,
players: json && json.players,
maxPlayers: json && json.maxPlayers,
queued: json && json.queued,
};
});
},
});
I.register("demo", {
label: "Sample data (demo)",
fetch: function (opts, server) {
var hash = 0;
String(server.id).split("").forEach(function (c) { hash = (hash * 31 + c.charCodeAt(0)) >>> 0; });
var max = server.maxPlayers || 100;
var online = opts.online !== false;
return new Promise(function (resolve) {
setTimeout(function () {
resolve({
online: online,
players: online ? Math.round(max * (0.35 + (hash % 50) / 100)) : 0,
maxPlayers: max,
queued: hash % 3 === 0 ? hash % 9 : 0,
isDemo: true,
});
}, 350);
});
},
});
var discordPromise = null;
I.discord = function () {
var guildId = String(A.get("integrations.discord.guildId", "")).replace(/[^0-9]/g, "");
if (!guildId) return Promise.reject(new Error("not-configured"));
if (!discordPromise) {
discordPromise = I.fetchJSON("https://discord.com/api/guilds/" + guildId + "/widget.json").then(function (json) {
if (!json || typeof json.presence_count !== "number") throw new Error("Unexpected Discord widget response");
return { online: json.presence_count, name: json.name || "" };
});
discordPromise.catch(function (e) { A.warn("Discord widget unavailable: " + e.message); });
}
return discordPromise;
};
A.onReady(function () {
var els = A.$$("[data-discord-online]");
if (!els.length) return;
I.discord().then(function (d) {
els.forEach(function (el) {
var n = el.querySelector("b");
if (n) n.textContent = A.format.number(d.online);
el.hidden = false;
});
}, function () {
els.forEach(function (el) { el.hidden = true; });
});
});
})();
