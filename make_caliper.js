#!/usr/bin/env node
/* =========================================================================
   make_caliper.js  ·  2 December 2026, HALLMARK

   caliper.html, served at thesimplifier7.com/caliper: position size for gold,
   silver and platinum from the reader's account, risk and stop. Plates and
   plan approved 2 Dec 2026, 03:48 and 04:13 Madrid.

   Reads three files and types no figure of its own:
     caliper_contracts.json  CME contract sizes, each with its source, read 2 Dec 2026
     caliper.json            the lab's layers (the lab writes it; verify_bin.js checks it)
     lab.html                a published layer shows here only once lab.html carries
                             its headline figure (his rule of 1 Dec: lab figures reach
                             the site through lab.html first)
   The default readout ($100,000, 1.00%, gold, $25.00 stop) is worked out with
   caliper.js, the same arithmetic the reader's browser runs.

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const C = require("./caliper.js");
const HERE = __dirname;
const esc = H.esc;

const SPEC = JSON.parse(fs.readFileSync(path.join(HERE, "caliper_contracts.json"), "utf8"));
const LAB = JSON.parse(fs.readFileSync(path.join(HERE, "caliper.json"), "utf8"));
const LABHTML = fs.readFileSync(path.join(HERE, "lab.html"), "utf8");

for (const m of SPEC.metals) {
  if (!m.key || !m.name || !m.contracts.length) throw new Error("caliper_contracts.json: a metal without a key, a name or a contract. No page written.");
  for (const c of m.contracts) {
    if (!(Number.isInteger(c.oz) && c.oz > 0)) throw new Error(c.code + ": ounces are not a whole number above zero. No page written.");
    if (!/^https:\/\/www\.cmegroup\.com\//.test(c.src)) throw new Error(c.code + ": its size is not sourced to cmegroup.com. No page written.");
  }
}
const BY = Object.fromEntries(SPEC.metals.map(m => [m.key, m]));
const D = C.DEFAULTS;
const S = C.size(D.acct, D.pct, D.stop, BY[D.metal].contracts);

/* The lab's layers: only those published, and only once lab.html carries the headline figure. */
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = iso => { const [y, m, d] = iso.split("-").map(Number); return d + " " + MON[m - 1] + " " + y; };
const tfWords = tf => { const m = /^(\d+)\s*(m|h|D|W|M)$/.exec(String(tf).trim()); if (!m) return tf; return m[1] + " " + { m: "minute", h: "hour", D: "day", W: "week", M: "month" }[m[2]]; };
const pctTxt = n => String(n) + "%";
const held = [];
const LAYERS = (LAB.layers || []).filter(l => {
  if (!l.published) return false;
  if (!LABHTML.includes(pctTxt(l.all_hours_pct))) { held.push(l.slot + " (published " + l.published + ", but lab.html does not carry " + pctTxt(l.all_hours_pct) + " yet)"); return false; }
  return true;
});
const layerHTML = l => `<section class="cl-lab gl" id="${esc(l.slot)}" aria-labelledby="${esc(l.slot)}-h">
        <p class="cl-k">From the lab, published ${esc(longDate(l.published))}</p>
        <h2 class="cl-lab-h" id="${esc(l.slot)}-h">${esc(l.name)}</h2>
        <dl class="cl-labf">
          <div><dt>Across all hours</dt><dd>${esc(pctTxt(l.all_hours_pct))}</dd></div>
          <div><dt>Lowest, ${esc(l.lowest.time_ny)} New York</dt><dd>${esc(pctTxt(l.lowest.pct))}</dd></div>
          <div><dt>Highest, ${esc(l.highest.time_ny)} New York</dt><dd>${esc(pctTxt(l.highest.pct))}</dd></div>
        </dl>
        <p class="cl-sub">${esc(l.market)}, ${esc(tfWords(l.timeframe))}, ${esc(l.date_span)}, ${esc(l.sample_size.toLocaleString("en-US"))} ${esc(l.sample_unit)}</p>${l.rows && l.rows.length ? `
        <table class="cl-labt"><caption class="cl-vh">${esc(l.name)}, hour by hour</caption><thead><tr><th scope="col">New York time</th><th scope="col">Touched</th></tr></thead><tbody>${l.rows.map(r => `<tr><th scope="row">${esc(r.time_ny)}</th><td>${esc(pctTxt(r.pct))}</td></tr>`).join("")}</tbody></table>` : ""}
        <details class="cl-how"><summary>How it was counted</summary><p>${esc(l.measure)}</p></details>
        <p class="cl-labn">A count of what gold did. It does not say what gold will do. <a href="lab.html">More from the lab</a></p>
      </section>`;

const field = (id, label, pre, val, post, hint) => `<div class="cl-f">
          <label for="${id}">${label}</label>
          <div class="cl-box">${pre ? `<span class="cl-af" aria-hidden="true">${pre}</span>` : ""}<input id="${id}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="${val}" aria-describedby="${hint ? id + "-h " : ""}${id}-e">${post ? `<span class="cl-af" aria-hidden="true">${post}</span>` : ""}</div>
          ${hint ? `<p class="cl-hint" id="${id}-h">${hint}</p>` : ""}
          <p class="cl-err" id="${id}-e" hidden></p>
        </div>`;
const other = m => `<div class="cl-f cl-fs" data-other="${m.key}"${m.key === D.metal ? " hidden" : ""}>
            <label for="cl-s-${m.key}">${m.name} stop</label>
            <div class="cl-box cl-box-s"><span class="cl-af" aria-hidden="true">$</span><input id="cl-s-${m.key}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value=""><span class="cl-af" aria-hidden="true">per oz</span></div>
          </div>`;
const rowHTML = r => `<tr${r.n === 0 ? ' class="cl-zero"' : ""}><th scope="row">${r.name} <span>(${r.code})</span><em>${C.fixed(r.oz, 0)} oz each</em></th><td class="cl-oze">${C.fixed(r.oz, 0)}</td><td data-l="Contracts"><b>${r.n}</b></td><td data-l="At risk"><b>${C.usd(r.at)}</b></td><td data-l="One more adds"><b>${C.usd(r.next)} <span>(${C.pct(r.nextPct)})</span></b></td></tr>`;

const DATA = JSON.stringify({ read: SPEC.read, metals: SPEC.metals.map(m => ({ key: m.key, name: m.name, contracts: m.contracts.map(c => ({ code: c.code, name: c.name, oz: c.oz })) })) });

const MAIN = `<main id="main" class="hm cl" tabindex="-1" data-caliper>
<section class="hm-hero as-field cl-hero" aria-labelledby="cl-h1">
  <div class="cl-wrap">
    <div class="cl-copy">
      <h1 class="hm-h1" id="cl-h1">The Caliper</h1>
      <p class="hm-say">Position size for gold, silver and platinum from three numbers: your account, your risk and your stop. Exact ounces for spot and CFD. Whole contracts for CME futures, with the rounding shown.</p>
    </div>
    <div class="cl-tool">
      <div class="cl-in gl" role="group" aria-label="Your numbers">
        <div class="cl-live" aria-hidden="true"><span>At risk <b data-o="liveRisk">${C.usd(S.risk)}</b></span><span><b data-o="liveOz">${C.oz(S.oz)}</b></span></div>
        ${field("cl-a", "Account size", "$", C.fixed(D.acct, 0), "", "USD, matching CME and spot metals settlement")}
        ${field("cl-r", "Risk per trade", "", C.fixed(D.pct, 2), "%", "")}
        <fieldset class="cl-f cl-seg"><legend>Metal</legend>
          <div class="cl-segs">${SPEC.metals.map(m => `<label><input type="radio" name="cl-m" value="${m.key}"${m.key === D.metal ? " checked" : ""}><span>${m.name}</span></label>`).join("")}</div>
        </fieldset>
        ${field("cl-s", "Stop distance from entry", "$", C.fixed(D.stop, 2), "per oz", "")}
        <div class="cl-othw"><fieldset class="cl-f cl-oth"><legend>Same risk on the other metals <span>(optional)</span></legend>
          <div class="cl-oths">
          ${SPEC.metals.map(other).join("\n          ")}
          </div>
        </fieldset></div>
      </div>
      <div class="cl-right">
      <section class="cl-out gl" aria-labelledby="cl-out-h">
        <h2 class="cl-vh" id="cl-out-h">Your size</h2>
        <p class="cl-wait" data-o="wait" hidden>Fill in your numbers to see your size.</p>
        <p class="cl-vh" aria-live="polite" data-o="spoken"></p>
        <div data-o="ready">
        <div class="cl-risk">
          <p class="cl-k">At risk</p>
          <p class="cl-big" data-o="risk">${C.usd(S.risk)}</p>
          <p class="cl-sub" data-o="riskSub">${C.pct(D.pct)} of ${C.usd(D.acct)}</p>
        </div>
        <div class="cl-oz">
          <p class="cl-k">Exact ounces (spot / CFD)</p>
          <p class="cl-ozn" data-o="oz">${C.oz(S.oz)}</p>
          <p class="cl-sub" data-o="ozSub">${C.usd(S.risk)} at ${C.usd(D.stop)} an ounce</p>
        </div>
        <div class="cl-lad">
          <p class="cl-k" id="cl-lad-h">CME futures, whole contracts</p>
          <table aria-labelledby="cl-lad-h">
            <thead><tr><th scope="col">Contract</th><th scope="col" class="cl-oze">Ounces each</th><th scope="col">Contracts</th><th scope="col">At risk</th><th scope="col">One more adds</th></tr></thead>
            <tbody data-o="ladder">${S.rows.map(rowHTML).join("")}</tbody>
          </table>
          <p class="cl-lad-n">Rounded down to whole contracts. One more adds is what the next contract would put at risk.</p>
        </div>
        <div class="cl-acts">
          <button class="hs-btn hs-ghost" type="button" data-act="summary" data-done="Summary copied">Copy summary</button>
          <button class="hs-btn hs-ghost" type="button" data-act="link" data-done="Link copied">Share link</button>
          <p class="cl-priv">Calculated locally in your browser. Your account size never leaves your screen.</p>
          <p class="cl-vh" aria-live="polite" data-o="copied"></p>
        </div>
        </div>
      </section>
      <section class="cl-eq gl" data-o="eq" aria-live="polite" hidden></section>
      ${LAYERS.map(layerHTML).join("\n      ")}
      </div>
      <p class="cl-warn">A stop is not a guarantee. Price can gap through it, most often over a weekend. This is arithmetic on your numbers, not advice, and it does not know your broker's contract sizes, margin, fees or slippage. <a href="disclaimer.html">Read the disclaimer</a></p>
    </div>
  </div>
</section>

<section class="hm-sec" id="suite" aria-labelledby="suite-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="suite-h">The Desk Suite</h2></div>
    <div class="hm-main">
      <p>The Caliper sizes the trade. The Desk Suite reads the chart: four invite-only TradingView tools (The Fan, The Hinge, The Gate, The Ratchet) confirmed strictly on bar close.</p>
      <p class="cl-buy"><a class="hs-btn hs-gold" href="${H.SET_CHECKOUT}" data-tv="caliper-suite" data-ref="caliper">${H.BUY}</a></p>
      <p class="hm-micro">€0 today. €99 a month from day 8, VAT included. Cancel before day 8 and pay nothing.</p>
    </div>
  </div></div>
</section>
${H.signup("caliper")}
</main>
<script type="application/json" id="cl-data">${DATA}</script>`;

const CSS = `
.cl-wrap{max-width:var(--c-frame);margin:0 auto;padding-inline:var(--c-gutter)}
.cl-hero{padding:56px 0 72px!important}
.cl-copy{max-width:46rem}
.cl .hm-h1{max-width:none}
.cl .hm-say{margin-top:20px;max-width:34em}
.cl-tool{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);grid-template-rows:auto 1fr;column-gap:24px;row-gap:20px;margin-top:36px;align-items:start}
.cl-in{grid-column:1;grid-row:1;padding:24px!important;display:grid;gap:20px}
.cl-right{grid-column:2;grid-row:1/span 2;display:grid;gap:24px;min-width:0}
.cl-out{padding:24px 28px!important}
.cl-eq{padding:22px 28px 8px!important}
.cl-warn{grid-column:1;grid-row:2;margin:0;max-width:none!important;font-size:15px;line-height:1.55;color:var(--c-mut)}
.cl-warn a{color:var(--c-sec)!important}
.cl-vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;margin:0;padding:0}
.cl-live{display:none}
.cl-f{display:grid;gap:8px;margin:0;padding:0;border:0;min-width:0}
.cl-f[hidden]{display:none}
.cl-f>label,.cl-f legend{font:500 15px/1.4 var(--c-ui);color:var(--c-ink);padding:0}
.cl-f legend{margin-bottom:8px}
.cl-f legend span{font-weight:400;color:var(--c-mut)}
.cl-box{display:flex;align-items:center;min-height:52px;border:1px solid var(--c-rule-2);border-radius:6px;background:var(--c-raise);padding:0 14px;gap:8px}
.cl-box:focus-within{outline:2px solid var(--c-ink);outline-offset:2px}
.cl-box:has(input[aria-invalid="true"]){border-color:color-mix(in srgb,var(--c-red) 70%,transparent)}
.cl-box input{flex:1;min-width:0;width:100%;height:50px;border:0;background:transparent;color:var(--c-ink);font:400 18px/1 var(--c-fig);font-variant-numeric:tabular-nums;outline:0;padding:0}
.cl-af{font:400 15px/1 var(--c-fig);color:var(--c-mut)}
.cl-hint{margin:0;font:400 13px/1.45 var(--c-fig);color:var(--c-mut)}
.cl-err{margin:0;font-size:14px;line-height:1.4;color:#F3A397}
.cl-segs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border:1px solid var(--c-rule-2);border-radius:6px;background:var(--c-raise)}
.cl-segs label{position:relative}
.cl-segs input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.cl-segs span{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:4px;font:500 15px/1 var(--c-ui);color:var(--c-sec);cursor:pointer}
.cl-segs input:checked+span{background:rgba(243,237,226,.1);color:var(--c-ink);box-shadow:inset 0 0 0 1px var(--c-rule-2)}
.cl-segs input:focus-visible+span{outline:2px solid var(--c-ink);outline-offset:1px}
.cl-othw{padding-top:20px;border-top:1px solid var(--c-rule)}
.cl-oths{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.cl-fs{min-width:0}
.cl-fs>label{font-size:14px;font-weight:400;color:var(--c-sec)}
.cl-box-s{min-height:48px;padding:0 12px}
.cl-box-s input{height:46px;font-size:16px}
.cl-box-s .cl-af{font-size:13px}
.cl-k{margin:0;font:500 14px/1.4 var(--c-ui);color:var(--c-sec)}
.cl-sub{margin:4px 0 0;font:400 13px/1.45 var(--c-fig);color:var(--c-mut)}
.cl-wait{margin:0;font-size:16px;color:var(--c-sec)}
.cl-big{margin:4px 0 0;font:500 56px/1 var(--c-fig);letter-spacing:-.02em;color:var(--c-ink);font-variant-numeric:tabular-nums}
.cl-risk{padding-bottom:20px;border-bottom:1px solid var(--c-rule)}
.cl-oz{display:grid;grid-template-columns:1fr auto;align-items:baseline;column-gap:16px;padding:16px 0;border-bottom:1px solid var(--c-rule)}
.cl-ozn{grid-column:2;grid-row:1/span 2;margin:0;font:500 28px/1 var(--c-fig);color:var(--c-ink);font-variant-numeric:tabular-nums;text-align:right}
.cl-oz .cl-sub{grid-column:1}
.cl-lad{padding:16px 0 4px}
.cl-lad table{width:100%;margin-top:8px;border-collapse:collapse;font-variant-numeric:tabular-nums}
.cl-lad th,.cl-lad td{padding:10px 0;border-bottom:1px solid var(--c-rule);text-align:right;font:400 15px/1.3 var(--c-fig);color:var(--c-ink);white-space:nowrap}
.cl-lad b{font-weight:400}
.cl-lad thead th{padding-top:4px;font:400 13px/1.3 var(--c-ui);color:var(--c-mut)}
.cl-lad th:first-child{text-align:left;font-family:var(--c-ui);font-size:15px;font-weight:500}
.cl-lad thead th:first-child{font-weight:400;font-size:13px}
.cl-lad td+td,.cl-lad th+th{padding-left:16px}
.cl-lad th span,.cl-lad td span{color:var(--c-mut)}
.cl-lad tbody th span{font-family:var(--c-fig);font-size:13px;font-weight:400}
.cl-lad tbody th em{display:none}
.cl-zero td,.cl-zero th{color:var(--c-mut)}
.cl-zero td:last-child{color:var(--c-ink)}
.cl-lad-n{max-width:none!important;margin:10px 0 0;font-size:13px;line-height:1.45;color:var(--c-mut)}
.cl-eq h2.cl-k{margin:0;font-size:14px!important;letter-spacing:0!important;text-transform:none!important}
.cl-eq-b+.cl-eq-b{border-top:1px solid var(--c-rule-2);margin-top:8px}
.cl-eq-b .cl-lad{padding-top:0}
.cl-eq-b .cl-lad table{margin-top:0}
.cl-acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:16px;padding-top:20px;border-top:1px solid var(--c-rule)}
.cl-acts .hs-btn{min-height:44px;cursor:pointer;border:1px solid var(--c-rule-2);border-radius:6px;font:500 15px/1 var(--c-ui)}
.cl-priv{flex-basis:100%;max-width:none!important;margin:4px 0 0;font-size:14px;line-height:1.5;color:var(--c-mut)}
.cl-lab{padding:22px 28px!important}
.cl-lab-h{margin:6px 0 16px;font:500 20px/1.3 var(--c-ui)!important;letter-spacing:0!important;text-transform:none!important;color:var(--c-ink)}
.cl-labf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:0}
.cl-labf div{padding-top:12px;border-top:1px solid var(--c-rule)}
.cl-labf dt{font-size:14px;line-height:1.4;color:var(--c-sec)}
.cl-labf dd{margin:6px 0 0;font:500 28px/1 var(--c-fig);color:var(--c-ink);font-variant-numeric:tabular-nums}
.cl-lab .cl-sub{margin-top:16px}
.cl-labt{width:100%;margin-top:16px;border-collapse:collapse;font:400 14px/1.3 var(--c-fig)}
.cl-labt th,.cl-labt td{padding:8px 0;border-bottom:1px solid var(--c-rule);text-align:right}
.cl-labt th:first-child{text-align:left}
.cl-how{margin-top:14px;font-size:15px;color:var(--c-sec)}
.cl-how summary{cursor:pointer;color:var(--c-ink)}
.cl-how p{margin:8px 0 0;line-height:1.55}
.cl-labn{margin:14px 0 0;font-size:14px;line-height:1.5;color:var(--c-mut)}
.cl-labn a{color:var(--c-sec)!important}
.cl-buy{margin:24px 0 0}
.cl .hm-micro{margin:12px 0 0;font-size:14px;line-height:1.5;color:var(--c-mut)}
.cl-lab p{max-width:none!important}
.cl-lab-h{border:0!important;padding:0!important}
@media (max-width:860px){
  .cl-hero{padding:24px 0 40px!important}
  .cl .hm-say{margin-top:14px;font-size:16px!important;line-height:1.5}
  .cl-tool{grid-template-columns:1fr;gap:16px;margin-top:20px}
  .cl-in,.cl-right,.cl-warn{grid-column:1;grid-row:auto}
  .cl-right{gap:16px}
  .cl-in{padding:0 18px 18px!important;gap:18px}
  .cl-live{display:flex;justify-content:space-between;align-items:baseline;position:sticky;top:var(--cl-band,56px);z-index:30;margin:0 -18px;padding:14px 18px;border-radius:14px 14px 0 0;background:#11233C;border-bottom:1px solid var(--c-rule-2);font:400 13px/1 var(--c-ui);color:var(--c-sec)}
  .cl-live[hidden]{display:none}
  .cl-live.is-stuck{border-radius:0;box-shadow:0 10px 18px -10px rgba(0,0,0,.6)}
  .cl-live.is-stuck::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:var(--cl-band,56px);background:#11233C}
  .cl-live b{font:500 20px/1 var(--c-fig);color:var(--c-ink);margin-left:6px;font-variant-numeric:tabular-nums}
  .cl-out,.cl-eq,.cl-lab{padding:18px!important}
  .cl-big{font-size:44px}
  .cl-oz{grid-template-columns:1fr}
  .cl-ozn{grid-column:1;grid-row:auto;text-align:left;margin:8px 0 0;font-size:26px}
  .cl-lad thead{display:none}
  .cl-lad table,.cl-lad tbody{display:block}
  .cl-lad tr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);column-gap:20px;row-gap:6px;padding:12px 0;border-bottom:1px solid var(--c-rule)}
  .cl-lad th,.cl-lad td{padding:0!important;border:0;white-space:normal}
  .cl-lad tbody th{grid-column:1/-1;text-align:left;margin-bottom:2px}
  .cl-lad tbody th em{display:inline;margin-left:8px;font:400 13px/1 var(--c-fig);font-style:normal;color:var(--c-mut)}
  .cl-lad td.cl-oze{display:none}
  .cl-lad td{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
  .cl-lad td:last-child{grid-column:1/-1}
  .cl-lad td::before{content:attr(data-l);font:400 13px/1.3 var(--c-ui);color:var(--c-mut)}
  .cl-acts .hs-btn{flex:1}
  .cl-labf{grid-template-columns:1fr;gap:10px}
  .cl-labf div{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .cl-labf dd{margin:0;font-size:22px}
  .cl-warn{font-size:14px}
}`;

const TITLE = "The Caliper: position size for gold, silver and platinum · The Simplifier";
const DESC = "Position size for gold, silver and platinum from your account, your risk and your stop. Exact ounces for spot and CFD, and whole CME futures contracts with the rounding shown.";
const html = H.leanHead({ title: TITLE, description: DESC, canonical: "https://thesimplifier7.com/caliper.html", image: H.OG_DESK(),
  alt: "The Simplifier. The Caliper: position size for gold, silver and platinum.", css: CSS }) + `
${H.band("caliper", "caliper")}
${MAIN}
${H.tail("caliper")}
<script src="caliper.js?v=${H.vOf("caliper.js")}" defer></script>
</body>
</html>
`;

const text = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/href="[^"]*"/g, "").replace(/<!DOCTYPE html>/, "");
if (/—|–|<!--|!\s|NaN|Infinity|#[A-Za-z]{2,}\b(?![^<]*>)/.test(text)) { console.error("caliper.html has an em dash, an en dash, an exclamation, a hashtag, an HTML comment or a broken figure"); process.exit(1); }
fs.writeFileSync(path.join(HERE, "caliper.html"), html);
console.log("caliper.html written: " + SPEC.metals.map(m => m.name + " " + m.contracts.map(c => c.code).join("/")).join(", ") + "; default " + C.usd(S.risk) + " at risk, " + C.oz(S.oz) +
  "; lab layers shown " + LAYERS.length + " of " + (LAB.layers || []).length + (held.length ? "; held back: " + held.join(", ") : "") + ".");
