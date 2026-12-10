(function () {
"use strict";
var P = {
"arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
"arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
"arrow-up": '<path d="M12 19V5M6 11l6-6 6 6"/>',
"chevron-down": '<path d="m6 9 6 6 6-6"/>',
"copy": '<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
"check": '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
"check-circle": '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/>',
"alert": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.3v.2"/>',
"info": '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.7v.2"/>',
"x": '<path d="M6 6l12 12M18 6 6 18"/>',
"search": '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
"play": '<path d="M8 5.5v13l10.5-6.5z"/>',
"plug": '<path d="M9 3.5V8M15 3.5V8M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5v4"/>',
"server": '<rect x="4" y="4.5" width="16" height="6" rx="1.2"/><rect x="4" y="13.5" width="16" height="6" rx="1.2"/><path d="M7.5 7.5h.01M7.5 16.5h.01"/>',
"globe": '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5z"/>',
"map": '<path d="m3.5 6.5 5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2zM9 4.5v13M15 6.5v13"/>',
"calendar": '<rect x="4" y="5.5" width="16" height="14.5" rx="1.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
"clock": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
"layers": '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5"/><path d="m3.5 16.3 8.5 4.2 8.5-4.2"/>',
"users": '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5c.6-3.3 3-5.2 6-5.2s5.4 1.9 6 5.2"/><path d="M15.5 5.3a3.5 3.5 0 0 1 0 6.4M17.5 14.6c1.8.7 3 2.4 3.5 4.9"/>',
"shield": '<path d="M12 3.5 19 6v5.5c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
"scale": '<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>',
"refresh": '<path d="M19.5 12a7.5 7.5 0 0 1-13.3 4.8M4.5 12A7.5 7.5 0 0 1 17.8 7.2"/><path d="M18 3.5v4h-4M6 20.5v-4h4"/>',
"gauge": '<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13 4-4.5"/><circle cx="12" cy="13.5" r="1.2"/>',
"flag": '<path d="M5.5 21V4M5.5 4.5h11l-2 4 2 4h-11"/>',
"target": '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>',
"heart": '<path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10z"/>',
"hammer": '<path d="m14 6.5 3.5 3.5M10.5 3.5l6.8 6.8-2.3 2.3-6.8-6.8zM12.5 10.5 4 19a1.4 1.4 0 0 0 2 2l8.5-8.5"/>',
"compass": '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
"book": '<path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v13H7.5A2.5 2.5 0 0 1 5 17.5z"/><path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H17M19 6v14"/>',
"bag": '<path d="M5.5 8h13l-1 12h-11z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
"wrench": '<path d="M14.8 4.2a4.5 4.5 0 0 0-5.6 5.6L4 15a2.1 2.1 0 0 0 3 3l5.2-5.2a4.5 4.5 0 0 0 5.6-5.6l-2.6 2.6-2.4-.6-.6-2.4z"/>',
"lock": '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
"external": '<path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 14v4.5a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1H11"/>',
"wifi-off": '<path d="M4 4l16 16M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 4-2.3M19 13a10 10 0 0 0-3.5-2.2M2 9.5a15 15 0 0 1 4.5-2.8M22 9.5A15 15 0 0 0 11 5.6M12 20h.01"/>',
"sparkle": '<path d="M12 3.5 13.8 10 20.5 12l-6.7 2-1.8 6.5-1.8-6.5L3.5 12l6.7-2z"/>',
"menu": '<path d="M4 7h16M4 12h16M4 17h16"/>',
"link": '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
"terminal": '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="m7.5 9.5 3 2.5-3 2.5M12.5 15h4"/>',
"discord": '<path d="M5 6.5c2-1.3 4.3-2 7-2s5 .7 7 2c1 2.8 1.6 6.2 1.5 10-1.8 1.6-4 2.6-6.3 3l-1.2-2.2a14 14 0 0 1-2 0l-1.2 2.2c-2.3-.4-4.5-1.4-6.3-3-.1-3.8.5-7.2 1.5-10z"/><circle cx="9.3" cy="12.5" r="1.2"/><circle cx="14.7" cy="12.5" r="1.2"/>',
"youtube": '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10.5 9.5 4 2.5-4 2.5z"/>',
"x": '<path d="M6 6l12 12M18 6 6 18"/>',
"twitch": '<path d="M5 4.5h14.5V14l-4 4h-3.5l-3 2.5V18H5z"/><path d="M11 8.5v4M15 8.5v4"/>',
"steam": '<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="15" cy="11" r=".6"/><circle cx="17" cy="13" r=".6"/>',
"tiktok": '<path d="M13 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M13 4c.6 2.6 2.3 4 5 4.2"/>',
"instagram": '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><path d="M16.8 7.2h.01"/>',
"reddit": '<circle cx="12" cy="13.5" r="6.5"/><path d="M12 7l1.2-3.5 3.3.8"/><circle cx="17.5" cy="4.5" r="1"/><path d="M9.5 15.8c1.5 1 3.5 1 5 0"/><path d="M9.5 12.5h.01M14.5 12.5h.01"/>',
};
var MARK = '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">' +
'<path d="M16 4.5 28.5 27.5h-25z" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/>' +
'<path d="M10.2 20.5h11.6" stroke="currentColor" stroke-width="2"/>' +
'<rect x="14.6" y="12.2" width="2.8" height="2.8" fill="currentColor" transform="rotate(45 16 13.6)"/>' +
'</svg>';
function icon(name, cls) {
var body = P[name] || P.link;
var filled = name === "play";
return '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" fill="' + (filled ? "currentColor" : "none") +
'" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
body + "</svg>";
}
window.AshfallIcons = { icon: icon, mark: MARK, names: Object.keys(P) };
})();
