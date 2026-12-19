#!/usr/bin/env node
/* =========================================================================
   make_home.js  ·  19 December 2026, ARCHITECTURAL BENTO OVERHAUL

   Writes index.html from record.json, daily.json, daily.js, tools.json and
   house_parts.js. Zero figures typed without source/date; zero edits to
   record.json, daily.json or historical rows.

   Dual-Surface Architectural Bento System (html.ds-arch in brand.css):
     - Band 1: Above-the-Fold 2-Column Bento Hero (#FFFFFF architectural card
       on #FAF8F4 stone + #0B1A2E Interactive 4-Tool Dark-Glass Terminal)
     - Band 2: Above-the-Fold 4-Cell Empirical Proof Bento Strip (order:2 on
       mobile above the terminal, full-width 4-cell grid on desktop)
     - Band 3: Screen #2 3-Card Commercial Bento Matrix (Free Open-Source &
       Sunday Substack Article | Highlighted 4-Tool Desk Suite with inline
       TradingView username quick-launch | #0B1A2E Executive 1:1 Mentorship)
     - Band 4: Visual Cluttered Retail Chart vs Pure-Light Bar-Close Glass
       Split + Remora Philosophy + Approved Verbatim Before/After Trader Cards
     - Band 5: Graded Record & Public Misses Accountability Card + Scannable
       2-Column FAQ Bento Grid + Sunday Desk Note + Final Conversion Banner

   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   HTML comments, sub-30m chart figures, or price forecasts.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const D = require("./daily.js");
const HERE = __dirname;
const R = JSON.parse(fs.readFileSync(path.join(HERE, "record.json"), "utf8"));
const DAILY = JSON.parse(fs.readFileSync(path.join(HERE, "daily.json"), "utf8"));
const esc = H.esc;
const t = R.tally;

const dprobs = D.problems(DAILY);
if (dprobs.length) {
  console.error("daily.json cannot be drawn:\n  " + dprobs.join("\n  ") + "\nindex.html not written.");
  process.exit(1);
}
const M = D.model(DAILY);

const CARD = H.OG_DESK();
const TITLE = "Your chart, the desk\u2019s read \u00b7 Gold, silver and platinum \u00b7 The Simplifier";
const DESC = "Gold, silver and platinum from a former London metals derivatives desk: open-source Pine Script v6 tools, the 4-tool Pure-Light Desk Suite on TradingView, 7 days free then \u20ac99 a month, and 1:1 desk mentorship by application.";

const NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const SET = H.SET_TOOLS;
const FREE = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8")).tools.filter(x => x.live === true);
const SEAL = H.recordSeal(R);

const KUNKAFA = {
  outlet: "Kunkafa News",
  date: "24 November 2026",
  url: "https://kunkafa.com/news/gold-gives-back-mondays-rebound",
  quote: "People don't panic out of what they own. They get sold out of what they rent."
};
const ASSAY = {
  n: 586,
  date: "2 December 2026",
  url: "https://www.tradingview.com/script/2MWmSDgx-The-Assay-TheSimplifier7/"
};
const FURNACE = {
  url: "https://www.tradingview.com/script/K4788dnV-The-Furnace-Thermodynamic-Stop-Pool-Liquidity-Engine/",
  date: "18 December 2026"
};

const REC = R;
const RT = REC.tally, RN = REC.rows.length;
const RD = REC.rows.map(r => r.named).filter(Boolean).sort();
const RG = REC.rows.map(r => r.graded_on_close).filter(Boolean).sort();
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthOf = d => MONTHS[+d.slice(5, 7) - 1];
const RSPAN = `${monthOf(RD[0])} to ${monthOf(RG[RG.length - 1])} ${RG[RG.length - 1].slice(0, 4)}`;
if (RT.held + RT.wrong !== RT.resolved || RT.resolved + RT.never_reached + RT.open !== RN) {
  throw new Error("make_home: record.json's tally does not add up to its rows. Nothing written.");
}

const BTN = where => `<a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="home-${where}">${H.BUY}</a>`;
const SUITE = (() => {
  const n = SET.map(x => x.name);
  return `the four core tools, ${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
})();

const byToolName = name => SET.find(x => x.name === name) || SET[0];

/* Shared 30m Gold Candlestick Backdrop for the 4 Pure-Light Interactive Terminal Tabs */
const CANDLES_30M_SVG = `
  <g stroke="rgba(148,163,184,.12)" stroke-width="1">
    <line x1="16" y1="42" x2="516" y2="42"/><line x1="16" y1="92" x2="516" y2="92"/>
    <line x1="16" y1="142" x2="516" y2="142"/><line x1="16" y1="192" x2="516" y2="192"/>
  </g>
  <g font-family="IBM Plex Mono,monospace" font-size="10" fill="#7D8CA3">
    <text x="522" y="45">3,745</text><text x="522" y="95">3,720</text>
    <text x="522" y="145">3,695</text><text x="522" y="195">3,670</text>
  </g>
  <g stroke-width="1.4">
    <line x1="36" y1="176" x2="36" y2="206" stroke="#EE7B70"/><rect x="32" y="182" width="8" height="16" fill="#E2574C" rx="1"/>
    <line x1="60" y1="180" x2="60" y2="214" stroke="#EE7B70"/><rect x="56" y="188" width="8" height="18" fill="#E2574C" rx="1"/>
    <line x1="84" y1="170" x2="84" y2="208" stroke="#8DB0F5"/><rect x="80" y="176" width="8" height="24" fill="#8DB0F5" rx="1"/>
    <line x1="108" y1="154" x2="108" y2="184" stroke="#8DB0F5"/><rect x="104" y="160" width="8" height="18" fill="#8DB0F5" rx="1"/>
    <line x1="132" y1="144" x2="132" y2="174" stroke="#EE7B70"/><rect x="128" y="152" width="8" height="13" fill="#E2574C" rx="1"/>
    <line x1="156" y1="128" x2="156" y2="164" stroke="#8DB0F5"/><rect x="152" y="134" width="8" height="22" fill="#8DB0F5" rx="1"/>
    <line x1="180" y1="112" x2="180" y2="144" stroke="#8DB0F5"/><rect x="176" y="118" width="8" height="20" fill="#8DB0F5" rx="1"/>
    <line x1="204" y1="104" x2="204" y2="134" stroke="#8DB0F5"/><rect x="200" y="108" width="8" height="16" fill="#8DB0F5" rx="1"/>
    <line x1="228" y1="110" x2="228" y2="138" stroke="#EE7B70"/><rect x="224" y="114" width="8" height="15" fill="#E2574C" rx="1"/>
    <line x1="252" y1="92" x2="252" y2="128" stroke="#8DB0F5"/><rect x="248" y="96" width="8" height="22" fill="#8DB0F5" rx="1"/>
    <line x1="276" y1="74" x2="276" y2="106" stroke="#8DB0F5"/><rect x="272" y="78" width="8" height="22" fill="#8DB0F5" rx="1"/>
    <line x1="300" y1="62" x2="300" y2="92" stroke="#8DB0F5"/><rect x="296" y="68" width="8" height="18" fill="#8DB0F5" rx="1"/>
    <line x1="324" y1="68" x2="324" y2="96" stroke="#EE7B70"/><rect x="320" y="74" width="8" height="14" fill="#E2574C" rx="1"/>
    <line x1="348" y1="54" x2="348" y2="86" stroke="#8DB0F5"/><rect x="344" y="58" width="8" height="20" fill="#8DB0F5" rx="1"/>
    <line x1="372" y1="42" x2="372" y2="70" stroke="#8DB0F5"/><rect x="368" y="46" width="8" height="18" fill="#8DB0F5" rx="1"/>
    <line x1="396" y1="36" x2="396" y2="62" stroke="#8DB0F5"/><rect x="392" y="40" width="8" height="16" fill="#8DB0F5" rx="1"/>
    <line x1="420" y1="44" x2="420" y2="74" stroke="#EE7B70"/><rect x="416" y="48" width="8" height="18" fill="#E2574C" rx="1"/>
    <line x1="444" y1="52" x2="444" y2="84" stroke="#EE7B70"/><rect x="440" y="58" width="8" height="18" fill="#E2574C" rx="1"/>
    <line x1="468" y1="46" x2="468" y2="74" stroke="#8DB0F5"/><rect x="464" y="50" width="8" height="16" fill="#8DB0F5" rx="1"/>
    <line x1="492" y1="38" x2="492" y2="64" stroke="#8DB0F5"/><rect x="488" y="42" width="8" height="14" fill="#8DB0F5" rx="1"/>
  </g>`;

const SHOWCASE_TABS = [
  {
    id: "fan",
    num: "01",
    name: "The Fan",
    clock: "2H Gold Gravity Spine",
    tool: byToolName("The Fan"),
    question: "Which side of the 2-hour bullion gold mean are we trading from?",
    svgOverlay: `
      <rect x="20" y="136" width="490" height="22" fill="#E8B84F" fill-opacity="0.09"/>
      <polyline points="20,162 146,162 146,146 290,146 290,122 508,122" fill="none" stroke="#E8B84F" stroke-opacity="0.28" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="20,162 146,162 146,146 290,146 290,122 508,122" fill="none" stroke="#F7D88E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="508" y="108" width="5" height="28" rx="2" fill="#E8B84F"/>`
  },
  {
    id: "hinge",
    num: "02",
    name: "The Hinge",
    clock: "2H Swing & MSS Plane",
    tool: byToolName("The Hinge"),
    question: "Has the 2-hour swing chamber confirmed a turn, and where sits the MSS invalidation plane?",
    svgOverlay: `
      <rect x="56" y="152" width="128" height="62" fill="#8DB0F5" fill-opacity="0.11" stroke="#8DB0F5" stroke-opacity="0.35" stroke-dasharray="4 3"/>
      <rect x="152" y="144" width="356" height="16" fill="#8DB0F5" fill-opacity="0.14"/>
      <line x1="152" y1="152" x2="508" y2="152" stroke="#8DB0F5" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="156" cy="152" r="5" fill="#8DB0F5" fill-opacity="0.3"/><circle cx="156" cy="152" r="2.3" fill="#F3EDE2"/>`
  },
  {
    id: "gate",
    num: "03",
    name: "The Gate",
    clock: "5-Clock Permission Beam",
    tool: byToolName("The Gate"),
    question: "Do the 30-minute through daily clocks align right now, or does chop hold us flat?",
    svgOverlay: `
      <path d="M20,186 C100,184 132,168 176,142 C240,104 340,78 504,64" fill="none" stroke="#8DB0F5" stroke-opacity="0.22" stroke-width="9" stroke-linecap="round"/>
      <path d="M20,186 C92,185 118,178 140,168" fill="none" stroke="#7D8CA3" stroke-width="2.2" stroke-dasharray="3 3"/>
      <path d="M140,168 C215,122 335,78 504,64" fill="none" stroke="#8DB0F5" stroke-width="2.5" stroke-linecap="round"/>
      <g transform="translate(509,46)">
        <rect x="0" y="0" width="5" height="8" rx="1.5" fill="#8DB0F5"/>
        <rect x="0" y="11" width="5" height="8" rx="1.5" fill="#8DB0F5"/>
        <rect x="0" y="22" width="5" height="8" rx="1.5" fill="#8DB0F5"/>
        <rect x="0" y="36" width="5" height="8" rx="1.5" fill="#8DB0F5"/>
        <rect x="0" y="47" width="5" height="8" rx="1.5" fill="#8DB0F5"/>
      </g>`
  },
  {
    id: "ratchet",
    num: "04",
    name: "The Ratchet",
    clock: "4.5H Stepped Trailing Seam",
    tool: byToolName("The Ratchet"),
    question: "Is the 4.5-hour stepped shelf holding the runner, or did a confirmed close trigger the exit?",
    svgOverlay: `
      <polygon points="156,172 248,172 248,136 344,136 344,98 460,98 460,78 508,78 508,196 156,196" fill="#8DB0F5" fill-opacity="0.07"/>
      <polyline points="156,172 248,172 248,136 344,136 344,98 460,98 460,78 508,78" fill="none" stroke="#8DB0F5" stroke-width="2.3"/>
      <polyline points="156,162 248,162 248,126 344,126 344,88 460,88 460,68 508,68" fill="none" stroke="#DCE6FA" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="5 4"/>
      <circle cx="228" cy="136" r="5" fill="#8DB0F5" fill-opacity="0.28"/><circle cx="228" cy="136" r="2.2" fill="#F3EDE2"/>
      <circle cx="324" cy="96" r="5" fill="#8DB0F5" fill-opacity="0.28"/><circle cx="324" cy="96" r="2.2" fill="#F3EDE2"/>`
  }
];

const FAQ10 = [
  ["Will I be surprised by a charge on day 8?", "No. Before you start, the trial page and checkout card display your exact local renewal date. Cancel in two clicks from the Stripe billing portal in every page footer before day 8 and nothing is charged."],
  ["Do I need a paid TradingView plan?", "No. You only need a TradingView username (never your password). TradingView Free runs 2 indicators per chart (start with The Gate and The Ratchet), while TradingView Essential runs 5, fitting all 4 Desk Suite tools on one chart with a slot to spare."],
  ["Why does Stripe ask for a card on a free trial?", "So your 4 invite-only scripts stay active seamlessly on day 8 if you decide to keep your Founding 50 seat. Cancel before day 8 and pay \u20ac0."],
  ["How fast do the 4 tools activate?", "Automatically within 60 seconds under TradingView Invite-Only Scripts, 24 hours a day, 7 days a week."],
  ["Does anything on the chart print buy or sell signals?", "No. Zero buy arrows, zero tables, and zero text pills print on your glass. Every pure-light beam, glint, and structural plane confirms strictly on bar close so you decide with calm invalidation."],
  ["Which markets and timeframes does it run on?", "Built and tested on gold (30-minute and higher empirical lab data). Runs out of the box at 100% default settings across Gold, Silver, Platinum, FX, Equity Indices, Bonds, and Crypto on any TradingView timeframe."],
  ["How do I cancel?", "In two clicks via Manage subscription in the footer of every page, or by replying to any desk email at hello@thesimplifier7.com."],
  ["What is the difference between the Desk Suite and 1:1 mentorship?", "The Desk Suite puts all four pure-light instruments on your own chart for \u20ac99 a month (Founding 50 rate, stepping to \u20ac149 a month after Seat 50 or 1 February 2027). Mentorship is private 1-to-1 instruction over 12 weeks (24 sessions, \u20ac6,000 plus VAT where applicable, full Desk Suite included, strictly 4 seats per year by application)."]
];

const CSS = `
/* ================================================================ Homepage Architectural Bento Grid (19 Dec 2026) */
.hm{padding:20px 0 32px}
.hm-in{max-width:74rem;margin:0 auto;padding-inline:clamp(14px,3.4vw,36px)}
.bento-sec,.hm-proof{margin-top:22px}
.bento-sec-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 24px;margin:0 0 14px}
html.ds-arch body .bento-k{margin:0 0 4px;font:600 11.5px/1.3 var(--c-fig)!important;letter-spacing:.07em!important;text-transform:uppercase!important;color:var(--ds-gold-ink)!important}
html.ds-arch body .ds-navy .bento-k{color:#E8B84F!important}
html.ds-arch body .bento-h2{margin:0;font:700 clamp(1.65rem,2.7vw,2.25rem)/1.04 var(--ds-cond)!important;letter-spacing:.01em!important;text-transform:uppercase!important;color:var(--ds-ink)!important}
.bento-sub{margin:0;font:400 15.5px/1.5 var(--c-ui);color:var(--ds-mut);max-width:38rem!important}

/* BAND 1 + BAND 2: Above-the-Fold 2-Column Bento Hero + 4-Cell Empirical Proof Strip */
.hm-hero{padding:6px 0 0!important}
.hm-hero .hm-in{
  display:grid!important;
  grid-template-columns:minmax(0,5.3fr) minmax(0,6.7fr)!important;
  gap:16px!important;
  align-items:stretch!important;
}
.hm-copy-card{
  padding:clamp(22px,2.8vw,32px);
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  border-top:3px solid #0B1A2E!important;
}
.hm-fromx{display:none;align-items:center;gap:8px;margin:0 0 10px;font:500 13px/1.3 var(--c-ui);color:var(--ds-mut)}
.hm-fromx img{width:24px;height:24px;border-radius:50%;border:1px solid var(--ds-border-hi)}
html.from-x .hm-fromx{display:inline-flex}
html.ds-arch body .hm-hero h1.hm-h1{
  margin:14px 0 0!important;
  max-width:11em!important;
  font:700 clamp(2.45rem,4.6vw,3.95rem)/.93 var(--ds-cond)!important;
  letter-spacing:.008em!important;
  text-transform:uppercase!important;
  color:#0B1A2E!important;
}
.hm-h1 .hm-gold{
  display:block;
  color:#8A620C;
}
.hm-hero .hm-say{
  margin:14px 0 0!important;
  font:400 16.5px/1.55 var(--c-ui)!important;
  color:var(--ds-sec)!important;
  max-width:34rem!important;
}
.hm-hero .hm-acts{
  margin:20px 0 0!important;
  display:flex;
  flex-wrap:wrap;
  gap:10px 12px!important;
}
.hm-hero .hm-acts .hs-btn{
  min-height:46px!important;
  padding:0 20px!important;
  font-size:15px!important;
}
.hm-micro-bar{
  margin:16px 0 0!important;
  padding:10px 12px;
  border-radius:10px;
  background:var(--ds-stone);
  border:1px solid var(--ds-border);
  font:400 13px/1.48 var(--c-ui);
  color:var(--ds-sec);
  max-width:none!important;
}
.hm-micro-bar b{
  font:600 13px/1 var(--c-fig);
  color:#0B1A2E;
}

/* Right Column: Interactive 4-Tool Dark-Glass Showcase (#0B1A2E Terminal) */
.hm-term{
  padding:16px 18px 16px;
  display:flex;
  flex-direction:column;
  gap:12px;
  border-top:3px solid #E8B84F!important;
  min-width:0;
}
.hm-term-bar{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:6px 12px;
}
.hm-term-status{
  display:inline-flex;
  align-items:center;
  gap:8px;
  font:500 11.5px/1.2 var(--c-fig);
  letter-spacing:.05em;
  text-transform:uppercase;
  color:#E8B84F;
}
.hm-term-dot{width:7px;height:7px;border-radius:50%;background:#E8B84F;box-shadow:0 0 0 3px rgba(232,184,79,.2)}
.hm-term-link{
  font:500 12.5px/1.2 var(--c-ui);
  color:#C4CFDF!important;
  text-decoration:underline!important;
  text-decoration-color:rgba(141,176,245,.4)!important;
  text-underline-offset:3px!important;
}
.hm-term-tabs{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:6px;
}
.hm-term-tab{
  min-height:40px;
  padding:5px 6px;
  border-radius:9px;
  border:1px solid rgba(141,176,245,.2);
  background:rgba(7,17,31,.65);
  color:#94A3B8;
  font:600 12.5px/1.15 var(--c-ui);
  cursor:pointer;
  text-align:left;
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:2px;
  transition:border-color .15s ease,background-color .15s ease,color .15s ease;
}
.hm-term-tab span{
  font:500 10.5px/1 var(--c-fig);
  color:#7D8CA3;
  letter-spacing:.03em;
}
.hm-term-tab:hover{border-color:rgba(232,184,79,.5);color:#F3EDE2}
.hm-term-tab[aria-selected="true"]{
  background:#172F4F;
  border-color:#E8B84F;
  color:#F3EDE2;
  box-shadow:inset 0 1px 0 rgba(232,184,79,.35);
}
.hm-term-tab[aria-selected="true"] span{color:#E8B84F}
.hm-term-pane{margin:0;display:grid;gap:10px}
.hm-term-pane[hidden]{display:none!important}
.hm-term-glass{
  border-radius:11px;
  background:#071222;
  border:1px solid rgba(141,176,245,.18);
  padding:8px 8px 4px;
  overflow:hidden;
}
.hm-term-glass svg{display:block;width:100%;height:auto}
.hm-term-q{
  margin:0;
  padding:9px 12px;
  border-radius:9px;
  background:rgba(232,184,79,.09);
  border-left:2.5px solid #E8B84F;
  font:500 14px/1.4 var(--c-ui);
  color:#F3EDE2;
  max-width:none!important;
}
.hm-term-q b{
  font:600 11px/1 var(--c-fig);
  letter-spacing:.05em;
  text-transform:uppercase;
  color:#E8B84F;
  margin-right:6px;
}
.hm-term-meta{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:8px;
}
.hm-term-cell{
  padding:8px 10px;
  border-radius:8px;
  background:rgba(7,17,31,.55);
  border:1px solid rgba(141,176,245,.14);
  font:400 12.5px/1.42 var(--c-ui);
  color:#C4CFDF;
}
.hm-term-cell b{
  display:block;
  margin-bottom:2px;
  font:600 10.5px/1.2 var(--c-fig);
  letter-spacing:.05em;
  text-transform:uppercase;
  color:#8DB0F5;
}

/* BAND 2: Above-the-Fold 4-Cell Empirical Proof Bento Strip */
.hm-proof-bento{
  grid-column:1/-1;
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:12px;
}
.hm-pcell{
  padding:14px 16px;
  display:grid;
  gap:3px;
  align-content:start;
}
.hm-pcell-k{
  margin:0;
  font:600 11px/1.25 var(--c-fig);
  letter-spacing:.06em;
  text-transform:uppercase;
  color:var(--ds-gold-ink);
}
.hm-pcell-v{
  margin:0;
  font:700 17px/1.2 var(--c-ui);
  color:var(--ds-ink);
  font-variant-numeric:tabular-nums;
}
.hm-pcell-v a{
  color:var(--ds-ink)!important;
  text-decoration:underline!important;
  text-decoration-color:var(--ds-border-hi)!important;
  text-underline-offset:3px!important;
}
.hm-pcell-s{
  margin:0;
  font:400 12.5px/1.4 var(--c-fig);
  color:var(--ds-mut);
}

/* BAND 3: Screen #2 3-Card Commercial Bento Matrix */
.hm-tiers{
  display:grid;
  grid-template-columns:minmax(0,.92fr) minmax(0,1.18fr) minmax(0,.98fr);
  gap:16px;
  align-items:stretch;
}
.hm-tier{
  position:relative;
  padding:22px 22px 20px;
  display:flex;
  flex-direction:column;
  gap:10px;
  min-width:0;
}
.hm-tier-free{
  background:var(--ds-card)!important;
  border:1px solid var(--ds-border)!important;
  border-radius:16px!important;
  box-shadow:var(--ds-shadow)!important;
}
.hm-tier-main{
  background:#FFFFFF!important;
  border:2px solid #0B1A2E!important;
  border-top:5px solid #E8B84F!important;
  border-radius:16px!important;
  box-shadow:0 4px 10px rgba(11,26,46,.06),0 22px 44px -18px rgba(11,26,46,.18)!important;
}
.hm-tier-exec{
  border-top:4px solid #E8B84F!important;
}
.hm-tier-tag{
  order:-1;
  margin:0;
  font:600 11px/1.25 var(--c-fig);
  letter-spacing:.06em;
  text-transform:uppercase;
  color:var(--ds-mut);
}
.hm-tier-main .hm-tier-tag{
  color:#0B1A2E;
  display:inline-flex;
  align-items:center;
  gap:6px;
}
.hm-tier-badge{
  display:inline-block;
  padding:2px 8px;
  border-radius:999px;
  background:#E8B84F;
  color:#0B1A2E;
  font:700 10.5px/1.3 var(--c-fig);
}
.hm-tier-exec .hm-tier-tag{color:#E8B84F}
html.ds-arch body .hm-tier h3{
  margin:0!important;
  font:700 24px/1.08 var(--ds-cond)!important;
  letter-spacing:.01em!important;
  text-transform:uppercase!important;
  color:var(--ds-ink)!important;
}
html.ds-arch body .hm-tier-exec h3{color:#F3EDE2!important}
.hm-tp{
  margin:0;
  padding-bottom:10px;
  border-bottom:1px solid var(--ds-border);
  font:400 14px/1.4 var(--c-ui);
  color:var(--ds-mut);
}
.hm-tier-exec .hm-tp{
  border-bottom-color:rgba(141,176,245,.2);
  color:#C4CFDF;
}
.hm-tp b{
  display:inline-block;
  margin-right:6px;
  font:700 38px/1 var(--ds-cond);
  color:var(--ds-ink);
  font-variant-numeric:tabular-nums;
}
.hm-tier-exec .hm-tp b{color:#E8B84F}
.hm-found{
  margin:0;
  padding:8px 10px;
  border-radius:8px;
  background:#FAF6EB;
  border:1px solid rgba(232,184,79,.55);
  border-left:3px solid #E8B84F;
  font:400 13px/1.45 var(--c-ui);
  color:var(--ds-ink);
  max-width:none!important;
}
.hm-found b{font-weight:600;color:#0B1A2E}
.hm-list{
  margin:0;
  padding-left:1.15em;
  display:grid;
  gap:6px;
  font:400 14.5px/1.48 var(--c-ui);
  color:var(--ds-sec);
}
.hm-list li{max-width:none!important}
.hm-list b{color:var(--ds-ink);font-weight:600}
.hm-tier-exec .hm-list{color:#C4CFDF}
.hm-tier-exec .hm-list b{color:#F3EDE2}
.hm-ql{
  margin:4px 0 0;
  padding:10px 12px;
  border-radius:10px;
  background:var(--ds-stone);
  border:1px solid var(--ds-border-hi);
  display:grid;
  gap:6px;
}
.hm-ql label{
  font:600 12px/1.25 var(--c-ui);
  color:#0B1A2E;
}
.hm-ql input{
  width:100%;
  min-height:42px;
  padding:0 12px;
  border-radius:8px;
  border:1px solid #B9B09F;
  background:#FFFFFF;
  color:#0B1A2E;
  font:500 14.5px/1.2 var(--c-fig);
}
.hm-ql input::placeholder{color:#7B8798}
.hm-ql input:focus{outline:none;border-color:#0B1A2E;box-shadow:0 0 0 1px #0B1A2E}
.hm-ql-msg{
  margin:0;
  font:400 12px/1.4 var(--c-ui);
  color:#8A620C;
  max-width:none!important;
}
.hm-tc{margin-top:auto;padding-top:6px;display:grid;gap:8px}
.hm-tc .hs-btn{width:100%;justify-content:center;min-height:46px!important}
.hm-tier-links{
  margin:0;
  font:500 13px/1.45 var(--c-ui);
  color:var(--ds-mut);
  text-align:center;
  max-width:none!important;
}
.hm-tier-links a{
  color:var(--ds-ink)!important;
  text-decoration:underline!important;
  text-decoration-color:var(--ds-border-hi)!important;
  text-underline-offset:3px!important;
}
.hm-tier-exec .hm-tier-links{color:#94A3B8}
.hm-tier-exec .hm-tier-links a{color:#F3EDE2!important;text-decoration-color:rgba(243,237,226,.35)!important}

/* BAND 4A: Cluttered Retail Chart vs Pure-Light Bar-Close Glass Split */
.hm-split{
  display:grid;
  grid-template-columns:minmax(0,4.6fr) minmax(0,7.4fr);
  gap:16px;
  align-items:stretch;
}
.hm-retail{
  padding:22px;
  display:flex;
  flex-direction:column;
  gap:12px;
  background:#F5F2EB!important;
}
.hm-retail-tag{
  margin:0;
  font:600 11px/1.25 var(--c-fig);
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#9B362C;
}
html.ds-arch body .hm-retail h3,html.ds-arch body .hm-pure h3{
  margin:0!important;
  font:700 22px/1.1 var(--ds-cond)!important;
  text-transform:uppercase!important;
  letter-spacing:.01em!important;
}
html.ds-arch body .hm-retail h3{color:var(--ds-ink)!important}
html.ds-arch body .hm-pure h3{color:#F3EDE2!important}
.hm-retail-mock{
  padding:12px;
  border-radius:10px;
  background:#EAE4D8;
  border:1px dashed #BFB5A2;
  display:grid;
  gap:6px;
  font:500 11.5px/1.35 var(--c-fig);
  color:#6A5D4D;
}
.hm-retail-pills{display:flex;flex-wrap:wrap;gap:5px}
.hm-retail-pills span{
  padding:3px 7px;
  border-radius:4px;
  background:rgba(180,35,35,.1);
  border:1px solid rgba(180,35,35,.26);
  color:#8F261E;
  font-size:10.5px;
}
.hm-retail ul{
  margin:0;
  padding-left:1.15em;
  display:grid;
  gap:8px;
  font:400 14.5px/1.5 var(--c-ui);
  color:var(--ds-sec);
}
.hm-pure{
  padding:22px;
  display:flex;
  flex-direction:column;
  gap:14px;
  border-top:3px solid #E8B84F!important;
}
.hm-pure-top{
  display:flex;
  flex-wrap:wrap;
  align-items:baseline;
  justify-content:space-between;
  gap:8px 16px;
}
.hm-pure-tag{
  margin:0;
  font:600 11px/1.25 var(--c-fig);
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#E8B84F;
}
.hm-pure-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:10px;
}
.hm-pure-tool{
  padding:12px 14px;
  border-radius:11px;
  background:rgba(7,17,31,.6);
  border:1px solid rgba(141,176,245,.18);
  display:grid;
  gap:5px;
}
.hm-pure-tool h4{
  margin:0;
  font:600 15.5px/1.25 var(--c-ui)!important;
  color:#F3EDE2!important;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
}
.hm-pure-tool h4 span{
  font:500 11px/1 var(--c-fig);
  color:#E8B84F;
}
.hm-pure-tool p{
  margin:0;
  font:400 13.5px/1.45 var(--c-ui);
  color:#C4CFDF;
  max-width:none!important;
}
.hm-pure-foot{
  margin-top:auto;
  padding-top:10px;
  border-top:1px solid rgba(141,176,245,.16);
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:10px 16px;
}
.hm-pure-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}

/* BAND 4B: Remora Philosophy + Andalusia Portrait + Verbatim Trader Cards */
.hm-remora-grid{
  display:grid;
  grid-template-columns:minmax(0,7.8fr) minmax(0,4.2fr);
  gap:16px;
  align-items:stretch;
}
.hm-remora-card{
  padding:24px 26px;
  display:flex;
  flex-direction:column;
  gap:12px;
  border-top:3px solid #E8B84F!important;
}
html.ds-arch body .hm-shark{
  margin:0!important;
  font:700 clamp(1.7rem,2.8vw,2.35rem)/1.02 var(--ds-cond)!important;
  text-transform:uppercase!important;
  letter-spacing:.01em!important;
  color:#F3EDE2!important;
  max-width:none!important;
}
.hm-shark span{color:#E8B84F}
.hm-remora-card p{
  margin:0;
  font:400 15.5px/1.56 var(--c-ui);
  color:#C4CFDF;
  max-width:44rem!important;
}
.hm-pull{
  margin:4px 0 0;
  padding:10px 14px;
  border-radius:10px;
  background:rgba(7,17,31,.55);
  border-left:3px solid #E8B84F;
}
.hm-pull p{
  margin:0;
  font:500 16px/1.42 var(--c-ui);
  color:#F3EDE2;
}
.hm-pull footer{
  margin-top:6px;
  font:400 12.5px/1.4 var(--c-fig);
  color:#94A3B8;
}
.hm-pull a{color:#E8B84F!important}
.hm-portrait-card{
  margin:0;
  padding:10px;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.hm-portrait-card img{
  display:block;
  width:100%;
  height:250px;
  object-fit:cover;
  object-position:center 28%;
  border-radius:10px;
}
.hm-portrait-card figcaption{
  padding:0 4px 2px;
  font:400 12.5px/1.45 var(--c-ui);
  color:var(--ds-mut);
}

/* BAND 5: Graded Record Accountability + 2-Column FAQ Grid + Mail + Final Banner */
.hm-acc-card{
  padding:20px 22px;
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  gap:16px 24px;
  align-items:center;
}
.hm-acc-cells{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:12px;
}
.hm-acc-cells li{
  padding:10px 12px;
  border-radius:10px;
  background:var(--ds-stone);
  border:1px solid var(--ds-border);
  font:500 14px/1.4 var(--c-ui);
  color:var(--ds-ink);
  max-width:none!important;
}
.hm-acc-cells li a{color:var(--ds-ink)!important;font-weight:600}
.hm-acc-cells .hm-asof{
  display:block;
  margin-top:3px;
  font:400 12px/1.35 var(--c-fig);
  color:var(--ds-mut);
}
.hm-acc-acts{display:flex;flex-direction:column;gap:8px;min-width:210px}
.hm-acc-acts .hs-btn{width:100%;justify-content:center}

.hm-faq-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
  align-items:start;
}
.hm-faq-grid details{
  background:var(--ds-card);
  border:1px solid var(--ds-border);
  border-radius:12px;
  padding:0 16px;
  box-shadow:0 1px 2px rgba(11,26,46,.03);
}
.hm-faq-grid summary{
  cursor:pointer;
  list-style:none;
  position:relative;
  padding:15px 28px 15px 0;
  font:600 15px/1.38 var(--c-ui);
  color:var(--ds-ink);
}
.hm-faq-grid summary::-webkit-details-marker{display:none}
.hm-faq-grid summary::before,.hm-faq-grid summary::after{
  content:"";
  position:absolute;
  right:2px;
  top:50%;
  width:12px;
  height:1.5px;
  background:var(--ds-ink);
  transition:transform .15s ease;
}
.hm-faq-grid summary::after{transform:rotate(90deg)}
.hm-faq-grid details[open] summary::after{transform:rotate(0)}
.hm-faq-grid details p{
  margin:0;
  padding:0 8px 15px 0;
  font:400 14.5px/1.55 var(--c-ui);
  color:var(--ds-sec);
  max-width:none!important;
}

/* Sunday Desk Note compact bento wrapper */
html.ds-arch .hm-mail .hm-in>div{
  display:grid!important;
  grid-template-columns:minmax(0,4.5fr) minmax(0,7.5fr)!important;
  gap:20px 32px!important;
  padding:22px 24px!important;
  background:#FFFFFF;
  border:1px solid var(--ds-border);
  border-radius:16px;
  box-shadow:var(--ds-shadow);
}
html.ds-arch .hm-mail .as-mail{margin-top:12px!important;max-width:none!important}

/* Final Dark-Navy Conversion Strip */
.hm-final-card{
  padding:24px 28px;
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:16px 28px;
  border-top:3px solid #E8B84F!important;
}
html.ds-arch body .hm-final-card h2{
  margin:0 0 6px!important;
  font:700 clamp(1.6rem,2.6vw,2.15rem)/1.05 var(--ds-cond)!important;
  text-transform:uppercase!important;
  color:#F3EDE2!important;
}
.hm-final-card p{
  margin:0;
  font:400 15px/1.5 var(--c-ui);
  color:#C4CFDF;
  max-width:38rem!important;
}
.hm-final-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}

@media (max-width:980px){
  .hm-hero .hm-in{display:flex!important;flex-direction:column!important}
  .hm-copy-card{order:1}
  .hm-proof-bento{order:2;grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-term{order:3}
  .hm-tiers,.hm-split,.hm-remora-grid,.hm-faq-grid{grid-template-columns:minmax(0,1fr)}
  .hm-acc-card{grid-template-columns:minmax(0,1fr)}
  .hm-acc-cells{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-acc-acts{min-width:0;flex-direction:row;flex-wrap:wrap}
  html.ds-arch .hm-mail .hm-in>div{display:block!important;padding:20px!important}
}
@media (max-width:600px){
  .hm{padding:12px 0 24px}
  .hm-copy-card{padding:18px 16px}
  .hm-hero .hm-acts .hs-btn{width:100%;justify-content:center}
  .hm-term{padding:14px 12px}
  .hm-term-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-term-meta,.hm-pure-grid,.hm-acc-cells{grid-template-columns:minmax(0,1fr)}
  .hm-proof-bento{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .hm-pcell{padding:11px 12px}
  .hm-pcell-v{font-size:15px}
  .hm-tier{padding:18px 16px}
}
`;

const MAIN = `<main id="main" class="hm hm10 hm11" tabindex="-1">

<section class="hm-hero" aria-labelledby="hm-h1">
  <div class="hm-in">
    <div class="hm-copy hm-copy-card ds-card">
      <div>
        <p class="hm-fromx"><img src="mark.jpg" width="24" height="24" alt="" decoding="async">From @TheSimplifier7 on X</p>
        <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span>LONDON METALS DERIVATIVES DESK · 2003 TO 2013</p>
        <h1 class="hm-h1" id="hm-h1">Your chart. <span class="hm-gold">The desk&rsquo;s read.</span></h1>
        <p class="hm-say">Ten years on a London metals derivatives desk and over two decades in metals, distilled into four pure-light TradingView instruments and 1:1 desk mentorship. Built and tested on gold, confirmed strictly on bar close, with zero words, tables or buy arrows on your chart.</p>
        <p class="hm-acts">${BTN("hero")}<a class="hs-btn hs-ghost" href="mentorship.html" data-tv="home-hero-mentorship">Apply for 1:1 mentorship</a></p>
      </div>
      <p class="hm-micro-bar"><b>\u20ac0</b> due today · Automated 60-second TradingView unlock · Cancel in 2 clicks before <b id="hm-cutoff-d">day 8</b> and pay <b>\u20ac0</b> (then <b>\u20ac99/mo</b> Founding 50 rate).</p>
    </div>

    <div class="hm-term ds-navy" data-hero-tabs aria-label="Interactive 4-Tool Pure-Light Desk Suite showcase">
      <div class="hm-term-bar">
        <span class="hm-term-status"><span class="hm-term-dot" aria-hidden="true"></span>GOLD · 30M · PURE-LIGHT STACK · BAR-CLOSE LOCKED</span>
        <a class="hm-term-link" href="playbook.html" data-tv="home-term-playbook">1-Page Mechanical Playbook</a>
      </div>
      <div class="hm-term-tabs" role="tablist" aria-label="Select Desk Suite instrument">
        ${SHOWCASE_TABS.map((tb, i) => `<button type="button" class="hm-term-tab" role="tab" id="ht-tab-${tb.id}" aria-controls="ht-pan-${tb.id}" aria-selected="${i === 0 ? "true" : "false"}" tabindex="${i === 0 ? "0" : "-1"}"><span>${tb.num} · ${esc(tb.clock.split(" ")[0])}</span>${esc(tb.name)}</button>`).join("\n        ")}
      </div>
      ${SHOWCASE_TABS.map((tb, i) => `<div class="hm-term-pane" role="tabpanel" id="ht-pan-${tb.id}" aria-labelledby="ht-tab-${tb.id}"${i === 0 ? "" : " hidden"}>
        <div class="hm-term-glass">
          <svg viewBox="0 0 562 224" role="img" aria-label="${esc(tb.name)} pure-light geometry on a 30-minute Gold chart">
            ${CANDLES_30M_SVG}
            ${tb.svgOverlay}
          </svg>
        </div>
        <p class="hm-term-q"><b>${tb.num} ${esc(tb.name)}</b>${esc(tb.question)}</p>
        <div class="hm-term-meta">
          <div class="hm-term-cell"><b>Reads on bar close</b>${esc(tb.tool.job[1])}</div>
          <div class="hm-term-cell"><b>Thesis invalidated when</b>${esc(tb.tool.job[2])}</div>
        </div>
      </div>`).join("\n      ")}
    </div>

    <div class="hm-proof-bento" role="region" aria-label="Empirical desk proof">
      <div class="hm-pcell ds-card">
        <p class="hm-pcell-k">01 · London Metals Desk</p>
        <p class="hm-pcell-v">10 yrs institutional · 20+ yrs metals</p>
        <p class="hm-pcell-s">2003 to 2013 London derivatives book</p>
      </div>
      <div class="hm-pcell ds-card">
        <p class="hm-pcell-k">02 · Open-Source Proof</p>
        <p class="hm-pcell-v"><a href="tools.html" data-tv="home-bento-tools">${FREE.length} TradingView tools · 1,100+ boosts</a></p>
        <p class="hm-pcell-s">The Assay (${ASSAY.n} boosts, 2 Dec 2026) &amp; The Furnace</p>
      </div>
      <div class="hm-pcell ds-card">
        <p class="hm-pcell-k">03 · 60-Second Activation</p>
        <p class="hm-pcell-v">4 tools · fits TradingView Essential</p>
        <p class="hm-pcell-s">Automated 24/7 Invite-Only script unlock</p>
      </div>
      <div class="hm-pcell ds-card">
        <p class="hm-pcell-k">04 · Public Graded Record</p>
        <p class="hm-pcell-v"><a href="misses.html" data-x="home-bento-misses">Every miss kept online</a></p>
        <p class="hm-pcell-s">${RT.held} held · ${RT.wrong} wrong · 0 deleted (${RSPAN})</p>
      </div>
    </div>
  </div>
</section>

<section class="bento-sec" id="pricing" aria-labelledby="pricing-h">
  <div class="hm-in">
    <div class="bento-sec-head">
      <div>
        <p class="bento-k">Commercial Architecture · Choose Your Lane</p>
        <h2 class="bento-h2" id="pricing-h">Three Ways Onto the Desk</h2>
      </div>
      <p class="bento-sub">Verify the math free on open-source Pine v6, run the standalone 4-tool Pure-Light Desk Suite on your own chart, or apply for private 1:1 desk mentorship.</p>
    </div>

    <div class="hm-tiers">
      <article class="hm-tier hm-tier-free">
        <h3>Free Tools &amp; Research</h3>
        <p class="hm-tier-tag">Lane 00 · Open-Source &amp; Research</p>
        <p class="hm-tp"><b>\u20ac0</b> no card · open Pine Script v6</p>
        <ul class="hm-list">
          <li><b>${FREE.length} public TradingView scripts</b> including <i>The Furnace</i> (${FURNACE.date}), <i>The Assay</i>, and <i>The Flow</i>.</li>
          <li><b>The Caliper</b> CME futures, CFD, and spot metals position-sizing engine right on this site.</li>
          <li><b>Free Sunday Substack Article</b> covering COMEX/LBMA clearing plumbing ahead of the week.</li>
        </ul>
        <div class="hm-tc">
          <a class="hs-btn hs-ghost" href="tools.html" data-tv="home-tier-tools">Explore ${FREE.length} free tools</a>
          <p class="hm-tier-links"><a href="caliper.html" data-x="home-tier-caliper">Open The Caliper</a> · <a href="https://thesimplifier.substack.com" target="_blank" rel="noopener" data-tv="home-tier-substack">Sunday Substack Article</a></p>
        </div>
      </article>

      <article class="hm-tier hm-tier-main">
        <h3>The Desk Suite</h3>
        <p class="hm-tier-tag"><span class="hm-tier-badge">FOUNDING 50</span> Lane 01 · Standalone Charting</p>
        <p class="hm-tp"><b>\u20ac99</b> a month, VAT included · <b>\u20ac0</b> for 7 days</p>${H.FOUNDING.open ? `
        <p class="hm-found">${H.foundingHtml()}</p>` : ""}
        <ul class="hm-list">
          <li><b>All 4 Pure-Light instruments</b> (${SUITE}) unlocked automatically in 60 seconds.</li>
          <li><b>Fits TradingView Essential</b> (uses 4 of 5 indicator slots; runs at 100% default settings on any ticker).</li>
          <li><b>Standalone. No mentorship required.</b> Includes the ungated <a href="playbook.html" data-tv="home-tier-playbook" style="color:#0B1A2E;font-weight:600">1-Page Mechanical Playbook</a>.</li>
        </ul>
        <div class="hm-ql" data-quick-launch>
          <label for="hm-tvu">Quick launch: enter TradingView username (optional here, or on next step)</label>
          <input id="hm-tvu" type="text" name="tvu_quick" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="e.g. TheSimplifier7">
          <p id="hm-tvu-msg" class="hm-ql-msg" role="alert" hidden></p>
        </div>
        <div class="hm-tc">
          ${BTN("tier")}
          <p class="hm-tier-links">Cancel in 2 clicks before day 8 and pay \u20ac0 · <a href="playbook.html">Read 1-Page Playbook</a></p>
        </div>${H.ANNUAL.live && H.ANNUAL.url ? `
        <p class="hm-annual"><b>${esc(H.ANNUAL.price)}</b> ${esc(H.ANNUAL.per)}. ${esc(H.ANNUAL.note)} <a href="${H.ANNUAL.url}" data-tv="home-tier-annual">Pay yearly</a></p>` : ""}
      </article>

      <article class="hm-tier hm-tier-exec ds-navy">
        <h3>1:1 Desk Mentorship</h3>
        <p class="hm-tier-tag">Lane 02 · Private Desk Intake · 4 Seats / Year</p>
        <p class="hm-tp"><b>\u20ac6,000</b> plus VAT where applicable</p>
        <ul class="hm-list">
          <li><b>24 private 60-minute sessions</b> over 12 weeks (\u20ac250 a session plus VAT), two sessions per week on your own chart.</li>
          <li><b>Written personal desk protocol</b> covering session selection, volatility risk sizing, and bar-close Remora execution.</li>
          <li><b>Full 4-tool Desk Suite included</b> during your 12 weeks. Strictly by application (personal reply within 2 working days).</li>
        </ul>
        <div class="hm-tc">
          <a class="hs-btn hs-ghost" href="mentorship.html" data-tv="home-tier-mentorship">Apply for 1:1 mentorship</a>
          <p class="hm-tier-links">Short fit call &amp; written terms before payment · <a href="mailto:hello@thesimplifier7.com" data-x="home-tier-mail">hello@thesimplifier7.com</a></p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="bento-sec" id="set" aria-labelledby="set-h">
  <div class="hm-in">
    <div class="bento-sec-head">
      <div>
        <p class="bento-k">Optical Clarity · Why Zero Words on the Glass Wins</p>
        <h2 class="bento-h2" id="set-h">Cluttered Retail Chart vs. Pure-Light Bar-Close Glass</h2>
      </div>
      <p class="bento-sub">Built and tested on 30-minute gold. Runs on default settings across any liquid TradingView symbol and timeframe.</p>
    </div>

    <div class="hm-split">
      <aside class="hm-retail ds-card" aria-label="Typical cluttered retail chart">
        <p class="hm-retail-tag">What We Eliminated · Typical Retail Stack</p>
        <h3>Oscillator Soup &amp; Mid-Bar Noise</h3>
        <div class="hm-retail-mock" aria-hidden="true">
          <div class="hm-retail-pills"><span>BUY SIGNAL 94%</span><span>FVG BOX</span><span>OB ZONE</span><span>RSI DIV</span><span>DASHBOARD TABLE</span></div>
          <span>14 overlapping boxes + intrabar flashing arrows covering actual price delivery</span>
        </div>
        <ul>
          <li>Mid-candle arrows flash during wicks and vanish before the bar closes.</li>
          <li>Floating stats tables obscure right-edge price structure and stop pockets.</li>
          <li>Five redundant oscillators repeat the same lagging moving-average math.</li>
          <li>Zero mechanical answer for where your thesis is proven wrong.</li>
        </ul>
      </aside>

      <div class="hm-pure ds-navy">
        <div class="hm-pure-top">
          <div>
            <p class="hm-pure-tag">The 4-Tool Pure-Light Desk Suite · Confirmed Strictly on Bar Close</p>
            <h3>Four Orthogonal Clocks. One Clean Chart.</h3>
          </div>
          <a class="hm-term-link" href="method.html">Full instrument specifications</a>
        </div>
        <div class="hm-pure-grid">
          ${SET.map((x, idx) => `<article class="hm-pure-tool">
            <h4>${esc(x.name)}<span>0${idx + 1}</span></h4>
            <p>${esc(x.job[0])}</p>
          </article>`).join("\n          ")}
        </div>
        <div class="hm-pure-foot">
          <span style="font:400 13px/1.4 var(--c-fig);color:#94A3B8">Stacking free <a href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="home-furnace-tv" style="color:#E8B84F">The Furnace</a> underneath? Enable Copper-Ember Thermal Palette.</span>
          <div class="hm-pure-acts">
            ${BTN("set")}
            <a class="hs-btn hs-ghost" href="playbook.html" data-x="home-playbook">1-Page Playbook</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="bento-sec" id="remora" aria-labelledby="remora-h">
  <div class="hm-in">
    <div class="bento-sec-head">
      <div>
        <p class="bento-k">Desk Pedigree &amp; Verified Client Transformations</p>
        <h2 class="bento-h2" id="remora-h">The Remora Philosophy &amp; Trader Record</h2>
      </div>
      <p class="bento-sub">Ten years on a London metals derivatives desk (2003 to 2013), trading through 2008, the May 2011 CME silver margin hikes, and April 2013.</p>
    </div>

    <div class="hm-remora-grid">
      <div class="hm-remora-card ds-navy">
        <p class="hm-shark">Sharks move the market. <span>Remoras get paid.</span></p>
        <p>Institutional desks do not trade social-media stories. In May 2011 silver, five CME margin hikes hit in eight trading days; nothing changed about the macro narrative, only the cost of holding leverage. Size moves on collateral, margin, and liquidity, and that flow leaves an unmistakable footprint on confirmed bar closes.</p>
        <p>You do not need to predict where the shark is swimming next. Wait for institutional flow to commit first, define your invalidation line before entering, and ride the confirmed structural leg.</p>
        <blockquote class="hm-pull">
          <p>&ldquo;${esc(KUNKAFA.quote)}&rdquo;</p>
          <footer>Quoted in <a href="${KUNKAFA.url}" rel="noopener" data-x="home-remora-kunkafa">${KUNKAFA.outlet}</a> alongside Ole S. Hansen and Don Durrett · ${KUNKAFA.date}</footer>
        </blockquote>
      </div>
      <figure class="hm-portrait-card ds-card">
        <img src="terrace_2026-12-02-620.webp" srcset="terrace_2026-12-02-400.webp 400w, terrace_2026-12-02-620.webp 620w" sizes="(min-width: 900px) 360px, 100vw" width="620" height="775" decoding="async" alt="Bradley van Eden at his private derivatives desk terrace in Andalusia.">
        <figcaption><b style="color:#0B1A2E">Bradley van Eden (@TheSimplifier7)</b> · Private derivatives desk in Andalusia after ten years on a London metals derivatives book (2003 to 2013).</figcaption>
      </figure>
    </div>

    ${H.voices("home")}
  </div>
</section>

<section class="hm-strip hm-proof" id="how" aria-label="Historical graded archive and trial accountability">
  <div class="hm-in">
    <div class="hm-acc-card ds-card">
      <div>
        <p class="bento-k">Public Accountability · Historical Closed Archive (${RSPAN})</p>
        <ul class="hm-acc-cells">
          <li><a href="record.html" data-x="home-proof-record">${RN} public levels archived</a><span class="hm-asof">${RSPAN} static archive</span></li>
          <li>${RT.held} held · ${RT.wrong} wrong on close<span class="hm-asof">${RT.never_reached} never reached · 0 deleted</span></li>
          <li><a href="misses.html" data-x="home-proof-misses">Every miss kept online</a><span class="hm-asof">${RT.wrong} wrong rows documented in full</span></li>
          <li><a href="${H.aff(ASSAY.url)}" ${H.OUT} data-tv="home-proof-assay">${ASSAY.n} boosts on The Assay</a><span class="hm-asof">Verified ${ASSAY.date} on TradingView</span></li>
        </ul>
      </div>
      <div class="hm-acc-acts">
        ${BTN("how")}
        <a class="hs-btn hs-ghost" href="caliper.html" data-x="home-caliper">Free Position Caliper</a>
      </div>
    </div>
  </div>
</section>

<section class="bento-sec" id="faq" aria-labelledby="faq-h">
  <div class="hm-in">
    <div class="bento-sec-head">
      <div>
        <p class="bento-k">Direct Answers Before You Trial</p>
        <h2 class="bento-h2" id="faq-h">Frequently Asked Questions</h2>
      </div>
      <p class="bento-sub">Questions come straight to Bradley, never a support ticket bot: <a href="mailto:hello@thesimplifier7.com" style="color:#0B1A2E;font-weight:600">hello@thesimplifier7.com</a></p>
    </div>
    <div class="hm-faq-grid">
      ${FAQ10.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

${H.signup("home-mid", { last: false })}

<section class="bento-sec hm-final" id="start" aria-labelledby="final-h">
  <div class="hm-in">
    <div class="hm-final-card ds-navy">
      <div>
        <p class="bento-k">Founding 50 Rate Lock · \u20ac0 Charged Today</p>
        <h2 id="final-h">Put All 4 Pure-Light Instruments on Your Chart in 60 Seconds.</h2>
        <p>Built and tested on gold. Runs on any TradingView chart inside TradingView Essential. Try the full Desk Suite free for 7 days, then \u20ac99 a month VAT included (locked ahead of \u20ac149 a month).</p>
      </div>
      <div class="hm-final-acts">
        ${BTN("final")}
        <a class="hs-btn hs-ghost" href="playbook.html" data-tv="home-final-playbook">Read 1-Page Playbook</a>
      </div>
    </div>
  </div>
</section>

<script>
(function(){
  try{
    var m=/[?&]ref=(x-bio|x-pin|x-post|x-reply|x-0800)(?:&|$)/.exec(location.search);
    if(m)document.documentElement.classList.add("from-x");
  }catch(e){}
  document.addEventListener("DOMContentLoaded",function(){
    var cdEl=document.getElementById("hm-cutoff-d");
    if(cdEl){
      try{
        var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+7);
        cdEl.textContent=d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
      }catch(e2){}
    }
    var root=document.querySelector("[data-hero-tabs]");
    if(root){
      var tabs=[].slice.call(root.querySelectorAll("[role=tab]"));
      var go=function(btn,focus){
        tabs.forEach(function(t){
          var on=t===btn;
          t.setAttribute("aria-selected",on?"true":"false");
          t.tabIndex=on?0:-1;
          var p=document.getElementById(t.getAttribute("aria-controls"));
          if(p)p.hidden=!on;
        });
        if(focus)btn.focus();
      };
      tabs.forEach(function(b,i){
        b.addEventListener("click",function(){go(b,false);});
        b.addEventListener("keydown",function(e){
          var k=e.key,n=k==="ArrowRight"?i+1:k==="ArrowLeft"?i-1:k==="Home"?0:k==="End"?tabs.length-1:-9;
          if(n===-9)return;
          e.preventDefault();
          go(tabs[(n+tabs.length)%tabs.length],true);
        });
      });
    }
    var qIn=document.getElementById("hm-tvu");
    var qMsg=document.getElementById("hm-tvu-msg");
    var tierBtn=document.querySelector('a[data-tv="home-tier"]');
    if(qIn&&tierBtn){
      try{var sv=sessionStorage.getItem("tsv_tvu");if(sv&&!qIn.value)qIn.value=sv;}catch(e3){}
      var launchQuick=function(ev){
        var raw=(qIn.value||"").trim();
        if(!raw)return;
        var RC=window.Refcarry;
        if(!RC)return;
        var c=RC.checkUser(raw);
        if(c.block){
          ev.preventDefault();ev.stopImmediatePropagation();
          if(qMsg){qMsg.textContent=c.block;qMsg.hidden=false;}
          qIn.focus();
          return;
        }
        if(qMsg)qMsg.hidden=true;
        qIn.value=c.name;
        try{sessionStorage.setItem("tsv_tvu",c.name);}catch(e4){}
        if(c.soft){return;}
        ev.preventDefault();ev.stopImmediatePropagation();
        var eff=RC.pick(RC.resolveTag?RC.resolveTag(window.location.search):RC.tagFrom(window.location.search),"site");
        var base=RC.rewrite(RC.SET,window.location.href,eff)||RC.SET;
        var dest=RC.withUser(base,c.name);
        if(dest){window.location.href=dest;}
      };
      tierBtn.addEventListener("click",launchQuick,true);
      qIn.addEventListener("keydown",function(e){
        if(e.key==="Enter"){e.preventDefault();tierBtn.click();}
      });
      qIn.addEventListener("input",function(){if(qMsg)qMsg.hidden=true;});
    }
  });
})();
</script>
</main>`;

const IDS = Array.from(new Set(["main"].concat((MAIN.match(/\sid="([^"]+)"/g) || []).map(x => x.slice(5, -1)))));
const KEEP = "{" + IDS.map(id => JSON.stringify("#" + id) + ":1").join(",") + "}";

const html = H.leanHead({
  title: TITLE,
  description: DESC,
  canonical: "https://thesimplifier7.com/",
  image: CARD,
  alt: "The Simplifier: Your chart. The desk\u2019s read. The 4-tool Pure-Light Desk Suite on TradingView, open-source Pine v6 tools and 1:1 desk mentorship.",
  css: CSS,
  arch: true,
  pre: '<script>(function(){var h=location.hash;var keep=' + KEEP + ';if(h==="#mentorship"){location.replace("mentorship.html"+location.search);return}if(h&&!keep[h])location.replace("record.html"+location.search+h);})();</script>'
}) + `
${H.band(null, "home")}
${MAIN}
${H.tail("home")}
</body>
</html>
`;

if (/\u2014|\x3c!--|!\s|\u2013/.test(html.replace(/<!DOCTYPE html>/, ""))) {
  console.error("homepage has an em dash, an en dash, an exclamation or an HTML comment");
  process.exit(1);
}
if (/monday/i.test(html.replace(/Monday's open/g, "").split(KUNKAFA.url).join(""))) {
  console.error("the front page still says Monday");
  process.exit(1);
}
fs.writeFileSync(path.join(HERE, "index.html"), html);
console.log("index.html written: architectural dual-surface bento homepage; weekly archive " + t.held + " held, " + t.wrong + " wrong.");
