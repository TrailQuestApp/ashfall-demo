window.ASHFALL_CONFIG = {
brand: {
name: "ASHFALL",                     // Shown in header, footer, page titles
tagline: "Hardcore vanilla+ Rust. Fair fights, fast admins.",
description: "ASHFALL is a Rust community running carefully balanced vanilla+ servers with active administration, weekly wipes and a calm, competitive atmosphere.",
logo: {
type: "mark",                      // "mark" | "image"
image: "assets/images/logo.svg",   // used when type is "image"
alt: "ASHFALL",
},
accentColor: "#C8753D",              // Any hex colour. Use sparingly-bright tones.
images: {
hero: "assets/images/hero.jpg",               // Homepage background (≈2400×1350)
heroMobile: "assets/images/hero-mobile.jpg",  // Portrait version for phones
page: "assets/images/about.jpg",              // Inner page headers & panels
},
copyright: "© {year} ASHFALL. All rights reserved.",  // {year} = current year
disclaimer: "ASHFALL is a community server and is not affiliated with or endorsed by Facepunch Studios. Rust is a trademark of Facepunch Studios Ltd.",
},
links: {
discord: "https://discord.gg/your-invite",     // Your Discord invite
store: "https://your-store.tebex.io",          // Your external store (Tebex, etc.)
steamGroup: "",                                // optional
},
socials: [
{ label: "Discord", handle: "discord.gg/your-invite", url: "https://discord.gg/your-invite", icon: "discord" },
{ label: "YouTube", handle: "@ashfall", url: "https://youtube.com/@your-channel", icon: "youtube" },
{ label: "X", handle: "@ashfallrust", url: "https://x.com/your-handle", icon: "x" },
{ label: "Steam", handle: "Steam group", url: "https://steamcommunity.com/groups/your-group", icon: "steam" },
],
navigation: [
{ label: "Home", href: "index.html" },
{ label: "Servers", href: "servers.html" },
{ label: "Rules", href: "rules.html" },
{ label: "Store", href: "store.html" },
{ label: "FAQ", href: "faq.html" },
{ label: "About", href: "about.html" },
],
legal: [
{ label: "Server rules", href: "rules.html" },
{ label: "Terms of service", href: "#" },
{ label: "Privacy policy", href: "#" },
],
settings: {
animations: true,              // false = no entrance/scroll animations at all
locale: "en-GB",               // Date/number formatting (e.g. "en-US", "de-DE", "hu-HU")
connectUrl: "steam://connect/{ip}:{port}",
copyFormat: "client.connect {ip}:{port}",
serverFiltersMinimum: 4,
},
home: {
hero: {
eyebrow: "Vanilla+ · EU & NA · Weekly wipes",
title: "Built to survive",       // The full stop is added in the accent colour
tagline: "More than a server. A community built around survival.",
subtitle: "Balanced gameplay, administrators who actually answer, and wipes you can plan your week around.",
primaryServerId: "eu-main",      // Used for the Connect button and status bar
primaryButton: "Connect to server",
secondaryButton: "Join Discord",
},
about: {
eyebrow: "Why ASHFALL",
title: "Everything that matters. Nothing that doesn't.",
lead: "We keep Rust close to how it was designed to be played — and fix the parts that make most servers frustrating.",
features: [
{ icon: "shield", title: "Active administration", text: "Staff online across EU and NA hours. Reports are answered in Discord, usually within minutes." },
{ icon: "scale", title: "Balanced gameplay", text: "Vanilla+ tuning: quality-of-life plugins only. No kits that decide fights, no pay-to-win." },
{ icon: "refresh", title: "Regular wipes", text: "Fixed weekly map wipes and monthly blueprint wipes, announced well in advance." },
{ icon: "users", title: "Active community", text: "A Discord where people actually talk — team finding, base showcases and clip nights." },
{ icon: "gauge", title: "Optimised performance", text: "Dedicated high-frequency hardware, tuned entity limits and scheduled restarts." },
{ icon: "flag", title: "Custom events", text: "Weekend events like airfield brawls, build contests and roaming convoy hunts." },
],
},
servers: {
eyebrow: "Servers",
title: "Pick your battlefield",
lead: "Same standards on every server. Different pace.",
limit: 3,                        // How many servers to show on the homepage
},
wipe: {
eyebrow: "Wipe schedule",
title: "Know exactly when it starts",
lead: "Times are shown in your local timezone.",
},
store: {
eyebrow: "Support the server",
title: "Perks, not power",
lead: "Every package is cosmetic or convenience. Purchases are handled securely by our external store provider.",
featured: ["vip-survivor", "vip-veteran", "vip-warlord"],   // product ids to preview
},
community: {
eyebrow: "Community",
title: "The server doesn't stop when you log off",
text: "Wipe announcements, team finding, support tickets and event sign-ups all happen in our Discord. It's the fastest way to reach staff and the best way to find people to play with.",
button: "Join our Discord",
},
},
servers: [
{
id: "eu-main",
name: "ASHFALL | EU Main",
description: "Our flagship vanilla+ server. Group limit 4, weekly map wipes and the most active staff team.",
mode: "Vanilla+",
region: "Europe",
location: "Frankfurt, DE",
ip: "203.0.113.24",
port: 28015,
maxPlayers: 250,
mapSize: 4250,
groupLimit: "Max 4",
tags: ["Max 4", "1.5× gather"],
wipe: { type: "weekly", days: ["thursday"], time: "19:00", timezone: "Europe/London" },
blueprints: { type: "monthly", week: "first", day: "thursday", time: "19:00", timezone: "Europe/London", label: "Monthly with the forced wipe" },
status: { provider: "demo" },
},
{
id: "eu-solo-duo",
name: "ASHFALL | EU Solo/Duo",
description: "Strict duo limit enforced by staff. Smaller map, faster fights, ideal for the weekend warrior.",
mode: "Solo/Duo",
region: "Europe",
location: "Frankfurt, DE",
ip: "203.0.113.24",
port: 28025,
maxPlayers: 150,
mapSize: 3500,
groupLimit: "Max 2",
tags: ["Max 2", "Vanilla rates"],
wipe: { type: "weekly", days: ["monday", "thursday"], time: "18:00", timezone: "Europe/London" },
blueprints: { type: "monthly", week: "first", day: "thursday", time: "19:00", timezone: "Europe/London", label: "Monthly with the forced wipe" },
status: { provider: "demo" },
},
{
id: "na-main",
name: "ASHFALL | US Main",
description: "The ASHFALL ruleset for North American players. Hosted on the US east coast for low ping across the continent.",
mode: "Vanilla+",
region: "North America",
location: "Ashburn, US",
ip: "198.51.100.40",
port: 28015,
maxPlayers: 200,
mapSize: 4250,
groupLimit: "Max 4",
tags: ["Max 4", "1.5× gather"],
wipe: { type: "weekly", days: ["thursday"], time: "15:00", timezone: "America/New_York" },
blueprints: { type: "monthly", week: "first", day: "thursday", time: "14:00", timezone: "America/New_York", label: "Monthly with the forced wipe" },
status: { provider: "demo" },
},
{
id: "eu-2x",
name: "ASHFALL | EU 2× Quad",
description: "Doubled gather rates and a larger map for groups who want to build big and raid often.",
mode: "2× Modded",
region: "Europe",
location: "Amsterdam, NL",
ip: "203.0.113.31",
port: 28015,
maxPlayers: 200,
mapSize: 4500,
groupLimit: "Max 4",
tags: ["2× gather", "Max 4"],
wipe: { type: "biweekly", day: "thursday", anchor: "2026-12-03", time: "19:00", timezone: "Europe/London" },
blueprints: { type: "monthly", week: "first", day: "thursday", time: "19:00", timezone: "Europe/London", label: "Monthly with the forced wipe" },
status: { provider: "demo" },
},
{
id: "eu-training",
name: "ASHFALL | Aim Training",
description: "Practice server with unlimited ammo, bot targets and every weapon unlocked. No building, no raiding.",
mode: "Training",
region: "Europe",
location: "Frankfurt, DE",
ip: "203.0.113.24",
port: 28035,
maxPlayers: 60,
mapSize: 1500,
groupLimit: "No limit",
tags: ["Practice", "No wipe progress"],
wipe: { type: "monthly", week: "first", day: "thursday", time: "19:00", timezone: "Europe/London", label: "With the monthly forced wipe" },
blueprints: null,
status: { provider: "demo" },
},
],
wipeNotes: [
{ icon: "info", title: "Wipe-day downtime", text: "Servers go down about 30 minutes before the wipe time to install updates." },
{ icon: "server", title: "Other servers", text: "Every server has its own schedule — see the Servers page for details." },
],
pages: {
servers: {
eyebrow: "Server list",
title: "Our servers",
lead: "Every server runs the same rules and the same anti-cheat. Pick the pace, region and group size that suits you.",
},
rules: {
eyebrow: "Rules",
title: "Server rules",
},
store: {
eyebrow: "Store",
title: "Support ASHFALL",
lead: "Cosmetic and convenience perks that keep the servers running. Nothing here wins a fight for you.",
},
faq: {
eyebrow: "Help centre",
title: "Frequently asked questions",
lead: "Quick answers about connecting, wipes, rules and the store. Can't find yours? Ask us on Discord.",
},
},
store: {
currency: "€",
currencyPosition: "before",      // "before" (€9.99) | "after" (9,99 €)
note: "Payments are processed by our external store provider. You will be redirected to complete your purchase.",
categories: [
{ id: "vip", name: "VIP", description: "Monthly perks that make every wipe a little smoother." },
{ id: "cosmetic", name: "Cosmetics", description: "Stand out without affecting the fight." },
{ id: "support", name: "Support", description: "Help keep the lights on." },
],
products: [
{
id: "vip-survivor", category: "vip", name: "Survivor",
description: "The essentials for regular players.",
price: 4.99, period: "per month",
features: ["Reserved queue slot", "Survivor chat tag", "Access to /skin", "Supporter Discord role"],
url: "", featured: false, badge: "",
},
{
id: "vip-veteran", category: "vip", name: "Veteran",
description: "Our most chosen package. Every Survivor perk, plus more.",
price: 9.99, period: "per month",
features: ["Priority queue", "Veteran chat tag & colour", "Skin box access", "/remove tool on own builds", "Early wipe announcements"],
url: "", featured: true, badge: "Most popular",
},
{
id: "vip-warlord", category: "vip", name: "Warlord",
description: "For players who want the full experience.",
price: 19.99, period: "per month",
features: ["Instant queue skip", "Custom chat tag", "All Veteran perks", "Private voice channel", "Vote on monthly events"],
url: "", featured: false, badge: "",
},
{
id: "cosmetic-tag", category: "cosmetic", name: "Custom Chat Tag",
description: "A permanent tag next to your name, reviewed by staff.",
price: 3.49, period: "one-time",
features: ["Up to 8 characters", "Choice of 6 colours", "Kept across wipes"],
url: "", featured: false, badge: "",
},
{
id: "cosmetic-skins", category: "cosmetic", name: "Skin Unlock Pack",
description: "Use workshop skins on deployables and building blocks.",
price: 6.99, period: "one-time",
features: ["Skin box access", "Building skin selector", "Lifetime on all servers"],
url: "", featured: false, badge: "",
},
{
id: "support-donation", category: "support", name: "Server Supporter",
description: "A one-off contribution towards hosting and development.",
price: 5.0, period: "one-time",
features: ["Supporter Discord role", "Name in the monthly credits", "Our genuine thanks"],
url: "", featured: false, badge: "",
},
],
},
rules: {
intro: "By joining any ASHFALL server you agree to these rules. Staff decisions are final in-game; you can appeal any punishment through a Discord ticket.",
lastUpdated: "2026-11-28",       // YYYY-MM-DD
categories: [
{
id: "general", title: "General Rules",
description: "Applies on every server and in our Discord.",
rules: [
{ title: "No cheating or exploiting", text: "Cheats, macros, scripts and abuse of game bugs result in a permanent ban. Report bugs to staff instead of using them." },
{ title: "Respect everyone", text: "No racism, sexism, homophobia, threats or doxxing. Trash talk is part of Rust; harassment is not." },
{ title: "One account per player", text: "Alt accounts used to bypass group limits, bans or queue are not allowed." },
{ title: "English in global chat", text: "Use English in global chat so staff can moderate it. Team chat may be in any language." },
{ title: "No advertising", text: "Do not advertise other servers, communities or services anywhere on ASHFALL." },
],
},
{
id: "gameplay", title: "Gameplay Rules",
description: "Keeping the world fair and the server healthy.",
rules: [
{ title: "No building in monuments", text: "Bases may not block monument entrances, puzzle rooms or the main roads leading to them." },
{ title: "Reasonable footprint", text: "Excessive external walls or bases that span huge areas to lag the server will be removed." },
{ title: "No griefing new spawns", text: "Repeatedly killing fresh spawns at the beach for no loot is griefing and will be actioned." },
{ title: "Fair use of vehicles", text: "Intentionally destroying vehicles at monuments to block other players is not allowed." },
],
},
{
id: "raiding", title: "Raiding Rules",
description: "Raiding is allowed at any time, with a few limits.",
rules: [
{ title: "Offline raiding is allowed", text: "There is no raid protection. Build accordingly and use your team." },
{ title: "No raiding of staff events", text: "Event structures and arenas built by staff are off-limits." },
{ title: "No bug-abusing entry", text: "Entering bases through geometry glitches or clipping is a cheating offence." },
],
},
{
id: "teams", title: "Team Rules",
description: "Group limits are enforced on every server.",
rules: [
{ title: "Respect the group limit", text: "The server's group limit includes everyone you build, farm, raid or roam with — not just the in-game team UI." },
{ title: "No alliances", text: "Teaming with other groups beyond the limit is not allowed, including 'truces' to raid together." },
{ title: "Team swapping", text: "You may change teams once per wipe. Changing back and forth to share information is treated as teaming." },
{ title: "Code sharing", text: "Sharing door codes or cupboard access with players outside your group counts as teaming." },
],
},
{
id: "chat", title: "Chat and Communication",
description: "In-game chat, voice and Discord.",
rules: [
{ title: "No spam", text: "Repeated messages, binds and voice spam (soundboards, music) are not allowed." },
{ title: "No impersonation", text: "Pretending to be a staff member or another player results in a ban." },
{ title: "Keep reports private", text: "Use Discord tickets for reports. Calling out players in global chat is not allowed." },
],
},
],
punishments: [
{ offence: "Cheating, scripting, ban evasion", first: "Permanent ban", repeat: "—" },
{ offence: "Group limit violation", first: "3-day ban for all involved", repeat: "Wipe ban, then permanent" },
{ offence: "Harassment or hate speech", first: "Mute or 3-day ban", repeat: "Permanent ban" },
{ offence: "Griefing / monument blocking", first: "Warning, base removal", repeat: "7-day ban" },
{ offence: "Spam or advertising", first: "24-hour mute", repeat: "7-day ban" },
],
punishmentsNote: "Staff may adjust a punishment based on severity. Every ban can be appealed through a Discord ticket within 14 days.",
},
faq: {
categories: [
{ id: "connecting", title: "Connecting", icon: "plug" },
{ id: "wipes", title: "Wipes", icon: "calendar" },
{ id: "rules", title: "Rules", icon: "book" },
{ id: "vip", title: "VIP & Store", icon: "bag" },
{ id: "discord", title: "Discord", icon: "discord" },
{ id: "technical", title: "Technical issues", icon: "wrench" },
],
items: [
{ category: "connecting", question: "How do I connect to an ASHFALL server?", answer: "Press <strong>Connect</strong> on any server card to launch Rust through Steam. If that doesn't work, press <strong>Copy IP</strong>, open Rust, press <code>F1</code> and paste the command into the console." },
{ category: "connecting", question: "Why can't I find the server in the in-game browser?", answer: "The Rust server browser can take a while to refresh and filters out servers it hasn't pinged yet. Search for <strong>ASHFALL</strong> under the Community tab, or connect directly with the console command from the <a href=\"servers.html\">Servers page</a>." },
{ category: "connecting", question: "Is there a queue?", answer: "During peak hours EU Main can queue. Your position is shown on the loading screen. VIP packages include queue priority." },
{ category: "wipes", question: "When do the servers wipe?", answer: "Every server has its own schedule, listed on the <a href=\"servers.html\">Servers page</a>. EU Main wipes every Thursday; times are displayed in your local timezone." },
{ category: "wipes", question: "Are blueprints wiped every time?", answer: "No. Blueprints are wiped monthly, together with Facepunch's forced update on the first Thursday of the month. Weekly wipes reset the map only." },
{ category: "wipes", question: "What happens on forced wipe day?", answer: "Facepunch releases the monthly update. Servers go down for the update shortly before the scheduled time and return with a fresh map and blueprints." },
{ category: "rules", question: "What counts as breaking the group limit?", answer: "Anyone you build, farm, raid or roam with counts towards the limit, whether or not they are in your in-game team. See the <a href=\"rules.html#teams\">Team Rules</a>." },
{ category: "rules", question: "How do I report a player?", answer: "Open a ticket in our Discord with the player's name, the server, the time and any clips. Reports in global chat are not actioned." },
{ category: "rules", question: "How do I appeal a ban?", answer: "Open an appeal ticket in Discord within 14 days. A different staff member than the one who issued the ban will review it." },
{ category: "vip", question: "Are VIP packages pay-to-win?", answer: "No. Packages give cosmetics and convenience such as queue priority and chat tags. Nothing in the store gives combat advantages." },
{ category: "vip", question: "My purchase didn't arrive. What should I do?", answer: "Perks are usually delivered within five minutes while you are online. If not, open a store ticket in Discord with your transaction ID from the store receipt." },
{ category: "vip", question: "Who processes my payment?", answer: "Payments are handled entirely by our external store provider. ASHFALL never sees or stores your payment details." },
{ category: "discord", question: "Do I need Discord to play?", answer: "No, but it is the fastest way to get support, hear about wipes and find teammates." },
{ category: "discord", question: "How do I link my Steam account?", answer: "Use the verification channel in our Discord and follow the instructions to link your Steam account. Linking unlocks the member role and VIP role sync." },
{ category: "technical", question: "I get \"Steam Auth Failed\" when connecting.", answer: "Restart Steam completely, then verify the integrity of Rust's game files in your Steam library. If it continues, check Steam's server status." },
{ category: "technical", question: "My game freezes on \"Loading assets\".", answer: "This is usually a client-side cache issue. Close Rust, clear the bundle cache via Steam's <em>Verify integrity of game files</em>, and make sure you meet the minimum system requirements." },
{ category: "technical", question: "I have high ping or rubber-banding.", answer: "Choose the server closest to you. If everyone reports lag at the same time, staff are already notified — check the status channel in Discord." },
],
},
about: {
hero: {
eyebrow: "About us",
title: "A community, not a player count",
lead: "ASHFALL started as a handful of friends who wanted a Rust server that respected players' time. It has grown since — the idea hasn't changed.",
},
image: "assets/images/about.jpg",       // Replace with a screenshot of your server
imageAlt: "An industrial skyline at dusk",
intro: {
title: "Who we are",
paragraphs: [
"We are a small team of long-time Rust players, admins and developers. We run every server ourselves, we play on them, and we read every ticket.",
"<strong>Our goal is simple:</strong> keep the tension and creativity that make Rust special, and remove the frustration that drives players away — cheaters, absent staff and unclear rules.",
],
},
facts: [
{ value: "2021", label: "Founded" },
{ value: "5", label: "Servers" },
{ value: "2", label: "Regions" },
{ value: "24/7", label: "Ticket support" },
],
philosophy: {
eyebrow: "Philosophy",
title: "Vanilla at heart. Better where it counts.",
paragraphs: [
"Every plugin we run has to pass one test: does it make the game fairer or more pleasant without changing how fights are won? Skins, queue tools and anti-cheat pass. Kits and teleports usually don't.",
"We publish our rules, our wipe schedule and our punishments, and we apply them the same way to everyone — including our supporters.",
],
},
features: [
{ icon: "shield", title: "Staff who play", text: "Admins are active players, so they understand the situations they moderate." },
{ icon: "target", title: "Strict anti-cheat", text: "Server-side detection backed by manual review of every suspicious report." },
{ icon: "clock", title: "Predictable wipes", text: "Fixed schedules so you can plan around school, work and life." },
{ icon: "compass", title: "Room to grow", text: "Clear rules and friendly regulars make ASHFALL a good place to learn Rust." },
],
values: [
{ title: "Fairness", text: "One ruleset for everyone. Supporters get perks, never protection." },
{ title: "Transparency", text: "Public rules, public punishments, and an appeal process reviewed by someone new." },
{ title: "Respect", text: "Compete hard in game, treat people decently out of it." },
{ title: "Consistency", text: "Wipes on time, servers maintained, promises kept." },
],
team: [
{ name: "Kestrel", role: "Founder & lead admin", initials: "KE" },
{ name: "Marrow", role: "Server developer", initials: "MA" },
{ name: "Vanta", role: "Community manager", initials: "VA" },
{ name: "Ridge", role: "Moderator (NA)", initials: "RI" },
],
cta: {
title: "Find your team on Discord",
text: "Introduce yourself, look for a group and get wipe-day pings.",
},
},
integrations: {
timeoutMs: 8000,          // Give up on a status request after this long
refreshSeconds: 60,       // Re-check live status this often (min. 30)
discord: {
guildId: "",            // e.g. "123456789012345678"
},
},
};
