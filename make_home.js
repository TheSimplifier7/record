#!/usr/bin/env node
/* =========================================================================
   make_home.js  ·  20 December 2026, MINIMALIST ARCHITECTURAL REBUILD

   Writes index.html from record.json, daily.json, daily.js, tools.json and
   house_parts.js. Open #FAF8F4 stone planes separated by crisp 1px #D8D2C5
   hairlines, commanding Barlow Condensed display typography, and Retina
   96-bar / 64-bar HTML5 <canvas> Pure-Light glass via terminal_optics.js.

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
const byToolName = name => SET.find(x => x.name === name) || SET[0];

const STACK_LAYERS = [
  {
    idx: 0,
    tag: "0 · Bare",
    name: "Bare 6m",
    label: "0 Bare 6m Candles",
    rule: "10:00 to 12:45 CET: 3-hour trap (3,642 to 3,650.5) catches 4 dip-buys before breaking to 3,637.10."
  },
  {
    idx: 1,
    tag: "1 · Free",
    name: "Furnace",
    label: "1 Free: The Furnace",
    rule: "3,691.0 trap swept (-$47), 3,643.5 harvested at 09:45, untouched 3,626.5 to 3,629.0 pocket below."
  },
  {
    idx: 2,
    tag: "2 · Shift",
    name: "+ Hinge",
    label: "2 + The Hinge",
    rule: "06:00 rejects 3,666.5 Hinge plane; 12:55 to 13:39 breakdown steps plane down cleanly to 3,655.5."
  },
  {
    idx: 3,
    tag: "3 · 2H Mean",
    name: "+ Fan",
    label: "3 + The Fan",
    rule: "2-hour bullion mean slopes down overhead from 3,682.0 to 3,650.5, keeping structural bias short."
  },
  {
    idx: 4,
    tag: "4 · 5-Clock",
    name: "+ Gate",
    label: "4 + The Gate",
    rule: "Coral permission beam and 3+2 LED spine block long entries across all four midday trap bounces."
  },
  {
    idx: 5,
    tag: "5 · Suite",
    name: "+ Ratchet",
    label: "5 + The Ratchet",
    rule: "Dashed ceiling holds 3,647.0 across the trap, tightening to 3,641.0 on the 3,637.10 breakdown."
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
/* ================================================================ Minimalist Architectural Homepage (20 Dec 2026) */
.hm{padding:0 0 clamp(32px,4vw,56px)}
.hm-in{max-width:74rem;margin:0 auto;padding-inline:clamp(16px,3.6vw,40px)}
.arch-sec,.hm-proof{margin-top:clamp(72px,8vw,116px);scroll-margin-top:96px}
.arch-head{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:16px 40px;align-items:end;padding-top:24px;border-top:1px solid var(--ds-hair);margin:0 0 clamp(28px,3.2vw,40px)}
html.ds-arch body .arch-k{margin:0 0 8px;font:600 11.5px/1.3 var(--c-fig)!important;letter-spacing:.08em!important;text-transform:uppercase!important;color:var(--ds-gold-ink)!important}
html.ds-arch body .ds-navy .arch-k{color:#E8B84F!important}
html.ds-arch body .arch-h2{margin:0;font:700 clamp(2rem,3.6vw,3rem)/.96 var(--ds-cond)!important;letter-spacing:-.028em!important;text-transform:uppercase!important;color:var(--ds-ink)!important;text-wrap:balance}
.arch-sub{margin:0;font:400 16px/1.55 var(--c-ui);color:var(--ds-sec);max-width:34rem!important}

/* BAND 1: Open Architectural Stone Hero + Obsidian 96-Bar Terminal Glass */
.hm-hero{padding:clamp(34px,4.5vw,58px) 0 0!important}
.hm-hero .hm-in{display:grid!important;grid-template-columns:minmax(0,5fr) minmax(0,7fr)!important;gap:clamp(28px,3.6vw,48px)!important;align-items:center!important}
.hm-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.hm-fromx{display:none;align-items:center;gap:8px;margin:0 0 12px;font:500 13px/1.3 var(--c-ui);color:var(--ds-mut)}
.hm-fromx img{width:24px;height:24px;border-radius:50%;border:1px solid var(--ds-border-hi)}
html.from-x .hm-fromx{display:inline-flex}
html.ds-arch body .hm-hero h1.hm-h1{
  margin:14px 0 0!important;
  max-width:10.5em!important;
  font:700 clamp(3.25rem,6vw,5.25rem)/.89 var(--ds-cond)!important;
  letter-spacing:-.03em!important;
  text-transform:uppercase!important;
  color:#0B1A2E!important;
  text-wrap:balance;
}
.hm-h1 .hm-gold{display:block;color:#754E04}
.hm-hero .hm-say{
  margin:18px 0 0!important;
  font:400 17.5px/1.54 var(--c-ui)!important;
  color:var(--ds-sec)!important;
  max-width:30rem!important;
}
.hm-hero .hm-acts{margin:26px 0 0!important;display:flex;flex-wrap:wrap;gap:10px 12px!important}
.hm-hero .hm-acts .hs-btn{min-height:48px!important;padding:0 22px!important;font-size:15px!important}
.hm-micro-line{
  margin:16px 0 0!important;
  padding:0!important;
  border:0!important;
  background:transparent!important;
  font:500 12.5px/1.5 var(--c-fig)!important;
  color:var(--ds-mut)!important;
  letter-spacing:.01em;
  max-width:none!important;
}

/* Obsidian 96-Bar Terminal: uniform 1px border + flat ::before accent bar (zero corner crescent horns) */
.hm-term{
  position:relative;
  background:#07111F;
  border:1px solid rgba(141,176,245,.22);
  border-radius:10px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 12px 30px -18px rgba(7,17,31,.35);
  overflow:hidden;
  min-width:0;
}
.hm-term::before,.hm-tier-main::before,.hm-tier-exec::before,.hm-split-pure::before,.hm-remora-card::before,.hm-final-card::before{
  content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#E8B84F;pointer-events:none;z-index:2;
}
.hm-split-retail::before{
  content:"";position:absolute;inset:0 0 auto 0;height:2px;background:#C94A42;pointer-events:none;z-index:2;
}
.hm-term-bar{
  display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:8px;
  padding:9px 12px;
  border-bottom:1px solid rgba(148,163,184,.16);
}
.hm-term-hud{
  font:500 10.5px/1.2 var(--c-fig);
  letter-spacing:.015em;
  color:#E8B84F;
  font-variant-numeric:tabular-nums;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;
}
.hm-furnace-btn{
  flex:none;
  min-height:26px;padding:0 9px;border:1px solid rgba(217,119,36,.48);border-radius:4px;
  background:rgba(217,119,36,.16);color:#F7D88E;
  font:600 10px/1 var(--c-fig);letter-spacing:.04em;text-transform:uppercase;cursor:pointer;white-space:nowrap;
  transition:background-color .18s var(--ds-ease),border-color .18s var(--ds-ease);
}
.hm-furnace-btn[aria-pressed="false"]{background:transparent;border-color:rgba(148,163,184,.28);color:#CBD5E1}
.hm-term-tabs{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
  border-bottom:1px solid rgba(148,163,184,.16);
}
.hm-term-tab{
  min-height:42px;padding:7px 10px;border:0;border-right:1px solid rgba(148,163,184,.14);border-bottom:2px solid transparent;border-radius:0;
  background:transparent;color:#94A3B8;font:600 12.5px/1.2 var(--c-ui);
  cursor:pointer;text-align:left;display:flex;flex-direction:column;justify-content:center;gap:2px;
  transition:color .18s var(--ds-ease),background-color .18s var(--ds-ease);
}
.hm-term-tab:last-child{border-right:0}
.hm-term-tab span{font:500 10px/1 var(--c-fig);color:#8EA0B8;letter-spacing:.04em;text-transform:uppercase}
.hm-term-tab:hover{color:#F3EDE2;background:rgba(255,255,255,.03)}
.hm-term-tab[aria-selected="true"]{color:#F3EDE2;background:rgba(232,184,79,.07);border-bottom-color:#E8B84F}
.hm-term-tab[aria-selected="true"] span{color:#E8B84F}
.hm-term-stage{position:relative;background:#07111F}
.hm-term-canvas{display:block;width:100%;height:308px;cursor:crosshair}
.hm-term-pane{border-top:1px solid rgba(148,163,184,.16)}
.hm-term-pane[hidden]{display:none!important}
.hm-term-q{
  margin:0;padding:10px 14px;border-bottom:1px solid rgba(148,163,184,.12);
  font:500 13.5px/1.4 var(--c-ui);color:#F3EDE2;max-width:none!important;
}
.hm-term-q b{font:600 10.5px/1 var(--c-fig);letter-spacing:.06em;text-transform:uppercase;color:#E8B84F;margin-right:8px}
.hm-term-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.hm-term-cell{padding:10px 14px;font:400 12.5px/1.45 var(--c-ui);color:#CBD5E1;border-right:1px solid rgba(148,163,184,.12)}
.hm-term-cell:last-child{border-right:0}
.hm-term-cell b{display:block;margin-bottom:3px;font:600 10px/1.2 var(--c-fig);letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5}

/* BAND 2: Open Architectural 4-Column Hairline Proof Strip (zero cards, full 74rem span) */
.hm-proof-strip{
  grid-column:1/-1;
  margin-top:clamp(44px,5.5vw,68px);
  border-top:1px solid var(--ds-hair);
  border-bottom:1px solid var(--ds-hair);
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
}
.hm-pcol{padding:20px 20px 20px 0;border-right:1px solid var(--ds-hair);display:grid;gap:4px;align-content:start}
.hm-pcol:not(:first-child){padding-left:20px}
.hm-pcol:last-child{border-right:0;padding-right:0}
.hm-pcell-k{margin:0;font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:var(--ds-gold-ink)}
.hm-pcell-v{margin:0;font:700 17px/1.2 var(--c-ui);color:var(--ds-ink)}
.hm-pcell-s{margin:0;font:400 12.5px/1.4 var(--c-fig);color:var(--ds-mut)}

/* BAND 3: Three Ways Onto the Desk (3 Crisp Cards) */
.hm-tiers{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.16fr) minmax(0,.98fr);gap:18px;align-items:stretch}
.hm-tier{position:relative;overflow:hidden;padding:24px 24px 22px;display:flex;flex-direction:column;gap:12px;min-width:0;border-radius:10px}
.hm-tier-free{background:transparent;border:0;border-top:1px solid var(--ds-hair);border-radius:0;padding:24px 16px 22px 0;overflow:visible}
.hm-tier-main{background:#FFFFFF;border:1px solid #0B1A2E;box-shadow:0 1px 2px rgba(11,26,46,.04),0 12px 26px -16px rgba(11,26,46,.14)}
.hm-tier-exec{background:#07111F;border:1px solid rgba(141,176,245,.22);box-shadow:var(--ds-shadow-navy)}
.hm-tier-tag{order:-1;margin:0;font:600 11px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:var(--ds-mut)}
.hm-tier-main .hm-tier-tag{color:var(--ds-gold-ink)}
.hm-tier-exec .hm-tier-tag{color:#E8B84F}
html.ds-arch body .hm-tier h3{margin:0!important;font:700 26px/1.04 var(--ds-cond)!important;letter-spacing:-.01em!important;text-transform:uppercase!important;color:var(--ds-ink)!important}
html.ds-arch body .hm-tier-exec h3{color:#F3EDE2!important}
.hm-tp{margin:0;padding-bottom:12px;border-bottom:1px solid var(--ds-hair);font:400 14px/1.4 var(--c-ui);color:var(--ds-sec)}
.hm-tier-exec .hm-tp{border-bottom-color:rgba(148,163,184,.2);color:#CBD5E1}
.hm-tp b{display:inline-block;margin-right:6px;font:700 40px/1 var(--ds-cond);color:var(--ds-ink);font-variant-numeric:tabular-nums}
.hm-tier-exec .hm-tp b{color:#E8B84F}
.hm-found{margin:0;padding:8px 0 8px 12px;border-left:2.5px solid #E8B84F;font:400 13.5px/1.48 var(--c-ui);color:var(--ds-sec);max-width:none!important}
.hm-found b{font-weight:600;color:#0B1A2E}
.hm-list{margin:0;padding-left:1.1em;display:grid;gap:7px;font:400 14.5px/1.5 var(--c-ui);color:var(--ds-sec)}
.hm-list li{max-width:none!important}
.hm-list b{color:var(--ds-ink);font-weight:600}
.hm-tier-exec .hm-list{color:#CBD5E1}
.hm-tier-exec .hm-list b{color:#F3EDE2}
.hm-ql{margin:4px 0 0;padding-top:10px;border-top:1px solid var(--ds-hair);display:grid;gap:6px}
.hm-ql label{font:600 12px/1.3 var(--c-fig);letter-spacing:.03em;color:#0B1A2E;text-transform:uppercase}
.hm-ql input{width:100%;min-height:42px;padding:0 12px;border-radius:6px;border:1px solid #B5AC9A;background:#FAF8F4;color:#0B1A2E;font:500 14px/1.2 var(--c-fig)}
.hm-ql input::placeholder{color:#5B6B82}
.hm-ql input:focus{outline:none;border-color:#0B1A2E;background:#FFFFFF}
.hm-ql-msg{margin:0;font:500 12.5px/1.4 var(--c-ui);color:#754E04;max-width:none!important}
.hm-tc{margin-top:auto;padding-top:8px;display:grid;gap:8px}
.hm-tc .hs-btn{width:100%;justify-content:center;min-height:46px!important}
.hm-tier-links{margin:0;font:500 13px/1.45 var(--c-ui);color:var(--ds-mut);text-align:center;max-width:none!important}
.hm-tier-exec .hm-tier-links{color:#CBD5E1}

/* BAND 4: Dual-Canvas 80-Bar Clutter vs Pure-Light Glass Split (matched visual rhythm, zero dead void) */
.hm-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;align-items:start}
.hm-split-pane{
  position:relative;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;min-width:0;
}
.hm-split-retail{background:#131722;border:1px solid rgba(255,255,255,.14)}
.hm-split-pure{background:#07111F;border:1px solid rgba(141,176,245,.22);box-shadow:var(--ds-shadow-navy)}
.hm-sp-top{padding:14px 16px;border-bottom:1px solid rgba(148,163,184,.16);display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 12px}
.hm-sp-tag{margin:0;font:600 10.5px/1.25 var(--c-fig);letter-spacing:.07em;text-transform:uppercase;color:#F08078}
.hm-split-pure .hm-sp-tag{color:#E8B84F}
html.ds-arch body .hm-sp-top h3{margin:0!important;font:700 21px/1.08 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-split-canvas{display:block;width:100%;height:290px}
.hm-sp-rows{list-style:none;margin:0;padding:0;border-top:1px solid rgba(148,163,184,.16);display:grid}
.hm-sp-rows li{padding:11px 16px;border-bottom:1px solid rgba(148,163,184,.1);font:400 13.5px/1.45 var(--c-ui);color:#CBD5E1;max-width:none!important}
.hm-sp-rows li:last-child{border-bottom:0}
.hm-sp-rows b{color:#F3EDE2;font-weight:600;margin-right:6px}
.hm-sp-rows .sp-idx{font:600 11px/1 var(--c-fig);color:#E8B84F;margin-right:8px}
.hm-sp-foot{margin-top:auto;padding:14px 16px;border-top:1px solid rgba(148,163,184,.16);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 14px}
.hm-sp-note{font:400 12.5px/1.4 var(--c-fig);color:#CBD5E1}
.hm-sp-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px}

/* BAND 5: Remora Philosophy + Portrait + Verbatim Voices */
.hm-remora-grid{display:grid;grid-template-columns:minmax(0,7.6fr) minmax(0,4.4fr);gap:24px;align-items:stretch}
.hm-remora-card{position:relative;overflow:hidden;padding:28px 30px;display:flex;flex-direction:column;gap:14px;border-radius:10px;background:#07111F;border:1px solid rgba(141,176,245,.2);box-shadow:var(--ds-shadow-navy)}
html.ds-arch body .hm-shark{margin:0!important;font:700 clamp(1.85rem,3vw,2.5rem)/.98 var(--ds-cond)!important;text-transform:uppercase!important;letter-spacing:-.02em!important;color:#F3EDE2!important;max-width:none!important}
.hm-shark span{color:#E8B84F}
.hm-remora-card p{margin:0;font:400 15.5px/1.58 var(--c-ui);color:#CBD5E1;max-width:44rem!important}
.hm-pull{margin:6px 0 0;padding:10px 0 10px 16px;border-left:2.5px solid #E8B84F}
.hm-pull p{margin:0;font:500 16.5px/1.42 var(--c-ui);color:#F3EDE2}
.hm-pull footer{margin-top:6px;font:400 12.5px/1.4 var(--c-fig);color:#CBD5E1}
.hm-portrait{margin:0;display:flex;flex-direction:column;gap:10px}
.hm-portrait img{display:block;width:100%;height:300px;object-fit:cover;object-position:center 28%;border-radius:8px}
.hm-portrait figcaption{font:400 13px/1.48 var(--c-ui);color:var(--ds-sec)}
.hm-portrait figcaption b{color:#0B1A2E;font-weight:600}
.hm-andalusia{margin-top:24px;padding-top:24px;border-top:1px solid var(--ds-hair);display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:24px;align-items:center}
.hm-andalusia picture,.hm-andalusia img{display:block;width:100%;aspect-ratio:16/9;height:auto;object-fit:cover;border-radius:8px}
.hm-andalusia-copy{display:grid;gap:8px;align-content:center}
html.ds-arch body .hm-andalusia-copy h3{margin:0!important;font:700 clamp(1.4rem,2.3vw,1.9rem)/1.04 var(--ds-cond)!important;text-transform:uppercase!important;color:#0B1A2E!important}
.hm-andalusia-copy p{margin:0;font:400 15px/1.55 var(--c-ui);color:var(--ds-sec);max-width:none!important}

/* BAND 6: Open Hairline Archive Strip (zero cards) */
.hm-acc-band{border-top:1px solid var(--ds-hair);border-bottom:1px solid var(--ds-hair);padding:28px 0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 32px;align-items:center}
.hm-acc-cells{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.hm-acc-cells li{padding-right:14px;border-right:1px solid var(--ds-hair);font:600 15px/1.35 var(--c-ui);color:var(--ds-ink);max-width:none!important}
.hm-acc-cells li:last-child{border-right:0}
.hm-acc-cells .hm-asof{display:block;margin-top:4px;font:400 12px/1.35 var(--c-fig);color:var(--ds-mut)}
.hm-acc-acts{display:flex;flex-direction:column;gap:8px;min-width:210px}
.hm-acc-acts .hs-btn{width:100%;justify-content:center}

/* BAND 7: Open 2-Column Hairline FAQ (zero bordered cards) */
.hm-faq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;align-items:start}
.hm-faq-grid details{border-top:1px solid var(--ds-hair);padding:0}
.hm-faq-grid details:nth-last-child(-n+2){border-bottom:1px solid var(--ds-hair)}
.hm-faq-grid summary{cursor:pointer;list-style:none;position:relative;padding:18px 28px 18px 0;font:600 15.5px/1.38 var(--c-ui);color:var(--ds-ink)}
.hm-faq-grid summary::-webkit-details-marker{display:none}
.hm-faq-grid summary::before,.hm-faq-grid summary::after{content:"";position:absolute;right:2px;top:50%;width:12px;height:1.5px;background:var(--ds-ink);transition:transform .15s ease}
.hm-faq-grid summary::after{transform:rotate(90deg)}
.hm-faq-grid details[open] summary::after{transform:rotate(0)}
.hm-faq-grid details p{margin:0;padding:0 8px 18px 0;font:400 14.8px/1.55 var(--c-ui);color:var(--ds-sec);max-width:none!important}

/* BAND 9: Single Obsidian Closing Strip */
.hm-final-card{position:relative;overflow:hidden;padding:28px 32px;border-radius:10px;background:#07111F;border:1px solid rgba(141,176,245,.22);box-shadow:var(--ds-shadow-navy);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 28px}
html.ds-arch body .hm-final-card h2{margin:0 0 6px!important;font:700 clamp(1.75rem,2.8vw,2.35rem)/1.02 var(--ds-cond)!important;text-transform:uppercase!important;color:#F3EDE2!important}
.hm-final-card p{margin:0;font:400 15px/1.5 var(--c-ui);color:#CBD5E1;max-width:36rem!important}
.hm-final-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}

@media (max-width:980px){
  .hm-hero .hm-in{display:flex!important;flex-direction:column!important;align-items:stretch!important}
  .arch-head,.hm-tiers,.hm-split,.hm-remora-grid,.hm-andalusia,.hm-faq-grid,.hm-acc-band{grid-template-columns:minmax(0,1fr)}
  .hm-proof-strip{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-pcol{padding:16px!important;border-right:0;border-bottom:1px solid var(--ds-hair)}
  .hm-pcol:nth-last-child(-n+2){border-bottom:0}
  .hm-acc-cells{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hm-acc-cells li{border-right:0;padding-right:0}
  .hm-acc-acts{min-width:0;flex-direction:row;flex-wrap:wrap}
}
@media (max-width:600px){
  .hm-term-bar{flex-wrap:nowrap;padding:8px 10px}
  .hm-term-hud{font-size:9.5px}
  .hm-furnace-btn{padding:0 7px;font-size:9.5px;min-height:24px}
  .hm-hero .hm-acts .hs-btn{width:100%;justify-content:center}
  .hm-term-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}
  .hm-term-tab{min-height:36px;padding:6px 4px;font-size:11px;align-items:center;text-align:center}
  .hm-term-tab span{display:none}
  .hm-term-meta,.hm-acc-cells{grid-template-columns:minmax(0,1fr)}
  .hm-term-cell{border-right:0;border-bottom:1px solid rgba(148,163,184,.12)}
  .hm-term-cell:last-child{border-bottom:0}
  .hm-term-canvas{height:230px}
  .hm-split-canvas{height:240px}
  .hm-final-card{padding:22px 18px}
}
`;

const MAIN = `<main id="main" class="hm hm10 hm11" tabindex="-1">

<div class="ds-cohort-bar" role="region" aria-label="Founding 50 cohort rate lock">
  <div class="ds-cohort-in">
    <span class="ds-cohort-dot" aria-hidden="true"></span>
    <span><b>FOUNDING 50 COHORT</b> · \u20ac99/MO LOCKED WHILE SUBSCRIBED · STEPS UP TO \u20ac149/MO ON <span class="nw">1 FEB 2027</span> (OR SEAT 50)</span>
  </div>
</div>

<section class="hm-hero" aria-labelledby="hm-h1">
  <div class="hm-in">
    <div class="hm-copy">
      <p class="hm-fromx"><img src="mark.jpg" width="24" height="24" alt="" decoding="async">From @TheSimplifier7 on X</p>
      <p class="ds-eyebrow"><span class="ds-eyebrow-dot" aria-hidden="true"></span><span>LONDON METALS DESK · <span class="nw">2003 TO 2013</span></span></p>
      <h1 class="hm-h1" id="hm-h1">Your chart. <span class="hm-gold">The desk&rsquo;s read.</span></h1>
      <p class="hm-say">Ten years on a London metals derivatives desk, distilled into four bar-close TradingView instruments. Built on gold. Zero words, tables, or buy arrows.</p>
      <p class="hm-acts">${BTN("hero")}<button type="button" class="hs-btn hs-ghost hm-watch-btn" id="hm-watch-open"><svg viewBox="0 0 10 12" width="10" height="12" aria-hidden="true"><path d="M1.5 1.2L9 6 1.5 10.8V1.2z" fill="currentColor"/></svg>Watch 90s Desk Read</button></p>
      <p class="hm-micro-line"><span class="nw">\u20ac0 today</span> · <span class="nw">1 to 2 min provisioning</span> · <span class="nw">\u20ac99/mo Founding 50</span></p>
    </div>

    <div class="ds-stack hm-term" data-desk-stack data-stack-default="5" data-chart-showcase aria-label="Interactive 5-layer Dec 21 6m Gold Desk Stack">
      <div class="ds-stack-bar">
        <span class="ds-stack-hud" id="hm-hero-hud" data-stack-hud>GOLD · DEC 21 · 13:39 CET · O 3,638.1 H 3,638.6 L 3,636.8 C 3,637.1</span>
        <button type="button" class="ds-stack-cmp" data-stack-compare aria-pressed="false">Compare: Free vs. Full Suite</button>
      </div>
      <div class="ds-stack-pills" role="tablist" aria-label="Select cumulative desk layer">
        ${STACK_LAYERS.map(ly => `<button type="button" class="ds-stack-pill" role="tab" data-stack-state="${ly.idx}" id="hm-st-tab-${ly.idx}" aria-controls="hm-st-pan-${ly.idx}" aria-selected="${ly.idx === 5 ? "true" : "false"}" tabindex="${ly.idx === 5 ? "0" : "-1"}"><span>${esc(ly.tag)}</span>${esc(ly.name)}</button>`).join("\n        ")}
      </div>
      <div class="ds-stack-stage">
        <canvas id="hm-hero-canvas" class="ds-stack-canvas" data-chart-role="hero" data-bars="104" aria-label="104-bar Dec 21 6m Gold institutional chart through 13:39 CET from 3,691 trap and 3-hour midday trap to 3,637.10 breakdown"></canvas>
      </div>
      <div class="ds-stack-foot">
        ${STACK_LAYERS.map(ly => `<div class="ds-stack-panel" role="tabpanel" id="hm-st-pan-${ly.idx}" aria-labelledby="hm-st-tab-${ly.idx}" data-stack-panel="${ly.idx}"${ly.idx === 5 ? "" : " hidden"}><p class="ds-stack-rule"><b>${esc(ly.label)}</b> ${esc(ly.rule)}</p></div>`).join("\n        ")}
        <a class="ds-stack-cta" href="start.html">Start 7-day trial</a>
      </div>
      <div class="ds-stack-keys">
        <span>Keys 0 to 5 switch layers · Hover candles for OHLC</span>
        <span>Dec 21 · 02:00 to 13:39 CET · 3,691 trap to 3,637.10</span>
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
        <p class="hm-pcell-v"><a href="tools.html" data-tv="home-bento-tools">${FREE.length} free scripts · 1,100+ boosts</a></p>
        <p class="hm-pcell-s">The Assay (${ASSAY.n}, 2 Dec 2026) &amp; The Furnace</p>
      </div>
      <div class="hm-pcol">
        <p class="hm-pcell-k">03 · Clean Charts</p>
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
            <li><b>Stops premature dip-buys</b> across the 3-hour 3,642 to 3,650.5 bull trap before 3,637.10.</li>
            <li><b>Institutional cost floor:</b> less than $1.00/oz per month on one 100 oz COMEX GC contract.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="arch-sec" id="set" aria-labelledby="set-h">
  <div class="hm-in">
    <div class="arch-head">
      <div>
        <p class="arch-k">Optical Comparison · Identical 80 Gold Bars</p>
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
          <span class="hm-sp-note">94 bars · Dec 21 13:39 CET</span>
        </div>
        <canvas id="hm-split-retail" class="hm-split-canvas" data-chart-role="split-retail" data-bars="94" aria-label="Cluttered retail chart with tangled moving averages, overlapping rectangles, mid-bar markers, and cramped oscillators on 94 Dec 21 Gold bars through 13:39 CET"></canvas>
        <ul class="hm-sp-rows">
          <li><b>Mid-candle arrows</b> trap four dip-buys inside the 3-hour midday range.</li>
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
        <canvas id="hm-split-pure" class="hm-split-canvas" data-chart-role="split-pure" data-bars="94" aria-label="Clean 4-tool Desk Suite rendered on the same 94 Dec 21 Gold bars showing 3,691 trap, 3-hour midday trap, and 3,641.0 trail above 3,637.10"></canvas>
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

<section class="arch-sec hm-final" id="start" aria-labelledby="final-h">
  <div class="hm-in">
    <div class="hm-final-card ds-navy">
      <div>
        <p class="arch-k">Founding 50 Rate Lock · \u20ac0 Today</p>
        <h2 id="final-h">Put Clean Structure on Your Chart.</h2>
        <p>Seven days free on TradingView, then \u20ac99 a month VAT included (before \u20ac149/mo).</p>
      </div>
      <div class="hm-final-acts">
        ${BTN("final")}
        <a class="hs-btn hs-ghost" href="playbook.html" data-tv="home-final-playbook">1-Page Playbook</a>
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
    <canvas class="ds-walk-canvas" data-walk-canvas aria-label="90-second stepped walkthrough of the Dec 21 Gold sequence through 13:39 CET across all 5 desk layers"></canvas>
    <div class="ds-walk-prog" aria-hidden="true"><div class="ds-walk-fill" data-walk-fill></div></div>
    <div class="ds-walk-cap">
      <p class="ds-walk-k" data-walk-k>00:00 TO 00:15 · [0] BARE 6M CANDLES</p>
      <p class="ds-walk-text" data-walk-text>10:00 to 12:45 CET: Gold chops sideways (3,642 to 3,650.5) for three hours, trapping bare-candle dip-buyers four times before breaking to 3,637.10.</p>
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
  pre: '<script>(function(){var h=location.hash;var keep=' + KEEP + ';if(h==="#mentorship"){location.replace("mentorship.html"+location.search);return}if(h&&!keep[h])location.replace("record.html"+location.search+h);})();</script>'
}) + `
${H.band(null, "home")}
${MAIN}
${H.tail("home")}
<script src="terminal_optics.js?v=20261221v5" defer></script>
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
console.log("index.html written: minimalist architectural homepage with 96-bar + 64-bar Retina canvas; archive " + t.held + " held, " + t.wrong + " wrong.");
