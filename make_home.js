#!/usr/bin/env node
/* =========================================================================
   make_home.js  ·  30 December 2026 (D-098 Owner Ruling Override)

   Builds ONE simplified, layman-clear 1-page storefront at index.html (/):
     - Sticky top nav: How It Works (#how-it-works), Free Tools (#open-source),
       1:1 Mentorship (#mentorship), and primary CTA "Start 7-day free trial" (#trial)
     - Hero with responsive 16:9 video container slot above the fold
     - #how-it-works: London metals desk (2003 to 2013) authority, 4 single-job
       tools in plain dealing-room English, and 3 interactive bar-close Gold drills
     - #trial: Inline single-capture trial box with transparent terms above the
       2-field form (Email + TradingView username -> 400ms fail-open beacon -> Stripe)
     - #open-source: Free TradingView scripts (The Furnace, The Crucible, The Assay)
       + TradingView partner disclosure + verified verbatim testimonials (David, Jim)
     - #mentorship: 1-on-1 Desk Mentorship by application (24 sessions / 12 weeks,
       EUR 6,000 plus VAT where applicable, Tally + hello@thesimplifier7.com)
     - #email: Double opt-in Sunday Desk Note form (own Google Apps Script)

   BRAND LAW: zero em dashes, zero en dashes, zero exclamation marks, zero
   emojis, zero hashtags, zero HTML comments, zero invented compound jargon.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");

const HERE = __dirname;
const MEDIA = fs.existsSync(path.join(HERE, "media.json"))
  ? JSON.parse(fs.readFileSync(path.join(HERE, "media.json"), "utf8"))
  : {};
const TOOLS_DATA = JSON.parse(fs.readFileSync(path.join(HERE, "tools.json"), "utf8"));
const TOOL_BY_KEY = Object.fromEntries((TOOLS_DATA.tools || []).map(t => [t.key, t]));

const SITE = "https://thesimplifier7.com/";
const TALLY_URL = "https://tally.so/r/EkVxJA";
const OG_IMG = H.OG_DESK();

const DRILLS = [
  {
    id: 1,
    tab: "Drill 1 · Gold 15m",
    meta: "REAL TRADINGVIEW · TVC:GOLD · 15M · 18 DEC 02:30 UTC",
    beforeImg: "assets/playbook-sim/setup1_before.webp",
    afterImg: "assets/playbook-sim/setup1_after.webp",
    beforeAlt: "Real TradingView Gold 15-minute chart before bar-close decision on 18 December",
    afterAlt: "Real TradingView Gold 15-minute chart showing the move lower after bar close on 18 December",
    prompt: "Gold pushed briefly above the yellow 4-hour tide line, then closed back below it.",
    chips: [
      { tool: "The Sovereign", state: "Bearish ceiling overhead", tone: "red" },
      { tool: "The Hinge", state: "Overhead ceiling held", tone: "red" },
      { tool: "The Gate", state: "Active red flow lit", tone: "red" },
      { tool: "The Ratchet", state: "Red trailing line intact", tone: "red" }
    ],
    answer: "short",
    trapShort: "the failed mid-candle spike above the 4-hour line",
    trapLine: "Drill 1 caught you on the failed mid-candle spike above the 4-hour tide instead of waiting for the close below.",
    rightHead: "Right read: Sell (Short). All four tools lined up lower.",
    wrongHead: "Look closer: Sell (Short) was the clean bar-close read here.",
    explain: "After the failed spike above the 4-hour line, every tool pointed down with open room underneath. Gold slid from 3,683 to 3,651 while the red trailing line kept the move open."
  },
  {
    id: 2,
    tab: "Drill 2 · Gold 15m",
    meta: "REAL TRADINGVIEW · TVC:GOLD · 15M · 2 DEC 10:00 UTC",
    beforeImg: "assets/playbook-sim/setup2_before.webp",
    afterImg: "assets/playbook-sim/setup2_after.webp",
    beforeAlt: "Real TradingView Gold 15-minute chart before bar-close decision on 2 December",
    afterAlt: "Real TradingView Gold 15-minute chart showing the rally higher after bar close on 2 December",
    prompt: "Gold dipped into a defended blue support floor and closed cleanly back above the trailing line.",
    chips: [
      { tool: "The Sovereign", state: "Bullish floor holding", tone: "blue" },
      { tool: "The Hinge", state: "Blue floor defended", tone: "blue" },
      { tool: "The Gate", state: "Active blue flow lit", tone: "blue" },
      { tool: "The Ratchet", state: "Blue trailing line holding", tone: "blue" }
    ],
    answer: "long",
    trapShort: "the defended blue floor bounce",
    trapLine: "Drill 2 caught you fading a defended blue support floor instead of waiting for the confirmed close higher.",
    rightHead: "Right read: Buy (Long). Floor defended with open runway.",
    wrongHead: "Look closer: Buy (Long) was the clean bar-close read here.",
    explain: "Sellers pushed into resting bids at the blue floor and failed to close through it. Once the candle closed higher with blue flow lit, Gold climbed from 3,624 to 3,741 behind the trailing line."
  },
  {
    id: 3,
    tab: "Drill 3 · Gold 10m",
    meta: "REAL TRADINGVIEW · COMEX:GC1 · 10M · 18 DEC 08:00 UTC",
    beforeImg: "assets/playbook-sim/setup4_before.webp",
    afterImg: "assets/playbook-sim/setup4_after.webp",
    beforeAlt: "Real TradingView Gold futures 10-minute chart before bar-close decision on 18 December",
    afterAlt: "Real TradingView Gold futures 10-minute chart showing choppy reversal after bar close on 18 December",
    prompt: "The 4-hour tide and session flow still lean down, while the short-term trailing line just turned blue right under a ceiling.",
    chips: [
      { tool: "The Sovereign", state: "Bearish ceiling overhead", tone: "red" },
      { tool: "The Hinge", state: "Ceiling directly ahead", tone: "gold" },
      { tool: "The Gate", state: "Red flow fighting blue ribbon", tone: "red" },
      { tool: "The Ratchet", state: "Blue ribbon fighting red flow", tone: "blue" }
    ],
    answer: "flat",
    trapShort: "the opposite-color Gate vs Ratchet conflict under a ceiling",
    trapLine: "Drill 3 caught you where The Gate (Red) and The Ratchet (Blue) fought in opposite colors right under overhead supply, where sitting flat saved a stop-out.",
    rightHead: "Right read: Sit Flat. Tools disagree with no clean edge.",
    wrongHead: "Look closer: Sit Flat was the disciplined desk call.",
    explain: "When the bigger tide leans red and a local bounce lifts straight into overhead supply, forcing a trade turns into chop. Standing aside saved a fast stop-out six candles later."
  }
];

const FREE_SCRIPTS = [
  {
    key: "furnace",
    tag: "OPEN SOURCE · PINE V6",
    name: "The Furnace",
    url: H.aff((TOOL_BY_KEY.furnace && TOOL_BY_KEY.furnace.url) || "https://www.tradingview.com/script/K4788dnV-The-Furnace-Thermodynamic-Stop-Pool-Liquidity-Engine/"),
    blurb: "Maps resting stop-loss pockets and multi-touch support or resistance walls from pure price data, with zero text clutter on your candles."
  },
  {
    key: "crucible",
    tag: "OPEN SOURCE · PINE V6",
    name: "The Crucible",
    url: H.aff((TOOL_BY_KEY.crucible && TOOL_BY_KEY.crucible.url) || "https://www.tradingview.com/script/LNuzrrDp-The-Crucible-TheSimplifier7/"),
    blurb: "Spots heavy stopping volume by time of day and keeps every broken floor visible on the chart so nothing gets erased in hindsight."
  },
  {
    key: "assay",
    tag: "OPEN SOURCE · PINE V6",
    name: "The Assay",
    url: H.aff((TOOL_BY_KEY.assay && TOOL_BY_KEY.assay.url) || "https://www.tradingview.com/script/2MWmSDgx-The-Assay-TheSimplifier7/"),
    blurb: "Grades its own price levels automatically on your chart so you can see in real numbers how often key levels held versus broke."
  }
];

const FOUR_TOOLS_CARDS = [
  {
    num: "01",
    name: "The Sovereign",
    role: "Glowing gold macro trend spine",
    color: "#E8B84F",
    img: "assets/tv-real/bento-fan-on.webp",
    alt: "Real TradingView Gold chart showing The Sovereign glowing gold macro trend spine",
    cue: "Look for: Glowing gold macro spine",
    cueStyle: "beam",
    desc: "Glowing gold macro trend spine showing whether big money sits in a bull floor or bear ceiling without squashing your candles."
  },
  {
    num: "02",
    name: "The Hinge",
    role: "Real stop-loss floors and ceilings",
    color: "#60A5FA",
    img: "assets/tv-real/bento-hinge-on.webp",
    alt: "Real TradingView Gold 10-minute chart showing The Hinge shaded blue support floor and red resistance ceiling boxes",
    cue: "Look for: Shaded blue/red floor & ceiling zones",
    cueStyle: "zone",
    desc: "Groups prior swing highs, lows, and daily or weekly levels into clean shaded zones showing the floor behind your stop and any wall ahead."
  },
  {
    num: "03",
    name: "The Gate",
    role: "2-color Blue/Red directional session flow",
    color: "#2DD4BF",
    img: "assets/tv-real/bento-gate-on.webp",
    alt: "Real TradingView Gold 10-minute chart showing The Gate 2-color Blue and Red directional flow line",
    cue: "Look for: Blue (up) or Red (down) flow agreeing with The Ratchet",
    cueStyle: "flow",
    desc: "Plots a clean 2-color directional line (Blue rising, Red falling) so you instantly spot when session flow agrees with The Ratchet or fights it in opposite-color chop."
  },
  {
    num: "04",
    name: "The Ratchet",
    role: "Calm trailing line behind confirmed closes",
    color: "#F0604A",
    img: "assets/tv-real/bento-ratchet-on.webp",
    alt: "Real TradingView Gold 10-minute chart showing The Ratchet smooth blue and coral trailing ribbon",
    cue: "Look for: Smooth blue/coral trailing ribbon",
    cueStyle: "ribbon",
    desc: "Trails smoothly behind confirmed candle closes so normal midday pullbacks do not shake you out while a real multi-session move is running."
  }
];

const SELECTED_VOICES = H.VOICES.filter(v => /^David,|^Jim,/.test(v.who));
const VOICE_SUMMARY_NAMES = SELECTED_VOICES.filter(v => v.summary).map(v => v.who.split(",")[0] + "'s");
const VOICE_DISCLOSURE = "In their own words, shared with their permission." + (VOICE_SUMMARY_NAMES.length ? ` ${VOICE_SUMMARY_NAMES.join(" and ")} Before and Now lines summarize their full note.` : "") + " Each is one trader's experience, not a promise of your result. Trading involves risk and you can lose money.";

const CSS = `
[hidden]{display:none!important}
html{scroll-behavior:smooth}
html body.cp{background:#07111F!important;color:#CBD5E1;font-family:"Barlow","Barlow Fallback",system-ui,-apple-system,sans-serif;overflow-x:clip}
html main :is(p,li,dd){max-width:none!important}
html .hs-band{background:rgba(7,17,31,.88)!important;box-shadow:inset 0 -1px 0 rgba(243,237,226,.1)!important}
html .hs-band .hs-tools .hs-btn.hs-gold{background:#E8B84F!important;color:#07111F!important;border-color:#E8B84F!important;font-weight:600!important}
html .hs-band .hs-tools .hs-btn.hs-gold:hover{background:#F5CC6C!important;color:#07111F!important}
html .op-btn-gold{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 24px;border-radius:8px;border:1px solid #E8B84F;background:#E8B84F;color:#07111F!important;font:600 16px/1 "Barlow",system-ui,sans-serif;text-decoration:none!important;cursor:pointer;transition:background-color .15s ease}
html .op-btn-gold:hover{background:#F5CC6C;color:#07111F!important}
html .op-btn-ghost{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:8px;border:1px solid rgba(243,237,226,.24);background:rgba(255,255,255,.03);color:#F3EDE2!important;font:500 15.5px/1 "Barlow",system-ui,sans-serif;text-decoration:none!important;cursor:pointer;transition:border-color .15s ease,background-color .15s ease}
html .op-btn-ghost:hover{border-color:rgba(243,237,226,.5);background:rgba(255,255,255,.07)}
.op-wrap{max-width:72rem;margin:0 auto;padding-inline:clamp(18px,4vw,40px);box-sizing:border-box}
.op-sec{padding:clamp(56px,7vw,88px) 0;border-top:1px solid rgba(243,237,226,.09);scroll-margin-top:72px}
.op-kicker{margin:0 0 10px;font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#E8B84F}
.op-h2{margin:0;font:600 clamp(1.75rem,3.1vw,2.45rem)/1.1 "Barlow",system-ui,sans-serif!important;letter-spacing:-.02em!important;color:#F3EDE2!important;max-width:44rem}
.op-lede{margin:14px 0 0;font:400 17px/1.6 "Barlow",system-ui,sans-serif;color:#CBD5E1;max-width:46rem}

.op-hero{padding:clamp(34px,5vw,64px) 0 clamp(44px,6vw,76px);background:radial-gradient(75% 65% at 15% 0%,rgba(232,184,79,.09),transparent 60%),radial-gradient(70% 70% at 88% 100%,rgba(45,212,191,.06),transparent 60%),#07111F}
.op-hero-grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1.08fr);gap:32px 44px;align-items:center}
.op-h1{margin:0;font:700 clamp(2.1rem,4.1vw,3.35rem)/1.05 "Barlow",system-ui,sans-serif!important;letter-spacing:-.025em!important;color:#F3EDE2!important}
.op-hero-sub{margin:18px 0 0;font:400 18px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1;max-width:34rem}
.op-hero-acts{margin-top:26px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px}
.op-hero-trust{margin:18px 0 0;padding-top:16px;border-top:1px solid rgba(243,237,226,.1);display:flex;flex-wrap:wrap;gap:6px 18px;font:500 13px/1.5 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.op-hero-trust span b{color:#E8B84F;font-weight:600}

.op-video-shell{border-radius:12px;overflow:hidden;background:#0B1A2E;border:1px solid rgba(232,184,79,.32);box-shadow:0 24px 54px -24px rgba(0,0,0,.8)}
.op-video-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 14px;background:#0B1A2E;border-bottom:1px solid rgba(243,237,226,.09);font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.07em;color:#CBD5E1}
.op-video-dot{display:inline-flex;align-items:center;gap:7px;color:#F3EDE2}
.op-video-dot i{width:7px;height:7px;border-radius:50%;background:#E8B84F;display:inline-block}
.op-video-slot{position:relative;width:100%;aspect-ratio:16/9;background:#060E1A;overflow:hidden}
.op-video-slot video,.op-video-slot img{display:block;width:100%;height:100%;object-fit:cover}
.op-video-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,17,31,.14) 0%,rgba(7,17,31,.38) 55%,rgba(7,17,31,.82) 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;text-align:center;cursor:pointer;border:0;width:100%;box-sizing:border-box;color:#F3EDE2!important;text-decoration:none!important}
.op-play-ring{width:64px;height:64px;border-radius:50%;background:rgba(7,17,31,.82);border:2px solid #E8B84F;display:inline-flex;align-items:center;justify-content:center;color:#E8B84F;box-shadow:0 12px 28px rgba(0,0,0,.55);transition:transform .16s ease,background-color .16s ease}
.op-video-scrim:hover .op-play-ring{transform:scale(1.05);background:#E8B84F;color:#07111F}
.op-play-label{padding:6px 12px;border-radius:6px;background:rgba(7,17,31,.86);border:1px solid rgba(243,237,226,.16);font:600 13px/1.3 "IBM Plex Mono",ui-monospace,monospace;color:#F3EDE2}
.op-video-cap{padding:11px 14px;background:#0B1A2E;border-top:1px solid rgba(243,237,226,.09);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font:400 13.5px/1.45 "Barlow",system-ui,sans-serif;color:#B8C3D4}
.op-video-cap b{color:#F3EDE2;font-weight:600}
.op-video-cap a{color:#E8B84F!important;font-weight:600;white-space:nowrap}

.op-desk-story{margin-top:26px;padding:24px 26px;border-radius:12px;background:#0B1A2E;border:1px solid rgba(243,237,226,.12);border-left:3px solid #E8B84F;display:grid;grid-template-columns:minmax(0,1fr) 196px;gap:20px 30px;align-items:center}
.op-desk-copy{display:grid;gap:10px}
.op-desk-kicker{margin:0;font:600 11.5px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase;color:#E8B84F}
.op-desk-story p{margin:0;font:400 16px/1.62 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-desk-story b{color:#F3EDE2;font-weight:600}
.op-desk-byline{margin:2px 0 0;font:500 13.5px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.op-desk-byline strong{color:#F3EDE2;font-weight:600}
.op-founder-fig{margin:0;border-radius:10px;overflow:hidden;border:1px solid rgba(232,184,79,.34);background:#07111F;box-shadow:0 16px 34px -18px rgba(0,0,0,.78);align-self:center}
.op-founder-fig img{display:block;width:100%;height:auto!important;aspect-ratio:4/5;object-fit:cover;object-position:50% 45%}

.op-tools-grid{margin-top:28px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.op-tool-card{padding:20px 22px 22px;border-radius:12px;background:#0B1A2E;border:1px solid rgba(243,237,226,.11);display:grid;gap:10px;align-content:start}
.op-tool-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.op-tool-id{display:inline-flex;align-items:center;gap:8px;font:600 12px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.07em;text-transform:uppercase;color:#94A3B8}
.op-swatch{width:10px;height:10px;border-radius:50%;flex:none;display:inline-block}
.op-tool-cue{display:inline-flex;align-items:center;gap:8px;width:fit-content;padding:5px 10px;border-radius:6px;background:#07111F;border:1px solid rgba(243,237,226,.12);font:500 12px/1.25 "IBM Plex Mono",ui-monospace,monospace;color:#CBD5E1}
.op-glyph{display:inline-block;flex:none}
.op-glyph-beam{width:18px;height:3px;border-radius:2px;background:#E8B84F;box-shadow:0 0 6px rgba(232,184,79,.75)}
.op-glyph-zone{width:18px;height:10px;border-radius:2px;background:linear-gradient(180deg,rgba(240,96,74,.38) 0 48%,rgba(96,165,250,.38) 52% 100%);border-top:1.5px solid #F0604A;border-bottom:1.5px solid #60A5FA}
.op-glyph-flow{width:18px;height:3px;border-radius:2px;background:linear-gradient(90deg,#60A5FA 0 42%,#64748B 42% 66%,#F0604A 66% 100%)}
.op-glyph-ribbon{width:18px;height:8px;border-radius:3px;background:linear-gradient(135deg,rgba(96,165,250,.45),rgba(240,96,74,.45));border-top:1.5px dashed #F0604A;border-bottom:1.5px dashed #60A5FA}
.op-tool-shot{margin:2px 0 2px;border-radius:8px;overflow:hidden;border:1px solid rgba(243,237,226,.12);background:#060E1A;aspect-ratio:880/520}
.op-tool-shot img{display:block;width:100%;height:100%;object-fit:contain;object-position:center}
.op-tool-card h3{margin:0;font:600 20px/1.2 "Barlow",system-ui,sans-serif!important;color:#F3EDE2!important}
.op-tool-role{margin:0;font:600 14.5px/1.35 "Barlow",system-ui,sans-serif;color:#E8B84F}
.op-tool-card p.op-tool-desc{margin:0;font:400 15.5px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1}

.op-drills{margin-top:42px;border-radius:12px;background:#0B1A2E;border:1px solid rgba(243,237,226,.14);overflow:hidden}
.op-drills-head{padding:20px 24px;border-bottom:1px solid rgba(243,237,226,.1);display:flex;justify-content:space-between;align-items:flex-end;gap:14px 20px;flex-wrap:wrap}
.op-drills-head h3{margin:4px 0 0;font:600 21px/1.22 "Barlow",system-ui,sans-serif!important;color:#F3EDE2!important;max-width:34rem}
.op-drill-ctrl{display:grid;gap:8px;justify-items:end}
.op-drill-status{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.op-drill-prog{font:600 12.5px/1 "IBM Plex Mono",ui-monospace,monospace;color:#F3EDE2;padding:7px 11px;border-radius:6px;background:#07111F;border:1px solid rgba(243,237,226,.2);letter-spacing:.04em}
.op-prog-track{display:inline-flex;gap:5px;align-items:center}
.op-prog-seg{width:22px;height:4px;border-radius:2px;background:rgba(243,237,226,.18);transition:background-color .15s ease}
.op-prog-seg.is-now{background:#E8B84F}
.op-prog-seg.is-ok{background:#2DD4BF}
.op-prog-seg.is-bad{background:#F0604A}
.op-drill-tabs{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.op-dtab{min-height:38px;padding:0 13px;border-radius:6px;border:1px solid rgba(243,237,226,.16);background:rgba(255,255,255,.03);color:#CBD5E1;font:500 13.5px/1 "IBM Plex Mono",ui-monospace,monospace;cursor:pointer}
.op-dtab[aria-selected="true"]{background:#E8B84F;border-color:#E8B84F;color:#07111F;font-weight:600}
.op-dtab.is-done{border-color:rgba(45,212,191,.55)}
.op-drill-score{font:600 12.5px/1 "IBM Plex Mono",ui-monospace,monospace;color:#E8B84F;padding:7px 11px;border-radius:6px;background:rgba(232,184,79,.1);border:1px solid rgba(232,184,79,.28)}
.op-drill-body{padding:20px 24px 24px;display:grid;gap:16px}
.op-drill-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.op-drill-stage{position:relative;border-radius:8px;overflow:hidden;border:1px solid rgba(243,237,226,.14);background:#060E1A;aspect-ratio:1600/928}
.op-drill-stage img{display:block;width:100%;height:100%;object-fit:cover}
.op-drill-badge{position:absolute;top:12px;left:12px;padding:5px 10px;border-radius:4px;background:rgba(7,17,31,.88);border:1px solid rgba(232,184,79,.45);font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;color:#E8B84F;letter-spacing:.06em;text-transform:uppercase}
.op-drill-prompt{margin:0;font:500 16.5px/1.5 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-drill-chips{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.op-dchip{padding:10px 12px;border-radius:8px;background:#07111F;border:1px solid rgba(243,237,226,.1);display:grid;gap:3px}
.op-dchip span{font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8;text-transform:uppercase}
.op-dchip b{font:600 13.5px/1.3 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-dchip.tone-blue b{color:#60A5FA}
.op-dchip.tone-red b{color:#F87171}
.op-dchip.tone-gold b{color:#E8B84F}
.op-drill-choices{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.op-choice{min-height:46px;padding:0 22px;border-radius:8px;border:1px solid rgba(243,237,226,.22);background:#11233C;color:#F3EDE2;font:600 15.5px/1 "Barlow",system-ui,sans-serif;cursor:pointer;transition:border-color .15s ease,background-color .15s ease}
.op-choice:hover{border-color:#E8B84F;background:#162E4E}
.op-choice.is-picked{border-color:#E8B84F;background:#E8B84F;color:#07111F}
.op-choice.is-right{border-color:#2DD4BF;background:rgba(45,212,191,.16);color:#99F6E4}
.op-choice.is-wrong{border-color:#F0604A;background:rgba(240,96,74,.16);color:#FECACA}
.op-drill-result{padding:16px 18px;border-radius:8px;background:#07111F;border:1px solid rgba(45,212,191,.35);display:grid;gap:8px}
.op-drill-result[hidden]{display:none!important}
.op-drill-result.is-miss{border-color:rgba(232,184,79,.45)}
.op-drill-res-h{margin:0;font:600 16.5px/1.3 "Barlow",system-ui,sans-serif;color:#5EEAD4}
.op-drill-result.is-miss .op-drill-res-h{color:#E8B84F}
.op-drill-res-p{margin:0;font:400 15px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-drill-next{margin-top:4px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.op-drill-bridge{padding:20px 22px;border-radius:10px;background:linear-gradient(135deg,rgba(232,184,79,.11),rgba(7,17,31,.94));border:1px solid rgba(232,184,79,.42);display:grid;gap:14px}
.op-drill-bridge[hidden]{display:none!important}
.op-bridge-copy{display:grid;gap:6px}
.op-bridge-copy b{font:600 18px/1.28 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-bridge-copy span{font:400 15px/1.52 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-bridge-pills{display:flex;flex-wrap:wrap;gap:8px}
.op-bpill{padding:5px 10px;border-radius:6px;font:600 11.5px/1.2 "IBM Plex Mono",ui-monospace,monospace;background:#07111F;border:1px solid rgba(243,237,226,.16);color:#94A3B8}
.op-bpill.is-ok{border-color:rgba(45,212,191,.48);color:#5EEAD4}
.op-bpill.is-trap{border-color:rgba(240,96,74,.48);color:#FCA5A5}
.op-bridge-acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
.op-bridge-sec{font:500 14.5px/1.4 "Barlow",system-ui,sans-serif;color:#E8B84F!important;text-decoration:underline!important;text-underline-offset:4px}

.op-trial-grid{margin-top:28px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);gap:28px 40px;align-items:start}
.op-tl{list-style:none;margin:0;padding:0;border-top:1px solid rgba(243,237,226,.12)}
.op-tl li{padding:16px 0;border-bottom:1px solid rgba(243,237,226,.12);display:grid;grid-template-columns:148px minmax(0,1fr);gap:8px 18px}
.op-tl-k{font:600 11.5px/1.3 "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;color:#E8B84F;white-space:nowrap}
.op-tl-d{display:block;margin-top:2px;font:500 13px/1.3 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.op-tl-t{margin:0;font:600 16px/1.3 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-tl-p{margin:4px 0 0;font:400 14.5px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-tl-p b{color:#F3EDE2;font-weight:600}

.op-inv-fig{margin:20px 0 0;border-radius:10px;overflow:hidden;border:1px solid rgba(243,237,226,.16);background:#131722;box-shadow:0 16px 34px -20px rgba(0,0,0,.75)}
.op-tv-head{padding:11px 16px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px 12px;font:600 13.5px/1.2 "Barlow",system-ui,sans-serif;color:#E2E8F0}
.op-tv-head span{font:500 11px/1 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#94A3B8}
.op-tv-body{display:grid;grid-template-columns:124px minmax(0,1fr)}
.op-tv-side{padding:12px 10px;border-right:1px solid rgba(255,255,255,.08);display:grid;gap:4px;align-content:start}
.op-tv-side-k{margin:0 0 4px;padding:0 8px;font:600 10px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#94A3B8}
.op-tv-nav{padding:7px 9px;border-radius:6px;font:500 12.5px/1.2 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-tv-nav.is-on{background:rgba(255,255,255,.09);color:#F8FAFC;font-weight:600}
.op-tv-list{padding:10px 14px 14px;display:grid;gap:2px}
.op-tv-cols{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;padding:4px 8px 6px;font:600 10px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#94A3B8}
.op-tv-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px;border-radius:6px;border-top:1px solid rgba(255,255,255,.05);font:500 13.5px/1.3 "Barlow",system-ui,sans-serif;color:#F1F5F9}
.op-tv-row-name{display:inline-flex;align-items:center;gap:8px;min-width:0}
.op-tv-author{font:500 12px/1.2 "IBM Plex Mono",ui-monospace,monospace;color:#60A5FA;white-space:nowrap}
.op-inv-fig figcaption{padding:10px 14px;display:flex;justify-content:space-between;gap:10px;font:500 11.5px/1.35 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8;background:#0B1A2E;border-top:1px solid rgba(243,237,226,.09)}
.op-inv-fig figcaption b{color:#E8B84F}

.op-trial-card{padding:26px 26px 24px;border-radius:12px;background:#0D1E36;border:1px solid rgba(232,184,79,.36);box-shadow:inset 0 2px 0 #E8B84F,0 24px 48px -24px rgba(0,0,0,.75)}
.op-tc-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid rgba(243,237,226,.12)}
.op-tc-k{margin:0;font:600 12px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
.op-tc-price{margin:0;font:700 28px/1 "IBM Plex Mono",ui-monospace,monospace;color:#F3EDE2}
.op-tc-price span{font:400 14px/1 "Barlow",system-ui,sans-serif;color:#94A3B8;margin-left:4px}
.op-tc-summary{margin:14px 0 0;padding:11px 14px;border-radius:8px;background:#07111F;border:1px solid rgba(243,237,226,.12);font:400 14.5px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-tc-summary b{color:#F3EDE2;font-weight:600}
.st-form{margin-top:18px;display:grid;gap:10px}
.st-label{font:600 14px/1.3 "Barlow",system-ui,sans-serif;color:#F3EDE2;margin-top:4px}
.st-input{width:100%;min-height:48px;padding:0 14px;border-radius:8px;border:1px solid rgba(243,237,226,.22);background:#07111F;color:#F3EDE2;font:500 16px/1.3 "IBM Plex Mono",ui-monospace,monospace;box-sizing:border-box}
.st-input:focus{outline:none;border-color:#E8B84F;box-shadow:0 0 0 2px rgba(232,184,79,.22)}
.st-help{margin:0;font:400 13px/1.45 "Barlow",system-ui,sans-serif;color:#94A3B8}
.st-err{margin:0;padding:8px 11px;border-radius:6px;background:rgba(240,96,74,.14);border:1px solid rgba(240,96,74,.45);font:500 13.5px/1.45 "Barlow",system-ui,sans-serif;color:#FECACA}
.st-preview{margin:2px 0 0;padding:9px 12px;border-radius:6px;background:rgba(45,212,191,.1);border:1px solid rgba(45,212,191,.35);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font:500 13px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#CCFBF1}
.st-preview a{color:#E8B84F!important;text-decoration:underline!important}
.st-soft-wrap{padding:10px 12px;border-radius:6px;background:rgba(232,184,79,.1);border:1px solid rgba(232,184,79,.35);display:grid;gap:8px}
.st-soft-msg{margin:0;font:400 13.5px/1.45 "Barlow",system-ui,sans-serif;color:#F7D88E}
.st-tick{display:flex;gap:10px;align-items:flex-start;font:400 13.5px/1.45 "Barlow",system-ui,sans-serif;color:#F3EDE2;cursor:pointer}
.st-tick input{width:18px;height:18px;margin-top:2px;flex:none;accent-color:#E8B84F}
.st-cta-row{margin-top:8px;display:grid;grid-template-columns:minmax(186px,.86fr) minmax(0,1.14fr);gap:12px;align-items:center}
.st-cta{width:100%;min-height:56px;padding:12px 16px;border:0;border-radius:8px;background:#E8B84F;color:#07111F;font:700 16px/1.15 "Barlow",system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-align:center;transition:background-color .15s ease}
.st-cta:hover{background:#F5CC6C}
.st-cta-trans{margin:0;padding:10px 12px;border-radius:8px;background:#07111F;border:1px solid rgba(232,184,79,.28);border-left:3px solid #E8B84F;font:400 12.5px/1.48 "Barlow",system-ui,sans-serif;color:#CBD5E1;display:flex;align-items:center}
.st-cta-trans strong{color:#F3EDE2;font-weight:600}
.st-reassure{margin:12px 0 0;text-align:center;font:500 12.5px/1.4 "IBM Plex Mono",ui-monospace,monospace;color:#94A3B8}
.st-annual-note{margin:12px 0 0;padding-top:12px;border-top:1px solid rgba(243,237,226,.1);font:400 13.5px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.st-annual-note b{color:#F3EDE2}
.st-annual-note a{color:#E8B84F!important}
.st-nojs{display:none}
.st-fine{margin:10px 0 0;font:400 13px/1.5 "Barlow",system-ui,sans-serif;color:#94A3B8}
.st-fine a{color:#CBD5E1!important}

.op-os-grid{margin-top:28px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.op-os-card{padding:22px 22px 20px;border-radius:10px;background:#0B1A2E;border:1px solid rgba(243,237,226,.11);display:flex;flex-direction:column;gap:10px}
.op-os-tag{margin:0;font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#E8B84F}
.op-os-card h3{margin:0;font:600 20px/1.2 "Barlow",system-ui,sans-serif!important;color:#F3EDE2!important}
.op-os-card p{margin:0;font:400 15px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-os-card a.op-os-link{margin-top:auto;padding-top:8px;font:600 14.5px/1.3 "Barlow",system-ui,sans-serif;color:#E8B84F!important;text-decoration:underline!important;text-underline-offset:4px}
.op-os-more{margin-top:18px;display:flex;flex-wrap:wrap;gap:10px 22px;font:500 15px/1.5 "Barlow",system-ui,sans-serif}
.op-os-more a{color:#F3EDE2!important}
.op-voices-grid{margin-top:24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.op-voice{margin:0;padding:24px;border-radius:10px;background:#0B1A2E;border:1px solid rgba(243,237,226,.12);display:flex;flex-direction:column;gap:14px}
.op-voice blockquote{margin:0;display:grid;gap:12px}
.op-voice-q{margin:0;font:500 18px/1.48 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-voice-ba{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:12px 0;border-top:1px solid rgba(243,237,226,.1);border-bottom:1px solid rgba(243,237,226,.1)}
.op-voice-ba dt{margin:0 0 4px;font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;color:#94A3B8}
.op-voice-ba dd{margin:0;font:400 14.5px/1.5 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-voice-also{margin:0;font:400 15px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-voice details{font:400 14.5px/1.55 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-voice summary{cursor:pointer;color:#E8B84F;font-weight:500}
.op-voice details p{margin:10px 0 0}
.op-voice figcaption{margin-top:auto;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font:600 14.5px/1.3 "Barlow",system-ui,sans-serif;color:#E8B84F}
.op-voice figcaption span{font:400 13.5px/1.3 "Barlow",system-ui,sans-serif;color:#94A3B8}
.op-voice-fine{margin:14px 0 0;font:400 13.5px/1.55 "Barlow",system-ui,sans-serif;color:#94A3B8}

.op-ment-box{margin-top:26px;padding:clamp(24px,3.5vw,34px);border-radius:12px;background:#0B1A2E;border:1px solid rgba(232,184,79,.28);display:grid;gap:22px}
.op-ment-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.op-mfact{padding:16px 18px;border-radius:8px;background:#07111F;border:1px solid rgba(243,237,226,.1);display:grid;gap:4px}
.op-mfact span{font:600 11px/1.2 "IBM Plex Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:#E8B84F}
.op-mfact b{font:600 18px/1.25 "Barlow",system-ui,sans-serif;color:#F3EDE2}
.op-mfact small{font:400 13.5px/1.45 "Barlow",system-ui,sans-serif;color:#94A3B8}
.op-ment-acts{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}
.op-ment-mail{font:500 15px/1.45 "Barlow",system-ui,sans-serif;color:#CBD5E1}
.op-ment-mail a{color:#E8B84F!important}

html .hm-mail .hm-in>div{border-top:1px solid rgba(243,237,226,.09);padding:52px 0 44px}
html .hm-mail{scroll-margin-top:72px}

@media (max-width:940px){
  .op-hero-grid,.op-trial-grid,.op-os-grid,.op-voices-grid,.op-ment-facts{grid-template-columns:minmax(0,1fr)}
  .op-desk-story{grid-template-columns:minmax(0,1fr);padding:20px}
  .op-founder-fig{max-width:220px}
  .op-drill-chips{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:640px){
  .op-tools-grid,.op-voice-ba,.st-cta-row{grid-template-columns:minmax(0,1fr)}
  .op-tv-body{grid-template-columns:minmax(0,1fr)}
  .op-tv-side{border-right:0;border-bottom:1px solid rgba(255,255,255,.08);display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 12px}
  .op-tv-side-k{margin:0;padding:0 4px 0 0}
  .op-tl li{grid-template-columns:minmax(0,1fr);gap:4px}
  .op-hero-acts .op-btn-gold,.op-hero-acts .op-btn-ghost,.op-ment-acts .op-btn-gold,.op-bridge-acts .op-btn-gold{width:100%;height:auto;padding:12px 16px;text-align:center;line-height:1.3}
  .op-drill-ctrl{width:100%;justify-items:start}
  .op-drill-status{width:100%;justify-content:space-between}
  .op-drill-tabs{width:100%}
  .op-dtab{flex:1 1 auto;padding:0 9px;font-size:12px}
  .op-drill-head,.op-drills-head,.op-drill-body,.op-trial-card{padding-inline:16px}
  .op-choice{flex:1 1 auto;padding:0 12px;font-size:14.5px}
}
`;

const HERO_WALK = MEDIA.hero_walkthrough || {};
const HERO_WALK_LEN = HERO_WALK.length || "4:03";
const HERO_VIDEO_INNER = HERO_WALK.src
  ? `<video id="op-hero-video" controls playsinline preload="metadata" poster="${H.esc(HERO_WALK.poster || "assets/walkthrough-sovereign-v1-poster.webp")}" width="1280" height="720"><source src="${H.esc(HERO_WALK.src)}" type="video/mp4"></video>
            <button type="button" class="op-video-scrim" id="op-video-play" hidden aria-label="Play 4-minute Gold walkthrough video">
              <span class="op-play-ring" aria-hidden="true"><svg viewBox="0 0 18 20" width="20" height="22" fill="none"><path d="M3 2l13 8-13 8V2z" fill="currentColor"/></svg></span>
              <span class="op-play-label">Play 4-Minute Walkthrough · Gold 30m (${H.esc(HERO_WALK_LEN)})</span>
            </button>`
  : `<img src="assets/tv-real/stack-11110.webp?v=d050" width="2048" height="1226" decoding="async" fetchpriority="high" alt="Real TradingView Gold 10-minute chart showing The Sovereign, The Hinge, The Gate, and The Ratchet">
            <a class="op-video-scrim" href="#gold-drills" aria-label="Try the 3 live Gold bar-close drills">
              <span class="op-play-ring" aria-hidden="true"><svg viewBox="0 0 18 20" width="20" height="22" fill="none"><path d="M3 2l13 8-13 8V2z" fill="currentColor"/></svg></span>
              <span class="op-play-label">3-Minute Walkthrough · Try 3 Real Gold Charts</span>
            </a>`;

const TOOLS_HTML = FOUR_TOOLS_CARDS.map(t => `<article class="op-tool-card">
          <div class="op-tool-top">
            <span class="op-tool-id"><i class="op-swatch" style="background:${t.color}" aria-hidden="true"></i>${t.num} · ${H.esc(t.name)}</span>
          </div>
          <div class="op-tool-shot">
            <img src="${t.img}" width="880" height="520" loading="lazy" decoding="async" alt="${H.esc(t.alt)}">
          </div>
          <span class="op-tool-cue"><i class="op-glyph op-glyph-${t.cueStyle}" aria-hidden="true"></i>${H.esc(t.cue)}</span>
          <h3>${H.esc(t.name)}</h3>
          <p class="op-tool-role">${H.esc(t.role)}</p>
          <p class="op-tool-desc">${H.esc(t.desc)}</p>
        </article>`).join("\n        ");

const FREE_HTML = FREE_SCRIPTS.map(s => `<article class="op-os-card">
          <p class="op-os-tag">${H.esc(s.tag)}</p>
          <h3>${H.esc(s.name)}</h3>
          <p>${H.esc(s.blurb)}</p>
          <a class="op-os-link" href="${s.url}" target="_blank" rel="sponsored noopener" data-tv="home-free-${H.esc(s.key)}">Open ${H.esc(s.name)} on TradingView</a>
        </article>`).join("\n        ");

const VOICES_HTML = SELECTED_VOICES.map(v => `<figure class="op-voice">
          <blockquote>
            <p class="op-voice-q">&ldquo;${H.esc(v.lead)}&rdquo;</p>
            ${v.before ? `<dl class="op-voice-ba"><div><dt>Before</dt><dd>${H.esc(v.before)}</dd></div><div><dt>Now</dt><dd>${H.esc(v.now)}</dd></div></dl>` : ""}
            ${v.also ? `<p class="op-voice-also">&ldquo;${H.esc(v.also)}&rdquo;</p>` : ""}
          </blockquote>
          ${v.paras ? `<details><summary>From a longer note. Read it in full</summary>${v.paras.map((p, idx, arr) => `<p>${idx === 0 ? "&ldquo;" : ""}${H.esc(p)}${idx === arr.length - 1 ? "&rdquo;" : ""}</p>`).join("")}</details>` : ""}
          <figcaption><b>${H.esc(v.who)}</b>${v.what ? `<span>${H.esc(v.what)}</span>` : ""}</figcaption>
        </figure>`).join("\n        ");

const FIRST_DRILL = DRILLS[0];
const DRILL_TABS_HTML = DRILLS.map((d, i) => `<button type="button" class="op-dtab" role="tab" data-drill-tab="${i}" aria-selected="${i === 0 ? "true" : "false"}">${H.esc(d.tab)}</button>`).join("");
const FIRST_CHIPS_HTML = FIRST_DRILL.chips.map(c => `<div class="op-dchip tone-${c.tone}"><span>${H.esc(c.tool)}</span><b>${H.esc(c.state)}</b></div>`).join("");

const INTERACTIVE_JS = `<script>
(function(){
  var DRILLS=${JSON.stringify(DRILLS)};
  function fmtOffset(days){
    var d=new Date();
    d.setHours(12,0,0,0);
    d.setDate(d.getDate()+days);
    return d.toLocaleDateString("en-GB",{day:"numeric",month:"short"});
  }
  function fmtLocalFull(days){
    var d=new Date();
    d.setDate(d.getDate()+days);
    try{
      return d.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
    }catch(e){
      return d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
    }
  }
  document.addEventListener("DOMContentLoaded",function(){
    try{
      var hash=location.hash||"";
      if(hash&&hash.length>1){
        var target=document.getElementById(hash.slice(1));
        if(target)setTimeout(function(){target.scrollIntoView({behavior:"auto",block:"start"});},40);
      }
    }catch(eH){}

    try{
      var d1=document.getElementById("st-tl-d1");
      var d5=document.getElementById("st-tl-d5");
      var d8=document.getElementById("st-tl-d8");
      var dd8=document.getElementById("st-disc-d8");
      var cd8=document.getElementById("st-cta-d8");
      if(d1)d1.textContent=fmtOffset(0);
      if(d5)d5.textContent=fmtOffset(5);
      if(d8)d8.textContent=fmtOffset(7);
      if(dd8)dd8.textContent="Day 8 ("+fmtOffset(7)+") ";
      if(cd8)cd8.textContent=fmtLocalFull(7);
    }catch(eD){}

    var heroVid=document.getElementById("op-hero-video");
    var heroPlay=document.getElementById("op-video-play");
    var heroPlayFired=false;
    function fireHeroPlay(){
      if(heroPlayFired)return;
      heroPlayFired=true;
      try{
        if(window.Refcarry&&typeof window.Refcarry.fireEvent==="function"){
          window.Refcarry.fireEvent("hero-video-play","Played 4-minute Sovereign Gold walkthrough");
        }else if(window.goatcounter&&typeof window.goatcounter.count==="function"){
          window.goatcounter.count({path:"ev/hero-video-play/site",title:"Played 4-minute Sovereign Gold walkthrough",event:true});
        }
      }catch(eVP){}
    }
    if(heroVid&&heroPlay){
      heroPlay.hidden=false;
      heroPlay.addEventListener("click",function(){
        heroPlay.hidden=true;
        fireHeroPlay();
        try{
          var p=heroVid.play();
          if(p&&typeof p.catch==="function")p.catch(function(){});
        }catch(eV){}
      });
      heroVid.addEventListener("play",function(){heroPlay.hidden=true;fireHeroPlay();});
    }else if(heroVid){
      heroVid.addEventListener("play",fireHeroPlay);
    }

    var idx=0,picks={},completedFired=false;
    var tabs=document.querySelectorAll("[data-drill-tab]");
    var img=document.getElementById("op-drill-img");
    var badge=document.getElementById("op-drill-badge");
    var meta=document.getElementById("op-drill-meta");
    var promptEl=document.getElementById("op-drill-prompt");
    var chipsEl=document.getElementById("op-drill-chips");
    var scoreEl=document.getElementById("op-drill-score");
    var progEl=document.getElementById("op-drill-prog");
    var progSegs=document.querySelectorAll("[data-prog-seg]");
    var choiceBtns=document.querySelectorAll("[data-drill-choice]");
    var resBox=document.getElementById("op-drill-result");
    var resH=document.getElementById("op-drill-res-h");
    var resP=document.getElementById("op-drill-res-p");
    var nextBtn=document.getElementById("op-drill-next");
    var nextRow=document.getElementById("op-drill-next-row");
    var bridgeEl=document.getElementById("op-drill-bridge");
    var bridgeH=document.getElementById("op-bridge-h");
    var bridgeSub=document.getElementById("op-bridge-sub");
    var bridgePills=document.getElementById("op-bridge-pills");

    function syncProgress(){
      if(progEl)progEl.textContent="Drill "+(idx+1)+" of "+DRILLS.length;
      for(var s=0;s<progSegs.length;s++){
        progSegs[s].classList.remove("is-now","is-ok","is-bad");
        if(picks[s]){
          progSegs[s].classList.add(picks[s]===DRILLS[s].answer?"is-ok":"is-bad");
        }else if(s===idx){
          progSegs[s].classList.add("is-now");
        }
      }
    }

    function updateScore(){
      var right=0,done=0,missed=[];
      for(var k=0;k<DRILLS.length;k++){
        if(picks[k]){
          done++;
          if(picks[k]===DRILLS[k].answer)right++;
          else missed.push(DRILLS[k]);
        }
      }
      if(scoreEl)scoreEl.textContent="Score: "+right+" / "+DRILLS.length;
      syncProgress();
      if(bridgeEl&&(picks[DRILLS.length-1]||done===DRILLS.length)){
        bridgeEl.hidden=false;
        var head="",sub="";
        if(done===DRILLS.length){
          if(right===3){
            head="Score: 3 / 3 · Clean London desk read.";
            sub="You dodged the failed mid-candle spike, respected the defended floor, and sat flat when The Gate and The Ratchet fought in opposite colors. Put all four overlays on your live TradingView charts free for 7 days.";
          }else if(right===2){
            head="Score: 2 / 3 · Sharp eye, and one trap still tagged you.";
            sub=missed[0].trapLine+" Load the 4 quiet tools so your chart waits for candle close automatically.";
          }else if(right===1){
            head="Score: 1 / 3 · Two common traps caught you here.";
            sub="You got tagged by "+missed[0].trapShort+" and "+missed[1].trapShort+". Put all four tools on your screen to filter mid-candle spikes and opposite-color chop.";
          }else{
            head="Score: 0 / 3 · Mid-candle spikes and opposite-color chop caught every call.";
            sub="Most traders drop their week inside those exact three spots: failed spikes above the tide, fading defended floors, and trading when The Gate and The Ratchet fight in opposite colors.";
          }
        }else{
          head="Drill 3 done · Score so far: "+right+" / "+done+" ("+(DRILLS.length-done)+" chart left above).";
          sub=(picks[2]===DRILLS[2].answer?"You nailed Drill 3 by sitting flat when The Gate and The Ratchet fought in opposite colors. ":DRILLS[2].trapLine+" ")+"Finish the remaining chart above or load all four tools on TradingView now.";
        }
        if(bridgeH)bridgeH.textContent=head;
        if(bridgeSub)bridgeSub.textContent=sub;
        if(bridgePills){
          bridgePills.innerHTML="";
          for(var p=0;p<DRILLS.length;p++){
            var tag=document.createElement("span");
            var st=picks[p]?(picks[p]===DRILLS[p].answer?"Clean read":"Trap caught"):"Not tried";
            tag.className="op-bpill"+(picks[p]?(picks[p]===DRILLS[p].answer?" is-ok":" is-trap"):"");
            tag.textContent="Drill "+(p+1)+": "+st;
            bridgePills.appendChild(tag);
          }
        }
      }
      if(done===DRILLS.length&&!completedFired){
        completedFired=true;
        try{if(window.Refcarry&&typeof window.Refcarry.fireEvent==="function")window.Refcarry.fireEvent("playbook-sim-complete","Completed 3 Gold bar-close drills");}catch(eB){}
      }
    }

    function renderDrill(i){
      idx=i;
      var d=DRILLS[i];
      var picked=picks[i]||null;
      for(var t=0;t<tabs.length;t++){
        tabs[t].setAttribute("aria-selected",t===i?"true":"false");
        if(picks[t])tabs[t].classList.add("is-done");
      }
      syncProgress();
      if(img){
        img.src=picked?d.afterImg:d.beforeImg;
        img.alt=picked?d.afterAlt:d.beforeAlt;
      }
      if(badge)badge.textContent=picked?"AFTER · REAL NEXT CANDLES":"BEFORE · FROZEN AT CANDLE CLOSE";
      if(meta)meta.textContent=d.meta;
      if(promptEl)promptEl.textContent=d.prompt;
      if(chipsEl){
        chipsEl.innerHTML="";
        for(var c=0;c<d.chips.length;c++){
          var div=document.createElement("div");
          div.className="op-dchip tone-"+d.chips[c].tone;
          var sp=document.createElement("span");sp.textContent=d.chips[c].tool;
          var b=document.createElement("b");b.textContent=d.chips[c].state;
          div.appendChild(sp);div.appendChild(b);chipsEl.appendChild(div);
        }
      }
      for(var j=0;j<choiceBtns.length;j++){
        var btn=choiceBtns[j],val=btn.getAttribute("data-drill-choice");
        btn.classList.remove("is-picked","is-right","is-wrong");
        if(picked){
          if(val===d.answer)btn.classList.add("is-right");
          else if(val===picked)btn.classList.add("is-wrong");
        }
      }
      if(resBox){
        if(picked){
          var ok=picked===d.answer;
          resBox.hidden=false;
          resBox.classList.toggle("is-miss",!ok);
          if(resH)resH.textContent=ok?d.rightHead:d.wrongHead;
          if(resP)resP.textContent=d.explain;
          if(nextBtn){
            nextBtn.hidden=(i>=DRILLS.length-1);
          }
          if(nextRow){
            nextRow.hidden=Boolean(bridgeEl&&!bridgeEl.hidden&&(i>=DRILLS.length-1));
          }
        }else{
          resBox.hidden=true;
        }
      }
    }

    for(var t=0;t<tabs.length;t++){
      (function(ti){tabs[ti].addEventListener("click",function(){renderDrill(ti);});})(t);
    }
    for(var j=0;j<choiceBtns.length;j++){
      choiceBtns[j].addEventListener("click",function(){
        picks[idx]=this.getAttribute("data-drill-choice");
        updateScore();
        renderDrill(idx);
      });
    }
    if(nextBtn){
      nextBtn.addEventListener("click",function(){
        if(idx<DRILLS.length-1)renderDrill(idx+1);
      });
    }

    var mentBtn=document.getElementById("op-ment-apply");
    if(mentBtn){
      mentBtn.addEventListener("click",function(){
        try{if(window.Refcarry&&typeof window.Refcarry.fireEvent==="function")window.Refcarry.fireEvent("mentorship-apply-click","1:1 Mentorship application click");}catch(eM){}
      });
    }

    var RC=window.Refcarry;
    var form=document.getElementById("st-form");
    var emailInp=document.getElementById("st-email");
    var emailErr=document.getElementById("st-email-err");
    var retryNote=document.getElementById("st-retry-note");
    var inp=document.getElementById("st-u");
    var err=document.getElementById("st-err");
    var prev=document.getElementById("st-preview");
    var prevU=document.getElementById("st-preview-u");
    var prevA=document.getElementById("st-preview-a");
    var softWrap=document.getElementById("st-soft-wrap");
    var softMsg=document.getElementById("st-soft-msg");
    var tick=document.getElementById("st-tick");
    if(!RC||!form||!inp)return;

    var initQ=location.search||(location.hash&&location.hash.indexOf("?")>=0?location.hash.slice(location.hash.indexOf("?")):"");
    var rawTag=RC.resolveTag?RC.resolveTag(initQ):RC.tagFrom(initQ);
    var effTag=RC.pick(rawTag,"start");
    var baseCheckout=RC.rewrite(RC.SET,location.href,effTag)||RC.SET;

    function trackGC(p,t){
      try{if(window.goatcounter&&typeof window.goatcounter.count==="function")window.goatcounter.count({path:p,title:t,event:true});}catch(e){}
    }
    function showEmailErr(msg){
      if(!emailErr||!emailInp)return;
      emailErr.textContent=msg;
      emailErr.hidden=false;
      emailInp.setAttribute("aria-invalid","true");
    }
    function clearEmailErr(){
      if(!emailErr||!emailInp)return;
      emailErr.hidden=true;
      emailInp.removeAttribute("aria-invalid");
    }
    function showBlock(msg){
      prev.hidden=true;
      softWrap.hidden=true;
      err.textContent=msg;
      err.hidden=false;
      inp.setAttribute("aria-invalid","true");
    }
    function refresh(liveOnly){
      var raw=inp.value;
      if(!raw||!raw.trim()){
        prev.hidden=true;
        softWrap.hidden=true;
        if(liveOnly){err.hidden=true;inp.removeAttribute("aria-invalid");}
        return null;
      }
      var c=RC.checkUser(raw);
      if(c.block){
        if(!liveOnly)showBlock(c.block);
        else{prev.hidden=true;softWrap.hidden=true;}
        return c;
      }
      err.hidden=true;
      inp.removeAttribute("aria-invalid");
      prevU.textContent="Adding 4 tools to TradingView user: "+c.name;
      prevA.href="https://www.tradingview.com/u/"+encodeURIComponent(c.name)+"/?aff_id=1174265";
      prev.hidden=false;
      if(c.soft){softMsg.textContent=c.soft;softWrap.hidden=false;}
      else{softWrap.hidden=true;tick.checked=false;}
      return c;
    }
    function launchCheckoutFailOpen(destUrl){
      if(!destUrl)return;
      var done=false;
      function go(){if(done)return;done=true;location.href=destUrl;}
      var timer=setTimeout(go,400);
      try{
        var evPath=typeof RC.fireEvent==="function"?RC.fireEvent("stripe-trial-click","Validated Stripe trial checkout click",rawTag):"ev/stripe-trial-click/direct";
        if(typeof RC.fireEvent!=="function")trackGC(evPath,"Validated Stripe trial checkout click");
        if(navigator&&typeof navigator.sendBeacon==="function"){
          navigator.sendBeacon("https://thesimplifier.goatcounter.com/count?p="+encodeURIComponent(evPath)+"&e=true&t="+encodeURIComponent("Validated Stripe trial checkout click"));
        }
      }catch(eB){}
      setTimeout(function(){clearTimeout(timer);go();},90);
    }

    try{
      var savedU=sessionStorage.getItem("tsv_tvu");
      if(savedU&&!inp.value){inp.value=savedU;refresh(true);}
      var savedE=sessionStorage.getItem("tsv_email");
      if(emailInp&&savedE&&!emailInp.value)emailInp.value=savedE;
      if(retryNote&&/[?&]ref=stripe-retry(?:&|$)/i.test(location.search||""))retryNote.hidden=false;
    }catch(eS){}

    if(emailInp){
      emailInp.addEventListener("input",function(){if(RC.validEmail&&RC.validEmail(emailInp.value))clearEmailErr();});
      emailInp.addEventListener("blur",function(){
        var v=RC.cleanEmail?RC.cleanEmail(emailInp.value):(emailInp.value||"").trim();
        if(v)emailInp.value=v;
        if(v&&RC.validEmail&&!RC.validEmail(v))showEmailErr("Enter a valid email address so Stripe can send your receipt and Day 5 reminder.");
      });
    }
    inp.addEventListener("input",function(){
      var v=inp.value||"";
      if(!/tradingview\\.com\\/u\\//i.test(v)){
        var cl=v.replace(/\\s+/g,"").replace(/^@+/,"");
        if(cl!==v)inp.value=cl;
      }
      refresh(true);
    });
    inp.addEventListener("blur",function(){
      if(!inp.value.trim())return;
      var c=RC.checkUser(inp.value);
      if(c.name&&!c.block)inp.value=c.name;
      refresh(false);
    });

    form.addEventListener("submit",function(e){
      e.preventDefault();
      var emRaw=emailInp?(RC.cleanEmail?RC.cleanEmail(emailInp.value):(emailInp.value||"").trim()):"";
      if(emailInp){
        emailInp.value=emRaw;
        if(!emRaw||(RC.validEmail&&!RC.validEmail(emRaw))){
          showEmailErr("Enter a valid email address so Stripe pre-fills your checkout and sends your Day 5 reminder.");
          emailInp.focus();
          return;
        }
        clearEmailErr();
      }
      var rawVal=inp.value||"";
      if(!rawVal.trim()){
        showBlock("Enter your exact TradingView username so all four tools activate automatically.");
        inp.focus();
        return;
      }
      var c=RC.checkUser(rawVal);
      if(c.name)inp.value=c.name;
      if(c.block){showBlock(c.block);inp.focus();return;}
      refresh(true);
      if(c.soft&&!tick.checked){softMsg.textContent=c.soft;softWrap.hidden=false;tick.focus();return;}
      var nextUrl=RC.withUser(baseCheckout,c.name,emRaw);
      if(!nextUrl){showBlock(RC.MSG.chars);inp.focus();return;}
      try{
        sessionStorage.setItem("tsv_tvu",c.name);
        if(emRaw)sessionStorage.setItem("tsv_email",emRaw);
      }catch(e2){}
      launchCheckoutFailOpen(nextUrl);
    });
  });
})();
</script>`;

const MAIN_HTML = `<main id="main" class="hm" tabindex="-1">
  <section class="op-hero" aria-labelledby="hero-h1">
    <div class="op-wrap op-hero-grid">
      <div>
        <p class="op-kicker">LONDON METALS DESK (2003 TO 2013) · BAR-CLOSE TOOLS</p>
        <h1 class="op-h1" id="hero-h1">Stop guessing where price goes next. Read where big money just moved.</h1>
        <p class="op-hero-sub">Four quiet TradingView tools built from ten years behind a London metals derivatives desk. No buy or sell arrows. No clicking inside unfinished candles. Every level waits for the candle to close.</p>
        <div class="op-hero-acts">
          <a class="op-btn-gold" href="#trial" data-tv="home-hero-trial">${H.BUY}</a>
          <a class="op-btn-ghost" href="#how-it-works">See how it works</a>
        </div>
        <div class="op-hero-trust">
          <span><b>EUR 0.00</b> today</span>
          <span>Under 60s setup</span>
          <span>TradingView Essential</span>
          <span>2-click cancel</span>
        </div>
      </div>

      <div class="op-video-shell" id="hero-video-slot" data-video-slot="bradley-3min">
        <div class="op-video-top">
          <span class="op-video-dot"><i aria-hidden="true"></i>LIVE GOLD 30M · 4-TOOL DESK SUITE</span>
          <span>${H.esc(HERO_WALK_LEN)} WALKTHROUGH</span>
        </div>
        <div class="op-video-slot">
          ${HERO_VIDEO_INNER}
        </div>
        <div class="op-video-cap">
          <span><b>4-minute screen-share walkthrough:</b> how the four tools read Gold on bar close.</span>
          <a href="#gold-drills">Try 3 Gold drills</a>
        </div>
      </div>
    </div>
  </section>

  <section class="op-sec" id="how-it-works" aria-labelledby="how-h">
    <div class="op-wrap">
      <p class="op-kicker">HOW IT WORKS</p>
      <h2 class="op-h2" id="how-h">Ten years on a London metals desk taught one rule: wait for the candle to close.</h2>
      <p class="op-lede">Most traders pile overlapping indicators onto a chart until five lines argue inside the same unfinished bar. We split the chart into four quiet tools, each doing one clear job after the candle closes.</p>

      <div class="op-desk-story">
        <div class="op-desk-copy">
          <p class="op-desk-kicker">BUILT BY A FORMER LONDON METALS DEALER (2003 TO 2013)</p>
          <p>From <b>2003 to 2013</b>, I worked behind a London metals derivatives desk watching bullion banks and futures desks clear institutional size in Gold and Silver. Big desks do not chase sudden green candles in thin air. They wait at known stop-loss levels, let rushed orders fill their size, and move after the candle closes. The Desk Suite puts that same read on your own TradingView screen across Gold, Silver, US indices, FX, or Bitcoin.</p>
          <p class="op-desk-byline"><strong>Bradley van Eden</strong> · London metals derivatives desk, 2003 to 2013</p>
        </div>
        <figure class="op-founder-fig">
          <img src="terrace_2026-12-30-620.webp" srcset="terrace_2026-12-30-400.webp 400w, terrace_2026-12-30-620.webp 620w" sizes="(max-width: 940px) 220px, 196px" width="620" height="775" loading="lazy" decoding="async" alt="Bradley van Eden, former London metals derivatives desk dealer, seated outdoors on a coastal terrace with an open laptop and espresso">
        </figure>
      </div>

      <div class="op-tools-grid" aria-label="The four single-job Desk Suite tools">
        ${TOOLS_HTML}
      </div>

      <div class="op-drills" id="gold-drills" aria-labelledby="drills-h">
        <div class="op-drills-head">
          <div>
            <p class="op-kicker" style="margin-bottom:4px">30-SECOND LONDON DESK EYE TEST</p>
            <h3 id="drills-h">The 30-Second London Desk Eye Test: Would You Buy, Sell, or Sit Flat?</h3>
          </div>
          <div class="op-drill-ctrl">
            <div class="op-drill-status">
              <span class="op-drill-prog" id="op-drill-prog" aria-live="polite">Drill 1 of 3</span>
              <span class="op-prog-track" aria-hidden="true"><i class="op-prog-seg is-now" data-prog-seg="0"></i><i class="op-prog-seg" data-prog-seg="1"></i><i class="op-prog-seg" data-prog-seg="2"></i></span>
              <span class="op-drill-score" id="op-drill-score">Score: 0 / 3</span>
            </div>
            <div class="op-drill-tabs" role="tablist" aria-label="Select Gold bar-close drill">
              ${DRILL_TABS_HTML}
            </div>
          </div>
        </div>
        <div class="op-drill-body">
          <div class="op-drill-bar">
            <span id="op-drill-meta">${H.esc(FIRST_DRILL.meta)}</span>
            <span>Pick Buy, Sell, or Sit Flat to reveal the real next candles</span>
          </div>
          <div class="op-drill-stage">
            <img id="op-drill-img" src="${FIRST_DRILL.beforeImg}" width="1600" height="928" loading="eager" decoding="async" alt="${H.esc(FIRST_DRILL.beforeAlt)}">
            <span class="op-drill-badge" id="op-drill-badge">BEFORE · FROZEN AT CANDLE CLOSE</span>
          </div>
          <p class="op-drill-prompt" id="op-drill-prompt">${H.esc(FIRST_DRILL.prompt)}</p>
          <div class="op-drill-chips" id="op-drill-chips">${FIRST_CHIPS_HTML}</div>
          <div class="op-drill-choices" role="group" aria-label="Your bar-close decision">
            <button type="button" class="op-choice" data-drill-choice="long">Buy (Long)</button>
            <button type="button" class="op-choice" data-drill-choice="short">Sell (Short)</button>
            <button type="button" class="op-choice" data-drill-choice="flat">Sit Flat</button>
          </div>
          <div class="op-drill-result" id="op-drill-result" hidden aria-live="polite">
            <p class="op-drill-res-h" id="op-drill-res-h"></p>
            <p class="op-drill-res-p" id="op-drill-res-p"></p>
            <div class="op-drill-next" id="op-drill-next-row">
              <button type="button" class="op-btn-ghost" id="op-drill-next">Next Gold chart</button>
              <a class="op-btn-gold" href="#trial" data-tv="home-drill-trial">${H.BUY}</a>
            </div>
          </div>
          <div class="op-drill-bridge" id="op-drill-bridge" hidden aria-live="polite">
            <div class="op-bridge-copy">
              <b id="op-bridge-h">Finished the London Desk Eye Test? Put the 4 tools on your own screen.</b>
              <span id="op-bridge-sub">Start free on TradingView for 7 days, or get Sunday evening Gold levels in plain English first.</span>
            </div>
            <div class="op-bridge-pills" id="op-bridge-pills"></div>
            <div class="op-bridge-acts">
              <a class="op-btn-gold" href="#trial" data-tv="home-drill-bridge-trial">Load All 4 Tools Free on Your TradingView Chart (EUR 0.00 Today)</a>
              <a class="op-bridge-sec" href="#sunday-note">Not ready yet? Get the free Sunday Gold Game Plan</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="op-sec" id="testimonials" aria-labelledby="voices-h">
    <div class="op-wrap">
      <p class="op-kicker">CLIENT FEEDBACK</p>
      <h2 class="op-h2" id="voices-h">In their own words</h2>
      <div class="op-voices-grid">
        ${VOICES_HTML}
      </div>
      <p class="op-voice-fine">${H.esc(VOICE_DISCLOSURE)}</p>
    </div>
  </section>

  <section class="op-sec" id="trial" aria-labelledby="trial-h">
    <div class="op-wrap">
      <p class="op-kicker">7-DAY FREE TRIAL · AUTO-PROVISIONED IN UNDER 60 SECONDS</p>
      <h2 class="op-h2" id="trial-h">Load all 4 tools on your TradingView chart free for 7 days.</h2>
      <p class="op-lede">Test the full Desk Suite on your own live Gold, index, or FX charts at zero cost today. All four tools fit comfortably inside TradingView Essential with one slot left over.</p>

      <div class="op-trial-grid">
        <div>
          <ol class="op-tl" aria-label="7-day trial timeline">
            <li>
              <div><span class="op-tl-k">Day 0 · Today</span><span class="op-tl-d" id="st-tl-d1">Today</span></div>
              <div><p class="op-tl-t">EUR 0.00 charged today</p><p class="op-tl-p">All four invite-only scripts unlock automatically under TradingView Invite-Only Scripts in under 60 seconds, alongside 10 starter Execution Dojo drills.</p></div>
            </li>
            <li>
              <div><span class="op-tl-k">Day 5 · Reminder</span><span class="op-tl-d" id="st-tl-d5">In 5 days</span></div>
              <div><p class="op-tl-t">Automatic Stripe email reminder</p><p class="op-tl-p">Stripe emails you ahead of Day 8 so nothing ever renews by surprise. Cancel in 2 clicks inside Stripe Billing Portal before Day 8 for zero charge.</p></div>
            </li>
            <li>
              <div><span class="op-tl-k">Day 8 · Founding 15</span><span class="op-tl-d" id="st-tl-d8">In 7 days</span></div>
              <div><p class="op-tl-t">EUR 99.00/mo VAT included</p><p class="op-tl-p">${H.foundingHtml()}</p></div>
            </li>
          </ol>

          <figure class="op-inv-fig" aria-label="TradingView Invite-Only Scripts menu showing all four Desk Suite tools unlocked">
            <div class="op-tv-head">
              <div>Indicators, metrics, and strategies</div>
              <span>Invite-only · 4 of 4 unlocked</span>
            </div>
            <div class="op-tv-body">
              <div class="op-tv-side" aria-hidden="true">
                <p class="op-tv-side-k">Personal</p>
                <div class="op-tv-nav">Favorites</div>
                <div class="op-tv-nav">My scripts</div>
                <div class="op-tv-nav is-on">Invite-only</div>
              </div>
              <div class="op-tv-list">
                <div class="op-tv-cols"><span>Script name</span><span>Author</span></div>
                <div class="op-tv-row"><span class="op-tv-row-name"><i class="op-swatch" style="background:#E8B84F" aria-hidden="true"></i>The Sovereign [TheSimplifier7]</span><span class="op-tv-author">TheSimplifier7</span></div>
                <div class="op-tv-row"><span class="op-tv-row-name"><i class="op-swatch" style="background:#60A5FA" aria-hidden="true"></i>The Hinge [TheSimplifier7]</span><span class="op-tv-author">TheSimplifier7</span></div>
                <div class="op-tv-row"><span class="op-tv-row-name"><i class="op-swatch" style="background:#2DD4BF" aria-hidden="true"></i>The Gate [TheSimplifier7]</span><span class="op-tv-author">TheSimplifier7</span></div>
                <div class="op-tv-row"><span class="op-tv-row-name"><i class="op-swatch" style="background:#F0604A" aria-hidden="true"></i>The Ratchet [TheSimplifier7]</span><span class="op-tv-author">TheSimplifier7</span></div>
              </div>
            </div>
            <figcaption><span><b>TRADINGVIEW INVITE-ONLY</b> · AUTO-UNLOCKED IN UNDER 60S</span><span>4 TOOLS</span></figcaption>
          </figure>
        </div>

        <aside class="op-trial-card" data-start-inline aria-labelledby="tc-h">
          <div class="op-tc-top">
            <p class="op-tc-k" id="tc-h">Activate 7-Day Free Trial</p>
            <p class="op-tc-price">EUR 0.00<span>today</span></p>
          </div>

          <p class="op-tc-summary"><b>EUR 0.00 today</b> for 7 days, then EUR 99.00/mo VAT included for the first 15 Founding members starting <span id="st-disc-d8">Day 8</span>&nbsp;(then EUR 149.00/mo). Cancel in 2 clicks before Day 8.</p>

          <p id="st-retry-note" class="st-preview" hidden>Your email and TradingView username are ready below to resume your EUR 0.00 trial.</p>

          <form id="st-form" class="st-form" novalidate>
            <label class="st-label" for="st-email">Email address</label>
            <input id="st-email" class="st-input" type="email" name="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you@domain.com" aria-describedby="st-email-help">
            <p id="st-email-help" class="st-help">Pre-filled in Stripe Checkout for your receipt and Day 5 reminder.</p>
            <p id="st-email-err" class="st-err" role="alert" hidden></p>

            <label class="st-label" for="st-u">Exact TradingView username</label>
            <input id="st-u" class="st-input" type="text" name="tvu" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="e.g. TheSimplifier7" aria-describedby="st-help">
            <p id="st-help" class="st-help">Username only, never your password. Tools activate automatically on this profile.</p>
            <p id="st-preview" class="st-preview" hidden><span id="st-preview-u"></span><a id="st-preview-a" href="https://www.tradingview.com/?aff_id=1174265" target="_blank" rel="noopener">Verify profile</a></p>
            <p id="st-err" class="st-err" role="alert" hidden></p>
            <div id="st-soft-wrap" class="st-soft-wrap" hidden>
              <p id="st-soft-msg" class="st-soft-msg"></p>
              <label class="st-tick" for="st-tick"><input id="st-tick" type="checkbox"><span>I opened my TradingView profile and confirmed this exact username.</span></label>
            </div>
            <div class="st-cta-row">
              <button type="submit" id="st-submit" class="st-cta">${H.BUY}</button>
              <p class="st-cta-trans" id="st-cta-trans"><span>EUR 0.00 due today · 7 full days free · First EUR 99.00 Founding 15 charge on <strong id="st-cta-d8">Day 8</strong> unless canceled in 2 clicks · Unlocked on TradingView in &lt;60s + personal 60s ticker check from Bradley</span></p>
            </div>
          </form>

          <p class="st-nojs"><a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-ref="start" data-tv="home-trial-nojs">${H.BUY}</a></p>
          <p class="st-reassure">Apple Pay · Google Pay · Stripe Link · Card</p>
          <p class="st-annual-note"><b>Prefer annual billing (EUR 990/yr VAT included)?</b> Save two months on the first 15 annual seats (<a href="${H.ANNUAL.mailto}">request annual Stripe link</a>).</p>
          <p class="st-fine"><a href="terms.html">Terms of sale</a> · <a href="privacy.html">Privacy</a> · <a href="dojo.html">Execution Dojo</a> · <a href="record.html">Public Record</a></p>
        </aside>
      </div>
    </div>
  </section>

  <section class="op-sec" id="open-source" aria-labelledby="os-h">
    <div class="op-wrap">
      <p class="op-kicker">FREE OPEN-SOURCE TRADINGVIEW SCRIPTS</p>
      <h2 class="op-h2" id="os-h">Want to inspect our bar-close code free first?</h2>
      <p class="op-lede">Start with our public open-source scripts on TradingView. Every line of Pine Script is open to inspect, runs free on your chart, and never erases broken levels in hindsight.</p>

      <div class="op-os-grid">
        ${FREE_HTML}
      </div>

      <div class="op-os-more">
        <a href="${H.TV}" target="_blank" rel="sponsored noopener" data-tv="home-all-free">Browse all 11 free scripts on TradingView</a>
        <a href="caliper.html">Open The Caliper position-size calculator</a>
      </div>
    </div>
  </section>

  <section class="op-sec" id="mentorship" aria-labelledby="ment-h">
    <div class="op-wrap">
      <p class="op-kicker">1-ON-1 DESK MENTORSHIP · BY APPLICATION</p>
      <h2 class="op-h2" id="ment-h">Private 1-on-1 instruction directly with Bradley.</h2>
      <p class="op-lede">Built for experienced traders who want a calm, repeatable bar-close decision routine tailored to their own risk and schedule rather than another recorded video course or crowded group chat.</p>

      <div class="op-ment-box">
        <div class="op-ment-facts">
          <div class="op-mfact">
            <span>STRUCTURE</span>
            <b>24 private sessions</b>
            <small>12 weeks of direct 1-on-1 chart reviews and live workflow building.</small>
          </div>
          <div class="op-mfact">
            <span>TUITION</span>
            <b>EUR 6,000 plus VAT</b>
            <small>VAT applied where applicable. Includes the full Desk Suite and 116-drill Dojo.</small>
          </div>
          <div class="op-mfact">
            <span>CAPACITY</span>
            <b>By application only</b>
            <small>Strictly capped at 5 active mentees at one time so every seat stays hands-on.</small>
          </div>
        </div>
        <div class="op-ment-acts">
          <a class="op-btn-gold" id="op-ment-apply" href="${TALLY_URL}" target="_blank" rel="noopener" data-x="home-mentorship-apply">Apply for 1:1 Mentorship</a>
          <p class="op-ment-mail">Questions before applying? Email <a href="mailto:hello@thesimplifier7.com?subject=1%3A1%20Desk%20Mentorship%20Inquiry">hello@thesimplifier7.com</a></p>
        </div>
      </div>
    </div>
  </section>

  ${H.signup("home-mid", { last: true })}
</main>`;

const KEEP_IDS = [...new Set([...MAIN_HTML.matchAll(/\sid="([^"]+)"/g)].map(m => "#" + m[1]))];
const KEEP_OBJ = "{" + KEEP_IDS.map(x => `${JSON.stringify(x)}:1`).join(",") + "}";

const PRE_SCRIPT = `<script>(function(){var keep=${KEEP_OBJ};var h=location.hash||"";if(h&&h.indexOf("?")>0){var i=h.indexOf("?"),anc=h.slice(0,i),q=h.slice(i+1);try{var sp=new URLSearchParams(location.search||"");new URLSearchParams(q).forEach(function(v,k){if(!sp.has(k))sp.set(k,v);});var ns=sp.toString();history.replaceState(null,"",location.pathname+(ns?"?"+ns:"")+anc);h=anc;}catch(e){}}if(h&&!keep[h]&&/^#(r-|m-|w-)/.test(h))location.replace("record.html"+(location.search||"")+h);})();</script>`;

const html = H.leanHead({
  title: "The Simplifier · Read Where Big Money Just Moved on TradingView",
  description: "Four simple bar-close TradingView tools built from ten years on a London metals desk (2003 to 2013). EUR 0.00 today for a 7-day free trial, free open-source scripts, and 1-on-1 desk mentorship.",
  socialTitle: "The Simplifier · Stop Guessing Where Price Goes Next",
  socialDescription: "Read where big money just moved on confirmed candle closes. 7-day free TradingView trial, free open-source tools, and 1:1 desk mentorship.",
  canonical: SITE,
  image: OG_IMG,
  alt: "The Simplifier 4-Tool Desk Suite (The Sovereign, The Hinge, The Gate, The Ratchet) on a live TradingView 30-minute Gold chart.",
  css: CSS,
  pre: PRE_SCRIPT
}) + `
${H.top("home", "home")}
${MAIN_HTML}
${H.tail("home")}
${INTERACTIVE_JS}
</body>
</html>
`;

fs.writeFileSync(path.join(HERE, "index.html"), html);
console.log("index.html: D-098 1-page layman storefront written.");
