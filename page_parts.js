/* =========================================================================
   page_parts.js  ·  21 October 2026

   The parts the pages beside the record share: the head, the band at the
   top, the doors at the foot, counsel's two lines and the counter. Used by
   make_week_pages.js and make_tools_page.js. Writes nothing itself.

   The look is the record's own (note 47): white by day, navy when the
   device is set dark, the reader's switch on the record honoured here, the
   same tokens, the same four faces. The words a page carries that are not
   in record.json or tools.json are the founder's, copied as they stand on
   the record: the key line, counsel's two lines, "Join me on TradingView",
   "Free. Not investment advice.", "Nothing removed.",
   "The Fan · what it is, and the terms".

   The counter (note 37): the page view, and one event when a TradingView
   door is used, by path alone: door-tradingview/<where>. Nothing else.

   22 October 2026, note 53 on the record: THE HOUSE. The band, the head of
   the page and the bar at the foot of a phone are the record's own now, from
   house_parts.js; house.js carries the switch, the strip and the counter's
   door event, which EVENTS_JS below carried until today. The rest of the
   look is unchanged but for the buttons and the cards, which take the
   head's rounder corners.

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const H = require("./house_parts.js");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const SITE = "https://thesimplifier7.com/";
const TV = H.TV; /* 15 Nov 2026, HALLMARK: the profile link with his partner tag, from house_parts.js. It read: https://www.tradingview.com/u/TheSimplifier7/#published-scripts */
const X = "https://x.com/TheSimplifier7";
const GC_TAG = '<script data-goatcounter="https://thesimplifier.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>';
const KEY = ["Floor: the week must close above it.", "Ceiling: the week must close under it.", "Only Friday's close counts."];
const COUNSEL = ["This is structural analysis. It is not a recommendation to buy or sell.", "I develop and sell The Fan, the indicator these levels are read from."];

const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const d0 = iso => new Date(iso + "T12:00:00Z");
const longDate = iso => { const d = d0(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const weekday = iso => DAYS[d0(iso).getUTCDay()];
const addDays = (iso, n) => { const d = d0(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

/* ?v= and the first ten characters of the file's SHA-256, as the link cards do, so a changed image is a new address. */
const vOf = file => crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, file))).digest("hex").slice(0, 10);
const imageOf = file => SITE + file + "?v=" + vOf(file);

const CSS = `
:root{--bg:#ffffff;--bar:#f2f4f7;--raise:#ffffff;--ink:#0e1116;--ink-2:#2e3644;--ink-3:#4e5869;--ink-4:#646e7f;--rule:#e1e5eb;--rule-2:#c9d0da;
--navy:#0f1e3a;--navy-ink:#ffffff;--navy-ink-2:#c9d3e6;--btn:#e0a93b;--btn-ink:#0f1e3a;--btn-hover:#eab955;
--held:#6b4d00;--held-bg:#f6e7c1;--mk-held:#c8962e;--wrong:#b42323;--wrong-chip:#c62f2f;--wrong-bg:#fbe9e7;--open:#2b5ba8;--open-bg:#e8eef9;--nr:#5f6979;--focus:#2b5ba8;
--f-ui:"Barlow","Helvetica Neue",Helvetica,Arial,sans-serif;--f-cond:"Barlow Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif;
--f-serif:"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,serif;--f-fig:"IBM Plex Mono","SFMono-Regular",Menlo,Consolas,monospace;
--gutter:clamp(16px,4vw,40px);color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0B1A2E;--bar:#131c2c;--raise:#11233C;--ink:#eef2f8;--ink-2:#cdd5e1;--ink-3:#a3aec0;--ink-4:#8d98ab;--rule:#222e42;--rule-2:#33415a;
--navy:#14244a;--held:#f2c45a;--held-bg:#3b2f0f;--mk-held:#d9a63a;--wrong:#ff8a80;--wrong-bg:#3a1714;--open:#8db0f5;--open-bg:#16264a;--nr:#a3aec0;--focus:#8db0f5;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0B1A2E;--bar:#131c2c;--raise:#11233C;--ink:#eef2f8;--ink-2:#cdd5e1;--ink-3:#a3aec0;--ink-4:#8d98ab;--rule:#222e42;--rule-2:#33415a;
--navy:#14244a;--held:#f2c45a;--held-bg:#3b2f0f;--mk-held:#d9a63a;--wrong:#ff8a80;--wrong-bg:#3a1714;--open:#8db0f5;--open-bg:#16264a;--nr:#a3aec0;--focus:#8db0f5;color-scheme:dark}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:400 1rem/1.55 var(--f-ui)}
a{color:inherit;text-decoration-color:var(--rule-2);text-underline-offset:3px}
a:hover{text-decoration-color:currentColor}
a:focus-visible,.btn:focus-visible{outline:2px solid var(--focus);outline-offset:3px}
.wrap{max-width:60rem;margin:0 auto;padding-inline:var(--gutter)}
.band{background:var(--navy);color:var(--navy-ink)}
.band .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;flex-wrap:wrap;padding-block:8px}
.mark{font:700 1.15rem/1 var(--f-cond);letter-spacing:.14em;text-decoration:none;color:var(--navy-ink)}
.band nav{display:flex;gap:18px;align-items:center;flex-wrap:wrap;font:600 .82rem/1 var(--f-ui);letter-spacing:.06em;text-transform:uppercase}
.band nav a{color:var(--navy-ink-2);text-decoration:none}
.band nav a:hover{color:var(--navy-ink)}
.band nav a.btn,.band nav a.btn:hover{color:var(--btn-ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:10px;background:linear-gradient(180deg,#f2c062,#e0a93b);color:#0b1324;
font:700 .95rem/1 var(--f-ui);letter-spacing:.02em;text-decoration:none;border:0;box-shadow:0 12px 28px -16px rgba(224,169,59,.7),inset 0 0 0 1px rgba(255,255,255,.2)}
.btn:hover{background:linear-gradient(180deg,#f5c96f,#e6b048)}
.btn.quiet{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--rule-2)}
.btn.quiet:hover{box-shadow:inset 0 0 0 1.5px var(--ink-3);background:transparent}
.band .btn{min-height:36px;padding:0 14px;font-size:.85rem}
main{padding-block:clamp(26px,4vw,44px) 40px}
.eyebrow{font:600 .8rem/1.2 var(--f-cond);letter-spacing:.16em;text-transform:uppercase;color:var(--ink-3);margin:0 0 10px}
h1{font:700 clamp(2rem,5.4vw,3.1rem)/1.04 var(--f-cond);letter-spacing:.01em;margin:0 0 12px;text-wrap:balance}
h2{font:700 1.35rem/1.15 var(--f-cond);letter-spacing:.02em;margin:0 0 14px;text-wrap:balance}
.lede{font:400 1.12rem/1.5 var(--f-serif);color:var(--ink-2);margin:0;max-width:40rem}
.key{margin:26px 0 30px;padding:14px 18px;background:var(--bar);border-left:3px solid var(--mk-held);border-radius:2px;display:flex;flex-wrap:wrap;gap:4px 18px;font:500 .98rem/1.45 var(--f-ui);color:var(--ink-2)}
.key b{color:var(--ink);font-weight:700}
.fine{font-size:.84rem;color:var(--ink-3);margin:8px 0 0;line-height:1.45}
.doors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:14px;margin:36px 0 0}
.door{border:1px solid var(--rule);border-radius:14px;padding:20px;background:var(--raise);display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.door p{margin:0}
.door .t{font:700 1.05rem/1.2 var(--f-cond);letter-spacing:.04em;text-transform:uppercase}
footer.pg-foot{margin-top:48px;padding-block:24px 0;color:var(--ink-3);font-size:.88rem}
footer.pg-foot .counsel{font:400 .9375rem/1.55 var(--f-ui);color:var(--ink-3);margin:0 0 8px;max-width:42rem}
.fig{font-family:var(--f-fig);font-variant-numeric:tabular-nums}
@media (max-width:560px){.band nav .hide-phone{display:none}}
`;

/* The reader's switch on the record, honoured before first paint. */
const THEME_JS = ""; /* 10 Nov 2026, note 68: the switch is off; the html tag names the dark ground. */

/* Note 37's third event, a door used, by path alone. */
const EVENTS_JS = `<script>(function(){try{
var ev=function(p,t){var go=function(){try{window.goatcounter.count({path:p,title:t,event:true})}catch(e){}};
if(window.goatcounter&&typeof window.goatcounter.count==="function"){go();return}
var s=document.querySelector("script[data-goatcounter]");if(s)s.addEventListener("load",function(){if(window.goatcounter&&typeof window.goatcounter.count==="function")go()},{once:true})};
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[data-tv]"):null;if(a)ev("door-tradingview/"+(a.getAttribute("data-tv")||""),"A door used: TradingView")},true);
}catch(e){}})();</script>`;

function head({ title, description, canonical, image, imageW, imageH, socialTitle = "", socialDescription = "", extraCss, arch = false }) {
  const sTitle = socialTitle || title;
  const sDesc = socialDescription || description;
  return `<!DOCTYPE html>
<html lang="en" data-theme="${arch ? "light" : "dark"}"${arch ? ' class="ds-arch"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="theme-color" content="#0B1A2E">
<meta name="color-scheme" content="${arch ? "light" : "dark"}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Simplifier">
<meta property="og:title" content="${esc(sTitle)}">
<meta property="og:description" content="${esc(sDesc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="${imageW}">
<meta property="og:image:height" content="${imageH}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@TheSimplifier7">
<meta name="twitter:title" content="${esc(sTitle)}">
<meta name="twitter:description" content="${esc(sDesc)}">
<meta name="twitter:image" content="${esc(image)}">
${H.FONTS}
<style>${CSS}${extraCss || ""}</style>
${H.headTags({ fonts: false })}
${GC_TAG}
</head>
<body class="hs-has-bot${arch ? " ds-arch" : ""}">`;
}

/* 22 Oct 2026, note 53: the band is the record's own, from house_parts.js, with the strip above it. It read: */
function band(where, current) {
  return H.top(current || null, where);
}
function bandBefore22Oct(where) {
  return `<header class="band"><div class="wrap">
  <a class="mark" href="./">THE SIMPLIFIER</a>
  <nav aria-label="The site"><a href="record.html">The record</a><a class="hide-phone" href="weeks.html">Week by week</a><a class="hide-phone" href="tools.html">The free tools</a><a class="btn quiet" href="${TV}" data-tv="${esc(where)}-band">Join me on TradingView</a></nav>
</div></header>`;
}

const keyLine = () => `<p class="key"><span><b>Floor:</b> the week must close above it.</span><span><b>Ceiling:</b> the week must close under it.</span><span>Only Friday's close counts.</span></p>`;

function doors(where, { tools = true, sell = false } = {}) {
  /* 18 Nov 2026, his word: the pages that sell lead to the set and the mentorship, never to the levels. */
  if (sell) return `<div class="doors">
  <div class="door"><p class="t">The full Desk Suite</p><p><a class="btn quiet" href="https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04" data-tv="${esc(where)}-set">Start 7-day free trial</a></p><p class="fine">7 days free, then €99 a month, VAT included.</p></div>
  <div class="door"><p class="t">The lessons</p><p><a class="btn quiet" href="https://x.com/TheSimplifier7" rel="noopener" data-x="${esc(where)}-lessons">Read them on X</a></p><p class="fine">Free, on X.</p></div>
</div>`;
  return `<div class="doors">
  ${tools ? `<div class="door"><p class="t">The free tools</p><p><a class="btn quiet" href="${TV}" data-tv="${esc(where)}">Join me on TradingView</a></p><p class="fine">Free.<br>Not investment advice.</p></div>` : `<div class="door"><p class="t">The record</p><p><a class="btn quiet" href="record.html">Every line, graded</a></p><p class="fine">Nothing removed.</p></div>`}
  <div class="door"><p class="t">The daily levels</p><p><a class="btn quiet" href="levels.html">See today's levels</a></p><p class="fine">One level each for gold, silver and platinum on every trading day, graded on that day's close.</p></div>
</div>`;
}

function foot({ counsel = true, current = null } = {}) {
  /* 12 Nov 2026, note 70: the links are the house foot's now (house_parts.js), in three short lists. This foot keeps counsel's two lines
     and the record as data. It read: five lines of links joined by dots, from "Posted first on X" to "The Fan · what it is, and the terms". */
  return `<footer class="pg-foot"><div class="wrap">
  ${counsel ? `<p class="counsel">${esc(COUNSEL[0])} ${esc(COUNSEL[1])}</p>` : ""}
  <p class="fine">The record as data: <a href="record.json">record.json</a></p>
</div></footer>
${H.tail(current)}
</body>
</html>
`;
}

module.exports = { SITE, TV, X, GC_TAG, KEY, COUNSEL, esc, MONTHS, longDate, weekday, addDays, vOf, imageOf, head, band, hero: H.hero, keyLine, doors, foot };
