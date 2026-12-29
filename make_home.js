#!/usr/bin/env node
/* =========================================================================
   make_home.js  ·  21 December 2026, KINETIC DARK OBSIDIAN FLAGSHIP v4.1

   Writes index.html from record.json, daily.json, daily.js, tools.json and
   house_parts.js. Full-bleed dark obsidian (#060E1A -> #0B1A2F), 32 real
   pixel-locked TradingView Supercharts Retina plates (TVC:GOLD 6m, 0.00px
   drift) with authentic interactive Eye-Icon legend toggles, 5 real-pixel
   Porter-Duff transparent 3D scroll-choreographed assembly layers, 4 real
   zoomed Bento crossfade cards, Squarespace-clean 5-card floating
   constellation, and live 96s video walkthrough modal.

   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   HTML comments, or price forecasts.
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

const CARD = H.OG_X_CARD();
const TITLE = "Your Chart, The Desk's Read \u00b7 The Simplifier";
const DESC = "Ten years on a London metals derivatives desk (2003 to 2013) and over two decades in metals. Bar-close liquidity and structural execution tools for 10m, 15m, 30m, and 1H Gold, Silver, US Indices, Bitcoin, and FX on TradingView, plus 1:1 desk mentorship.";
const SOCIAL_TITLE = "Your Chart, The Desk's Read \u00b7 The Simplifier";
const SOCIAL_DESC = "10m to 1H Gold bar-close tools on TradingView: free Furnace stops, 4-tool Desk Suite, and 116-drill Execution Dojo (\u20ac0 trial).";

const SET = H.SET_TOOLS;
const FREE = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8")).tools.filter(x => x.live === true);

const KUNKAFA = {
  outlet: "Kunkafa News",
  date: "24 November 2026",
  url: "https://kunkafa.com/news/gold-gives-back-mondays-rebound",
  quote: "People don't panic out of what they own. They get sold out of what they rent."
};
const ASSAY = {
  n: 640,
  date: "26 December 2026",
  url: "https://www.tradingview.com/script/2MWmSDgx-The-Assay-TheSimplifier7/"
};
const FURNACE = {
  url: "https://www.tradingview.com/script/K4788dnV-The-Furnace-Thermodynamic-Stop-Pool-Liquidity-Engine/",
  date: "26 December 2026",
  boosts: 339
};
const CRUCIBLE = {
  url: "https://www.tradingview.com/script/LNuzrrDp-The-Crucible-TheSimplifier7/",
  date: "29 December 2026"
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

const EYE_SVG = `<span class="tv-eye" aria-hidden="true"><svg class="tv-eye-on" viewBox="0 0 18 18" width="15" height="15" fill="none"><path d="M1.8 9s2.7-4.5 7.2-4.5S16.2 9 16.2 9s-2.7 4.5-7.2 4.5S1.8 9 1.8 9z" stroke="currentColor" stroke-width="1.4"/><circle cx="9" cy="9" r="2.2" fill="currentColor"/></svg><svg class="tv-eye-off" viewBox="0 0 18 18" width="15" height="15" fill="none"><path d="M2.2 2.2l13.6 13.6M7.2 4.8A7.6 7.6 0 019 4.5c4.5 0 7.2 4.5 7.2 4.5a12.8 12.8 0 01-2.5 2.9M5 6.3A12.4 12.4 0 001.8 9s2.7 4.5 7.2 4.5c1 0 2-.2 2.9-.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>`;

const TV_LEGEND_ITEMS = [
  { bit: 16, name: "The Ratchet", color: "#F0604A", free: false },
  { bit: 8,  name: "The Gate",    color: "#E2574C", free: false },
  { bit: 4,  name: "The Fan",     color: "#FFCE54", free: false },
  { bit: 2,  name: "The Hinge",   color: "#8DB0F5", free: false },
  { bit: 1,  name: "The Furnace", color: "#D97724", free: true }
];

const ASSEMBLY_STEPS = [
  {
    num: "01",
    name: "The Fan",
    tag: "Macro Equilibrium Gravity & Elastic Stretch",
    body: "Maps the 4H Primary Spine, Daily, and Weekly regimes, flagging price stretched far from fair value and due back at the gas station."
  },
  {
    num: "02",
    name: "The Hinge",
    tag: "3-Job Spatial Auction Map",
    body: "Assigns every shelf one spatial job: defended backstop behind you, blocking obstacle in front of your boots, or target pool across the room."
  },
  {
    num: "03",
    name: "The Gate",
    tag: "Live Tape Sponsorship & Ignition",
    body: "Verifies live institutional flow sponsorship and multi-timeframe clock alignment, keeping you flat when thin morning or holiday tape lacks wholesale backing."
  },
  {
    num: "04",
    name: "The Ratchet",
    tag: "Wave Possession & Anti-Choke Carry Rail",
    body: "Guides multi-session wave carry beneath normal auction breathing, stopping nervous +1R break-even donations that hand winning trends back to routine noise."
  },
  {
    num: "05",
    name: "The Furnace",
    tag: "Free Open-Source Stop Pools",
    body: "Maps resting stop pools free: 3,719.2 ceiling, 3,690.5 resistance, 3,662.5 cap, and the 3,567.6 defended lower floor."
  }
];

const INST_CARDS = [
  {
    idx: "01",
    tool: "fan",
    name: "The Fan",
    clock: "Macro Equilibrium Gravity · Elastic Stretch",
    body: "Maps the 4H Primary Spine, Daily, and Weekly regimes, flagging price stretched far from fair value and due back at the gas station.",
    spec: "4H Spine + 1D/1W Macro · Real 10m TV Capture"
  },
  {
    idx: "02",
    tool: "hinge",
    name: "The Hinge",
    clock: "3-Job Spatial Auction Map",
    body: "Assigns every shelf one spatial job: defended backstop behind you, blocking obstacle in front of your boots, or target pool across the room.",
    spec: "Backstop · Vacuum · Harvest · Real 10m TV Capture"
  },
  {
    idx: "03",
    tool: "gate",
    name: "The Gate",
    clock: "Live Tape Sponsorship · Ignition",
    body: "Verifies live institutional flow sponsorship and multi-timeframe clock alignment, keeping you flat when thin morning or holiday tape lacks wholesale backing.",
    spec: "Molten Beam vs Grey Wire · Real 10m TV Capture"
  },
  {
    idx: "04",
    tool: "ratchet",
    name: "The Ratchet",
    clock: "Wave Possession · Anti-Choke Carry",
    body: "Guides multi-session wave carry beneath normal auction breathing, stopping nervous +1R break-even donations that hand winning trends back to routine noise.",
    spec: "Polarity & Wave Carry · Real 10m TV Capture"
  }
];

const FAQ6 = [
  ["Surprised by a charge on day 8?", "No. Checkout shows your renewal date upfront. Cancel in Stripe before day 8 and pay \u20ac0."],
  ["Need a paid TradingView plan?", "No. You only need a username. Free runs 2 scripts per chart; paid runs all 4 together."],
  ["Why ask for a card on trial?", "So your 4 invite-only scripts stay active on day 8 if you keep your seat. Cancel early and pay \u20ac0."],
  ["Any buy or sell arrows?", "No. Zero arrows, tables, or chart text. Every beam, shelf, and plane confirms on bar close."],
  ["Which markets work?", "Built and tested on gold, confirmed strictly on bar close. Default settings run on Metals, FX, Indices, and Crypto."],
  ["How do I cancel?", "Two clicks via Manage subscription in any footer, or email hello@thesimplifier7.com."]
];

const CSS = `
/* ================================================================ Kinetic Dark Obsidian Flagship v4.1 (Real TradingView Pixels) */
.hm{padding:0;background:#060E1A;color:#CBD5E1;overflow-x:clip}
.hm-in{max-width:78rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,40px)}
.arch-sec,.hm-proof{padding:clamp(68px,7.5vw,108px) 0 0;scroll-margin-top:92px}
.arch-head{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:16px 40px;align-items:end;padding-top:24px;border-top:1px solid rgba(214,218,223,.12);margin:0 0 clamp(28px,3.2vw,40px)}
html.ds-obsidian body .arch-k{margin:0 0 8px;font:600 11.5px/1.3 var(--c-fig)!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:#E8B84F!important}
html.ds-obsidian body .arch-h2{margin:0;font:700 clamp(2.1rem,3.8vw,3.15rem)/.95 var(--ds-cond)!important;letter-spacing:-.025em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance}
.arch-sub{margin:0;font:400 16px/1.55 var(--c-ui);color:#CBD5E1;max-width:34rem!important}

/* BAND 1: Full-Bleed Dark Obsidian Hero + Clean Real TradingView Interactive Glass (Zero HUD Chips) */
.kx-hero{
  position:relative;
  padding:clamp(38px,5vw,64px) 0 clamp(32px,4vw,52px)!important;
  background:
    radial-gradient(960px 540px at 74% 34%,rgba(232,184,79,.12),rgba(11,26,47,.18) 46%,transparent 74%),
    radial-gradient(640px 420px at 14% 12%,rgba(141,176,245,.07),transparent 70%),
    linear-gradient(180deg,#060E1A 0%,#091628 62%,#060E1A 100%);
  border-bottom:1px solid rgba(214,218,223,.10);
  overflow-x:clip;
}
.kx-hero::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(214,218,223,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(214,218,223,.03) 1px,transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 42%,#000 35%,transparent 92%);
  mask-image:radial-gradient(ellipse 80% 70% at 50% 42%,#000 35%,transparent 92%);
}
.kx-hero .hm-in{position:relative;z-index:1;display:grid!important;grid-template-columns:minmax(0,4.5fr) minmax(0,7.5fr)!important;gap:clamp(28px,3.6vw,48px)!important;align-items:center!important}
.hm-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.hm-fromx{display:none;align-items:center;gap:8px;margin:0 0 12px;font:500 13px/1.3 var(--c-ui);color:#9CB4D4}
.hm-fromx img{width:24px;height:24px;border-radius:50%;border:1px solid rgba(232,184,79,.45)}
html.from-x .hm-fromx{display:inline-flex}
html.ds-obsidian body .kx-hero h1.hm-h1{
  margin:14px 0 0!important;
  max-width:10.5em!important;
  font:700 clamp(3.35rem,6.2vw,5.4rem)/.88 var(--ds-cond)!important;
  letter-spacing:-.028em!important;
  text-transform:uppercase!important;
  color:#F3EDE2!important;
  text-wrap:balance;
}
.hm-h1 .hm-gold{display:block;color:#E8B84F}
.kx-hero .hm-say{
  margin:18px 0 0!important;
  font:400 17.5px/1.55 var(--c-ui)!important;
  color:#CBD5E1!important;
  max-width:30rem!important;
}
.kx-hero .hm-acts{margin:26px 0 0!important;display:flex;flex-wrap:wrap;gap:10px 12px!important}
.kx-hero .hm-acts .hs-btn{min-height:48px!important;padding:0 22px!important;font-size:15px!important}
.hm-micro-line{
  margin:16px 0 0!important;padding:0!important;border:0!important;background:transparent!important;
  font:500 12.5px/1.5 var(--c-fig)!important;color:#9CB4D4!important;letter-spacing:.015em;max-width:none!important;
}
.kx-stage-wrap{position:relative;min-width:0}
.kx-stage-wrap .tv-stage{box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 28px 64px -22px rgba(0,0,0,.82),0 0 0 1px rgba(232,184,79,.16)}

/* 4-Column Obsidian Hairline Proof Strip */
.hm-proof-strip{
  grid-column:1/-1;
  margin-top:clamp(34px,4.5vw,56px);
  border-top:1px solid rgba(214,218,223,.12);
  border-bottom:1px solid rgba(214,218,223,.12);
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
}
.hm-pcol{padding:18px 20px 18px 0;border-right:1px solid rgba(214,218,223,.12);display:grid;gap:4px;align-content:start}
.hm-pcol:not(:first-child){padding-left:20px}
.hm-pcol:last-child{border-right:0;padding-right:0}
.hm-pcell-k{margin:0;font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
.hm-pcell-v{margin:0;font:700 16.5px/1.2 var(--c-ui);color:#F3EDE2}
.hm-pcell-s{margin:0;font:400 12.5px/1.4 var(--c-fig);color:#9CB4D4}

/* BAND 2: Pinned 3D Scroll-Choreographed Real TradingView Layer Assembly */
.kx-asm{
  position:relative;
  padding:clamp(68px,7.5vw,108px) 0 clamp(48px,6vw,84px);
  background:linear-gradient(180deg,#060E1A 0%,#091628 50%,#060E1A 100%);
  border-bottom:1px solid rgba(214,218,223,.10);
}
.kx-asm-grid{
  display:grid;grid-template-columns:minmax(0,4.4fr) minmax(0,7.6fr);gap:clamp(24px,3.6vw,48px);
  align-items:stretch;
}
.kx-asm-steps{display:flex;flex-direction:column;gap:clamp(14px,2.2vw,24px);padding-bottom:clamp(12px,2vw,24px)}
.kx-asm-step{
  text-align:left;width:100%;padding:20px 22px;border:0;border-left:2px solid rgba(214,218,223,.16);border-radius:0 8px 8px 0;
  background:rgba(14,30,54,.44);cursor:pointer;display:grid;gap:6px;
  transition:background-color .22s var(--ds-ease),border-color .22s var(--ds-ease),opacity .22s var(--ds-ease);
  min-height:132px;align-content:center;
}
.kx-asm-step:hover{background:rgba(17,35,60,.74)}
.kx-asm-step[data-locked="true"]{border-left-color:rgba(232,184,79,.48)}
.kx-asm-step[data-active="true"]{background:rgba(17,35,60,.96);border-left-color:#E8B84F;box-shadow:inset 0 0 0 1px rgba(232,184,79,.28)}
.kx-asm-step-k{font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
.kx-asm-step-h{font:700 24px/1.05 var(--ds-cond);letter-spacing:-.01em;text-transform:uppercase;color:#F3EDE2}
.kx-asm-step-p{margin:0;font:400 14.5px/1.5 var(--c-ui);color:#CBD5E1;max-width:none!important}
.kx-asm-col-r{position:relative;min-width:0}
.kx-asm-sticky{position:sticky;top:92px;perspective:1600px}
.kx-asm-frame{
  position:relative;border:1px solid rgba(232,184,79,.32);border-radius:12px;
  background:#0C1B33;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 30px 72px -24px rgba(0,0,0,.84);
  overflow:hidden;will-change:transform;
  transition:transform .16s ease-out;
}
.kx-asm-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:#0B172B;border-bottom:1px solid rgba(214,218,223,.12)}
.kx-asm-readout{font:600 10.5px/1.25 var(--c-fig);letter-spacing:.04em;color:#E8B84F;text-transform:uppercase}
.kx-asm-hint{font:500 10px/1.2 var(--c-fig);letter-spacing:.05em;color:#CBD5E1;text-transform:uppercase}
.kx-asm-prog-track{height:2px;background:rgba(214,218,223,.12);overflow:hidden}
.kx-asm-prog-fill{height:100%;width:100%;background:#E8B84F;transform-origin:left center;transform:scaleX(.22);will-change:transform}
.kx-asm-stage{position:relative;width:100%;aspect-ratio:2048/1226;background:#0C1B33;overflow:hidden}
.kx-asm-img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;pointer-events:none;user-select:none}
.kx-asm-stage img[data-asm-layer]{will-change:transform,opacity;opacity:0}
.kx-asm-stage img[data-asm-layer="fan"]{opacity:1}
@media (min-width:981px){
  .kx-asm-steps{gap:20px;padding:0 0 12px}
}

/* BAND 3: 4-Instrument Real-Chart Dark Bento Deck (Pixel-Locked Bare vs Active Crossfade) */
.kx-deck{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.kx-inst{
  position:relative;display:flex;flex-direction:column;overflow:hidden;border-radius:12px;
  background:linear-gradient(165deg,#102340 0%,#081426 100%);
  border:1px solid rgba(214,218,223,.15);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 18px 38px -18px rgba(0,0,0,.7);
  transition:border-color .22s var(--ds-ease),box-shadow .22s var(--ds-ease),transform .18s var(--ds-ease);
  will-change:transform;min-width:0;
}
.kx-inst::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:rgba(141,176,245,.55);pointer-events:none;z-index:3}
.kx-inst-fan::before{background:#E8B84F}
.kx-inst-gate::before{background:#E2574C}
.kx-inst-ratchet::before{background:#F0604A}
.kx-inst:hover{border-color:rgba(232,184,79,.48);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 26px 52px -18px rgba(0,0,0,.82)}
.kx-bento-media{position:relative;width:100%;aspect-ratio:880/520;background:#0C1B33;border-bottom:1px solid rgba(214,218,223,.10);overflow:hidden}
.kx-bento-img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;pointer-events:none;user-select:none}
.kx-bento-on{opacity:1;transition:opacity 180ms ease}
.kx-inst[data-bento-active="false"] .kx-bento-on{opacity:0}
.kx-bento-btn{
  position:absolute;top:8px;left:8px;z-index:2;
  display:inline-flex;align-items:center;gap:5px;min-height:26px;padding:0 8px;
  border:0;border-radius:4px;background:rgba(8,19,36,.88);
  box-shadow:inset 0 0 0 1px rgba(214,218,223,.22);color:#F3EDE2;
  font:600 9.5px/1 var(--c-fig);letter-spacing:.04em;text-transform:uppercase;cursor:pointer;
  transition:background-color .15s ease,color .15s ease;
}
.kx-bento-btn:hover{background:#E8B84F;color:#07111F;box-shadow:none}
.kx-inst-body{padding:18px 18px 20px;display:flex;flex-direction:column;gap:8px;flex:1}
.kx-inst-k{margin:0;font:600 10px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
html.ds-obsidian body .kx-inst h3{margin:0!important;font:700 26px/1.02 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.kx-inst-p{margin:0;font:400 14px/1.5 var(--c-ui);color:#CBD5E1;max-width:none!important}
.kx-inst-spec{margin:auto 0 0;padding-top:12px;border-top:1px solid rgba(214,218,223,.10);font:500 11px/1.35 var(--c-fig);color:#9CB4D4}

/* BAND 4: Retail Clutter vs Real TradingView Supercharts Clean Glass */
.hm-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
.hm-split-pane{position:relative;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0}
.hm-split-retail{background:#131722;border:1px solid rgba(255,255,255,.14)}
.hm-split-pure{background:#091628;border:1px solid rgba(232,184,79,.32);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 18px 42px -18px rgba(0,0,0,.72)}
.hm-split-retail::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#C94A42;pointer-events:none;z-index:2}
.hm-split-pure::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#E8B84F;pointer-events:none;z-index:2}
.hm-sp-top{padding:14px 16px;border-bottom:1px solid rgba(214,218,223,.12);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px}
.hm-sp-tag{margin:0;font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#F08078}
.hm-split-pure .hm-sp-tag{color:#E8B84F}
html.ds-obsidian body .hm-sp-top h3{margin:0!important;font:700 22px/1.08 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-split-canvas,.hm-split-real{display:block;width:100%;aspect-ratio:2048/1226;height:auto;object-fit:cover;background:#0C1B33}
.hm-sp-toggle{min-height:28px;padding:0 10px;border:1px solid rgba(232,184,79,.48);border-radius:4px;background:rgba(232,184,79,.12);color:#F3EDE2;font:600 10px/1 var(--c-fig);letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.hm-sp-toggle:hover{background:#E8B84F;color:#07111F;border-color:#E8B84F}
.hm-sp-rows{list-style:none;margin:0;padding:0;border-top:1px solid rgba(214,218,223,.12);display:grid}
.hm-sp-rows li{padding:11px 16px;border-bottom:1px solid rgba(214,218,223,.08);font:400 13.8px/1.48 var(--c-ui);color:#CBD5E1;max-width:none!important}
.hm-sp-rows li:last-child{border-bottom:0}
.hm-sp-rows b{color:#F3EDE2;font-weight:600;margin-right:6px}
.hm-sp-rows .sp-idx{font:600 11px/1 var(--c-fig);color:#E8B84F;margin-right:8px}
.hm-sp-foot{margin-top:auto;padding:14px 16px;border-top:1px solid rgba(214,218,223,.12);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 14px}
.hm-sp-note{font:400 12.5px/1.4 var(--c-fig);color:#CBD5E1}
.hm-sp-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px}

/* BAND 5: Three Ways Onto the Desk (Obsidian Tiers) */
.hm-tiers{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.16fr) minmax(0,.98fr);gap:18px;align-items:stretch}
.hm-tier{position:relative;overflow:hidden;padding:24px 24px 22px;display:flex;flex-direction:column;gap:12px;min-width:0;border-radius:12px}
.hm-tier-free{background:transparent;border:0;border-top:1px solid rgba(214,218,223,.16);border-radius:0;padding:24px 16px 22px 0;overflow:visible}
.hm-tier-main{background:linear-gradient(170deg,#122645 0%,#0A182D 100%);border:1px solid rgba(232,184,79,.52);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 22px 48px -20px rgba(0,0,0,.78)}
.hm-tier-main::before,.hm-tier-exec::before,.hm-remora-card::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#E8B84F;pointer-events:none;z-index:2}
.hm-tier-exec{background:#091628;border:1px solid rgba(214,218,223,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 18px 36px -20px rgba(0,0,0,.68)}
.hm-tier-tag{order:-1;margin:0;font:600 11px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#9CB4D4}
.hm-tier-main .hm-tier-tag,.hm-tier-exec .hm-tier-tag{color:#E8B84F}
html.ds-obsidian body .hm-tier h3{margin:0!important;font:700 26px/1.04 var(--ds-cond)!important;letter-spacing:-.01em!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-tp{margin:0;padding-bottom:12px;border-bottom:1px solid rgba(214,218,223,.14);font:400 14px/1.4 var(--c-ui);color:#CBD5E1}
.hm-tp b{display:inline-block;margin-right:6px;font:700 40px/1 var(--ds-cond);color:#F3EDE2;font-variant-numeric:tabular-nums}
.hm-tier-main .hm-tp b,.hm-tier-exec .hm-tp b{color:#E8B84F}
.hm-found{margin:0;padding:8px 0 8px 12px;border-left:2.5px solid #E8B84F;font:400 13.5px/1.48 var(--c-ui);color:#CBD5E1;max-width:none!important}
.hm-found b{font-weight:600;color:#F3EDE2}
.hm-list{margin:0;padding-left:1.1em;display:grid;gap:7px;font:400 14.5px/1.5 var(--c-ui);color:#CBD5E1}
.hm-list li{max-width:none!important}
.hm-list b{color:#F3EDE2;font-weight:600}
.hm-ql{margin:4px 0 0;padding-top:10px;border-top:1px solid rgba(214,218,223,.14);display:grid;gap:6px}
.hm-ql label{font:600 12px/1.3 var(--c-fig);letter-spacing:.03em;color:#E8B84F;text-transform:uppercase}
.hm-ql input{width:100%;min-height:42px;padding:0 12px;border-radius:6px;border:1px solid rgba(214,218,223,.26);background:#071222;color:#F3EDE2;font:500 14px/1.2 var(--c-fig)}
.hm-ql input::placeholder{color:#9CB4D4}
.hm-ql input:focus{outline:none;border-color:#E8B84F;background:#0B1A2F}
.hm-ql-msg{margin:0;font:500 12.5px/1.4 var(--c-ui);color:#F4CA68;max-width:none!important}
.hm-tc{margin-top:auto;padding-top:8px;display:grid;gap:8px}
.hm-tc .hs-btn{width:100%;justify-content:center;min-height:46px!important}
.hm-tier-links{margin:0;font:500 13px/1.45 var(--c-ui);color:#CBD5E1;text-align:center;max-width:none!important}
.hm-annual{margin:8px 0 0;padding:10px 12px;border-radius:8px;background:rgba(232,184,79,.08);border:1px solid rgba(232,184,79,.32);font:400 13px/1.48 var(--c-ui);color:#CBD5E1;max-width:none!important}
.hm-annual b{color:#E8B84F;font-weight:600}
.hm-annual a{color:#F3EDE2;font-weight:600;text-decoration:underline;text-underline-offset:3px}

/* BAND 6: Full-Bleed Dark Obsidian Architectural Founder Section + Verbatim Voices */
.hm-founder-sec{
  margin-top:clamp(64px,7.5vw,108px);
  padding:clamp(56px,6.5vw,88px) 0;
  background:
    radial-gradient(640px 420px at 18% 36%,rgba(204,163,113,.11),transparent 68%),
    linear-gradient(180deg,#091628 0%,#0B1A2F 54%,#07111F 100%);
  border-top:1px solid rgba(204,163,113,.26);
  border-bottom:1px solid rgba(204,163,113,.26);
  scroll-margin-top:96px;
}
.hm-founder-grid{display:grid;grid-template-columns:minmax(0,4.6fr) minmax(0,7.4fr);gap:clamp(28px,4vw,56px);align-items:center}
.hm-founder-frame{
  margin:0;border-radius:12px;overflow:hidden;
  background:#11233C;
  border:1px solid rgba(204,163,113,.26);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 28px 60px -22px rgba(0,0,0,.84);
}
.hm-founder-frame picture,.hm-founder-frame img{display:block;width:100%;aspect-ratio:4/5;height:auto;object-fit:cover;object-position:center top}
.hm-founder-cap{
  padding:13px 16px;
  background:#0B1A2F;
  border-top:1px solid rgba(204,163,113,.22);
  font:600 10.5px/1.48 var(--c-fig);letter-spacing:.065em;text-transform:uppercase;color:#E8B84F;
}
.hm-founder-copy{display:flex;flex-direction:column;gap:16px;min-width:0}
html.ds-obsidian body .hm-founder-h2{
  margin:0!important;font:700 clamp(2.15rem,3.9vw,3.35rem)/.94 var(--ds-cond)!important;
  letter-spacing:-.022em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance;max-width:none!important;
}
.hm-founder-h2 span{color:#E8B84F}
.hm-founder-copy p{margin:0;font:400 16px/1.62 var(--c-ui);color:#CBD5E1;max-width:44rem!important}
.hm-founder-copy p b,.hm-founder-copy p strong{color:#F3EDE2;font-weight:600}
.hm-founder-stats{
  list-style:none;margin:4px 0 0;padding:16px 0 0;
  border-top:1px solid rgba(204,163,113,.22);
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;
}
.hm-founder-stats li{display:grid;gap:3px;padding-right:12px;border-right:1px solid rgba(214,218,223,.12);max-width:none!important}
.hm-founder-stats li:last-child{border-right:0;padding-right:0}
.hm-founder-stats b{font:700 18px/1.15 var(--ds-cond);letter-spacing:.02em;text-transform:uppercase;color:#F3EDE2}
.hm-founder-stats span{font:500 11px/1.35 var(--c-fig);letter-spacing:.04em;text-transform:uppercase;color:#9CB4D4}
.hm-pull{margin:4px 0 0;padding:10px 0 10px 16px;border-left:2.5px solid #E8B84F}
.hm-pull p{margin:0;font:500 16px/1.45 var(--c-ui);color:#F3EDE2}
.hm-pull footer{margin-top:6px;font:400 12.5px/1.4 var(--c-fig);color:#CBD5E1}
.hm-founder-acts{margin-top:6px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px}
.hm-founder-acts .hs-btn{min-height:46px!important;padding:0 22px!important}
.hm-founder-voices{margin-top:clamp(36px,4.5vw,56px);padding-top:clamp(28px,3.5vw,40px);border-top:1px solid rgba(214,218,223,.12)}

/* BAND 7: Closed Public Archive Strip + Direct Answers FAQ */
.hm-acc-band{border-top:1px solid rgba(214,218,223,.14);border-bottom:1px solid rgba(214,218,223,.14);padding:28px 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 32px;align-items:center}
.hm-acc-cells{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.hm-acc-cells li{padding-right:14px;border-right:1px solid rgba(214,218,223,.12);font:600 15px/1.35 var(--c-ui);color:#F3EDE2;max-width:none!important}
.hm-acc-cells li:last-child{border-right:0}
.hm-acc-cells .hm-asof{display:block;margin-top:4px;font:400 12px/1.35 var(--c-fig);color:#9CB4D4}
.hm-acc-acts{display:flex;flex-direction:column;gap:8px;min-width:210px}
.hm-acc-acts .hs-btn{width:100%;justify-content:center}
.hm-faq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;align-items:start}
.hm-faq-grid details{border-top:1px solid rgba(214,218,223,.14);padding:0}
.hm-faq-grid details:nth-last-child(-n+2){border-bottom:1px solid rgba(214,218,223,.14)}
.hm-faq-grid summary{cursor:pointer;list-style:none;position:relative;padding:18px 28px 18px 0;font:600 15.5px/1.38 var(--c-ui);color:#F3EDE2}
.hm-faq-grid summary::-webkit-details-marker{display:none}
.hm-faq-grid summary::before,.hm-faq-grid summary::after{content:"";position:absolute;right:2px;top:50%;width:12px;height:1.5px;background:#E8B84F;transition:transform .15s ease}
.hm-faq-grid summary::after{transform:rotate(90deg)}
.hm-faq-grid details[open] summary::after{transform:rotate(0)}
.hm-faq-grid details p{margin:0;padding:0 8px 18px 0;font:400 14.8px/1.55 var(--c-ui);color:#CBD5E1;max-width:none!important}

/* BAND 8: Squarespace-Clean 5-Card Gallery Constellation CTA Theater (Zero Crypto HUD Pills) */
.kx-const{
  position:relative;margin-top:clamp(64px,7.5vw,108px);
  padding:clamp(92px,10vw,144px) 0;
  background:
    radial-gradient(620px 380px at 50% 50%,rgba(232,184,79,.15),rgba(11,26,47,.30) 48%,transparent 76%),
    radial-gradient(900px 540px at 50% 100%,rgba(141,176,245,.07),transparent 72%),
    #040A13;
  border-top:1px solid rgba(232,184,79,.24);
  overflow:hidden;
  perspective:1200px;
}
.kx-const::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(214,218,223,.032) 1px,transparent 1px),linear-gradient(90deg,rgba(214,218,223,.032) 1px,transparent 1px);
  background-size:56px 56px;
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 28%,transparent 80%);
  mask-image:radial-gradient(circle at 50% 50%,#000 28%,transparent 80%);
}
.kx-const-in{position:relative;max-width:78rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,40px);min-height:610px;display:flex;align-items:center;justify-content:center}
.kx-const-core{position:relative;z-index:3;text-align:center;max-width:38rem;display:flex;flex-direction:column;align-items:center;gap:14px}
html.ds-obsidian body .kx-const-core h2{
  margin:0!important;font:700 clamp(2.5rem,5.2vw,4.35rem)/.91 var(--ds-cond)!important;
  letter-spacing:-.026em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance;
}
.kx-const-core h2 span{display:block;color:#E8B84F}
.kx-const-sub{margin:0;font:400 16.5px/1.55 var(--c-ui);color:#CBD5E1;max-width:31rem!important}
.kx-const-acts{margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 14px}
.kx-const-acts .hs-btn{min-height:48px!important;padding:0 24px!important}

.kx-gallery-ring{position:absolute;inset:0;pointer-events:none;transform-style:preserve-3d;z-index:2}
.kx-gal{
  position:absolute;pointer-events:auto;
  padding:8px;border:0;border-radius:10px;
  background:rgba(11,24,44,.90);
  box-shadow:inset 0 0 0 1px rgba(214,218,223,.18),inset 0 1px 0 rgba(255,255,255,.14),0 24px 48px -18px rgba(0,0,0,.86);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  display:grid;gap:6px;will-change:transform;
}
.kx-gal-gold{box-shadow:inset 0 0 0 1px rgba(232,184,79,.46),inset 0 1px 0 rgba(255,246,220,.22),0 24px 48px -18px rgba(0,0,0,.86)}
.kx-gal img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:6px}
.kx-gal-photo img{aspect-ratio:16/9}
.kx-gal-meta{padding:2px 4px 2px;display:grid;gap:2px}
.kx-gal-k{font:600 9.5px/1.2 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
.kx-gal-v{font:600 12.5px/1.25 var(--c-ui);color:#F3EDE2}
.kx-gal-mini-list{list-style:none;margin:0;padding:4px 6px;border-radius:6px;background:#091628;display:grid;gap:4px}
.kx-gal-mini-list li{display:flex;align-items:center;justify-content:space-between;gap:8px;font:500 11px/1.25 var(--c-ui);color:#F3EDE2}
.kx-gal-mini-l{display:inline-flex;align-items:center;gap:6px}
.kx-gal-mini-dot{width:6px;height:6px;border-radius:50%;flex:none}
.kx-gal-mini-tag{font:600 9px/1 var(--c-fig);color:#E8B84F;text-transform:uppercase}
/* 5 clean outer gallery coordinates (wide negative-space separation on 1280px+ desktop) */
.kx-g1{top:2%;left:1%;width:214px}
.kx-g2{top:3%;right:1%;width:210px}
.kx-g3{bottom:22%;left:0%;width:222px}
.kx-g4{bottom:10%;right:1%;width:224px}
.kx-g5{bottom:0%;left:21%;width:218px;padding:12px 14px}

@media (max-width:1180px){
  .kx-deck{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1019px){
  .kx-const{padding:clamp(56px,8vw,84px) 0}
  .kx-const-in{min-height:0;flex-direction:column;gap:28px}
  .kx-gallery-ring{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;pointer-events:auto}
  .kx-gal{position:static;width:auto!important}
  .kx-g5{grid-column:1/-1}
}
@media (max-width:980px){
  .kx-hero .hm-in{display:flex!important;flex-direction:column!important;align-items:stretch!important}
  .arch-head,.kx-asm-grid,.hm-tiers,.hm-split,.hm-founder-grid,.hm-faq-grid,.hm-acc-band{grid-template-columns:minmax(0,1fr)}
  .kx-asm-sticky{position:static}
  .kx-asm-step{min-height:0;padding:16px 18px}
  .hm-proof-strip{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-pcol{padding:16px!important;border-right:0;border-bottom:1px solid rgba(214,218,223,.12)}
  .hm-pcol:nth-last-child(-n+2){border-bottom:0}
  .hm-acc-cells{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-acc-cells li{border-right:0;padding-right:0}
  .hm-acc-acts{min-width:0;flex-direction:row;flex-wrap:wrap}
}
@media (max-width:600px){
  .kx-hero .hm-acts .hs-btn{width:100%;justify-content:center}
  .kx-deck,.kx-gallery-ring{grid-template-columns:minmax(0,1fr)}
  .hm-acc-cells{grid-template-columns:minmax(0,1fr)}
  .hm-founder-stats{grid-template-columns:minmax(0,1fr);gap:12px}
  .hm-founder-stats li{border-right:0;padding-right:0;padding-bottom:10px;border-bottom:1px solid rgba(214,218,223,.12)}
  .hm-founder-stats li:last-child{border-bottom:0;padding-bottom:0}
  .hm-founder-acts .hs-btn{width:100%;justify-content:center}
  .kx-const-acts .hs-btn{width:100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){
  .kx-inst,.kx-asm-frame,.kx-gal,.kx-bento-on{transition:none!important;transform:none!important}
}
`;

const MAIN = `<main id="main" class="hm hm10 hm11" tabindex="-1">

<div class="ds-cohort-bar" role="region" aria-label="Founding cohort rate lock">
  <div class="ds-cohort-in">
    <span class="ds-cohort-dot" aria-hidden="true"></span>
    <span><b>FOUNDING COHORT</b> · \u20ac0 FOR 7 DAYS · LOCKS \u20ac99/MO FOUNDING RATE (\u20ac3.30/DAY, FIRST 15 DESKS) BEFORE THE \u20ac149/MO STEP</span>
  </div>
</div>

<section class="hm-hero kx-hero" aria-labelledby="hm-h1">
  <div class="hm-in">
    <div class="hm-copy">
      <p class="hm-fromx"><img src="mark.jpg" width="24" height="24" alt="" decoding="async">From @TheSimplifier7 on X</p>
      <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span><span>LONDON METALS DESK · <span class="nw">2003 TO 2013</span></span></p>
      <h1 class="hm-h1" id="hm-h1">Your chart. <span class="hm-gold">The desk&rsquo;s read.</span></h1>
      <p class="hm-say">Institutional market plumbing for Gold, Indices, and Bitcoin: we read who funds the fill and execute strictly on confirmed candle closes.</p>
      <p class="hm-acts">${BTN("hero")}<button type="button" class="hs-btn hs-ghost hm-watch-btn" id="hm-watch-open"><svg viewBox="0 0 10 12" width="10" height="12" aria-hidden="true"><path d="M1.5 1.2L9 6 1.5 10.8V1.2z" fill="currentColor"/></svg>Watch 90s Desk Read</button></p>
      <p class="hm-micro-line"><span class="nw">\u20ac0 today</span> · <span class="nw">~45s provisioning</span> · <span class="nw">\u20ac99/mo Founding (first 15 desks)</span></p>
    </div>

    <div class="kx-stage-wrap">
      <div class="tv-stage hm-term" data-tv-stage data-tv-default="31" data-chart-showcase aria-label="Interactive real TradingView Supercharts TVC:GOLD 10m capture with independent indicator eye toggles">
        <div class="tv-bar">
          <span class="tv-bar-id"><span class="tv-bar-dot" aria-hidden="true"></span>REAL TRADINGVIEW · TVC:GOLD · 10M</span>
          <div class="tv-presets" role="group" aria-label="Indicator presets">
            <button type="button" class="tv-preset" data-tv-preset="0" aria-pressed="false">Bare Candles</button>
            <button type="button" class="tv-preset" data-tv-preset="1" aria-pressed="false">Free Furnace Only</button>
            <button type="button" class="tv-preset" data-tv-preset="30" aria-pressed="false">Full 4-Tool Suite</button>
            <button type="button" class="tv-preset" data-tv-preset="31" aria-pressed="true">All 5</button>
          </div>
        </div>
        <div class="tv-glass">
          <img class="tv-plate-img is-front" data-tv-img-a data-real-tv-img="hero" src="assets/tv-real/stack-11111.webp?v=d050" width="2048" height="1226" fetchpriority="high" decoding="async" alt="Real TradingView Supercharts capture of TVC:GOLD 10m from Dec 16 to Dec 24 with The Fan, The Hinge, The Gate, The Ratchet, and free open-source The Furnace">
          <img class="tv-plate-img" data-tv-img-b src="assets/tv-real/stack-00000.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
          <div class="tv-legend" role="group" aria-label="Toggle real Pine v6 indicators on TradingView chart">
            <div class="tv-leg-head"><span>GOLD · 10 · TVC</span><span class="tv-leg-cnt" data-tv-count>5/5 ON</span></div>
            ${TV_LEGEND_ITEMS.map(it => `<button type="button" class="tv-leg-row" data-tv-row data-tv-bit="${it.bit}" aria-pressed="true" aria-label="Toggle ${esc(it.name)} on chart"><span class="tv-leg-l"><i class="tv-leg-sw" style="background:${it.color}" aria-hidden="true"></i><span class="tv-leg-name">${esc(it.name)}</span>${it.free ? `<span class="tv-leg-free">Free</span>` : ""}</span>${EYE_SVG}</button>`).join("\n            ")}
          </div>
        </div>
        <div class="tv-foot">
          <p class="tv-foot-copy"><b data-tv-status-tag>All 5 Real Scripts Active</b><span data-tv-status-text>Full 4-tool Desk Suite stacked cleanly over free open-source Furnace stop pools with zero words on the glass.</span></p>
          <a class="ds-stack-cta" href="start.html">Start 7-day trial</a>
        </div>
        <div class="tv-keys">
          <span>Click any eye icon · 32 real Supercharts states · Keys 0 to 5</span>
          <span>Dec 16 to Dec 24 · Locked Scale 3,550 to 3,742</span>
        </div>
      </div>
    </div>
  </div>

  <div class="hm-in">
    <div class="hm-proof-strip" role="region" aria-label="Empirical desk proof">
      <div class="hm-pcol">
        <p class="hm-pcell-k">01 · London Metals Desk</p>
        <p class="hm-pcell-v">10 yrs desk · 20+ yrs metals</p>
        <p class="hm-pcell-s">Institutional precious metals book</p>
      </div>
      <div class="hm-pcol">
        <p class="hm-pcell-k">02 · Open-Source Proof</p>
        <p class="hm-pcell-v"><a href="tools.html" data-tv="home-bento-tools">${FREE.length} free scripts · 1,440+ boosts</a></p>
        <p class="hm-pcell-s">The Assay (${ASSAY.n}) &amp; The Furnace (${FURNACE.boosts})</p>
      </div>
      <div class="hm-pcol">
        <p class="hm-pcell-k">03 · Execution Dojo</p>
        <p class="hm-pcell-v"><a href="dojo.html" data-x="home-bento-dojo">116 calibrated bar-close drills</a></p>
        <p class="hm-pcell-s">+ 5 free Playbook replay setups</p>
      </div>
      <div class="hm-pcol">
        <p class="hm-pcell-k">04 · Graded Record</p>
        <p class="hm-pcell-v"><a href="misses.html" data-x="home-bento-misses">Every miss kept online</a></p>
        <p class="hm-pcell-s">${RT.held} held · ${RT.wrong} wrong · 0 deleted</p>
      </div>
    </div>
  </div>
</section>

<section class="kx-asm" id="assembly" data-assembly-section aria-labelledby="asm-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Scroll-Choreographed Real TradingView Assembly</p>
        <h2 class="arch-h2" id="asm-h">Five Real Pine v6 Layers Locking Onto Gold</h2>
      </div>
      <p class="arch-sub">Scroll or click any chapter to watch the actual TradingView indicator pixels glide onto bare TVC:GOLD 10m candles.</p>
    </div>

    <div class="kx-asm-grid">
      <div class="kx-asm-steps" role="list" aria-label="Five cumulative real TradingView layers">
        ${ASSEMBLY_STEPS.map((st, idx) => `<button type="button" class="kx-asm-step" data-asm-step="${idx}" data-active="${idx === 0 ? "true" : "false"}" data-locked="${idx === 0 ? "true" : "false"}">
          <span class="kx-asm-step-k">${st.num} · ${esc(st.tag)}</span>
          <span class="kx-asm-step-h">${esc(st.name)}</span>
          <p class="kx-asm-step-p">${esc(st.body)}</p>
        </button>`).join("\n        ")}
      </div>

      <div class="kx-asm-col-r">
        <div class="kx-asm-sticky">
          <div class="kx-asm-frame" data-assembly-stage>
            <div class="kx-asm-bar">
              <span class="kx-asm-readout" data-asm-readout>01 · THE FAN LOCKED · REAL 3,691.5 4H BULLION SPINE</span>
              <span class="kx-asm-hint">Scroll or click chapters</span>
            </div>
            <div class="kx-asm-prog-track" aria-hidden="true"><div class="kx-asm-prog-fill" data-asm-progress></div></div>
            <div class="kx-asm-stage">
              <img class="kx-asm-img kx-asm-base" data-real-tv-img="asm-base" src="assets/tv-real/stack-00000.webp?v=d050" width="2048" height="1226" decoding="async" alt="Real bare TradingView TVC:GOLD 10m candlestick base plate">
              <img class="kx-asm-img" data-asm-layer="fan" src="assets/tv-real/delta-fan.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
              <img class="kx-asm-img" data-asm-layer="hinge" src="assets/tv-real/delta-hinge.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
              <img class="kx-asm-img" data-asm-layer="gate" src="assets/tv-real/delta-gate.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
              <img class="kx-asm-img" data-asm-layer="ratchet" src="assets/tv-real/delta-ratchet.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
              <img class="kx-asm-img" data-asm-layer="furnace" src="assets/tv-real/delta-furnace.webp?v=d050" width="2048" height="1226" decoding="async" alt="" aria-hidden="true">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="arch-sec" id="instruments" aria-labelledby="inst-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Four Real Bar-Close Instruments</p>
        <h2 class="arch-h2" id="inst-h">One Structural Job Per Instrument</h2>
      </div>
      <p class="arch-sub">Zoomed real TradingView crops for every engine. Click the eye button on any card to compare active geometry against bare candles.</p>
    </div>

    <div class="kx-deck" data-inst-deck>
      ${INST_CARDS.map(ic => `<article class="kx-inst kx-inst-${ic.tool}" data-tilt-card data-bento-active="true">
        <div class="kx-bento-media">
          <img class="kx-bento-img" src="assets/tv-real/bento-${ic.tool}-off.webp?v=d050" width="880" height="520" decoding="async" alt="Bare TradingView TVC:GOLD 10m candles without ${esc(ic.name)}">
          <img class="kx-bento-img kx-bento-on" src="assets/tv-real/bento-${ic.tool}-on.webp?v=d050" width="880" height="520" decoding="async" alt="Real TradingView TVC:GOLD 10m capture showing ${esc(ic.name)} active">
          <button type="button" class="kx-bento-btn" data-bento-toggle aria-pressed="true"><span>Active · Hide</span></button>
        </div>
        <div class="kx-inst-body">
          <p class="kx-inst-k">${ic.idx} · ${esc(ic.clock)}</p>
          <h3>${esc(ic.name)}</h3>
          <p class="kx-inst-p">${esc(ic.body)}</p>
          <p class="kx-inst-spec">${esc(ic.spec)}</p>
        </div>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="arch-sec" id="set" aria-labelledby="set-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Optical Comparison · Retail Slop vs Real TradingView Glass</p>
        <h2 class="arch-h2" id="set-h">Retail Clutter vs. Clean Bar-Close Glass</h2>
      </div>
      <p class="arch-sub">Built and tested on gold, confirmed strictly on bar close. Default settings run on any liquid symbol.</p>
    </div>

    <div class="hm-split" data-chart-showcase>
      <div class="hm-split-pane hm-split-retail">
        <div class="hm-sp-top">
          <div>
            <p class="hm-sp-tag">Eliminated · Typical Retail Stack</p>
            <h3>Oscillator Soup &amp; Mid-Bar Whipsaw</h3>
          </div>
          <span class="hm-sp-note">Cluttered retail layout</span>
        </div>
        <canvas id="hm-split-retail" class="hm-split-canvas" data-chart-role="split-retail" data-bars="110" aria-label="Cluttered retail chart with tangled moving averages, overlapping rectangles, mid-bar markers, and cramped oscillators"></canvas>
        <ul class="hm-sp-rows">
          <li><b>Mid-candle arrows</b> trap dip-buys inside the multi-day slide below 3,691.5.</li>
          <li><b>Floating tables &amp; zones</b> bury resting stop structure at 3,719 and 3,567.6.</li>
          <li><b>Lagging oscillators</b> fight each other in mid-range chop.</li>
          <li><b>Zero mechanical invalidation</b> leaves stops guessed after entry.</li>
        </ul>
        <div class="hm-sp-foot">
          <span class="hm-sp-note">5+ conflicting layers · zero bar-close rule</span>
        </div>
      </div>

      <div class="hm-split-pane hm-split-pure ds-navy">
        <div class="hm-sp-top">
          <div>
            <p class="hm-sp-tag">Real TradingView Capture · TVC:GOLD 10m</p>
            <h3>Four Orthogonal Clocks. Zero Chart Text.</h3>
          </div>
          <button type="button" class="hm-sp-toggle" data-split-toggle aria-pressed="true">Show Bare Candles</button>
        </div>
        <img id="hm-split-pure-img" class="hm-split-real" data-real-tv-img="split-pure" src="assets/tv-real/stack-11111.webp?v=d050" width="2048" height="1226" decoding="async" alt="Real TradingView Supercharts capture of the 4-tool Desk Suite over free open-source Furnace stop pools on TVC:GOLD 10m">
        <ul class="hm-sp-rows">
          ${SET.map((x, idx) => `<li><span class="sp-idx">0${idx + 1}</span><b>${esc(x.name)}</b>${esc(x.win)}</li>`).join("\n          ")}
        </ul>
        <div class="hm-sp-foot">
          <span class="hm-sp-note">Pair with free <a href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="home-furnace-tv">The Furnace</a> and <a href="${H.aff(CRUCIBLE.url)}" ${H.OUT} data-tv="home-crucible-tv">The Crucible</a> underneath.</span>
          <div class="hm-sp-acts">
            ${BTN("set")}
            <a class="hs-btn hs-ghost" href="playbook.html" data-x="home-playbook">1-Page Playbook</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="arch-sec" id="pricing" aria-labelledby="pricing-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Commercial Architecture</p>
        <h2 class="arch-h2" id="pricing-h">Three Ways Onto the Desk</h2>
      </div>
      <p class="arch-sub">Inspect the open-source Pine v6 math free, run the standalone 4-tool Desk Suite, or apply for private 1:1 instruction.</p>
    </div>

    <div class="hm-tiers">
      <article class="hm-tier hm-tier-free">
        <h3>Free Tools &amp; Research</h3>
        <p class="hm-tier-tag">Lane 00 · Open Source</p>
        <p class="hm-tp"><b>\u20ac0</b> no card · Pine v6</p>
        <ul class="hm-list">
          <li><b>Eleven open-source TradingView scripts,</b> <a href="${H.aff(CRUCIBLE.url)}" ${H.OUT} data-tv="home-tier-crucible-tv"><i>The Crucible</i></a> and <a href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="home-tier-furnace-tv"><i>The Furnace</i></a> the latest.</li>
          <li><b>5-Setup Interactive Playbook</b> plus The Caliper position sizer in your browser.</li>
          <li><b>Free Sunday Substack Article</b> on COMEX and LBMA clearing plumbing.</li>
        </ul>
        <div class="hm-tc">
          <a class="hs-btn hs-ghost" href="tools.html" data-tv="home-tier-tools">Explore ${FREE.length} free tools</a>
          <p class="hm-tier-links"><a href="playbook.html" data-x="home-tier-free-pb">5-Setup Playbook</a> · <a href="caliper.html" data-x="home-tier-caliper">The Caliper</a></p>
        </div>
      </article>

      <article class="hm-tier hm-tier-main">
        <h3>The Desk Suite</h3>
        <p class="hm-tier-tag">Lane 01 · Founding Monthly &amp; Annual</p>
        <p class="hm-tp"><b>\u20ac99</b> / mo VAT included · <b>\u20ac0</b> for 7 days</p>${H.FOUNDING.open ? `
        <p class="hm-found">${H.foundingHtml()}</p>` : ""}
        <ul class="hm-list">
          <li><b>Four invite-only TradingView tools</b> (The Fan, The Hinge, The Gate, The Ratchet) with default settings for 10m, 15m, 30m, and 1H Gold, Silver, US Indices, Bitcoin, and FX.</li>
          <li><b>Execution Dojo (66 calibrated bar-close drills):</b> 10 Phase 0 Trial Flight Deck drills on Day 1 + 56 Phases 1 to 6 Full Mastery drills, plus the 5-Setup Playbook Simulator.</li>
          <li><b>Automated 24/7 activation</b> under Invite-Only Scripts within 60 seconds of checkout.</li>
        </ul>
        <div class="hm-ql" data-quick-launch>
          <label for="hm-tvu">TradingView username (optional quick launch)</label>
          <input id="hm-tvu" type="text" name="tvu_quick" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="e.g. TheSimplifier7">
          <p id="hm-tvu-msg" class="hm-ql-msg" role="alert" hidden></p>
        </div>
        <div class="hm-tc">
          ${BTN("tier")}
          <p class="hm-tier-links">Cancel before day 8 and pay \u20ac0 · <a class="nw" href="dojo.html">Execution Dojo</a> · <a class="nw" href="playbook.html">Playbook</a></p>
        </div>
        <p class="hm-annual"><b>Founding Annual (${esc(H.ANNUAL.price)}):</b> ${esc(H.ANNUAL.note)} ${H.ANNUAL.live && H.ANNUAL.url ? `<a href="${H.ANNUAL.url}" data-tv="home-tier-annual" data-annual-checkout="1">${esc(H.ANNUAL.cta)}</a>` : `<a href="${H.ANNUAL.mailto}" data-x="home-tier-annual-req">Request annual link</a>`}</p>
      </article>

      <article class="hm-tier hm-tier-exec ds-navy">
        <h3>1:1 Desk Mentorship</h3>
        <p class="hm-tier-tag">Lane 02 · Q1 Intake · 4 Seats / Year</p>
        <p class="hm-tp"><b>\u20ac6,000</b> + VAT</p>
        <ul class="hm-list">
          <li><b>24 private 60-minute sessions</b> over 12 weeks (\u20ac250/session + VAT) with your written desk protocol.</li>
          <li><b>116-Drill Senior Execution Dojo Vault:</b> unlocks Phases 7 to 10 (50-drill Senior Discrimination Gauntlet).</li>
          <li><b>Full Desk Suite included</b> during mentorship. Q1 intake by written application only.</li>
        </ul>
        <div class="hm-tc">
          <a class="hs-btn hs-ghost" href="mentorship.html" data-tv="home-tier-mentorship">Apply for 1:1 mentorship</a>
          <p class="hm-tier-links">Written terms before payment · <a href="mailto:hello@thesimplifier7.com" data-x="home-tier-mail">hello@thesimplifier7.com</a></p>
        </div>
      </article>
    </div>

    <div class="ds-cmp" aria-labelledby="cmp-h">
      <div class="ds-cmp-top">
        <h3 class="ds-cmp-h" id="cmp-h">Map (Free) vs. Governance (Paid Desk Suite)</h3>
        <p class="ds-cmp-anchor">Seat economics: \u20ac99/mo is under $1.00/oz on 1 COMEX GC contract</p>
      </div>
      <div class="ds-cmp-grid">
        <div class="ds-cmp-col">
          <p class="ds-cmp-k">Free Open-Source Map · \u20ac0</p>
          <h3>The Furnace Alone</h3>
          <ul class="ds-cmp-list">
            <li><b>Resting stop pools</b> mapped free in open-source Pine v6 on TradingView.</li>
            <li><b>Shows where liquidity sits</b> above highs and below lows before sweeps occur.</li>
            <li><b>Manual governance:</b> directional permission and trailing exits remain unmapped.</li>
          </ul>
        </div>
        <div class="ds-cmp-col ds-cmp-col-paid">
          <p class="ds-cmp-k">Paid Execution Governance · \u20ac0 Trial then \u20ac99/mo</p>
          <h3>The 4-Tool Desk Suite</h3>
          <ul class="ds-cmp-list">
            <li><b>Full bar-close governance</b> across bias, 5-clock permission, swing fortresses, and trailing exits.</li>
            <li><b>Stops premature dip-buys</b> across the slide below 3,691.5 down into the 3,567.6 floor.</li>
            <li><b>Institutional cost floor:</b> less than $1.00/oz per month on one 100 oz COMEX GC contract.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="hm-founder-sec" id="remora" aria-labelledby="remora-h">
  <div class="hm-in">
    <div class="hm-founder-grid">
      <figure class="hm-founder-frame">
        <picture>
          <source srcset="assets/founder-andalusia-4x5.webp" type="image/webp">
          <img src="assets/founder-andalusia-4x5.jpg" width="960" height="1200" decoding="async" alt="Bradley van Eden seated on a glass-balustrade terrace in Andalusia with whitewashed coastal villas, palm trees, and the Mediterranean sea behind him.">
        </picture>
        <figcaption class="hm-founder-cap">BRADLEY VAN EDEN · ANDALUSIA, SPAIN · LONDON METALS DERIVATIVES (2003 TO 2013)</figcaption>
      </figure>

      <div class="hm-founder-copy">
        <p class="arch-k">From the Desk</p>
        <h2 class="hm-founder-h2" id="remora-h">Built for My Own <span>Gold Book First.</span></h2>
        <p>Most retail indicators quietly erase their dead, deleting broken support boxes the instant they fail so twenty days of hindsight look prophetic. That polite fiction lures traders into chasing mid-candle noise right where wholesale desks need exit liquidity. Ten years on a London metals desk taught me how the clearing machine actually breathes: large liquidity teams step back, wait at known physical addresses for impatient orders to fund their fills, and act on confirmed closes.</p>
        <ul class="hm-founder-stats">
          <li><b>2003 to 2013</b><span>London Metals Desk</span></li>
          <li><b>10M to 1H Close</b><span>Live Multi-Market Execution</span></li>
          <li><b>116 Dojo Drills</b><span>Progressive Bar-Close Lab</span></li>
        </ul>
        <blockquote class="hm-pull">
          <p>&ldquo;${esc(KUNKAFA.quote)}&rdquo;</p>
          <footer><a href="${KUNKAFA.url}" rel="noopener" data-x="home-remora-kunkafa">${KUNKAFA.outlet}</a> · ${KUNKAFA.date}</footer>
        </blockquote>
        <div class="hm-founder-acts">
          <a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="home-founder-trial">${H.BUY}</a>
          <a class="hs-btn hs-ghost" href="mentorship.html" data-x="home-founder-mentorship">1:1 Desk Mentorship (4 seats/yr)</a>
        </div>
      </div>
    </div>

    <div class="hm-founder-voices">
      ${H.voices("home")}
    </div>
  </div>
</section>

<section class="hm-strip hm-proof" id="how" aria-label="Historical graded archive">
  <div class="hm-in">
    <div class="hm-acc-band">
      <div>
        <p class="arch-k">Closed Public Archive (${RSPAN})</p>
        <ul class="hm-acc-cells">
          <li><a href="record.html" data-x="home-proof-record">${RN} levels archived</a><span class="hm-asof">${RSPAN}</span></li>
          <li>${RT.held} held · ${RT.wrong} wrong<span class="hm-asof">${RT.never_reached} untested · 0 deleted</span></li>
          <li><a href="misses.html" data-x="home-proof-misses">Every miss online</a><span class="hm-asof">${RT.wrong} wrong rows kept</span></li>
          <li><a href="${H.aff(ASSAY.url)}" ${H.OUT} data-tv="home-proof-assay">${ASSAY.n} boosts · The Assay</a><span class="hm-asof">${ASSAY.date}</span></li>
        </ul>
      </div>
      <div class="hm-acc-acts">
        ${BTN("how")}
        <a class="hs-btn hs-ghost" href="caliper.html" data-x="home-caliper">Position Caliper</a>
      </div>
    </div>
  </div>
</section>

<section class="arch-sec" id="faq" aria-labelledby="faq-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Direct Answers</p>
        <h2 class="arch-h2" id="faq-h">Before You Start</h2>
      </div>
      <p class="arch-sub">Direct email, no support bots: <a href="mailto:hello@thesimplifier7.com">hello@thesimplifier7.com</a></p>
    </div>
    <div class="hm-faq-grid">
      ${FAQ6.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

${H.signup("home-mid", { last: false })}

<section class="kx-const" id="start" data-float-field aria-labelledby="final-h">
  <div class="kx-const-in">
    <div class="kx-const-core">
      <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span><span>FOUNDING RATE LOCK · \u20ac0 TODAY</span></p>
      <h2 id="final-h">Four instruments.<span>Zero words on the glass.</span></h2>
      <p class="kx-const-sub">\u20ac0 for 7 days · Locks \u20ac99/mo Founding rate (\u20ac3.30/day, first 15 desks) or \u20ac990/yr Founding Annual (first 15 annual seats).</p>
      <div class="kx-const-acts">
        ${BTN("final")}
        <a class="hs-btn hs-ghost" href="dojo.html" data-tv="home-final-dojo">Execution Dojo (116 Drills)</a>
      </div>
    </div>

    <div class="kx-gallery-ring" aria-label="Desk Suite visual gallery">
      <div class="kx-gal kx-gal-gold kx-g1" data-float-node data-amp-x="6" data-amp-y="9" data-depth="0.9" data-rx="4" data-ry="-5">
        <ul class="kx-gal-mini-list" aria-hidden="true">
          <li><span class="kx-gal-mini-l"><i class="kx-gal-mini-dot" style="background:#F0604A"></i>The Ratchet</span><span class="kx-gal-mini-tag">Invite</span></li>
          <li><span class="kx-gal-mini-l"><i class="kx-gal-mini-dot" style="background:#E2574C"></i>The Gate</span><span class="kx-gal-mini-tag">Invite</span></li>
          <li><span class="kx-gal-mini-l"><i class="kx-gal-mini-dot" style="background:#FFCE54"></i>The Fan</span><span class="kx-gal-mini-tag">Invite</span></li>
          <li><span class="kx-gal-mini-l"><i class="kx-gal-mini-dot" style="background:#8DB0F5"></i>The Hinge</span><span class="kx-gal-mini-tag">Invite</span></li>
        </ul>
        <div class="kx-gal-meta">
          <span class="kx-gal-k">TradingView Native</span>
          <span class="kx-gal-v">Invite-Only · ~45s Access</span>
        </div>
      </div>

      <div class="kx-gal kx-gal-photo kx-g2" data-float-node data-amp-x="7" data-amp-y="8" data-depth="1.1" data-rx="-4" data-ry="5">
        <img src="assets/andalusia-desk-16x9.webp" width="320" height="180" loading="lazy" decoding="async" alt="Andalusia Mediterranean coast view from Bradley van Eden's desk">
        <div class="kx-gal-meta">
          <span class="kx-gal-k">Andalusia Desk</span>
          <span class="kx-gal-v">London &amp; NY Metals</span>
        </div>
      </div>

      <div class="kx-gal kx-gal-gold kx-g3" data-float-node data-amp-x="6" data-amp-y="10" data-depth="1.0" data-rx="3" data-ry="5">
        <img src="assets/tv-real/const-furnace.webp?v=d050" width="320" height="200" decoding="async" alt="Real TradingView capture of free open-source The Furnace stop pools on Gold 10m">
        <div class="kx-gal-meta">
          <span class="kx-gal-k">Open-Source Flagship</span>
          <span class="kx-gal-v">The Furnace · ${FURNACE.boosts} Boosts</span>
        </div>
      </div>

      <div class="kx-gal kx-g4" data-float-node data-amp-x="7" data-amp-y="9" data-depth="1.05" data-rx="-3" data-ry="-5">
        <img src="assets/tv-real/const-gate-ratchet.webp?v=d050" width="320" height="200" decoding="async" alt="Real TradingView capture of The Gate and The Ratchet Smooth Macro Ribbon on Gold 10m">
        <div class="kx-gal-meta">
          <span class="kx-gal-k">Bar-Close Governance</span>
          <span class="kx-gal-v">Gate + Ratchet Ribbon</span>
        </div>
      </div>

      <div class="kx-gal kx-gal-gold kx-g5" data-float-node data-amp-x="6" data-amp-y="7" data-depth="0.85" data-rx="3" data-ry="-4">
        <div class="kx-gal-meta">
          <span class="kx-gal-k">Founding · \u20ac0 Today</span>
          <span class="kx-gal-v">\u20ac99/mo or \u20ac990/yr (First 15)</span>
        </div>
      </div>
    </div>
  </div>
</section>

<dialog id="hm-walk-dialog" class="ds-walk-dlg" data-walkthrough-modal aria-labelledby="hm-walk-title">
  <div class="ds-walk-head">
    <p class="ds-walk-title" id="hm-walk-title">Live Gold Desk Read (96s)</p>
    <button type="button" class="ds-walk-close" data-walk-close>Close (Esc)</button>
  </div>
  <div class="ds-walk-video-wrap" data-walk-video-wrap hidden></div>
  <div class="ds-walk-stage" data-walk-stage hidden>
    <img class="ds-walk-video" data-walk-img src="assets/tv-real/stack-11111.webp?v=d050" width="2048" height="1226" alt="Real TradingView TVC:GOLD 10m walkthrough chapter frame">
    <div class="ds-walk-prog" aria-hidden="true"><div class="ds-walk-fill" data-walk-fill></div></div>
    <div class="ds-walk-cap">
      <p class="ds-walk-k" data-walk-k>00:00 TO 00:15 · BARE TVC:GOLD 10M</p>
      <p class="ds-walk-text" data-walk-text>Raw Dec 16 to Dec 24 Gold candles with zero indicators.</p>
    </div>
    <div class="ds-walk-ctrl">
      <div class="ds-walk-steps" role="group" aria-label="Jump to walkthrough chapter">
        <button type="button" class="ds-walk-step" data-walk-step="0" aria-pressed="true">00 Bare</button>
        <button type="button" class="ds-walk-step" data-walk-step="1" aria-pressed="false">01 Furnace</button>
        <button type="button" class="ds-walk-step" data-walk-step="2" aria-pressed="false">02 Hinge</button>
        <button type="button" class="ds-walk-step" data-walk-step="3" aria-pressed="false">03 Fan</button>
        <button type="button" class="ds-walk-step" data-walk-step="4" aria-pressed="false">04 Gate</button>
        <button type="button" class="ds-walk-step" data-walk-step="5" aria-pressed="false">05 Ratchet</button>
      </div>
      <div class="ds-walk-right">
        <span class="ds-walk-clock" data-walk-clock>00:00 / 01:30</span>
        <button type="button" class="ds-walk-play" data-walk-play>Pause</button>
      </div>
    </div>
  </div>
  <div class="ds-walk-foot">
    <p class="ds-walk-foot-note"><b>The Furnace</b> is free on TradingView · 4-tool <b>Desk Suite</b> \u20ac0 for 7 days</p>
    <a class="ds-walk-cta" href="start.html">Start 7-Day Free Trial · \u20ac0 Today</a>
  </div>
</dialog>

<script>
(function(){
  try{
    var m=/[?&]ref=(x-bio|x-pin|x-post|x-reply|x-0800)(?:&|$)/.exec(location.search);
    if(m)document.documentElement.classList.add("from-x");
  }catch(e){}
  document.addEventListener("DOMContentLoaded",function(){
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
  socialTitle: SOCIAL_TITLE,
  socialDescription: SOCIAL_DESC,
  canonical: "https://thesimplifier7.com/",
  image: CARD,
  alt: "The Simplifier 4-Tool Auction Suite (Fan v12.0, Hinge v11.0, Gate v12.0, Ratchet v11.0) and 116-Drill Execution Dojo on TradingView.",
  css: CSS,
  arch: true,
  obsidian: true,
  pre: '<script>(function(){var h=location.hash;var keep=' + KEEP + ';if(h==="#mentorship"){location.replace("mentorship.html"+location.search);return}if(h&&!keep[h])location.replace("record.html"+location.search+h);})();</script>'
}) + `
${H.band(null, "home")}
${MAIN}
${H.tail("home")}
<script src="terminal_optics.js?v=${H.vOf("terminal_optics.js")}" defer></script>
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
console.log("index.html written: kinetic dark obsidian v4.1 with 32 real TradingView Supercharts plates; archive " + t.held + " held, " + t.wrong + " wrong.");
