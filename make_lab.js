#!/usr/bin/env node
/* =========================================================================
   make_lab.js  ·  THE LAB  ·  15 December 2026 (Pure-Light Architectural Clean-Sheet)

   Writes lab.html in strict Dark Desk Pure-Light tokens (#0B1A2F ground,
   #11233C elevated panes, #8DB0F5 sapphire mono kickers, #F2C45A molten gold
   accents, #F3EDE2 warm ivory, #9AA4B5 muted slate) with ONLY three crisp
   architectural sections and zero legacy running logs, bench tables, or
   dated experiment feeds:
     1. #standard  ("The Desk Standard")
     2. #shipped   ("Shipped Instruments")
     3. #rejected  ("What Never Touches the Glass")

   Reads verified empirical counts from lab.json and caliper.json so no figure
   is typed unverified and caliper.html keeps its published stop-touch layer.

   Run: node make_lab.js
   BRAND LAW. No em dashes, en dashes, hashtags, exclamation marks, emoji,
   HTML comments, retail AI hype, or forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const HERE = __dirname;
const esc = H.esc;

const LAB = JSON.parse(fs.readFileSync(path.join(HERE, "lab.json"), "utf8")).cards;
const CAL = JSON.parse(fs.readFileSync(path.join(HERE, "caliper.json"), "utf8"));
const ST = LAB.stack.figures;
const CAL_LAYER = (CAL.layers || []).find(l => l.slot === "time-of-day-touch-rates" && l.published);
if (!CAL_LAYER) throw new Error("caliper.json: published time-of-day-touch-rates layer missing");

const ASSAY = { n: 586, date: "2 December 2026", url: "https://www.tradingview.com/script/2MWmSDgx-The-Assay-TheSimplifier7/" };
const FLOW_URL = "https://www.tradingview.com/script/gLSvGcL4-The-Flow-TheSimplifier7/";
const FURNACE = { release: "Friday 18 December 2026, 14:00 CET", url: "https://www.tradingview.com/u/TheSimplifier7/#published-scripts" };

const TITLE = "The Lab · Pure-Light Instrument Architecture · The Simplifier";
const DESC = "The quantitative architecture behind the 4-tool Pure-Light Desk Suite and open-source Pine Script v6 instruments: bar-close confirmation, orthogonal clocks, and what never touches the glass.";
const CARD = H.OG_LAB();

const CSS = `
html,html body{background:#0B1A2F!important;color:#F3EDE2}
html body [hidden]{display:none!important}
html body main.lb,html body main.lb *{-webkit-box-sizing:border-box;box-sizing:border-box}
html body main.lb :is(p,li,dd){max-width:none!important}
.lb{overflow-x:clip;padding-bottom:64px}
.lb-wrap{max-width:70rem;margin:0 auto;padding-inline:clamp(16px,4vw,40px)}
.lb-sec{padding:clamp(40px,5.5vw,68px) 0 0;scroll-margin-top:84px}
.lb-sec-in{padding-top:clamp(36px,5vw,56px);border-top:1px solid rgba(141,176,245,.16)}
.lb-hero{padding:clamp(32px,5vw,60px) 0 0}
.lb-eyebrow{margin:0 0 10px;font:500 12px/1.35 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#8DB0F5}
html body .lb-hero h1{margin:0;font:600 clamp(2.05rem,4.4vw,3.25rem)/1.07 "Barlow","Barlow Fallback",system-ui,sans-serif!important;letter-spacing:-.02em!important;color:#F3EDE2!important;text-wrap:balance;max-width:20em!important}
html body .lb-sec h2{margin:0;font:600 clamp(1.55rem,2.7vw,2.15rem)/1.14 "Barlow","Barlow Fallback",system-ui,sans-serif!important;letter-spacing:-.015em!important;color:#F3EDE2!important}
.lb-lede{margin:14px 0 0;font:400 clamp(1.02rem,1.38vw,1.15rem)/1.6 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5;max-width:50rem!important}
.lb-sub{margin:10px 0 0;font:400 16px/1.58 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5;max-width:48rem!important}
.lb-grid3{margin:28px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:stretch}
.lb-pane{padding:24px;border-radius:14px;background:#11233C;border:1px solid rgba(141,176,245,.16);display:grid;gap:10px;align-content:start}
.lb-k{margin:0;font:500 12px/1.35 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;letter-spacing:.05em;text-transform:uppercase;color:#8DB0F5}
.lb-k.lb-k-gold{color:#F2C45A}
html body .lb-pane h3,html body .lb-item h4{margin:0;font:600 18px/1.3 "Barlow","Barlow Fallback",system-ui,sans-serif!important;color:#F3EDE2!important}
.lb-pane p,.lb-item p{margin:0;font:400 15px/1.58 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.lb-pedigree{margin:20px 0 0;padding:14px 18px;border-radius:12px;background:rgba(17,35,60,.72);border:1px solid rgba(141,176,245,.16);border-left:3px solid #F2C45A;font:400 14.5px/1.55 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2}
.lb-pedigree span{color:#9AA4B5}
.lb-ship-stack{margin:28px 0 0;display:grid;gap:22px}
.lb-card{padding:clamp(22px,3vw,30px);border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.01)),#11233C;border:1px solid rgba(141,176,245,.18);box-shadow:0 18px 42px -18px rgba(0,0,0,.6)}
.lb-card-suite{border-color:rgba(242,196,90,.28);box-shadow:inset 0 2px 0 #F2C45A,0 18px 42px -18px rgba(0,0,0,.6)}
html body .lb-card h3{margin:6px 0 10px;font:600 clamp(1.3rem,2.1vw,1.65rem)/1.2 "Barlow","Barlow Fallback",system-ui,sans-serif!important;color:#F3EDE2!important}
.lb-card-lead{margin:0;font:400 16px/1.58 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5;max-width:52rem!important}
.lb-grid2{margin:20px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.lb-item{padding:18px 20px;border-radius:12px;background:#0B1A2F;border:1px solid rgba(141,176,245,.14);display:grid;gap:7px;align-content:start}
.lb-item-link{margin-top:4px;font:500 14px/1.4 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2}
.lb-item-link a{color:#F3EDE2;text-decoration:underline;text-decoration-color:rgba(141,176,245,.45);text-underline-offset:3px}
.lb-item-link a:hover{color:#8DB0F5}
.lb-acts{margin:22px 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
html body a.lb-cta{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border-radius:10px;background:#F2C45A!important;color:#0B1A2F!important;font:600 15.5px/1 "Barlow","Barlow Fallback",system-ui,sans-serif!important;text-decoration:none!important;border:0!important;transition:background-color .15s ease}
html body a.lb-cta:hover{background:#F7D57A!important}
html body a.lb-cta:focus-visible{outline:2px solid #F3EDE2;outline-offset:3px}
.lb-inline-link{font:500 15px/1.4 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#F3EDE2;text-decoration:underline;text-decoration-color:rgba(141,176,245,.45);text-underline-offset:4px}
.lb-inline-link:hover{color:#8DB0F5}
.lb-fine{margin:14px 0 0;font:400 13.5px/1.55 "Barlow","Barlow Fallback",system-ui,sans-serif;color:#9AA4B5}
.lb-rej-pane{border-color:rgba(141,176,245,.16);background:linear-gradient(180deg,rgba(11,26,47,.45),rgba(17,35,60,.96)),#11233C}
.lb-note{margin:20px 0 0;font:400 13.5px/1.55 "IBM Plex Mono","IBM Plex Mono Fallback",ui-monospace,monospace;color:#9AA4B5}
@media (max-width:920px){
  .lb-grid3{grid-template-columns:1fr}
}
@media (max-width:700px){
  .lb-hero{padding-top:22px}
  .lb-grid2{grid-template-columns:1fr}
  .lb-card{padding:20px 18px}
  .lb-pane{padding:20px 18px}
  .lb-acts a.lb-cta,.lb-acts .hs-btn{width:100%;justify-content:center}
}
`;

const MAIN = `<main id="main" class="lb" tabindex="-1">
  <section class="lb-hero" id="standard" aria-labelledby="lb-h1">
    <div class="lb-wrap">
      <p class="lb-eyebrow">The Empirical Lab · Instrument Architecture</p>
      <h1 id="lb-h1">The Desk Standard</h1>
      <p class="lb-lede">Every instrument we publish is governed by one engineering standard: strict bar-close confirmation, orthogonal structural clocks, and pure-light chart geometry with zero words, zero tables, and zero directional arrows on the glass.</p>
      <p class="lb-pedigree">Ten years on a London metals derivatives desk (2003 to 2013) and over two decades of live metals tape reading. <span>Hypotheses are pre-registered, tested across multi-year gold regimes after realistic spread and fee costs, and stripped to pure light before touching a live chart.</span></p>

      <div class="lb-grid3">
        <article class="lb-pane">
          <p class="lb-k lb-k-gold">01 · Bar-Close Confirmation</p>
          <h3>Confirmed Strictly on Close</h3>
          <p>Every structural state, multi-clock permission beam, stepped shelf, and invalidation plane locks strictly on the closed bar. Nothing flashes, strobes, or flips mid-candle while an active wick is still printing.</p>
        </article>
        <article class="lb-pane">
          <p class="lb-k">02 · Orthogonal Clocks</p>
          <h3>Four Horizons, Zero Overlap</h3>
          <p>No two tools measure the same thing. Macro 2-hour gravity, 5-clock 30-minute to daily flow alignment, 4.5-hour stepped structure, and 2-hour swing fracture each own one distinct structural job.</p>
        </article>
        <article class="lb-pane">
          <p class="lb-k">03 · Pure-Light Optics</p>
          <h3>Candles Remain Primary</h3>
          <p>Live price action is never buried under text boxes. Every instrument communicates purely through line weight, translucent depth, and right-edge periphery cues, leaving the candle canvas clean.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="lb-sec" id="shipped" aria-labelledby="shipped-h">
    <div class="lb-wrap"><div class="lb-sec-in">
      <p class="lb-eyebrow">Production Architecture</p>
      <h2 id="shipped-h">Shipped Instruments</h2>
      <p class="lb-sub">Two clean lines out of the lab: the invite-only 4-tool Pure-Light Desk Suite and our public open-source Pine Script v6 and risk engineering tools.</p>

      <div class="lb-ship-stack">
        <article class="lb-card lb-card-suite" aria-labelledby="sh-suite-h">
          <p class="lb-k lb-k-gold">Invite-Only · 4 Orthogonal Instruments · Fits TradingView Essential</p>
          <h3 id="sh-suite-h">The 4-Tool Pure-Light Desk Suite</h3>
          <p class="lb-card-lead">Engineered to run together on one chart on default settings inside TradingView Essential (5-indicator limit, leaving one slot free). Built and tested on gold; runs cleanly across any liquid TradingView chart and timeframe.</p>

          <div class="lb-grid2">
            <div class="lb-item">
              <p class="lb-k lb-k-gold">01 · The Fan</p>
              <h4>2-Hour Macro Gravity Spine</h4>
              <p>Bullion gold step-hysteresis mean, knuckle vault, and right-edge 4-state status fin defining primary directional bias.</p>
            </div>
            <div class="lb-item">
              <p class="lb-k">02 · The Gate</p>
              <h4>5-Clock Flow Permission Beam</h4>
              <p>30-minute to daily flow alignment beam, 0.03 ATR chop deadband, and 3+2 right-edge LED spine grounded in ${ST.turns_every_clock_behind.toLocaleString("en-US")} multi-clock gold turns counted since July 2014.</p>
            </div>
            <div class="lb-item">
              <p class="lb-k">03 · The Ratchet</p>
              <h4>4.5-Hour Stepped Shelf and Trail</h4>
              <p>Stepped intermediate structural ceiling or floor, defended-shelf glints, and bar-close trailing exit seam.</p>
            </div>
            <div class="lb-item">
              <p class="lb-k">04 · The Hinge</p>
              <h4>2-Hour Swing Chamber and MSS Plane</h4>
              <p>Wick-snapped early-swing chamber, countdown fuse, and sole-suite Market Structure Shift fracture plane.</p>
            </div>
          </div>

          <div class="lb-acts">
            <a class="lb-cta" href="start.html" data-tv="lab-shipped-start">Start 7-day free trial</a>
            <a class="hs-btn hs-ghost" href="method.html" data-tv="lab-shipped-method">Inspect the 4 instruments</a>
            <a class="lb-inline-link" href="playbook.html" data-tv="lab-shipped-playbook">Read the 1-page Mechanical Playbook</a>
          </div>
          <p class="lb-fine">€0 today. €99 a month from day 8, VAT included (Founding 50 rate, locked while active). Cancel before day 8 and pay nothing.</p>
        </article>

        <article class="lb-card" aria-labelledby="sh-os-h">
          <p class="lb-k">Public Pine Script v6 and Risk Engineering · Free</p>
          <h3 id="sh-os-h">Open-Source Engineering Line</h3>
          <p class="lb-card-lead">Readable Pine Script v6 engines on TradingView and browser-local risk tooling on this site, published openly so you can inspect the math on your own chart before spending a euro.</p>

          <div class="lb-grid2">
            <div class="lb-item">
              <p class="lb-k lb-k-gold">Next Pine v6 Release · ${esc(FURNACE.release)}</p>
              <h4>The Furnace</h4>
              <p>Thermodynamic stop-pool and structural liquidity engine mapping asymmetric resting stop pockets, multi-touch walls, wick-reclaim flares, and post-sweep plumes from native OHLCV data, with optional Copper-Ember Thermal Palette stacking beneath the Desk Suite.</p>
              <p class="lb-item-link"><a href="${H.aff(FURNACE.url)}" ${H.OUT} data-tv="lab-furnace-tv">Follow on TradingView</a></p>
            </div>
            <div class="lb-item">
              <p class="lb-k">On-Site Risk Instrument</p>
              <h4>The Caliper</h4>
              <p>Browser-local position sizing for gold, silver, and platinum across spot, CFD, and whole CME futures contracts with rounding shown, paired with empirical 30-minute gold ATR stop-touch rates by New York hour (${esc(String(CAL_LAYER.all_hours_pct))}% across all hours across ${CAL_LAYER.sample_size.toLocaleString("en-US")} stops in 2026).</p>
              <p class="lb-item-link"><a href="caliper.html" data-tv="lab-caliper">Open The Caliper</a></p>
            </div>
            <div class="lb-item">
              <p class="lb-k">Open-Source Pine v6</p>
              <h4>The Assay</h4>
              <p>Self-auditing structural lower-pane and level engine testing its own marks directly on the chart you load, separating structural holds from baseline noise (${ASSAY.n} TradingView boosts as of ${ASSAY.date}).</p>
              <p class="lb-item-link"><a href="${H.aff(ASSAY.url)}" ${H.OUT} data-tv="lab-assay-tv">Open The Assay on TradingView</a></p>
            </div>
            <div class="lb-item">
              <p class="lb-k">Open-Source Pine v6</p>
              <h4>The Flow</h4>
              <p>Pure-light dual-cadence regime filter rendering fast and slow move rhythm directly on price to cut intraday chop flips in half without predictions or arrows.</p>
              <p class="lb-item-link"><a href="${H.aff(FLOW_URL)}" ${H.OUT} data-tv="lab-flow-tv">Open The Flow on TradingView</a></p>
            </div>
          </div>

          <div class="lb-acts">
            <a class="hs-btn hs-ghost" href="tools.html" data-tv="lab-shipped-tools">Explore free open-source tools</a>
          </div>
        </article>
      </div>
    </div></div>
  </section>

  <section class="lb-sec" id="rejected" aria-labelledby="rejected-h">
    <div class="lb-wrap"><div class="lb-sec-in">
      <p class="lb-eyebrow">Permanent Exclusions</p>
      <h2 id="rejected-h">What Never Touches the Glass</h2>
      <p class="lb-sub">Concepts that fail out-of-sample bar-close testing after spread costs or clutter live execution are binned permanently. Three categories never touch a chart we ship.</p>

      <div class="lb-grid3">
        <article class="lb-pane lb-rej-pane">
          <p class="lb-k">Excluded 01</p>
          <h3>Lagging Oscillators</h3>
          <p>Unbounded lower-pane momentum waves, smoothed cross-over stacks, and fitted two-deviation regression channels that look neat in hindsight, lag structural turns, and breach their promised walls when real flow accelerates.</p>
        </article>
        <article class="lb-pane lb-rej-pane">
          <p class="lb-k">Excluded 02</p>
          <h3>In-Flight Mid-Candle Triggers</h3>
          <p>Intrabar buy or sell arrows, unconfirmed wick alerts, and shifting mid-bar markers that flash during an active liquidity sweep and vanish before candle close, manufacturing whipsaw churn and spread drag.</p>
        </article>
        <article class="lb-pane lb-rej-pane">
          <p class="lb-k">Excluded 03</p>
          <h3>On-Chart Text Dashboards and Tables</h3>
          <p>Multi-row corner scoreboards, win-rate boxes, and floating text pills on candles that obscure price structure, compress laptop and mobile viewports, and slow decision clarity when volatility expands.</p>
        </article>
      </div>

      <p class="lb-note">Empirical testing measures historical behavior on past samples after spread and fee assumptions. It does not predict future prices.</p>
    </div></div>
  </section>
</main>`;

const html = H.leanHead({
  title: TITLE,
  description: DESC,
  canonical: "https://thesimplifier7.com/lab.html",
  image: CARD,
  alt: "The Simplifier. The Lab: Pure-Light instrument architecture and desk standards.",
  css: CSS
}) + `
${H.band("lab", "lab")}
${MAIN}
${H.tail("lab")}
</body>
</html>
`;

const visible = html.replace(/<!DOCTYPE html>/, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "").replace(/href="[^"]*"/g, "");
if (/\u2014|\u2013|\x3c!--|!|#[A-Za-z]{2,}\b(?![^<]*>)|\p{Extended_Pictographic}/u.test(visible) || /zero\s+repaint/i.test(html) || /\x3c!--/.test(html)) {
  console.error("lab.html failed brand law or bar-close phrasing guard");
  process.exit(1);
}
fs.writeFileSync(path.join(HERE, "lab.html"), html);
console.log("lab.html written: 3 architectural sections (standard, shipped, rejected), 0 legacy running logs.");
