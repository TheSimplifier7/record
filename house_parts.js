/* =========================================================================
   house_parts.js  ·  THE HOUSE  ·  22 October 2026  ·  note 53 on the record

   The head of the record (note 52), as parts every page beside it shares:
   the tags for the head of the file, the strip and the band, the navy head
   with the page's title, the bar at the foot of a phone, and the inks that
   carry a page written in the old dark look (the look The Path retired on
   10 October 2026) onto the record's ground: white by day, navy at night.
   The look itself is house.css and what it does is house.js, both beside
   the record; each page names them with the first ten characters of their
   SHA-256, so a changed file is a new address.

   Used by page_parts.js (tools.html, weeks.html and every week page),
   make_bank_pages.js, make_misses.js and make_house.js (the pages written
   by hand). Writes nothing itself.

   The words are the record's own: its band, its bar, its key line.
   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

/* 15 Nov 2026, HALLMARK, his word: every TradingView link carries his partner tag, aff_id=1174265, and nothing else.
   It read: https://www.tradingview.com/u/TheSimplifier7/#published-scripts */
const AFF = "aff_id=1174265";
const aff = u => {
  if (!/^https:\/\/www\.tradingview\.com\//.test(u) || /[?&]aff_id=/.test(u)) return u;
  const i = u.indexOf("#"), base = i < 0 ? u : u.slice(0, i), hash = i < 0 ? "" : u.slice(i);
  return base + (base.includes("?") ? "&amp;" : "?") + AFF + hash;
};
const TV = aff("https://www.tradingview.com/u/TheSimplifier7/#published-scripts");

/* 15 Nov 2026, HALLMARK, his brief of 15 November. The doors to TradingView, used exactly as given.
   PARTNER is the free account through his partner link. (TradingView's Black Friday sale link ran in its place from
   23 Nov 09:00 to 2 Dec 08:59 Madrid; the window has closed and the swap is gone, 2 Dec 2026.) SPACE is his Paid Space,
   in review: SPACE_LIVE stays false until he says TradingView has approved it. While false, no page carries the link.
   To turn it on: set SPACE_LIVE to true, then run make_home.js, make_daily.js and make_chrome.js, and the verifiers. */
const PARTNER = "https://www.tradingview.com/?aff_id=1174265";
const SPACE = "https://www.tradingview.com/scripts/marketplace/TheSimplifier7/?aff_id=1174265";
const SPACE_LIVE = false;
const OUT = 'target="_blank" rel="sponsored noopener"';
const PARTNER_LINE = "TradingView links on this site are partner links. If you sign up through one and later buy a TradingView plan, TradingView pays me a commission. It costs you nothing extra.";
const BOTH = "Same Desk Suite either way. Pick one route. If you already pay on this site, do not also subscribe on TradingView, and the other way round.";
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const vOf = file => crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, file))).digest("hex").slice(0, 10);
/* 28 Nov 2026, his word of 09:00: the link card under every page is the site's own (make_og_cards.js), under new names. */
const OG_DESK = () => "https://thesimplifier7.com/og-desk-v2.png?v=" + vOf("og-desk-v2.png");
const OG_LAB = () => "https://thesimplifier7.com/og-lab-v2.png?v=" + vOf("og-lab-v2.png");
/* 21 Dec 2026: dedicated zero-C2PA 1200x630 X/OG card for Furnace + 4-tool Desk Suite conversion. */
const OG_X_CARD = () => "https://thesimplifier7.com/assets/x-card-20261221.png";

const FONTS = '<link rel="preload" href="barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +
  '<link rel="preload" href="barlow-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>\n' +  /* 12 Nov 2026, note 70: titles are Barlow at 500. It read: barlow-condensed-latin-700-normal.woff2 */
  '<style id="fonts">' + fs.readFileSync(path.join(__dirname, "fonts.css"), "utf8").trim() + '</style>';
/* The reader's choice on the record, applied before first paint, so nothing flashes. */
/* 10 Nov 2026, note 68: the switch is off and every page names the dark ground on its html tag, so no script is needed before first paint. */
const THEME_JS = "";

/* The tags a page's head carries for the house: after its own styles, so the house's few rules come last. */
const ICONS = "<link rel=\"icon\" href=\"/favicon.ico?v=2\" sizes=\"16x16 32x32 48x48\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icon-192.png?v=2\">\n<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png?v=2\">";  /* 1 Nov 2026: the icons index.html carries, on every page that takes the house head */
function headTags({ fonts = true, lean = false } = {}) {
  /* 12 Nov 2026, note 70: lean is for a page drawn whole in the calm layer (the front page, the daily levels): brand.css carries the band, the buttons, the bar and the foot complete, so the four older layers are not asked for. */
  if (lean) return ICONS + "\n" + (fonts ? FONTS + "\n" : "") + `<link rel="stylesheet" href="brand.css?v=${vOf("brand.css")}">`;
  /* 29 Oct 2026, note 63: the page in ASSAY, as the record's own page is drawn. It read: return (fonts ? FONTS + "\n" : "") + `<link rel="stylesheet" href="house.css?v=${vOf("house.css")}">`; */
  return ICONS + "\n" + (fonts ? FONTS + "\n" : "") + `<link rel="stylesheet" href="house.css?v=${vOf("house.css")}">\n<link rel="stylesheet" href="assay-site.css?v=${vOf("assay-site.css")}">\n<link rel="stylesheet" href="floor.css?v=${vOf("floor.css")}">\n<link rel="stylesheet" href="sharp.css?v=${vOf("sharp.css")}">\n<link rel="stylesheet" href="brand.css?v=${vOf("brand.css")}">`; /* 31 Oct 2026, note 64: sharp.css; 7 Nov 2026: brand.css, the flow in ASSAY, loaded last */
}
/* 12 Nov 2026, note 70: the head of a page drawn whole in the calm layer. pre is a script that must run before anything is drawn. */
function leanHead({ title, description, canonical, image, alt, socialTitle = "", socialDescription = "", css = "", pre = "", noindex = false, arch = false, obsidian = false }) {
  const sTitle = socialTitle || title;
  const sDesc = socialDescription || description;
  const isLight = arch && !obsidian;
  const archCls = arch ? (obsidian ? "ds-arch ds-obsidian" : "ds-arch") : "";
  return `<!DOCTYPE html>
<html lang="en" data-theme="${isLight ? "light" : "dark"}"${archCls ? ` class="${archCls}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${noindex ? '<meta name="robots" content="noindex">\n' : ""}<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Simplifier">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:title" content="${esc(sTitle)}">
<meta property="og:description" content="${esc(sDesc)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@TheSimplifier7">
<meta name="twitter:title" content="${esc(sTitle)}">
<meta name="twitter:description" content="${esc(sDesc)}">
<meta name="twitter:image" content="${esc(image)}">
<meta name="theme-color" content="${obsidian ? "#060E1A" : "#0B1A2E"}">
${isLight ? '<meta name="color-scheme" content="light">' : earlyTags()}
${pre ? pre + "\n" : ""}${headTags({ lean: true })}
<style>${css}</style>
${GC_REF_HOOK}
<script data-goatcounter="https://thesimplifier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</head>
<body class="cp hs-has-bot${archCls ? " " + archCls : ""}">
<a class="skip" href="#main">Skip to the page</a>`;
}
/* 12 Nov 2026, note 70: the record's seal, as ASSAY keys it on every card (assay-core.js) and as the lamp keyed it (lamp.js):
   every row, oldest first, number|named|metal|level|side|grade|close, through SHA-256. plate.js draws the rosette from it. */
function recordSeal(R) {
  const A = require("./assay-core.js");
  const rows = R.rows.map(r => Object.assign({}, r)).sort((a, b) => (a.named < b.named ? -1 : a.named > b.named ? 1 : 0) || (A.ORDER.indexOf(a.metal) - A.ORDER.indexOf(b.metal)));
  rows.forEach((r, i) => { r.no = i + 1; });
  return A.sha256(A.rowKey(rows));
}
/* 23 Dec 2026: inline pre-count.js GoatCounter referrer bridge forwarding normalized allowlisted ?ref= / ?utm_source=
   and unexpired 30-day sticky external tsv_ref tags cleanly to GoatCounter without stripping location.search. */
const GC_REF_HOOK = '<script data-gc-ref>(function(){try{var W=window,G=W.goatcounter=W.goatcounter||{},A={"x-bio":1,"x-pin":1,"x-post":1,"x-reply":1,"x-0800":1,"tv-sig":1,"tv-status":1,"tv-profile":1,"tv-idea":1,"yt-bio":1,"yt-video":1,"yt-short":1,"ig-bio":1,"ig-reel":1,"substack":1,"substack-note":1,"ss-note":1,"sunday-read":1,"tv-furnace":1,"caliper":1,"start":1,"playbook-audit":1,"tick":1,"test-grok":1},I={"start":1,"caliper":1,"playbook-audit":1,"tick":1,"test-grok":1},cl=function(s){return typeof s==="string"?s.trim().replace(/^[`\'".,;:!?()[\\]{}<>\\/\\\\]+|[`\'".,;:!?()[\\]{}<>\\/\\\\]+$/g,""):""},ok=function(s){var k=cl(s);return k&&Object.prototype.hasOwnProperty.call(A,k)?k:""},ext=function(s){return ok(s)&&!Object.prototype.hasOwnProperty.call(I,s)},prev=G.referrer;G.referrer=function(r){var base=typeof prev==="function"?prev(r):(prev||r||"");try{var q=new URLSearchParams(location.search||""),inc=ok(q.get("ref")||q.get("utm_source"));if(inc)return inc;}catch(e){}if(base&&!/^https?:\\/\\/(?:www\\.)?thesimplifier7\\.com(?:\\/|$|\\?|#)/i.test(String(base).trim()))return base;try{var raw=localStorage.getItem("tsv_ref");if(raw){var p=JSON.parse(raw);if(p&&ext(p.tag)&&typeof p.exp==="number"&&p.exp>Date.now())return p.tag;}}catch(e2){}try{var sv=sessionStorage.getItem("tsv_ref");if(ext(sv))return sv;}catch(e3){}return base;};}catch(x){}})();</script>';
const earlyTags = () => '<meta name="color-scheme" content="dark">';

/* The band's places, as on the record. */
/* 17 Nov 2026, his word: the site sells the indicators and the mentorship; the record sits behind them, last in the
   menu. It read: Daily levels, The record, The set, Free tools, Mentorship. */
/* 18 Nov 2026, the team's report (to-10-report.md) by his word: one job, start the trial. The menu is the set, the
   price and the lessons on X; the record, the levels and the mentorship live in the foot. It read: Indicators,
   Mentorship, Free tools. */
const LESSONS = "https://x.com/TheSimplifier7";
/* 27 Nov 2026, his brief of 02:17: the trial button reads Start 7-day free trial, one wording still, on every button. It read: Start 7 days free. */
const BUY = "Start 7-day free trial";
/* 21 Nov 2026, his word: "we need to showcase that we are an indicator lab". The lab joins the band. It read: The set, Pricing, Lessons. */
/* 27 Nov 2026, his brief of 02:17: the menu is the three ways in. It read: The set, The lab, Pricing, Lessons.
   27 Nov 2026, 10:18, his word: free tools join the menu, mentorship goes to its own page, and on a phone the menu
   opens from the band (it was hidden under 760 px, so a phone reached the lab and mentorship only from the foot). */
const SUBSTACK_URL = "https://thesimplifier.substack.com";
const NAV = [
  ["set", "./#set", "Desk Suite"],
  ["playbook", "playbook.html", "Playbook"],
  ["tools", "tools.html", "Free tools"],
  ["mentorship", "mentorship.html", "Mentorship"]
];
/* The phone's menu: the same links, opened from the band. No script needed to open it; house.js closes it after a tap. */
const menu = current => `<details class="hs-menu">
      <summary>Menu</summary>
      <nav class="hs-menu-p" aria-label="The site, menu">
        ${NAV.map(([k, href, label]) => `<a href="${href}"${cur(k, current)}${href.startsWith("http") ? ' rel="noopener"' : ""}>${label}</a>`).join("\n        ")}
      </nav>
    </details>`;
const cur = (k, current) => k === current ? ' aria-current="page"' : "";

function strip() {
  return `<div class="hs-strip" id="hs-strip" role="region" aria-label="The record, counted">
  <div class="hs-wrap hs-strip-in">
    <a class="hs-k" href="./">The record</a>
    <span>Graded <b id="hs-graded"></b></span>
    <span class="k-h">Held <b id="hs-held"></b></span>
    <span class="k-w">Wrong, kept <b id="hs-wrong"></b></span>
    <span>Never reached <b id="hs-nr"></b></span>
    <span class="k-o">Open <b id="hs-open"></b></span>
    <span>Deleted <b>0</b></span>
    <span class="hs-next" id="hs-next" hidden><i class="hs-dot" aria-hidden="true"></i><span>Next grade <b id="hs-when"></b> <span id="hs-cd"></span></span></span>
  </div>
</div>`;
}

/* 12 Nov 2026, note 70: the band in the calm layer. The name set as words, the four places, one quiet button to the trial. */
function band(current, where, { fixed = true } = {}) {
  return `<header class="hs-band${fixed ? "" : " hs-static"}">
  <div class="hs-wrap hs-band-in">
    <a class="hs-brand" href="./" aria-label="The Simplifier, home">THE SIMPLIFIER</a>
    <nav class="hs-nav" aria-label="The site">
      <span class="hs-clock" hidden title="Gold's sessions on New York hours, as in Gold's Sessions: Asia 18:00 to 03:00, London 03:00 to 08:00, New York 08:00 to 17:00."><i aria-hidden="true"></i><span class="hs-clock-s"></span><span class="hs-clock-t"></span></span>
      ${NAV.map(([k, href, label]) => `<a href="${href}"${cur(k, current)}>${label}</a>`).join("\n      ")}
    </nav>
    ${menu(current)}
    <div class="hs-tools">
      <a class="hs-btn hs-ghost" href="${SET_CHECKOUT}" data-tv="band-${esc(where)}">${BUY}</a>
    </div>
  </div>
</header>`;
}

/* The head of the page: the eyebrow, the title and the line under it, on the navy. col and pad line it up with the page's own column. */
function hero({ eyebrow = "", title, lede = "", under = "", key = false, col, pad, id }) {
  const style = [col ? `--hs-col:${col}` : "", pad ? `--hs-pad:${pad}` : ""].filter(Boolean).join(";");
  return `<div class="hs-hero"${id ? ` id="${id}"` : ""}><div class="hs-hero-in"${style ? ` style="${style}"` : ""}>
  ${eyebrow ? `<p class="hs-eyebrow">${eyebrow}</p>` : ""}
  <h1 class="hs-h1">${title}</h1>
  ${lede ? `<p class="hs-lede">${lede}</p>` : ""}
  ${key ? `<p class="hs-key"><span><b>Floor:</b> the week must close above it.</span><span><b>Ceiling:</b> the week must close under it.</span><span>Only Friday's close counts.</span></p>` : ""}
  ${under ? `<div class="hs-under">${under}</div>` : ""}
</div></div>`;
}

/* The bar at the foot of a phone. 12 Nov 2026, note 70: four places in words, no pictures. It read: This week, Record, The Fan, Email, each under a drawn icon. */
function bot(current) {
  /* 18 Nov 2026: on a phone, a slim bar with the price and the one button, on every page. */
  return `<nav class="hs-bot" aria-label="The site, on a phone">
  <p class="hs-buy-t">€99 a month, 7 days free</p><a class="hs-btn hs-gold hs-buy-b" href="${SET_CHECKOUT}" data-tv="bar-${esc(current || "page")}">${BUY}</a>
</nav>`;
}
/* The foot of every page. 12 Nov 2026, note 70: three short lists under the name. It read as one line of links joined by dots.
   15 Nov 2026, HALLMARK, rulings R2 to R4: TradingView is the first follow, "levels" not "call", the set of five at €99.
   It read: The call lands every morning before New York opens. Graded at the close. Follow on X. The list read The Fan,
   What it shows, Plans and the free trial, and the menu read The Fan and Try The Fan free. */
const BILLING = "https://billing.stripe.com/p/login/4gMbJ3gw91552dx4cm5kk00";
const RISK = "Education and charting tools only. Not investment advice. Trading involves risk and you can lose money. Past charts do not predict future prices.";
/* 2 Dec 2026, his plan for /caliper and /bin: both join the foot after the lab; the top menu stays at five.
   21 Nov 2026, his word of 19:57: "i don't use the record anymore". The foot's first link is the lab. It read: <a href="record.html">The record</a>. record.html stays where it is, whole. */
/* 20 Dec 2026: calm institutional footer without redundant duplicate LANE 01/02 card pile-ups. */
const fanFoot = () => `<footer class="hs-foot">
  <div class="hs-wrap hs-foot-in">
  <div class="hs-foot-id">
    <a class="hs-brand" href="./" aria-label="The Simplifier, home">THE SIMPLIFIER</a>
    <p>${RISK}</p>
    <p>${PARTNER_LINE}</p>
  </div>
  <nav aria-label="The site"><p class="hs-foot-h">The site</p><a href="method.html">Desk Suite</a><a href="playbook.html">1-Page Playbook</a><a href="caliper.html">The Caliper</a><a href="tools.html">Free tools</a><a href="${SUBSTACK_URL}" rel="noopener">Sunday Substack Article</a><a href="${LESSONS}" rel="noopener">Lessons on X</a><a href="mentorship.html">1:1 Desk Mentorship</a></nav>
  <nav aria-label="The small print"><p class="hs-foot-h">The small print</p><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><a href="disclaimer.html">Disclaimer</a><a href="aviso-legal.html">Aviso legal</a><a href="mailto:hello@thesimplifier7.com">hello@thesimplifier7.com</a><a href="${BILLING}">Manage subscription</a></nav>
</div></footer>`;

/* 15 Nov 2026, HALLMARK, his brief: the record as the proof, once in every buy block, counted from record.json and never typed. */
function proof(R) {
  const t = R.tally;
  return `<p class="as-proof" data-proof>Every level graded in public on the close, wrong ones included. Weekly record: <b>${t.held}</b> held, <b>${t.wrong}</b> wrong, <b>0</b> deleted. <a href="record.html">Read the record</a></p>`;
}

/* The partner block, in his words of 15 November with "I" for "we" (his ruling the same day). The disclosure sits under the button, always shown. */
function partner(id, tag = "h2") {
  return `<aside class="as-partner" data-partner="${esc(id)}" aria-labelledby="pb-${esc(id)}">
  <${tag} class="as-partner-h" id="pb-${esc(id)}">New to TradingView?</${tag}>
  <p>The Desk Suite, and every free tool I publish, run on TradingView. If you do not have an account yet, open one through my link. The Basic plan is free.<span> TradingView says that once you buy your first paid plan through a partner link, you get $15 off your next one.</span></p>
  <a class="hs-btn hs-ghost" href="${PARTNER}" ${OUT} data-tv="partner-block">Open a free TradingView account</a>
  <p class="as-partner-d">Partner link. If you sign up through it and later buy a TradingView plan, TradingView pays me a commission. It costs you nothing extra.</p>
</aside>`;
}

/* 16 Nov 2026, his word: the email list stays, on his own Google Sheet and Apps Script, sending through Resend from
   hello@thesimplifier7.com. The box posts to the same script the site used before 12 November, with the same fields, so the
   script's double opt-in is unchanged: it answers with check-email.html, sends the confirmation, and adds nothing to the
   list until the link in it is pressed. No script of anyone else's is loaded for it. refcarry.js adds an allowlisted
   campaign tag to source_ref, as it does at checkout. */
/* 17 Nov 2026, his word: the site is a sales funnel for the indicators and the mentorship, the record behind them.
   The paid set, one source for the home page; each line is method.html's own wording of 15 Nov 2026, and
   verify_record checks method.html still carries it. A fifth tool (The Ratchet) joins here when he sends its
   TradingView link, its one question and its chart. */
/* 4 Dec 2026, his word (02:30): the Desk Suite was updated, so every card shows his new 30 minute capture of 4 December 2026,
   made between 02:26 and 02:29 Madrid, each tool alone, whole snapshot with TradingView's attribution. The November charts
   (1 hour of 15 Nov, The Ratchet of 18 Nov, The Gate of 1 Dec) stay in the repo, unused. */
/* 4 Dec 2026, 22:20, his product ruling: The Keel and The Method leave the Desk Suite ("neither earns screen time on my
   own live chart, and I will not ship filler"). The suite is four core tools, in his Playbook's order: The Fan, The Hinge,
   The Gate, The Ratchet. The two entries read:
     { name: "The Keel", win: "See the flow, and the exact close that would end it.", img: "set_keel_gold_30m_2026-12-04", h: 710, cap: "Gold, 30 minute, 4 December 2026", alt: "The Keel alone on Bradley's gold 30 minute chart on TradingView, 4 December 2026",
     q: "Which way is the flow running, and what close would end it?", not: "It describes the flow. It does not predict the next move." },
     { name: "The Method", win: "Know how far this leg has run against the legs before it.", img: "set_method_gold_30m_2026-12-04", h: 710, cap: "Gold, 30 minute, 4 December 2026", alt: "The Method alone on Bradley's gold 30 minute chart on TradingView, 4 December 2026",
     q: "How far has this leg run against the legs that came before it?", not: "A leg that has run far is no more due to come back than one that has not." },
*/
/* 4 Dec 2026, 22:35, his word: one voice for every tool across the site. Each tool's One job, Reads and Wrong when
   lines (his, from his one-page Mechanical Playbook; The Fan's Reads line his rule of 22:06) live here as job, and both
   the home cards and method.html read them. The question and what-it-will-not-do lines /method carried until then read:
     The Fan: q "Which side of the line is price on, and did the last test of it hold?" / not "It says where price stands against the mean. It does not say where price goes next."
     The Hinge: q "Is the swing confirmed, and did the last one hold?" / not "It confirms swings earlier. It is not right more often."
     The Gate: q "Do the bigger clocks agree with the turn on your chart, and where is the line that proves the trade wrong?" / not "It says what price did at the line and whether the clocks agree. It does not say what price does next."
     The Ratchet: q "Which side of its trail is price on, and how much of the structure has turned?" / not "It is a trail that shows the structure, not an edge."
*/
/* 15 Dec 2026, Pure-Light Desk Suite alignment: all four core tools render as pure-light geometry with zero tables
   or text pills on the chart, ordered The Fan, The Gate, The Ratchet, The Hinge across start.html, welcome.html,
   index.html and method.html. Earlier job lines read:
   The Fan: Maps the market's skeleton and primary trend bias.
   The Hinge: Confirms structural swings and marks Market Structure Shifts (MSS). / The confirmation box counts bars...
   The Gate: Maps intermediate structural levels and prints bar-close test outcomes (THROUGH, HELD, FAILED, REJECTED)...
   The Ratchet: Keeps you inside winning moves and signals the mechanical exit... */
/* 26 Dec 2026 (D-046): Aligned to BRADLEY_TRADE_DOCTRINE.md & live_production/ (Fan v2027.4 / v11.0 4H Primary Spine + Causal 4H+ Knuckle Sandwiches + 1D/1W Calendar Macro,
   Gate v2027.4 / v10.0 3-Lock Institutional Flow, Volatility Coil & 15m/1H/4H/1D/1W Calendar MTF Permission Engine,
   Hinge v2027.6 / v9.0 Agglomerative Zonal Intelligence Detective [Multi-Pivot Body Seam..Outer Wick Liquidity Sandwiches, Swept Fortresses & x3+ Breaker Flips],
   Ratchet v2027.6 / v10.0 P3 Ultra-Long Smooth Macro Ribbon + Unmitigated Dual-Line Knuckles + optional Calendar Bigger Clock). */
const SET_TOOLS = [
  { name: "The Fan", win: "Know which side of the 4-hour primary spine, causal 4H+ Knuckle Sandwiches, and 1D/1W Calendar Macro Spines you trade from.", img: "pure_fan_gold_2026-12-15", h: 800, cap: "Gold, 30-minute and higher multi-clock structure, December 2026", alt: "The Fan's bullion gold spine, unmitigated Knuckles, and right-edge status fin on Bradley's gold chart on TradingView, December 2026",
    q: "Which side of the 4-hour primary spine is price on, and do causal 4H+ Knuckle Sandwiches or 1D/1W Calendar Macro Spines sit ahead?",
    job: ["Maps the 4-hour primary spine (2H manual option retained), causal 4H+ Knuckle Sandwiches (anchored from the 2nd-knuckle confirmation), and fast session-cached 1D and 1W Calendar Macro Spines with Dual-Spine Lock and 0% Y-axis stretch.", "Above the rising 4-hour primary spine, primary bias is long; below it, short. Unmitigated 4H+ Knuckle Sandwiches and 1D/1W macro spines frame major retest ceilings and floors with pure zoom-aware viewport clamping.", "Price closes cleanly through the 4-hour primary spine or mitigates the active Knuckle shelf on confirmed bar close."] },
  { name: "The Gate", win: "Read 3-Lock Institutional Flow, Volatility Coil releases, and 15m/1H/4H/1D/1W Calendar MTF permission.", img: "pure_gate_gold_2026-12-15", h: 800, cap: "Gold, 30-minute and higher multi-clock structure, December 2026", alt: "The Gate's 3-Lock Institutional Flow beam, muted chop wire, and 5-pip Calendar MTF light spine on Bradley's gold chart on TradingView, December 2026",
    q: "Are Flow Conviction, Volatility Coil release, and the 15m/1H/4H/1D/1W Calendar MTF stack aligned into FULL OPEN, or shut in a muted slate wire?",
    job: ["3-Lock Institutional Flow, Volatility Coil, and Calendar MTF Permission Engine on EMA 50: combines volume-adaptive RVOL and directional body efficiency (Lock 1 + Climax Absorption Stall Glints), volatility coil-to-expansion release and >3.0 HTF ATR exhaustion dimming (Lock 2), and a Calendar 15m/1H/4H/1D/1W 5-clock stack (Lock 3).", "Renders a 3-tier optical beam: SHUT (1px recessed slate wire, mandatory stand-down), TACTICAL (muted directional tint, zero dots in chop), and FULL INSTITUTIONAL OPEN (molten Coral/Sapphire beam + crisp single wave-origin ignition node) with a right-edge 5-pip light spine.", "A confirmed bar close breaks back across the EMA 50 beam, collapses into SHUT slate wire, or prints an opposing Climax Absorption Stall Glint."] },
  { name: "The Ratchet", win: "Read Ribbon-Kiss pullbacks, Unmitigated Dual-Line Knuckles, and on-chart P3 Macro Ribbon wave-carry exits.", img: "pure_ratchet_gold_2026-12-15", h: 800, cap: "Gold, 30-minute and higher multi-clock structure, December 2026", alt: "The Ratchet's Ultra-Long Smooth Macro Ribbon and unmitigated Dual-Line shelves on Bradley's gold chart on TradingView, December 2026 (archive plate)",
    tv: "https://www.tradingview.com/script/sVPjezsq-The-Ratchet-TheSimplifier7/",
    q: "Has price kissed and reclaimed the locked P3 Smooth Macro Ribbon or an unmitigated Dual-Line Knuckle in the Fan trend?",
    job: ["Defaults to the P3 Ultra-Long Smooth Macro Ribbon (E89 double-smoothed, strict one-way monotonic lock; P0/P1/P2/Custom selectable) with Unmitigated Dual-Line Knuckles (0% Y-axis stretch) and optional Calendar Bigger Clock (Off by default; Auto 1D/1W/1M/12M and 4.5H retained).", "With-trend Ribbon-Kiss pullbacks and Unmitigated Dual-Line Knuckle reclaims (+2/-2) align entries inside the prevailing Fan and Gate trend while letting winning waves ride bar-by-bar to confirmed outer Wide Macro Ribbon close.", "A confirmed candle closes back across the outer Wide P3 Macro Ribbon (mechanical wave-carry exit)."] },
  { name: "The Hinge", win: "Detect multi-pivot Zonal Liquidity Sandwiches, Swept Defended Fortresses, and x3+ Breaker Flips.", img: "pure_hinge_gold_2026-12-15", h: 800, cap: "Gold, 30-minute and higher multi-clock structure, December 2026", alt: "The Hinge's Zonal Liquidity Sandwiches, Swept Defended Fortresses, and ASSAY sweep markers on Bradley's gold chart on TradingView, December 2026",
    q: "Where do clustered multi-pivot Zonal Liquidity Sandwiches, Swept Defended Fortresses, and x3+ Breaker Retest Zones sit?",
    job: ["Agglomerative Zonal Intelligence Detective: clusters confirmed structural swings (>=6-bar separation) and Calendar pools (PDH/PDL, PWH/PWL, PMH/PML, PYH/PYL, plus opt-in Asian Range and Unfilled Reopen Gap Magnets) within 0.45 HTF ATR into razor-sharp [Body Seam .. Outer Wick] Liquidity Sandwiches (0.12 to 0.50 HTF ATR, causally anchored from the 2nd touch, max 2 ranked zones per side, 0% Y-axis stretch, zero zigzags).", "3-stage detective lifecycle: Armed Stacks upgrade into Solid Defended Fortresses with 6-bar ASSAY sweep apex markers on 1-to-3 bar liquidity sweeps closing back outside; x3+ Heavy Sandwiches broken decisively flip once into recessed Breaker Retest Zones; scored 0 to 100 on Zonal Confluence.", "2 consecutive closes >0.25 ATR or 1 displacement close >0.65 ATR through a zone retires x2 stacks and flips x3+ Heavy Sandwiches into a one-time Breaker Retest Zone."] }
];
const MAIL_ENDPOINT = "https://script.google.com/macros/s/AKfycbzBzhbQC6s4R06NSsNWj75AaSExhEO9JtZkk9KUBLyu_cusOmqfNThSORKoNNYjduOr/exec";
/* 27 Nov 2026, 10:31, his word: the email is The Sunday Desk Note, sent Sunday evening (his script moves from Saturday).
   10:18 it read The Monday Level, on Saturday. */
/* 27 Nov 2026, 10:18, his word: the box is for the email he sends on Saturdays, The Monday Level, framed as open-source
   scripts, lab receipts and desk notes ahead of Monday's open, with no promise of a script every week. It sits on the
   front page mid-page, on the lab above the last call, and on levels.html. It read: The week graded, by email. One
   email on Saturday morning: every level of the week, the close that graded it, the wrong ones first. Free. */
function signup(where, { last = true } = {}) {
  return `<section class="hm-sec${last ? " hm-last" : ""} hm-mail" id="email" aria-labelledby="mail-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="mail-h">The Sunday Desk Note</h2></div>
    <div class="hm-main">
      <p>One email on Sunday evening, ahead of Monday's open: open-source TradingView scripts, verified metals plumbing receipts and a note from the desk. No macro fairy tales. No spam. Free.</p>
      <form class="as-mail" method="POST" action="${MAIL_ENDPOINT}" accept-charset="UTF-8">
        <input type="hidden" name="action" value="signup">
        <input type="hidden" name="source_ref" value="${where}" data-ref-base="${where}">
        <label class="as-mail-l" for="mail-email">Your email address</label>
        <input id="mail-email" name="email" type="email" autocomplete="email" maxlength="254" required>
        <div class="as-mail-trap" aria-hidden="true"><label for="mail-co">Leave this empty</label><input id="mail-co" name="company" type="text" tabindex="-1" autocomplete="off"></div>
        <label class="as-mail-ok"><input type="checkbox" name="consent" value="yes" required><span>I agree to receive one email a week from The Simplifier and have read the <a href="privacy.html">Privacy policy</a>. I can unsubscribe from any email.</span></label>
        <button class="hs-btn hs-ghost" type="submit">Send me the Sunday Desk Note</button>
        <p class="as-mail-fine">A confirmation email comes first, and nothing else is sent until you confirm.</p>
      </form>
    </div>
  </div></div>
</section>`;
}

/* 27 Nov 2026, 10:18, his word: Jim's words exactly as he approved them, never spliced or rearranged, signed Jim, US, in a
   grid built for two or three voices, next to the Desk Suite and mentorship blocks and on mentorship.html. These are the
   words that ran on the record page until 18 Nov, each answer in its own place. Add a voice only with its owner's OK. */
const VOICES = [
  /* 1 Dec 2026, his overhaul brief: David leads, for the years he spent managing money at a bank; Jim second, Justin third.
     Every word in the cards stays as approved. */
  /* 27 Nov 2026, 17:27, his word: David's words approved verbatim, slot 2 beside Jim for his years as a portfolio manager at
     a large multinational bank. Word for word; at 17:29 his OK came for two fixes: used to find, showed me how to capitalize. The front page runs his first two paragraphs whole and
     points to the full text on mentorship.html, where all three run. */
  /* 2 Dec 2026, 08:57, his word: David's label cleared, from his own approved first line ("I worked as a portfolio
     manager for a large multinational bank"). */
  { who: "David, Luxembourg", what: "Former bank portfolio manager, mentorship client",
    paras: [
      "I worked as a portfolio manager for a large multinational bank. I only saw the market going up and used to find weird and wonderful ways to convince myself that this was a buying opportunity. From so many years working and seeing the market this way it came as a complete paradigm shift when Bradley showed me how to capitalize from the market in both directions and there are sharks making money from either side of the trade. It took a while for me to kick these well trodden habits but he helped me open my eyes.",
      "He showed me to be fluid, to take myself out of the equation and to see how price is interacting with the key levels and mean lines. He showed me to view the market with perspective, where is it coming from and to where it will deliver.",
      "Sign up with him if you want the best mentor and a no nonsense approach. He is worth his weight in gold."
    ],
    /* 28 Nov 2026, 00:36, his word: the same card as Jim's. The two quotes are David's whole sentences, word for word; the
       Before and Now lines are Bradley's summary of the note, labelled as his, since David did not write them. */
    lead: "He showed me to be fluid, to take myself out of the equation and to see how price is interacting with the key levels and mean lines.",
    before: "Portfolio manager at a large multinational bank. Only saw the market going up and talked himself into buying.",
    now: "Views the market with perspective: where price is coming from and where it will deliver, on both sides.",
    also: "Sign up with him if you want the best mentor and a no nonsense approach. He is worth his weight in gold.",
    summary: true },
  { who: "Jim, US", what: "Mentorship client",
    lead: "Remoras follow sharks. Knowing what to look for relative to structure and trend, and waiting for the right combination to present itself, makes all the difference in the world.",
    before: "Very inconsistent for lack of trading protocol and discipline.",
    now: "Still a bit gun-shy, but gaining confidence and comfort.",
    also: "From the first post I saw, it was clear the approach and philosophy are set apart from the herd." },
  /* 27 Nov 2026, 17:11, his word: Justin's written OK received; his words verbatim, his own capitals kept. The front page
     runs his first two paragraphs and the first sentence of his third (until 28 Nov; now the card below). */
  { who: "Justin, Cape Town", what: "Mentorship client",
    paras: [
      "I did some great trades but then because of financial stress I would just keep going and gave back all the money to the markets. I was impatient because I never had a strategy, I would think that every candle is worth a go.",
      "When you showed me that we need to make our decisions at the key levels and mean lines, the rest is just the price delivery from those levels, that's when I had the biggest aha moment in my trading life.",
      "If you want a guy that is going to lay it straight and he is brutally honest, he is going to tell you exactly what you are doing wrong and he will ask you why you did it. He makes you think logically and if you want to be profitable, Do not hesitate to hit him up. He is the best of the best with so much knowledge that it's scary."
    ],
    /* 28 Nov 2026, 00:36: the same card as Jim's; quotes are Justin's whole sentences, Before and Now are Bradley's summary. */
    lead: "When you showed me that we need to make our decisions at the key levels and mean lines, the rest is just the price delivery from those levels, that's when I had the biggest aha moment in my trading life.",
    before: "Impatient, with no strategy. Treated every candle as worth a go and gave the money back to the markets.",
    now: "Waits for the key levels and mean lines. Thinks logically before he acts.",
    also: "If you want a guy that is going to lay it straight and he is brutally honest, he is going to tell you exactly what you are doing wrong and he will ask you why you did it.",
    summary: true }
];
/* 28 Nov 2026, his copy polish of 11:18: the summary note leaves the cards for the shared small print, naming whose lines
   are summaries (Jim's Before and Now are his own answers). */
const SUMMARISED = VOICES.filter(v => v.summary).map(v => v.who.split(",")[0] + "'s");
const VOICE_FINE = "In their own words, shared with their permission." + (SUMMARISED.length ? ` ${SUMMARISED.join(SUMMARISED.length > 2 ? ", " : " and ")} Before and Now lines summarize their full notes.` : "") + " Each is one trader's experience, not a promise of your result. Trading involves risk and you can lose money.";
/* 28 Nov 2026, 00:36, his word: every card has one shape, Jim's: the pull-quote, Before and Now, a second quote, the full
   note behind "From a longer note. Read it in full" (opened in place, no script), and the name. A quote is always the
   client's own whole sentence(s); verify_record checks each against the full note. Where Before and Now are Bradley's
   summary and not the client's words, the card says so. */
function voices(where) {
  if (!VOICES.length) return "";
  return `<div class="vx" data-n="${VOICES.length}">
      ${VOICES.map(v => `<figure class="vx-c gl">
        <blockquote>
          <p class="vx-q">&ldquo;${esc(v.lead)}&rdquo;</p>
          ${v.before ? `<dl class="vx-ba"><div><dt>Before</dt><dd>${esc(v.before)}</dd></div><div><dt>Now</dt><dd>${esc(v.now)}</dd></div></dl>` : ""}
          ${v.also ? `<p class="vx-also">&ldquo;${esc(v.also)}&rdquo;</p>` : ""}
        </blockquote>
        ${v.paras ? `<details class="vx-full"><summary>From a longer note. <span>Read it in full</span></summary>
          ${v.paras.map((t, i, a) => `<p class="vx-p">${i === 0 ? "&ldquo;" : ""}${esc(t)}${i === a.length - 1 ? "&rdquo;" : ""}</p>`).join("\n          ")}
        </details>` : ""}
        <figcaption><b>${esc(v.who)}</b>${v.what ? `<span>${esc(v.what)}</span>` : ""}</figcaption>
      </figure>`).join("\n      ")}
    </div>
    <p class="vx-fine">${VOICE_FINE}</p>`;
}

/* The plans on method.html: the site's route first, the Paid Space beside it once TradingView approves it. */
/* 15 Nov 2026, his word: the set's Stripe checkout, one address for the plans block and the home hero. */
const SET_CHECKOUT = "https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04";
/* 6 Dec 2026, 13:54, his rulings: the Founding 50 rate. The first 50 founding seats pay €99 a month, VAT included,
   locked for as long as the subscription stays continuously active; a founding seat is a paid subscription that
   continues past its 7-day trial (trials, running or cancelled, do not count), read from Stripe. Once 50 seats fill,
   or on 1 February 2027 if sooner, new members pay €149 a month, VAT included. A cancelled founding member who rejoins
   pays the public price then. Site only: never on a TradingView publication (its vendor requirements). No countdown.
   To close it: set open to false (every page and the trial box drop the line, verify_record checks), swap
   SET_CHECKOUT to the €149 payment link, and change the prices the site shows. verify_record fails from
   FOUNDING.until while it is still open, so the date cannot slip by unnoticed. */
/* 23 Dec 2026, D-032 Option A 15-Seat Founding Rule: €99/mo (€3.30/day, first 15 settled paid desks) with zero
   countdown while paid seats < 15; once 15 settled paid desks fill, a 7-day closing window precedes the €149/mo step. */
const FOUNDING = { open: true, rate: 99, next: 149, seats: 15, until: "2027-12-31" };
const FOUNDING_LINE = "Founding rate: €0 for 7 days · Locks €99/mo Founding rate (€3.30/day, first 15 desks) before the €149/mo step.";
const foundingHtml = () => FOUNDING_LINE.replace(/^([^:]+:)(.*)$/, (m, a, b) => `<b>${esc(a)}</b>${esc(b)}`);
/* 26 Dec 2026 (D-049): Founding Annual (€990/yr, first 15 annual seats, immediate 2026 invoice, Day-1 66-drill Dojo).
   Stays dormant (live: false, url: "") until Bradley supplies the live Stripe Payment Link URL so zero placeholder links ship. */
const ANNUAL = {
  live: false,
  url: "",
  price: "€990/yr",
  per: "VAT included",
  cta: "Founding Annual · €990/yr",
  note: "Limited to the first 15 annual seats. Save 2 months (€198), unlock all 66 Execution Dojo drills on Day 1, and lock a 2026 tax-year software invoice."
};
const SET_TERMS = "7 days free, then €99 a month, VAT included. Card at checkout. Cancel before day 8 and pay nothing.";
function plans(R) {
  const site = `<div class="s4-route" data-route="site">
      ${SPACE_LIVE ? '<p class="s4-route-h">On this site</p>' : ""}
      <p class="s4-price"><b>€99</b> a month for the whole Desk Suite, VAT included</p>${FOUNDING.open ? `
      <p class="s4-found">${foundingHtml()}</p>` : ""}
      <ol class="s4-steps">
        <li>Start the 7-day trial with your TradingView username, never your password. Nothing is charged for 7 days.</li>
        <li>All four invite-only scripts unlock under TradingView Invite-Only Scripts automatically within 60 seconds.</li>
        <li>Read the 1-Page Mechanical Playbook on arrival, or cancel in two clicks before day 8 and pay nothing.</li>
      </ol>
      <a class="hs-btn hs-gold plan-btn s4-btn" href="${SET_CHECKOUT}" data-tv="plans-site-trial" data-plan="set">${BUY}</a>
      <p class="s4-fine">${SET_TERMS}</p>
    </div>`;
  const tv = SPACE_LIVE ? `
    <div class="s4-route" data-route="tradingview">
      <p class="s4-route-h">On TradingView</p>
      <p class="s4-price"><b>$99</b> a month for the whole Desk Suite, billed by TradingView</p>
      <ol class="s4-steps">
        <li>Subscribe on TradingView's website with your TradingView account.</li>
        <li>TradingView adds the Desk Suite to your account automatically.</li>
      </ol>
      <a class="hs-btn hs-ghost s4-btn" href="${SPACE}" ${OUT} data-tv="plans-tv-space">Subscribe on TradingView</a>
      <p class="s4-fine">$99 a month, billed by TradingView. VAT added at checkout where it applies. No free trial. You can ask TradingView for a refund within 14 days of a payment. Cancel in your TradingView account.</p>
    </div>` : "";
  /* 25 Nov 2026, glass on every thing: the plan is a pane of the house glass over the record's rosette (plate.js) */
  return `<section id="plans" class="s4-plan gl${SPACE_LIVE ? " s4-two" : ""}" data-plate data-seal="${recordSeal(R)}" aria-labelledby="plans-h">
    <h2 id="plans-h">The Desk Suite</h2>
    <div class="s4-routes">
    ${site}${tv}
    </div>
    ${SPACE_LIVE ? `<p class="s4-both">${BOTH}</p>` : ""}
    <p class="s4-small"><a href="${BILLING}">Manage or cancel your subscription</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a></p>
    <p class="s4-note">I sell tools, not signals. The price keeps the tyre-kickers out.</p>
  </section>`;
}

const tail = current => `${fanFoot()}\n${bot(current)}\n<script src="house.js?v=${vOf("house.js")}" defer></script>\n<script src="svgfloor.js?v=${vOf("svgfloor.js")}" defer></script>\n<script src="refcarry.js?v=${vOf("refcarry.js")}" defer></script>`;
/* Everything that opens the body: the strip and the band. */
const top = (current, where, o) => band(current, where, o);

/* THE OLD DARK LOOK, CARRIED ONTO THE RECORD'S GROUND. The pages written in it name their colours with the same
   tokens; these give each token its place on the record's ground. Held is gold, as on the record (note 47), where
   the old look drew it green; wrong is red; open is blue. On white: ink 18.9, ink-3 12.2, ink-5 7.2, ink-6 5.9,
   gold #7a5600 6.6, wrong 6.6, open and links 6.6, never reached 5.6; on the panel, #f5f7fa, none under 5.2.
   At night: ink 16.8, ink-3 12.8, ink-5 8.4, ink-6 6.5, gold 11.5, wrong 8.3, open 8.7; on its panel none under 6.0. */
const STONE_CSS = `
:root{--bg:#ffffff;--panel:#f5f7fa;--rule:#c9d0da;--rule-soft:#e1e5eb;--ink:#0e1116;--ink-2:#2e3644;--ink-3:#2e3644;--ink-5:#4e5869;--ink-6:#5b6576;
  --gold:#7a5600;--miss:#b42323;--pass:#7a5600;--notest:#5f6979;--pending:#2b5ba8;--hs-link:#2b5ba8;--hs-link-rule:rgba(43,91,168,.35);--hs-here:rgba(200,150,46,.10);color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0B1A2E;--panel:#11233C;--rule:#33415a;--rule-soft:#222e42;--ink:#eef2f8;--ink-2:#cdd5e1;--ink-3:#cdd5e1;--ink-5:#a3aec0;--ink-6:#8d98ab;
  --gold:#f2c45a;--miss:#ff8a80;--pass:#f2c45a;--notest:#a3aec0;--pending:#8db0f5;--hs-link:#8db0f5;--hs-link-rule:rgba(141,176,245,.35);--hs-here:rgba(242,196,90,.08);color-scheme:dark}}
:root[data-theme="light"]{--bg:#ffffff;--panel:#f5f7fa;--rule:#c9d0da;--rule-soft:#e1e5eb;--ink:#0e1116;--ink-2:#2e3644;--ink-3:#2e3644;--ink-5:#4e5869;--ink-6:#5b6576;
  --gold:#7a5600;--miss:#b42323;--pass:#7a5600;--notest:#5f6979;--pending:#2b5ba8;--hs-link:#2b5ba8;--hs-link-rule:rgba(43,91,168,.35);--hs-here:rgba(200,150,46,.10);color-scheme:light}
:root[data-theme="dark"]{--bg:#0B1A2E;--panel:#11233C;--rule:#33415a;--rule-soft:#222e42;--ink:#eef2f8;--ink-2:#cdd5e1;--ink-3:#cdd5e1;--ink-5:#a3aec0;--ink-6:#8d98ab;
  --gold:#f2c45a;--miss:#ff8a80;--pass:#f2c45a;--notest:#a3aec0;--pending:#8db0f5;--hs-link:#8db0f5;--hs-link-rule:rgba(141,176,245,.35);--hs-here:rgba(242,196,90,.08);color-scheme:dark}
body{background:var(--bg)}
a{color:var(--hs-link);border-bottom-color:var(--hs-link-rule)}
a:hover{color:var(--ink)}
.facts{border-top:0;gap:12px}
.facts>div{background:var(--panel);border:1px solid var(--rule-soft);border-radius:12px;padding:14px 16px}
.facts>div>div{padding:0;border:0}
.kill,.wrap .tally{border-radius:12px}
.wrap .g,.wrap .grade{border-radius:999px}
blockquote{border-left-color:var(--gold)}
ol.house li.here{background:linear-gradient(90deg,var(--hs-here),transparent)}
.hs-hero .status{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0 0}
.hs-hero .g{display:inline-flex;align-items:center;gap:8px;font-family:var(--hs-fig);font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;padding:6px 11px;border:1.5px solid currentColor;border-radius:999px}
.hs-hero .g i{width:7px;height:7px;border-radius:50%;background:currentColor;display:inline-block}
.hs-hero .g.pending{color:#8db0f5}.hs-hero .g.pass{color:#f2c45a}.hs-hero .g.miss{color:#ff8a80}.hs-hero .g.notest{color:#c9d3e6}
.hs-hero .status .when{font-family:var(--hs-fig);font-size:13px;color:#c9d3e6}
`;
const stoneStyle = () => `<style id="hs-stone">${STONE_CSS}</style>`;

module.exports = { GC_REF_HOOK, FOUNDING, FOUNDING_LINE, foundingHtml, OG_DESK, OG_LAB, OG_X_CARD, ANNUAL, VOICES, VOICE_FINE, voices, menu, LESSONS, BUY, RISK, SET_TOOLS, aff, AFF, SET_CHECKOUT, MAIL_ENDPOINT, signup, PARTNER_LINE, PARTNER, SPACE, SPACE_LIVE, OUT, BOTH, SET_TERMS, proof, partner, plans, BILLING, recordSeal, leanHead, fanFoot, TV, esc, vOf, FONTS, THEME_JS, headTags, earlyTags, strip, band, hero, bot, tail, top, STONE_CSS, stoneStyle, NAV };
