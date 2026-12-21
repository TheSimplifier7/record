#!/usr/bin/env node
/* =========================================================================
   make_home.js  ·  21 December 2026, KINETIC DARK OBSIDIAN FLAGSHIP v4

   Writes index.html from record.json, daily.json, daily.js, tools.json and
   house_parts.js. Full-bleed dark obsidian (#060E1A -> #0B1A2F) architecture,
   faithful Pine v6 4-tool + Furnace 120-bar Gold canvas through 15:06 CET
   (3,628.02 Furnace pocket hit; dead-flat 3,753.0 2H Bullion Gold Fan spine),
   pinned 3D scroll-choreographed stack assembly, 4 animated instrument cards,
   zero-gravity 3D floating Blueprint CTA constellation, and live 96s video modal.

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
const DESC = "Ten years on a London metals derivatives desk (2003 to 2013) and over two decades in metals. Bar-close liquidity and structural execution tools for 6m and 10m Gold, Silver and Platinum on TradingView, plus 1:1 desk mentorship.";
const SOCIAL_TITLE = "Your Chart, The Desk's Read \u00b7 The Simplifier";
const SOCIAL_DESC = "6m/10m Gold bar-close tools on TradingView: free Furnace stops + 4-tool Desk Suite (\u20ac0 trial).";

const SET = H.SET_TOOLS;
const FREE = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8")).tools.filter(x => x.live === true);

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
  date: "18 December 2026",
  boosts: 304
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

const STACK_LAYERS = [
  {
    idx: 0,
    tag: "0 · Bare",
    name: "Bare 6m",
    label: "0 Bare 6m Candles",
    rule: "10:00 to 12:45 CET: 3-hour midday trap (3,642 to 3,650.5) catches dip-buyers before dropping to 3,628.02."
  },
  {
    idx: 1,
    tag: "1 · Free",
    name: "Furnace",
    label: "1 Free: The Furnace",
    rule: "3,691.0 trap swept (-$47), 3,643.5 harvested at 09:45, Friday 3,626.5 to 3,629.0 pocket tagged at 15:06."
  },
  {
    idx: 2,
    tag: "2 · Shift",
    name: "+ Hinge",
    label: "2 + The Hinge",
    rule: "06:00 rejects 3,666.5 Hinge plane; breakdown steps the 2-hour MSS fracture plane cleanly to 3,655.5."
  },
  {
    idx: 3,
    tag: "3 · 2H Flat",
    name: "+ Fan",
    label: "3 + The Fan",
    rule: "999-bar 2H macro bullion spine stands dead-flat overhead at 3,753.0 with its 3,727.0 knuckle vault."
  },
  {
    idx: 4,
    tag: "4 · 5-Clock",
    name: "+ Gate",
    label: "4 + The Gate",
    rule: "Coral permission beam and 3+2 LED spine refuse long entries across every midday bounce into 15:06."
  },
  {
    idx: 5,
    tag: "5 · Suite",
    name: "+ Ratchet",
    label: "5 + The Ratchet",
    rule: "Dashed red ceiling holds 3,647.0 across the trap, clicking down to 3,641.0 and 3,631.5 at 3,628.02."
  }
];

const ASSEMBLY_STEPS = [
  {
    num: "01",
    name: "The Fan",
    tag: "Slowest 2H Macro Bullion Spine",
    body: "999-bar 2-hour step-hysteresis stands dead-flat overhead at 3,753.0 with its 3,727.0 dotted knuckle vault and right-edge status fin."
  },
  {
    num: "02",
    name: "The Hinge",
    tag: "2H MSS Fracture Chamber",
    body: "Smoked-glass swing chamber counts down confirmed closes and locks the sole-suite Market Structure Shift fracture plane at 3,655.5."
  },
  {
    num: "03",
    name: "The Gate",
    tag: "5-Clock Coral Permission + 3+2 Spine",
    body: "Stays muted slate inside 0.03 ATR chop and lights coral across five aligned clocks to block premature dip-buys."
  },
  {
    num: "04",
    name: "The Ratchet",
    tag: "Asymmetric Pawl-and-Stride Trail",
    body: "Clicks down monotonically on confirmed closes from 3,647.0 to 3,641.0 and 3,631.5 without stepping backward against the trend."
  },
  {
    num: "05",
    name: "The Furnace",
    tag: "Free Open-Source Stop Pools",
    body: "Maps where resting stops sit: 3,691.0 swept in Asia, 3,643.5 harvested at 09:45, and 3,628.02 tagged at 15:06 CET."
  }
];

const INST_CARDS = [
  {
    idx: "01",
    tool: "fan",
    name: "The Fan",
    clock: "2H Macro Gravity · Sole Bullion Gold",
    body: "Slowest anchor on the chart. Dead-flat 999-bar bullion ceiling at 3,753.0 with 3,727.0 knuckle vault and 4-state fin.",
    spec: "PER 999 · 7.5x Stride · Zero Intraday Whip"
  },
  {
    idx: "02",
    tool: "hinge",
    name: "The Hinge",
    clock: "2H Early Swing & MSS Fracture",
    body: "Cocked smoked-glass chamber burns its proportional fuse to lock wick-snapped swings and 3-bar MSS acceptance bridges.",
    spec: "Keel 20 River · x1/x2/x3+ Standing Rails"
  },
  {
    idx: "03",
    tool: "gate",
    name: "The Gate",
    clock: "5-Clock Permission · 3+2 LED Spine",
    body: "40-bar EMA with 0.03 ATR deadband separates flat chop from aligned 30m, 2H, 4H, 8H, and Daily directional flow.",
    spec: "SHUT Slate · TACTICAL · FULL OPEN Coral"
  },
  {
    idx: "04",
    tool: "ratchet",
    name: "The Ratchet",
    clock: "Dual-E5 & 4.5H Pawl-and-Stride",
    body: "Asymmetric bar-close trailing seam locks in progress notch by notch with ivory defended-shelf glints on failed probes.",
    spec: "Monotonic Trail · Never Steps Backward"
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
/* ================================================================ Kinetic Dark Obsidian Flagship v4 (21 Dec 2026) */
.hm{padding:0;background:#060E1A;color:#CBD5E1;overflow-x:clip}
.hm-in{max-width:78rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,40px)}
.arch-sec,.hm-proof{padding:clamp(68px,7.5vw,108px) 0 0;scroll-margin-top:92px}
.arch-head{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:16px 40px;align-items:end;padding-top:24px;border-top:1px solid rgba(214,218,223,.12);margin:0 0 clamp(28px,3.2vw,40px)}
html.ds-obsidian body .arch-k{margin:0 0 8px;font:600 11.5px/1.3 var(--c-fig)!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:#E8B84F!important}
html.ds-obsidian body .arch-h2{margin:0;font:700 clamp(2.1rem,3.8vw,3.15rem)/.95 var(--ds-cond)!important;letter-spacing:-.025em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance}
.arch-sub{margin:0;font:400 16px/1.55 var(--c-ui);color:#CBD5E1;max-width:34rem!important}

/* BAND 1: Full-Bleed Dark Obsidian Hero + Ambient Bullion Glow + Orbiting 3D Telemetry Chips */
.kx-hero{
  position:relative;
  padding:clamp(38px,5vw,68px) 0 clamp(32px,4vw,52px)!important;
  background:
    radial-gradient(960px 540px at 74% 34%,rgba(232,184,79,.13),rgba(11,26,47,.18) 46%,transparent 74%),
    radial-gradient(640px 420px at 14% 12%,rgba(141,176,245,.08),transparent 70%),
    linear-gradient(180deg,#060E1A 0%,#091628 62%,#060E1A 100%);
  border-bottom:1px solid rgba(214,218,223,.10);
  overflow-x:clip;
}
.kx-hero::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(214,218,223,.032) 1px,transparent 1px),linear-gradient(90deg,rgba(214,218,223,.032) 1px,transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 42%,#000 35%,transparent 92%);
  mask-image:radial-gradient(ellipse 80% 70% at 50% 42%,#000 35%,transparent 92%);
}
.kx-hero .hm-in{position:relative;z-index:1;display:grid!important;grid-template-columns:minmax(0,4.7fr) minmax(0,7.3fr)!important;gap:clamp(28px,3.6vw,52px)!important;align-items:center!important}
.hm-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.hm-fromx{display:none;align-items:center;gap:8px;margin:0 0 12px;font:500 13px/1.3 var(--c-ui);color:#9CB4D4}
.hm-fromx img{width:24px;height:24px;border-radius:50%;border:1px solid rgba(232,184,79,.45)}
html.from-x .hm-fromx{display:inline-flex}
html.ds-obsidian body .kx-hero h1.hm-h1{
  margin:14px 0 0!important;
  max-width:10.5em!important;
  font:700 clamp(3.35rem,6.3vw,5.5rem)/.88 var(--ds-cond)!important;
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

/* Hero Live Stage + 4 Floating 3D Specular Telemetry Chips */
.kx-stage-wrap{position:relative;perspective:1200px;min-width:0}
.kx-stage-wrap .ds-stack{box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 28px 64px -22px rgba(0,0,0,.78),0 0 0 1px rgba(232,184,79,.16)}
.kx-chips{
  margin-top:12px;
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;
  transform-style:preserve-3d;
}
.kx-chip{
  display:flex;align-items:center;gap:7px;padding:8px 10px;border:0;border-radius:7px;
  background:rgba(13,28,49,.86);
  box-shadow:inset 0 0 0 1px rgba(214,218,223,.16),inset 0 1px 0 rgba(255,255,255,.12),0 14px 28px -14px rgba(0,0,0,.72);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  font:600 10.5px/1.25 var(--c-fig);letter-spacing:.035em;text-transform:uppercase;color:#F3EDE2;
  will-change:transform;min-width:0;
}
.kx-chip-dot{flex:none;width:7px;height:7px;border-radius:50%}
.kx-chip-gold{box-shadow:inset 0 0 0 1px rgba(232,184,79,.46),inset 0 1px 0 rgba(255,246,220,.25),0 14px 28px -14px rgba(0,0,0,.72)}
.kx-chip-gold .kx-chip-dot{background:#FFCE54;box-shadow:0 0 8px rgba(255,206,84,.7)}
.kx-chip-coral .kx-chip-dot{background:#E2574C;box-shadow:0 0 8px rgba(226,87,76,.65)}
.kx-chip-red .kx-chip-dot{background:#F0604A;box-shadow:0 0 8px rgba(240,96,74,.65)}
.kx-chip-cu .kx-chip-dot{background:#D97724;box-shadow:0 0 8px rgba(217,119,36,.7)}
.kx-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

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

/* BAND 2: Pinned Scroll-Choreographed 3D Stack Assembly Theater (~300vh desktop sticky) */
.kx-asm{
  position:relative;
  padding:clamp(68px,7.5vw,108px) 0 clamp(48px,6vw,84px);
  background:linear-gradient(180deg,#060E1A 0%,#091628 50%,#060E1A 100%);
  border-bottom:1px solid rgba(214,218,223,.10);
}
.kx-asm-grid{
  display:grid;grid-template-columns:minmax(0,4.5fr) minmax(0,7.5fr);gap:clamp(24px,3.6vw,48px);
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
.kx-asm-sticky{position:sticky;top:92px;perspective:1400px}
.kx-asm-frame{
  position:relative;border:1px solid rgba(232,184,79,.32);border-radius:12px;
  background:#0B1A2F;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 30px 72px -24px rgba(0,0,0,.84);
  overflow:hidden;transform-style:preserve-3d;will-change:transform;
  transition:transform .12s linear;
}
.kx-asm-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;background:#0D1C31;border-bottom:1px solid rgba(214,218,223,.12)}
.kx-asm-readout{font:600 10.5px/1.25 var(--c-fig);letter-spacing:.04em;color:#E8B84F;text-transform:uppercase}
.kx-asm-hint{font:500 10px/1.2 var(--c-fig);letter-spacing:.05em;color:#9CB4D4;text-transform:uppercase}
.kx-asm-prog-track{height:2px;background:rgba(214,218,223,.12);overflow:hidden}
.kx-asm-prog-fill{height:100%;width:100%;background:#E8B84F;transform-origin:left center;transform:scaleX(.2);will-change:transform}
.kx-asm-canvas-box{position:relative;width:100%;height:420px;background:#0B1A2F;transform-style:preserve-3d}
.kx-asm-canvas-box canvas{position:absolute;inset:0;width:100%;height:100%;display:block;will-change:transform,opacity}
.kx-asm-canvas-box canvas[data-asm-layer]{pointer-events:none}
@media (min-width:981px){
  .kx-asm-steps{gap:clamp(140px,22vh,220px);padding:24px 0 80px}
}

/* BAND 3: 4-Card Tactile Animated Instrument Deck (Squarespace Dark Bento Homage) */
.kx-deck{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.kx-inst{
  position:relative;display:flex;flex-direction:column;overflow:hidden;border-radius:12px;
  background:linear-gradient(165deg,#102340 0%,#081426 100%);
  border:1px solid rgba(214,218,223,.15);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 18px 38px -18px rgba(0,0,0,.7);
  transition:border-color .22s var(--ds-ease),box-shadow .22s var(--ds-ease),transform .18s var(--ds-ease);
  will-change:transform;min-width:0;
}
.kx-inst::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:rgba(141,176,245,.55);pointer-events:none;z-index:2}
.kx-inst-fan::before{background:#E8B84F}
.kx-inst-gate::before{background:#E2574C}
.kx-inst-ratchet::before{background:#F0604A}
.kx-inst:hover{border-color:rgba(232,184,79,.48);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 26px 52px -18px rgba(0,0,0,.82)}
.kx-inst-canvas{display:block;width:100%;height:184px;border-bottom:1px solid rgba(214,218,223,.10)}
.kx-inst-body{padding:18px 18px 20px;display:flex;flex-direction:column;gap:8px;flex:1}
.kx-inst-k{margin:0;font:600 10px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
html.ds-obsidian body .kx-inst h3{margin:0!important;font:700 26px/1.02 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.kx-inst-p{margin:0;font:400 14px/1.5 var(--c-ui);color:#CBD5E1;max-width:none!important}
.kx-inst-spec{margin:auto 0 0;padding-top:12px;border-top:1px solid rgba(214,218,223,.10);font:500 11px/1.35 var(--c-fig);color:#9CB4D4}

/* BAND 4: Dual-Canvas Retail Clutter vs Clean Bar-Close Glass */
.hm-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:stretch}
.hm-split-pane{position:relative;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0}
.hm-split-retail{background:#131722;border:1px solid rgba(255,255,255,.14)}
.hm-split-pure{background:#091628;border:1px solid rgba(232,184,79,.32);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 18px 42px -18px rgba(0,0,0,.72)}
.hm-split-retail::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#C94A42;pointer-events:none;z-index:2}
.hm-split-pure::before{content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#E8B84F;pointer-events:none;z-index:2}
.hm-sp-top{padding:14px 16px;border-bottom:1px solid rgba(214,218,223,.12);display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 12px}
.hm-sp-tag{margin:0;font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#F08078}
.hm-split-pure .hm-sp-tag{color:#E8B84F}
html.ds-obsidian body .hm-sp-top h3{margin:0!important;font:700 22px/1.08 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-split-canvas{display:block;width:100%;height:300px}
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

/* BAND 6: Remora Pedigree + Andalusia + Verbatim Voices */
.hm-remora-grid{display:grid;grid-template-columns:minmax(0,7.6fr) minmax(0,4.4fr);gap:24px;align-items:stretch}
.hm-remora-card{position:relative;overflow:hidden;padding:28px 30px;display:flex;flex-direction:column;gap:14px;border-radius:12px;background:#091628;border:1px solid rgba(214,218,223,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 20px 44px -22px rgba(0,0,0,.72)}
html.ds-obsidian body .hm-shark{margin:0!important;font:700 clamp(1.85rem,3vw,2.5rem)/.98 var(--ds-cond)!important;text-transform:uppercase!important;letter-spacing:-.02em!important;color:#F3EDE2!important;max-width:none!important}
.hm-shark span{color:#E8B84F}
.hm-remora-card p{margin:0;font:400 15.5px/1.58 var(--c-ui);color:#CBD5E1;max-width:44rem!important}
.hm-pull{margin:6px 0 0;padding:10px 0 10px 16px;border-left:2.5px solid #E8B84F}
.hm-pull p{margin:0;font:500 16.5px/1.42 var(--c-ui);color:#F3EDE2}
.hm-pull footer{margin-top:6px;font:400 12.5px/1.4 var(--c-fig);color:#CBD5E1}
.hm-portrait{margin:0;display:flex;flex-direction:column;gap:10px}
.hm-portrait img{display:block;width:100%;height:300px;object-fit:cover;object-position:center 28%;border-radius:10px}
.hm-portrait figcaption{font:400 13px/1.48 var(--c-ui);color:#CBD5E1}
.hm-portrait figcaption b{color:#F3EDE2;font-weight:600}
.hm-andalusia{margin-top:24px;padding-top:24px;border-top:1px solid rgba(214,218,223,.12);display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:24px;align-items:center}
.hm-andalusia picture,.hm-andalusia img{display:block;width:100%;aspect-ratio:16/9;height:auto;object-fit:cover;border-radius:10px}
.hm-andalusia-copy{display:grid;gap:8px;align-content:center}
html.ds-obsidian body .hm-andalusia-copy h3{margin:0!important;font:700 clamp(1.45rem,2.4vw,2rem)/1.04 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-andalusia-copy p{margin:0;font:400 15px/1.55 var(--c-ui);color:#CBD5E1;max-width:none!important}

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

/* BAND 8: Blueprint-Style Zero-Gravity 3D Floating Constellation CTA Theater */
.kx-const{
  position:relative;margin-top:clamp(64px,7.5vw,108px);
  padding:clamp(92px,10vw,148px) 0;
  background:
    radial-gradient(620px 380px at 50% 50%,rgba(232,184,79,.16),rgba(11,26,47,.32) 48%,transparent 76%),
    radial-gradient(900px 540px at 50% 100%,rgba(141,176,245,.08),transparent 72%),
    #040A13;
  border-top:1px solid rgba(232,184,79,.24);
  overflow:hidden;
  perspective:1200px;
}
.kx-const::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(214,218,223,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(214,218,223,.035) 1px,transparent 1px);
  background-size:56px 56px;
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 28%,transparent 80%);
  mask-image:radial-gradient(circle at 50% 50%,#000 28%,transparent 80%);
}
.kx-const-in{position:relative;max-width:78rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,40px);min-height:560px;display:flex;align-items:center;justify-content:center}
.kx-const-core{position:relative;z-index:3;text-align:center;max-width:39rem;display:flex;flex-direction:column;align-items:center;gap:14px}
html.ds-obsidian body .kx-const-core h2{
  margin:0!important;font:700 clamp(2.5rem,5.2vw,4.35rem)/.91 var(--ds-cond)!important;
  letter-spacing:-.026em!important;text-transform:uppercase!important;color:#F3EDE2!important;text-wrap:balance;
}
.kx-const-core h2 span{display:block;color:#E8B84F}
.kx-const-sub{margin:0;font:400 16.5px/1.55 var(--c-ui);color:#CBD5E1;max-width:31rem!important}
.kx-const-acts{margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 14px}
.kx-const-acts .hs-btn{min-height:48px!important;padding:0 24px!important}
.kx-orbit-ring{position:absolute;inset:0;pointer-events:none;transform-style:preserve-3d;z-index:2}
.kx-orb{
  position:absolute;pointer-events:auto;
  padding:10px 14px;border:0;border-radius:10px;
  background:rgba(13,28,49,.88);
  box-shadow:inset 0 0 0 1px rgba(214,218,223,.18),inset 0 1px 0 rgba(255,255,255,.14),0 22px 44px -16px rgba(0,0,0,.85);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  display:grid;gap:3px;will-change:transform;
}
.kx-orb-gold{box-shadow:inset 0 0 0 1px rgba(232,184,79,.46),inset 0 1px 0 rgba(255,246,220,.24),0 22px 44px -16px rgba(0,0,0,.85)}
.kx-orb-k{font:600 9.5px/1.2 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#E8B84F}
.kx-orb-v{font:600 13px/1.25 var(--c-ui);color:#F3EDE2;white-space:nowrap}
.kx-orb-photo{padding:6px;width:172px}
.kx-orb-photo img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:6px;margin-bottom:5px}
.kx-orb-photo .kx-orb-v{font-size:11.5px;padding:0 4px 2px}
/* 8 outer perimeter orbital coordinates (clear center focal lock on 1280px+ desktop, zero overlap) */
.kx-o1{top:1%;left:2%}
.kx-o2{top:1%;right:3%}
.kx-o3{top:32%;left:0%}
.kx-o4{top:20%;right:0%}
.kx-o5{bottom:20%;left:1%}
.kx-o6{bottom:18%;right:1%}
.kx-o7{bottom:0%;left:17%}
.kx-o8{bottom:0%;right:17%}

@media (max-width:1180px){
  .kx-deck{grid-template-columns:repeat(2,minmax(0,1fr))}
  .kx-chips{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:1019px){
  .kx-const{padding:clamp(56px,8vw,84px) 0}
  .kx-const-in{min-height:0;flex-direction:column;gap:28px}
  .kx-orbit-ring{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;pointer-events:auto}
  .kx-orb{position:static;width:auto!important}
  .kx-orb-v{white-space:normal}
}
@media (max-width:980px){
  .kx-hero .hm-in{display:flex!important;flex-direction:column!important;align-items:stretch!important}
  .arch-head,.kx-asm-grid,.hm-tiers,.hm-split,.hm-remora-grid,.hm-andalusia,.hm-faq-grid,.hm-acc-band{grid-template-columns:minmax(0,1fr)}
  .kx-asm-sticky{position:static}
  .kx-asm-canvas-box{height:310px}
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
  .kx-deck,.kx-chips{grid-template-columns:minmax(0,1fr)}
  .hm-split-canvas{height:240px}
  .kx-asm-canvas-box{height:260px}
  .hm-acc-cells{grid-template-columns:minmax(0,1fr)}
  .kx-const-acts .hs-btn{width:100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){
  .kx-inst,.kx-asm-frame,.kx-chip,.kx-orb{transition:none!important;transform:none!important}
}
`;

const MAIN = `<main id="main" class="hm hm10 hm11" tabindex="-1">

<div class="ds-cohort-bar" role="region" aria-label="Founding 50 cohort rate lock">
  <div class="ds-cohort-in">
    <span class="ds-cohort-dot" aria-hidden="true"></span>
    <span><b>FOUNDING 50 COHORT</b> · \u20ac99/MO LOCKED WHILE SUBSCRIBED · STEPS UP TO \u20ac149/MO ON <span class="nw">1 FEB 2027</span> (OR SEAT 50)</span>
  </div>
</div>

<section class="hm-hero kx-hero" data-float-field aria-labelledby="hm-h1">
  <div class="hm-in">
    <div class="hm-copy">
      <p class="hm-fromx"><img src="mark.jpg" width="24" height="24" alt="" decoding="async">From @TheSimplifier7 on X</p>
      <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span><span>LONDON METALS DESK · <span class="nw">2003 TO 2013</span></span></p>
      <h1 class="hm-h1" id="hm-h1">Your chart. <span class="hm-gold">The desk&rsquo;s read.</span></h1>
      <p class="hm-say">Ten years on a London metals derivatives desk, distilled into four bar-close TradingView instruments. Built on gold. Zero words, tables, or buy arrows.</p>
      <p class="hm-acts">${BTN("hero")}<button type="button" class="hs-btn hs-ghost hm-watch-btn" id="hm-watch-open"><svg viewBox="0 0 10 12" width="10" height="12" aria-hidden="true"><path d="M1.5 1.2L9 6 1.5 10.8V1.2z" fill="currentColor"/></svg>Watch 90s Desk Read</button></p>
      <p class="hm-micro-line"><span class="nw">\u20ac0 today</span> · <span class="nw">1 to 2 min provisioning</span> · <span class="nw">\u20ac99/mo Founding 50</span></p>
    </div>

    <div class="kx-stage-wrap">
      <div class="ds-stack hm-term" data-desk-stack data-stack-default="5" data-chart-showcase aria-label="Interactive 5-layer Dec 21 6m Gold Desk Stack through 15:06 CET">
        <div class="ds-stack-bar">
          <span class="ds-stack-hud" id="hm-hero-hud" data-stack-hud>GOLD · DEC 21 · 15:06 CET · O 3,629.4 H 3,629.9 L 3,627.6 C 3,628.0</span>
          <div class="ds-stack-bar-acts">
            <button type="button" class="ds-stack-zoom" data-stack-zoom aria-pressed="false">Scale: 6m + 2H Band</button>
            <button type="button" class="ds-stack-cmp" data-stack-compare aria-pressed="false">Compare: Free vs. Full Suite</button>
          </div>
        </div>
        <div class="ds-stack-pills" role="tablist" aria-label="Select cumulative desk layer">
          ${STACK_LAYERS.map(ly => `<button type="button" class="ds-stack-pill" role="tab" data-stack-state="${ly.idx}" id="hm-st-tab-${ly.idx}" aria-controls="hm-st-pan-${ly.idx}" aria-selected="${ly.idx === 5 ? "true" : "false"}" tabindex="${ly.idx === 5 ? "0" : "-1"}"><span>${esc(ly.tag)}</span>${esc(ly.name)}</button>`).join("\n          ")}
        </div>
        <div class="ds-stack-stage">
          <canvas id="hm-hero-canvas" class="ds-stack-canvas" data-chart-role="hero" data-bars="120" aria-label="120-bar Dec 21 Gold institutional chart through 15:06 CET showing flat 3,753.0 2H Fan bullion spine, 3,691 trap, 3-hour midday trap, and 3,628.02 Furnace pocket hit"></canvas>
        </div>
        <div class="ds-stack-foot">
          ${STACK_LAYERS.map(ly => `<div class="ds-stack-panel" role="tabpanel" id="hm-st-pan-${ly.idx}" aria-labelledby="hm-st-tab-${ly.idx}" data-stack-panel="${ly.idx}"${ly.idx === 5 ? "" : " hidden"}><p class="ds-stack-rule"><b>${esc(ly.label)}</b> ${esc(ly.rule)}</p></div>`).join("\n          ")}
          <a class="ds-stack-cta" href="start.html">Start 7-day trial</a>
        </div>
        <div class="ds-stack-keys">
          <span>Keys 0 to 5 switch layers · Toggle 2H Macro Scale</span>
          <span>Dec 21 · 02:00 to 15:06 CET · 3,628.02 Pocket Hit</span>
        </div>
      </div>

      <div class="kx-chips" aria-label="Live Dec 21 Gold desk telemetry">
        <div class="kx-chip kx-chip-gold" data-float-node data-amp-x="3" data-amp-y="4" data-depth="0.55" data-rx="3" data-ry="-4"><i class="kx-chip-dot" aria-hidden="true"></i><span>FAN 2H · 3,753 FLAT</span></div>
        <div class="kx-chip kx-chip-coral" data-float-node data-amp-x="4" data-amp-y="3" data-depth="0.65" data-rx="-2" data-ry="3"><i class="kx-chip-dot" aria-hidden="true"></i><span>GATE 5-CLK · CORAL</span></div>
        <div class="kx-chip kx-chip-red" data-float-node data-amp-x="3" data-amp-y="4" data-depth="0.60" data-rx="2" data-ry="4"><i class="kx-chip-dot" aria-hidden="true"></i><span>RATCHET · 3,631.5</span></div>
        <div class="kx-chip kx-chip-cu" data-float-node data-amp-x="4" data-amp-y="3" data-depth="0.70" data-rx="-3" data-ry="-3"><i class="kx-chip-dot" aria-hidden="true"></i><span>FURNACE · 3,628 HIT</span></div>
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
        <p class="hm-pcell-v"><a href="tools.html" data-tv="home-bento-tools">${FREE.length} free scripts · 1,430+ boosts</a></p>
        <p class="hm-pcell-s">The Assay (${ASSAY.n}) &amp; The Furnace (${FURNACE.boosts})</p>
      </div>
      <div class="hm-pcol">
        <p class="hm-pcell-k">03 · Clean Glass</p>
        <p class="hm-pcell-v">4 instruments · 0 chart text</p>
        <p class="hm-pcell-s">Automated 24/7 Invite-Only access</p>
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
        <p class="arch-k">Scroll-Choreographed 3D Glass Assembly</p>
        <h2 class="arch-h2" id="asm-h">Five Layers Locking Onto Live Gold</h2>
      </div>
      <p class="arch-sub">Scroll or click any chapter to watch each orthogonal clock glide into place over Dec 21 Gold through the 15:06 CET Furnace hit.</p>
    </div>

    <div class="kx-asm-grid">
      <div class="kx-asm-steps" role="list" aria-label="Five cumulative desk layers">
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
              <span class="kx-asm-readout" data-asm-readout>01 · THE FAN LOCKED · 3,753.0 FLAT 2H BULLION SPINE</span>
              <span class="kx-asm-hint">Scroll to assemble</span>
            </div>
            <div class="kx-asm-prog-track" aria-hidden="true"><div class="kx-asm-prog-fill" data-asm-progress></div></div>
            <div class="kx-asm-canvas-box">
              <canvas data-asm-base data-chart-role="asm-base" data-bars="120" aria-label="120-bar Dec 21 Gold base candles inside 3D stack assembly"></canvas>
              <canvas data-asm-layer="fan" aria-hidden="true"></canvas>
              <canvas data-asm-layer="hinge" aria-hidden="true"></canvas>
              <canvas data-asm-layer="gate" aria-hidden="true"></canvas>
              <canvas data-asm-layer="ratchet" aria-hidden="true"></canvas>
              <canvas data-asm-layer="furnace" aria-hidden="true"></canvas>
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
        <p class="arch-k">Four Tactile Bar-Close Engines</p>
        <h2 class="arch-h2" id="inst-h">One Structural Job Per Instrument</h2>
      </div>
      <p class="arch-sub">Every instrument owns one dedicated clock and optical frequency so all four stack cleanly with zero visual collision.</p>
    </div>

    <div class="kx-deck" data-inst-deck>
      ${INST_CARDS.map(ic => `<article class="kx-inst kx-inst-${ic.tool}" data-tilt-card>
        <canvas class="kx-inst-canvas" data-micro-tool="${ic.tool}" data-chart-role="micro-${ic.tool}" data-bars="30" aria-label="Live animated mechanical diagram of ${esc(ic.name)}"></canvas>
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
        <p class="arch-k">Optical Comparison · Identical 110 Gold Bars</p>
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
          <span class="hm-sp-note">110 bars · Dec 21 15:06 CET</span>
        </div>
        <canvas id="hm-split-retail" class="hm-split-canvas" data-chart-role="split-retail" data-bars="110" aria-label="Cluttered retail chart with tangled moving averages, overlapping rectangles, mid-bar markers, and cramped oscillators on 110 Dec 21 Gold bars through 15:06 CET"></canvas>
        <ul class="hm-sp-rows">
          <li><b>Mid-candle arrows</b> trap five dip-buys inside the midday range and breakdown.</li>
          <li><b>Floating tables &amp; zones</b> bury resting stop structure at 3,691 and 3,626.5.</li>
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
            <p class="hm-sp-tag">The 4-Tool Desk Suite</p>
            <h3>Four Orthogonal Clocks. Zero Chart Text.</h3>
          </div>
          <a class="hm-sp-note" href="method.html">Specifications</a>
        </div>
        <canvas id="hm-split-pure" class="hm-split-canvas" data-chart-role="split-pure" data-bars="110" aria-label="Clean 4-tool Desk Suite rendered on the same 110 Dec 21 Gold bars showing flat 3,753.0 Fan spine, 3,691 trap, 3,631.5 Ratchet trail, and 3,628.02 Furnace hit"></canvas>
        <ul class="hm-sp-rows">
          ${SET.map((x, idx) => `<li><span class="sp-idx">0${idx + 1}</span><b>${esc(x.name)}</b>${esc(x.win)}</li>`).join("\n          ")}
        </ul>
        <div class="hm-sp-foot">
          <span class="hm-sp-note">Pair with free <a href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="home-furnace-tv">The Furnace</a> underneath.</span>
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
          <li><b>Ten open-source TradingView scripts,</b> <i>The Furnace</i> the latest. Maps where resting stop pools sit free.</li>
          <li><b>The Caliper</b> CME futures, CFD, and spot metals sizing in your browser.</li>
          <li><b>Free Sunday Substack Article</b> on COMEX and LBMA clearing plumbing.</li>
        </ul>
        <div class="hm-tc">
          <a class="hs-btn hs-ghost" href="tools.html" data-tv="home-tier-tools">Explore ${FREE.length} free tools</a>
          <p class="hm-tier-links"><a href="caliper.html" data-x="home-tier-caliper">The Caliper</a> · <a href="https://thesimplifier.substack.com" target="_blank" rel="noopener" data-tv="home-tier-substack">Sunday Substack Article</a></p>
        </div>
      </article>

      <article class="hm-tier hm-tier-main">
        <h3>The Desk Suite</h3>
        <p class="hm-tier-tag">Lane 01 · Founding 50 · Standalone</p>
        <p class="hm-tp"><b>\u20ac99</b> / mo VAT included · <b>\u20ac0</b> for 7 days</p>${H.FOUNDING.open ? `
        <p class="hm-found">${H.foundingHtml()}</p>` : ""}
        <ul class="hm-list">
          <li><b>Four invite-only TradingView tools</b> (The Fan, The Hinge, The Gate, The Ratchet) for permission and trailing bar-close invalidation.</li>
          <li><b>Default settings out of the box</b> for 6m and 10m Gold, Silver, Platinum, FX, and Indices.</li>
          <li><b>Standalone charting.</b> Includes the free <a href="playbook.html" data-tv="home-tier-playbook">1-Page Mechanical Playbook</a>.</li>
        </ul>
        <div class="hm-ql" data-quick-launch>
          <label for="hm-tvu">TradingView username (optional quick launch)</label>
          <input id="hm-tvu" type="text" name="tvu_quick" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="e.g. TheSimplifier7">
          <p id="hm-tvu-msg" class="hm-ql-msg" role="alert" hidden></p>
        </div>
        <div class="hm-tc">
          ${BTN("tier")}
          <p class="hm-tier-links">Cancel before day 8 and pay \u20ac0 · <a class="nw" href="playbook.html">1-Page Playbook</a></p>
        </div>${H.ANNUAL.live && H.ANNUAL.url ? `
        <p class="hm-annual"><b>${esc(H.ANNUAL.price)}</b> ${esc(H.ANNUAL.per)}. ${esc(H.ANNUAL.note)} <a href="${H.ANNUAL.url}" data-tv="home-tier-annual">Pay yearly</a></p>` : ""}
      </article>

      <article class="hm-tier hm-tier-exec ds-navy">
        <h3>1:1 Desk Mentorship</h3>
        <p class="hm-tier-tag">Lane 02 · 4 Seats / Year</p>
        <p class="hm-tp"><b>\u20ac6,000</b> + VAT</p>
        <ul class="hm-list">
          <li><b>24 private 60-minute sessions</b> over 12 weeks (\u20ac250/session + VAT).</li>
          <li><b>Written personal desk protocol</b> for risk sizing and bar-close execution.</li>
          <li><b>Full Desk Suite included</b> during mentorship. By written application only.</li>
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
            <li><b>Full bar-close governance</b> across bias, 5-clock permission, swing shifts, and trailing exits.</li>
            <li><b>Stops premature dip-buys</b> across the 3-hour 3,642 to 3,650.5 bull trap down to 3,628.02.</li>
            <li><b>Institutional cost floor:</b> less than $1.00/oz per month on one 100 oz COMEX GC contract.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="arch-sec" id="remora" aria-labelledby="remora-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Desk Pedigree &amp; Client Record</p>
        <h2 class="arch-h2" id="remora-h">The Remora Philosophy</h2>
      </div>
      <p class="arch-sub">Ten years on a London metals derivatives desk through 2008, May 2011 CME silver margin hikes, and April 2013.</p>
    </div>

    <div class="hm-remora-grid">
      <div class="hm-remora-card ds-navy">
        <p class="hm-shark">Sharks move the market. <span>Remoras get paid.</span></p>
        <p>Size moves on collateral, margin, and liquidity, never stories. In May 2011 silver, five CME margin hikes in eight days forced leveraged longs out in waves. Wait for size to commit, mark invalidation, and ride what the close proves.</p>
        <blockquote class="hm-pull">
          <p>&ldquo;${esc(KUNKAFA.quote)}&rdquo;</p>
          <footer><a href="${KUNKAFA.url}" rel="noopener" data-x="home-remora-kunkafa">${KUNKAFA.outlet}</a> · ${KUNKAFA.date}</footer>
        </blockquote>
      </div>
      <figure class="hm-portrait">
        <img src="terrace_2026-12-02-620.webp" srcset="terrace_2026-12-02-400.webp 400w, terrace_2026-12-02-620.webp 620w" sizes="(min-width: 900px) 380px, 100vw" width="620" height="775" decoding="async" alt="Bradley van Eden at his private derivatives desk terrace in Andalusia.">
        <figcaption><b>Bradley van Eden (@TheSimplifier7)</b> · Private desk in Andalusia.</figcaption>
      </figure>
    </div>

    <div class="hm-andalusia">
      <picture>
        <source srcset="assets/andalusia-desk-16x9.webp" type="image/webp">
        <img src="assets/andalusia-desk-16x9.jpg" width="1600" height="900" decoding="async" alt="Mediterranean coastline viewed over whitewashed Andalusian rooftops from Bradley van Eden's base in southern Spain.">
      </picture>
      <div class="hm-andalusia-copy">
        <p class="arch-k">Private Desk · Andalusia, Spain</p>
        <h3>Built Away From the Noise</h3>
        <p>Direct execution across London and New York COMEX metals hours from the Mediterranean coast. Zero signal rooms, zero studio props, strictly confirmed bar-close structure.</p>
      </div>
    </div>

    ${H.voices("home")}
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
      <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span><span>FOUNDING 50 RATE LOCK · \u20ac0 TODAY</span></p>
      <h2 id="final-h">Four instruments.<span>Zero words on the glass.</span></h2>
      <p class="kx-const-sub">Seven days free on TradingView, then \u20ac99 a month VAT included (before 1 Feb \u20ac149/mo).</p>
      <div class="kx-const-acts">
        ${BTN("final")}
        <a class="hs-btn hs-ghost" href="playbook.html" data-tv="home-final-playbook">1-Page Playbook</a>
      </div>
    </div>

    <div class="kx-orbit-ring" aria-label="Desk Suite proof highlights">
      <div class="kx-orb kx-orb-gold kx-o1" data-float-node data-amp-x="8" data-amp-y="11" data-depth="0.9" data-rx="5" data-ry="-7">
        <span class="kx-orb-k">TradingView Native</span>
        <span class="kx-orb-v">Invite-Only Ready</span>
      </div>
      <div class="kx-orb kx-o2" data-float-node data-amp-x="9" data-amp-y="9" data-depth="1.1" data-rx="-4" data-ry="7">
        <span class="kx-orb-k">Execution Horizon</span>
        <span class="kx-orb-v">6m &amp; 10m Bar-Close</span>
      </div>
      <div class="kx-orb kx-o3" data-float-node data-amp-x="7" data-amp-y="12" data-depth="0.85" data-rx="4" data-ry="6">
        <span class="kx-orb-k">Seat Economics</span>
        <span class="kx-orb-v">&lt; $1.00/oz COMEX GC</span>
      </div>
      <div class="kx-orb kx-orb-photo kx-o4" data-float-node data-amp-x="8" data-amp-y="10" data-depth="1.2" data-rx="-5" data-ry="-6">
        <img src="assets/andalusia-desk-16x9.jpg" width="320" height="180" loading="lazy" alt="Andalusia private desk view">
        <span class="kx-orb-k">Andalusia Desk</span>
        <span class="kx-orb-v">London &amp; NY Metals</span>
      </div>
      <div class="kx-orb kx-orb-gold kx-o5" data-float-node data-amp-x="10" data-amp-y="8" data-depth="1.0" data-rx="-3" data-ry="5">
        <span class="kx-orb-k">Open-Source Flagship</span>
        <span class="kx-orb-v">Furnace ${FURNACE.boosts}+ Boosts</span>
      </div>
      <div class="kx-orb kx-orb-gold kx-o6" data-float-node data-amp-x="8" data-amp-y="11" data-depth="0.95" data-rx="5" data-ry="-5">
        <span class="kx-orb-k">Slowest Anchor</span>
        <span class="kx-orb-v">Fan 2H Bullion Spine</span>
      </div>
      <div class="kx-orb kx-o7" data-float-node data-amp-x="9" data-amp-y="9" data-depth="0.8" data-rx="4" data-ry="-4">
        <span class="kx-orb-k">Provisioning</span>
        <span class="kx-orb-v">1-2 Min Auto-Access</span>
      </div>
      <div class="kx-orb kx-o8" data-float-node data-amp-x="7" data-amp-y="10" data-depth="0.85" data-rx="-4" data-ry="5">
        <span class="kx-orb-k">Public Archive</span>
        <span class="kx-orb-v">${RT.held} Held · ${RT.wrong} Wrong</span>
      </div>
    </div>
  </div>
</section>

<dialog id="hm-walk-dialog" class="ds-walk-dlg" data-walkthrough-modal aria-labelledby="hm-walk-title">
  <div class="ds-walk-head">
    <p class="ds-walk-title" id="hm-walk-title">Dec 21 · Live Gold Desk Read (96s)</p>
    <button type="button" class="ds-walk-close" data-walk-close>Close (Esc)</button>
  </div>
  <div class="ds-walk-video-wrap" data-walk-video-wrap hidden></div>
  <div class="ds-walk-stage" data-walk-stage hidden>
    <canvas class="ds-walk-canvas" data-walk-canvas aria-label="90-second stepped walkthrough of the Dec 21 Gold sequence through 15:06 CET across all 5 desk layers"></canvas>
    <div class="ds-walk-prog" aria-hidden="true"><div class="ds-walk-fill" data-walk-fill></div></div>
    <div class="ds-walk-cap">
      <p class="ds-walk-k" data-walk-k>00:00 TO 00:15 · [0] BARE 6M CANDLES</p>
      <p class="ds-walk-text" data-walk-text>10:00 to 12:45 CET: Gold chops sideways (3,642 to 3,650.5) for three hours, trapping bare-candle dip-buyers before breaking to 3,628.02.</p>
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
  alt: "The Simplifier: The Furnace stop pools and the 4-tool Pure-Light Desk Suite on TradingView.",
  css: CSS,
  arch: true,
  obsidian: true,
  pre: '<script>(function(){var h=location.hash;var keep=' + KEEP + ';if(h==="#mentorship"){location.replace("mentorship.html"+location.search);return}if(h&&!keep[h])location.replace("record.html"+location.search+h);})();</script>'
}) + `
${H.band(null, "home")}
${MAIN}
${H.tail("home")}
<script src="terminal_optics.js?v=20261221v6" defer></script>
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
console.log("index.html written: kinetic dark obsidian flagship v4 with 120-bar authentic Pine v6 engine; archive " + t.held + " held, " + t.wrong + " wrong.");
