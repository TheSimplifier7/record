#!/usr/bin/env node
/* =========================================================================
   make_bin_page.js  ·  2 December 2026, HALLMARK

   bin.html, served at thesimplifier7.com/bin: every concept, tool draft and
   call tested in the lab, with its date and verdict, filtered All, In the bin,
   On the bench, Shipped. Plates approved 2 Dec 2026, 04:13 Madrid, with his
   fixes: no strikethrough, a quiet status tag on every entry, his intro line.

   Reads bin.json only, which the lab writes with make_bin.js from
   lab_desk.json and checks with verify_bin.js. Every entry keeps its slug as
   its anchor (bin_slugs.lock: never renamed, never removed), so a link to
   bin.html#<slug> works for good. Optional figures print only where the entry
   carries them. The 30 minute floor holds: a timeframe under 30 minutes stops
   the build, unless the lab marks the entry as counted before the floor
   (pre_floor: true), and then no timeframe is printed, only that label.

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting.
   ========================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");
const H = require("./house_parts.js");
const V = require("./verify_bin.js");
const HERE = __dirname;
const esc = H.esc;

const B = JSON.parse(fs.readFileSync(path.join(HERE, "bin.json"), "utf8"));
const FL = Object.fromEntries(B.filters.map(f => [f.key, f.label]));
for (const k of ["all", "bin", "bench", "shipped"]) if (!FL[k]) throw new Error("bin.json: no label for the filter " + k + ". No page written.");
const PRE_FLOOR = "Counted before the 30 minute floor (no current verdict)";
const KIND = { concept: "Concept", draft: "Tool draft", call: "My own call" };
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const YEAR = (String(B.as_of || "").match(/\b(20\d\d)\b/) || [])[1];
const when = d => {
  const m = /^(\d{1,2}) ([A-Z][a-z]{2})(?: (20\d\d))?$/.exec(String(d || "").trim());
  if (!m || !MON[m[2]]) return null;
  const y = m[3] || YEAR;
  if (!y) throw new Error("bin.json: " + d + " has no year and as_of gives none. No page written.");
  return { key: y + "-" + String(MON[m[2]]).padStart(2, "0") + "-" + m[1].padStart(2, "0"), text: m[1] + " " + m[2] + " " + y };
};
const tfWords = tf => { const m = /^(\d+)\s*(m|h|D|W|M)$/.exec(String(tf).trim()); return m ? m[1] + " " + { m: "minute", h: "hour", D: "day", W: "week", M: "month" }[m[2]] : String(tf); };
const SET_NAMES = H.SET_TOOLS.map(t => t.name);

const seen = new Set();
for (const e of B.entries) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug || "")) throw new Error("bin.json: an entry without a clean slug (" + e.name + "). No page written.");
  if (seen.has(e.slug)) throw new Error("bin.json: the slug " + e.slug + " is used twice. No page written.");
  seen.add(e.slug);
  if (!FL[e.filter] || e.filter === "all") throw new Error("bin.json: " + e.slug + " has no filter of its own. No page written.");
  if (e.timeframe !== undefined && !e.pre_floor) {
    const min = V.minutes(e.timeframe);
    if (!(min >= 30)) throw new Error("bin.json: " + e.slug + " has a timeframe under 30 minutes, or one that does not read (" + e.timeframe + "). The floor holds. No page written.");
  }
}

const figs = e => {
  const out = [];
  if (e.pre_floor) out.push(`<span class="bn-pre">${PRE_FLOOR}</span>`);
  else if (e.timeframe !== undefined) out.push(`<span>On the <b>${esc(tfWords(e.timeframe))}</b> chart</span>`);
  if (e.date_span) out.push(`<span>Counted on <b>${esc(e.date_span)}</b></span>`);
  if (e.sample_size !== undefined) out.push(`<span>Sample <b>${esc(Number(e.sample_size).toLocaleString("en-US"))}${e.sample_unit ? " " + esc(e.sample_unit) : ""}</b></span>`);
  return out.length ? `<p class="bn-figs">${out.join("")}</p>` : "";
};
const kindOf = e => e.kind ? KIND[e.kind] || "" : (e.filter === "shipped" ? "" : e.filter === "bin" ? "Tool" : e.state || "");
const textOf = e => {
  if (e.filter === "shipped") {
    if (e.url) return `<a href="${H.aff(esc(e.url))}" ${H.OUT} data-tv="bin-${esc(e.slug)}">Open ${esc(e.name)} on TradingView</a>`;
    if (SET_NAMES.includes(e.name)) return `Part of the <a href="./#set" data-tv="bin-${esc(e.slug)}">Desk Suite</a>.`;
    return "";
  }
  return esc(e.text || "");
};
const rowHTML = e => {
  const w = when(e.date);
  return `<li class="bn-r" id="${esc(e.slug)}">
          <p class="bn-d">${w ? `<time datetime="${w.key}">${esc(w.text)}</time>` : ""}</p>
          <div>
            <p class="bn-meta"><span class="bn-tag">${esc(FL[e.filter])}</span>${kindOf(e) ? `<span class="bn-kind">${esc(kindOf(e))}</span>` : ""}</p>
            <h3><a href="#${esc(e.slug)}">${esc(e.name)}</a></h3>
            ${textOf(e) ? `<p>${textOf(e)}</p>` : ""}
            ${figs(e)}
          </div>
        </li>`;
};

const of = k => B.entries.map((e, i) => ({ e, i, w: when(e.date) })).filter(x => x.e.filter === k)
  .sort((a, b) => (a.w && b.w ? b.w.key.localeCompare(a.w.key) : a.w ? -1 : b.w ? 1 : 0) || a.i - b.i).map(x => x.e);
const GROUPS = [
  { k: "bin", side: "Newest first, in the lab's own words." },
  { k: "bench", side: "Still in the lab, under codenames until they ship." },
  { k: "shipped", side: "Through the lab, and on TradingView." }
];
const counts = { all: B.entries.length };
for (const g of GROUPS) counts[g.k] = of(g.k).length;

const sec = g => `<section class="hm-sec bn-sec" id="${g.k === "bin" ? "in-the-bin" : g.k === "bench" ? "on-the-bench" : "shipped"}" data-f="${g.k}" aria-labelledby="bn-${g.k}-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="bn-${g.k}-h">${esc(FL[g.k])}</h2><p>${g.side}</p></div>
    <div class="hm-main">
      <ul class="bn-l">
        ${of(g.k).map(rowHTML).join("\n        ")}
      </ul>
    </div>
  </div></div>
</section>`;
const chip = k => `<button type="button" class="bn-chip" data-f="${k}" aria-pressed="${k === "all" ? "true" : "false"}">${esc(FL[k])}<span>${counts[k]}</span></button>`;

const MAIN = `<main id="main" class="hm bn" tabindex="-1">
<section class="hm-hero as-field bn-hero" aria-labelledby="bn-h1">
  <div class="bn-wrap">
    <div class="bn-copy">
      <h1 class="hm-h1" id="bn-h1">The bin</h1>
      <p class="hm-say">Every concept, tool draft and call tested in the lab, with its date and verdict. Nothing is deleted, and every entry keeps its own link.</p>
    </div>
    <div class="bn-chips" role="group" aria-label="Show" hidden>
      ${["all", "bin", "bench", "shipped"].map(chip).join("")}
    </div>
  </div>
</section>
${GROUPS.map(sec).join("\n")}
<section class="hm-sec" id="from" aria-labelledby="from-h">
  <div class="hm-in"><div>
    <div class="hm-side"><h2 id="from-h">Where this comes from</h2></div>
    <div class="hm-main">
      <p>This page is built from the lab's own records, the same ones behind the lab page. The lab shows how a tool gets made and the six checks it has to pass.</p>
      <p class="bn-go"><a href="lab.html">Go to the lab</a></p>
    </div>
  </div></div>
</section>
${H.signup("bin")}
</main>
<script>
(function () {
  var chips = document.querySelectorAll(".bn-chip"), secs = document.querySelectorAll(".bn-sec[data-f]");
  if (!chips.length) return;
  chips[0].parentNode.hidden = false;
  function show(f) {
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-pressed", chips[i].getAttribute("data-f") === f ? "true" : "false");
    for (var j = 0; j < secs.length; j++) secs[j].hidden = f !== "all" && secs[j].getAttribute("data-f") !== f;
  }
  for (var i = 0; i < chips.length; i++) chips[i].addEventListener("click", function () { show(this.getAttribute("data-f")); });
  window.addEventListener("hashchange", function () { var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.closest(".bn-sec[hidden]")) show("all"); });
})();
</script>`;

const CSS = `
.bn-wrap{max-width:var(--c-frame);margin:0 auto;padding-inline:var(--c-gutter)}
.bn-hero{padding:56px 0 48px!important}
.bn-copy{max-width:46rem}
.bn .hm-h1{max-width:none}
.bn .hm-say{margin-top:20px;max-width:34em}
.bn-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:32px}
.bn-chips[hidden]{display:none}
.bn-chip{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 16px;border:1px solid var(--c-rule-2);border-radius:6px;background:transparent;color:var(--c-sec);font:500 15px/1 var(--c-ui);cursor:pointer}
.bn-chip span{font:400 13px/1 var(--c-fig);color:var(--c-mut)}
.bn-chip[aria-pressed="true"]{background:rgba(243,237,226,.1);color:var(--c-ink);border-color:rgba(243,237,226,.32)}
.bn-chip[aria-pressed="true"] span{color:var(--c-sec)}
.bn-chip:focus-visible{outline:2px solid var(--c-ink);outline-offset:2px}
.bn-sec[hidden]{display:none}
.bn-sec .hm-in>div{padding-bottom:48px!important}
.bn-sec .hm-side{position:sticky;top:96px}
.bn-l{margin:0;padding:0;list-style:none}
.bn-r{display:grid;grid-template-columns:7.5rem minmax(0,1fr);column-gap:24px;padding:18px 0;border-bottom:1px solid var(--c-rule);scroll-margin-top:88px}
.bn-r:first-child{padding-top:0}
.bn-r:target{background:rgba(243,237,226,.04);box-shadow:-12px 0 0 rgba(243,237,226,.04),12px 0 0 rgba(243,237,226,.04)}
.bn-d{margin:3px 0 0;font:400 13px/1.5 var(--c-fig);color:var(--c-sec);white-space:nowrap}
.bn-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 6px}
.bn-tag{display:inline-block;padding:3px 7px;border:1px solid var(--c-rule-2);border-radius:4px;font:400 12px/1.2 var(--c-fig);color:var(--c-sec)}
.bn-kind{font-size:13px;line-height:1.4;color:var(--c-mut)}
.bn-r h3{margin:0;font:500 18px/1.35 var(--c-ui);letter-spacing:0;text-transform:none;color:var(--c-ink)}
.bn-r h3 a{color:inherit!important;text-decoration:none!important;border:0!important}
.bn-r h3 a:hover{text-decoration:underline!important;text-decoration-color:var(--c-rule-2)!important;text-underline-offset:4px}
.bn-r p{margin:6px 0 0;font-size:16px;line-height:1.55;color:var(--c-sec);max-width:40rem}
.bn-r .bn-meta{margin:0 0 6px}
.bn-figs{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:13px!important;color:var(--c-mut)!important}
.bn-figs b{font:400 13px/1.5 var(--c-fig);color:var(--c-sec)}
.bn-pre{color:var(--c-sec)}
.bn-go{margin-top:16px}
@media (max-width:860px){
  .bn-hero{padding:24px 0 24px!important}
  .bn .hm-say{margin-top:14px;font-size:17px;line-height:1.5}
  .bn-chips{display:grid;grid-template-columns:1fr 1fr;margin-top:20px}
  .bn-chip{justify-content:space-between;padding:0 14px}
  .bn-sec .hm-side{position:static}
  .bn-r{grid-template-columns:1fr;row-gap:4px;padding:16px 0}
  .bn-d:empty{display:none}
}`;

const TITLE = "The bin: everything tested in the lab · The Simplifier";
const DESC = "Every concept, tool draft and call tested in THE SIMPLIFIER's lab, with its date and verdict. Nothing is deleted, and every entry keeps its own link.";
const html = H.leanHead({ title: TITLE, description: DESC, canonical: "https://thesimplifier7.com/bin.html", image: H.OG_LAB(),
  alt: "The Simplifier. The bin: everything tested in the lab.", css: CSS }) + `
${H.band("bin", "bin")}
${MAIN}
${H.tail("bin")}
</body>
</html>
`;

const text = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "").replace(/href="[^"]*"/g, "").replace(/<!DOCTYPE html>/, "");
if (/—|–|<!--|!\s|NaN|undefined|#[A-Za-z]{2,}\b(?![^<]*>)/.test(text)) { console.error("bin.html has an em dash, an en dash, an exclamation, a hashtag, an HTML comment or a broken value"); process.exit(1); }
if (/<s>|line-through/.test(html)) { console.error("bin.html strikes a headline through; his ruling of 2 Dec 2026 says no"); process.exit(1); }
fs.writeFileSync(path.join(HERE, "bin.html"), html);
console.log("bin.html written: " + counts.all + " entries, " + GROUPS.map(g => FL[g.k] + " " + counts[g.k]).join(", ") + (B.entries.some(e => e.pre_floor) ? ", " + B.entries.filter(e => e.pre_floor).length + " counted before the floor" : "") + ".");
