#!/usr/bin/env node
/* test_caliper.js · 2 December 2026, HALLMARK
   The Caliper's arithmetic, its formats, its link and its page. Run after make_caliper.js. */
"use strict";
const fs = require("fs");
const path = require("path");
const C = require("./caliper.js");
const SPEC = JSON.parse(fs.readFileSync(path.join(__dirname, "caliper_contracts.json"), "utf8"));
const BY = Object.fromEntries(SPEC.metals.map(m => [m.key, m]));
const fails = [];
const check = (cond, msg) => { if (!cond) fails.push(msg); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
const row = (res, code) => res.rows.find(r => r.code === code);

/* The file */
check(SPEC.currency === "USD", "the Caliper sizes in US dollars");
check(["gold", "silver", "platinum"].every(k => BY[k]), "gold, silver and platinum are on file");
const sizes = { GC: 100, MGC: 10, "1OZ": 1, SI: 5000, SIL: 1000, SIC: 100, PL: 50 };
for (const m of SPEC.metals) for (const c of m.contracts) {
  check(sizes[c.code] === c.oz, c.code + " is " + sizes[c.code] + " oz, as CME states it (2 Dec 2026)");
  check(/^https:\/\/www\.cmegroup\.com\//.test(c.src), c.code + " is sourced to cmegroup.com");
}
check(!SPEC.metals.some(m => m.contracts.some(c => /micro platinum/i.test(c.name))), "Micro Platinum stays out until CME confirms it trades");

/* The default: $100,000, 1.00%, gold, $25.00 stop */
const d = C.size(100000, 1, 25, BY.gold.contracts);
check(near(d.risk, 1000) && near(d.oz, 40), "the default puts $1,000.00 at risk for 40 oz");
check(row(d, "GC").n === 0 && near(row(d, "GC").at, 0) && near(row(d, "GC").next, 2500) && near(row(d, "GC").nextPct, 2.5), "GC is under one contract, and one would put $2,500.00 (2.50%) at risk");
check(row(d, "MGC").n === 4 && near(row(d, "MGC").at, 1000) && near(row(d, "MGC").next, 250), "4 MGC put $1,000.00 at risk; one more adds $250.00");
check(row(d, "1OZ").n === 40 && near(row(d, "1OZ").at, 1000) && C.pct(row(d, "1OZ").nextPct) === "0.025%", "40 1OZ; one more adds 0.025%, never a rounded 0.03%");

/* Rounding down, never up */
const r30 = C.size(100000, 1, 30, BY.gold.contracts);
check(row(r30, "MGC").n === 3 && near(row(r30, "MGC").at, 900) && row(r30, "1OZ").n === 33 && near(row(r30, "1OZ").at, 990), "33.33 oz rounds down to 3 MGC and 33 1OZ");
const shadow = C.size(30000, 0.7, 0.7, BY.silver.contracts);
check(near(shadow.oz, 300) && row(shadow, "SIC").n === 3 && row(shadow, "SIL").n === 0 && row(shadow, "SI").n === 0, "300 oz of silver that floating point writes as 299.99999 is still 3 SIC");
const ag = C.size(100000, 1, 0.5, BY.silver.contracts);
check(near(ag.oz, 2000) && row(ag, "SIL").n === 2 && row(ag, "SIC").n === 20 && row(ag, "SI").n === 0 && near(row(ag, "SI").next, 2500), "silver at a $0.50 stop: 2,000 oz, 2 SIL, 20 SIC, SI under one");
const pt = C.size(100000, 1, 20, BY.platinum.contracts);
check(near(pt.oz, 50) && row(pt, "PL").n === 1 && near(row(pt, "PL").at, 1000) && C.pct(row(pt, "PL").nextPct) === "1.00%", "platinum at a $20.00 stop: 50 oz, 1 PL");

/* No contract ever puts more at risk than the reader chose, and one more always would */
let worst = 0;
for (let i = 0; i < 4000; i++) {
  const acct = Math.round(Math.exp(Math.random() * 16)) + 1, pct = Math.round((0.01 + Math.random() * 9.99) * 100) / 100;
  const m = SPEC.metals[i % 3], stop = Math.round(Math.exp(Math.random() * 7 - 3) * 100) / 100 || 0.01;
  const res = C.size(acct, pct, stop, m.contracts);
  for (const r of res.rows) {
    if (r.at > res.risk * (1 + 1e-9) + 1e-9) worst++;
    if ((r.n + 1) * r.oz * stop <= res.risk * (1 - 1e-9)) worst++;
    for (const s of [C.usd(r.at), C.usd(r.next), C.pct(r.nextPct), C.oz(res.oz)]) if (/NaN|Infinity|undefined/.test(s)) worst++;
  }
}
check(worst === 0, "4,000 random cases: whole contracts never exceed the risk, one more always would, and no NaN or Infinity is printed (" + worst + " broke)");

/* Reading what a reader types */
check(C.num("100,000") === 100000 && C.num("$25") === 25 && C.num("1.5%") === 1.5 && C.num(".5") === 0.5 && C.num(" 2 500 ") === 2500, "typed numbers read with commas, $, % and spaces");
check(["", "abc", "1e5", "-5", "1.2.3", "Infinity", "NaN", "0x10"].every(v => C.num(v) === null), "anything else reads as nothing, never as a number");
check(C.problem("pct", 0) === "Between 0.01% and 10%" && C.problem("pct", 10.01) === "Between 0.01% and 10%" && C.problem("pct", 0.01) === "" && C.problem("pct", 10) === "", "risk runs from 0.01% to 10%, and the range shows only when a value is outside it");
check(C.problem("stop", 0) !== "" && C.problem("stop", null) !== "" && C.problem("acct", 0.5) !== "" && C.problem("acct", null) !== "", "a zero stop, an empty stop and an account under $1 say what to fix");

/* Formats */
check(C.usd(1234.5) === "$1,234.50" && C.usd(0) === "$0.00", "dollars print with cents and commas");
check(C.pct(2.5) === "2.50%" && C.pct(1 / 3) === "0.3333%" && C.oz(40) === "40.00 oz" && C.oz(0.005) === "0.005 oz" && C.oz(1250 / 18.5) === "67.57 oz", "percent and ounces print the decimals they need, two to four");

/* The link after #: risk, metal and stops, never the account */
const st = { acct: 250000, pct: 0.5, metal: "silver", stops: { gold: 25, silver: 0.45, platinum: null } };
const h = C.encode(st, SPEC.metals);
check(h === "r=0.5&m=silver&gold=25&silver=0.45", "the link holds risk, metal and stops: " + h);
check(!/a=|250000|250,000/.test(h), "the link never holds the account size");
const back = C.decode("#" + h, SPEC.metals);
check(back.pct === 0.5 && back.metal === "silver" && back.stops.gold === 25 && back.stops.silver === 0.45 && back.acct === undefined, "the link reads back as it was written");
const hostile = C.decode("#a=999999&r=50&m=lead&gold=-3&silver=abc&platinum=12", SPEC.metals);
check(hostile.acct === undefined && hostile.pct === undefined && hostile.metal === undefined && hostile.stops.gold === undefined && hostile.stops.silver === undefined && hostile.stops.platinum === 12, "a link with an account, a risk over 10%, an unknown metal or a broken stop is ignored part by part");
check(C.encode({ acct: 1, pct: 1234.5, metal: "gold", stops: { gold: 1500 } }, SPEC.metals) === "r=1234.5&m=gold&gold=1500", "the link writes no thousands commas");

/* Copy summary */
const sum = C.summary({ acct: 100000, pct: 1, metal: "gold", stops: { gold: 25 } }, d, BY.gold);
check(sum === "Gold, 1.00% risk = $1,000.00, stop $25.00/oz\n40.00 oz spot/CFD, GC under 1, 4 MGC, 40 1OZ\nthesimplifier7.com/caliper", "Copy summary is three plain lines ending with the page's address:\n" + sum);
check(sum.split("\n").length === 3 && !/100,000/.test(sum), "the summary is three lines and does not print the account size");

/* The page */
const pg = path.join(__dirname, "caliper.html");
if (fs.existsSync(pg)) {
  const html = fs.readFileSync(pg, "utf8");
  const text = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  check(/data-caliper/.test(html) && /<script type="application\/json" id="cl-data">/.test(html), "the page carries its root and its data");
  const data = JSON.parse(html.match(/<script type="application\/json" id="cl-data">([\s\S]*?)<\/script>/)[1]);
  check(JSON.stringify(data.metals.map(m => m.contracts.map(c => c.code + c.oz))) === JSON.stringify(SPEC.metals.map(m => m.contracts.map(c => c.code + c.oz))), "the page's contracts are the file's contracts");
  check(text.includes("$1,000.00") && text.includes("40.00 oz") && text.includes("$2,500.00") && text.includes("(0.025%)"), "the page loads alive with the default readout");
  check(text.includes("Exact ounces (spot / CFD)") && text.includes("CME futures, whole contracts") && text.indexOf("Exact ounces (spot / CFD)") < text.indexOf("CME futures, whole contracts"), "exact ounces sit right above the CME ladder");
  check(text.includes("USD, matching CME and spot metals settlement"), "the USD note is under the account");
  check(text.includes("Calculated locally in your browser. Your account size never leaves your screen."), "the privacy line is by the buttons");
  check(/data-act="summary"[^>]*>Copy summary</.test(html) && /data-act="link"[^>]*>Share link</.test(html), "Copy summary and Share link are there");
  check(!/<form\b[^>]*>(?![\s\S]*?class="as-mail")/.test(html.replace(/<form class="as-mail"[\s\S]*?<\/form>/g, "")), "the inputs sit in no form, so Enter never sends them in an address");
  check(!/id="cl-[ars]"[^>]*\sname=/.test(html), "the account, risk and stop inputs carry no name, so they can never be submitted");
  check(!/NaN|Infinity|undefined/.test(text), "no broken figure on the page");
  check(/data-ref="caliper"/.test(html), "the trial button carries the caliper tag");
  check(/name="source_ref" value="caliper"/.test(html), "the email box says it sits on the Caliper");
  check(/caliper\.js\?v=[0-9a-f]{10}/.test(html), "the page loads caliper.js with its version");
  check(!/Micro Platinum/.test(text), "no Micro Platinum on the page");
} else fails.push("caliper.html is missing: run make_caliper.js first");

if (fails.length) { console.error(fails.join("\n")); process.exit(1); }
console.log("caliper: the arithmetic rounds down and never overshoots, the link never holds the account, the summary is three lines, and the page loads alive.");
