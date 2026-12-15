#!/usr/bin/env node
/* verify_bin.js · the gate for /bin and /caliper · 2 December 2026

   Run before any upload that touches lab_desk.json, bin.json, caliper.json or bin_slugs.lock:
     node make_bin.js && node verify_bin.js
   It writes nothing. It says "The bin and the caliper verify." or names what does not hold.

   What it holds the two files to:
     1. bin.json is the one lab_desk.json draws: it is drawn again in memory and compared, so a bin.json edited by
        hand, or left behind after an edit to lab_desk.json, fails here.
     2. Every slug and every caliper slot is lower case words joined by single hyphens, and no two are the same.
     3. Append only. Every slug in bin_slugs.lock is still in bin.json, and a bin entry keeps the date it was locked
        with, so a slug is never removed, renamed or moved to another entry. Every slug in bin.json is in the lock.
        When git can show main's lock, every slug and published slot in it is still in this one.
     4. Reserved slugs stay reserved. The lock holds the SHA-256 of each slug kept back for an entry the lab has
        not cleared; no slug or slot may hash to one. Clearing an entry takes its hash out in the same upload that
        adds the entry.
     5. The 30 minute floor. Every timeframe reads as a whole number and a unit (m, h, D, W, M) and is 30 minutes
        or more. Anything under it fails, and so does a timeframe that does not read.
     6. The optional figures are what they say: sample_size a whole number over zero, sample_unit and date_span
        plain words, and none of them without a source.
     7. A caliper layer shows only once it is published: a published layer carries the date it went on lab.html,
        no later than today in Madrid, and that slot and date go into the lock and stay there.
     8. Brand law on every public word in bin.json and caliper.json: no em dash, exclamation mark, hashtag or emoji.
     9. No internal reference in lab_desk.json, bin.json or caliper.json: nothing shaped like the lab's own card
        numbers. The lab runs its fuller leak check outside this repo before every upload.
    10. Entries counted before the 30 minute floor carry the one label for it and no timeframe. From 3 Dec 2026 a new
        bin entry is one idea, its headline naming the habit tested (his call of 2 Dec).
    11. A caliper layer's rows, when it has any, each carry the time, the share, the count behind it and its interval.

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting. */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cp = require("child_process");
const HERE = __dirname;

const FILTERS = [
  { key: "all", label: "All" },
  { key: "bin", label: "In the bin" },
  { key: "bench", label: "On the bench" },
  { key: "shipped", label: "Shipped" },
];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PRE_FLOOR = "Counted before the 30 minute floor (no current verdict)";
const GROUPED_UNTIL = "2026-12-02";
const CARD_ID = /\b[A-Z]{1,4}-\d{2,4}[a-z]?\b|\bP-WEB-\d+\b/;
const UNIT = { m: 1, h: 60, D: 1440, W: 10080, M: 43200 };
const FLOOR_MIN = 30;
const BAD = [
  [/—/, "an em dash"],
  [/!/, "an exclamation mark"],
  [/(^|\s)#[A-Za-z0-9_]/, "a hashtag"],
  [/\p{Extended_Pictographic}/u, "an emoji"],
];

const todayMadrid = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const sha = s => crypto.createHash("sha256").update(s, "utf8").digest("hex");
const minutes = tf => { const m = /^(\d+)(m|h|D|W|M)$/.exec(String(tf)); return m ? +m[1] * UNIT[m[2]] : NaN; };

/* lab_desk.json to the shape /bin reads. Shipped first, then the bench, then the bin, each in the desk's order. */
function draw(desk) {
  const out = [];
  const counted = (e, x) => {
    const c = e.counted || {};
    for (const k of ["sample_size", "sample_unit", "date_span", "timeframe"]) if (c[k] !== undefined && c[k] !== null && c[k] !== "") x[k] = c[k];
    return x;
  };
  const floor = (e, x) => (e.pre_floor ? { ...x, floor_note: PRE_FLOOR } : x);
  for (const e of desk.shipped || []) out.push(counted(e, { slug: e.slug, filter: "shipped", name: e.name, state: e.state, ...(e.url ? { url: e.url } : {}) }));
  for (const e of desk.bench || []) out.push(counted(e, { slug: e.slug, filter: e.state === "In the bin" ? "bin" : "bench", name: e.name, state: e.state, text: e.text }));
  for (const e of desk.bin || []) out.push(counted(e, floor(e, { slug: e.slug, filter: "bin", name: e.what, kind: e.kind, text: e.why, date: e.date })));
  return {
    about: "The public data for /bin, written by make_bin.js from lab_desk.json. Every slug is permanent: never renamed, never removed. Optional figures appear only where the lab's records verify them. Nothing under a 30 minute chart; an entry counted before that floor says so and carries no verdict.",
    as_of: desk.as_of,
    filters: FILTERS,
    entries: out,
  };
}

function run() {
  const fails = [];
  const check = (ok, msg) => { console.log((ok ? "  ok    " : "  FAIL  ") + msg); if (!ok) fails.push(msg); };
  const read = f => JSON.parse(fs.readFileSync(path.join(HERE, f), "utf8"));
  let desk, bin, cal, lock;
  try { desk = read("lab_desk.json"); bin = read("bin.json"); cal = read("caliper.json"); lock = read("bin_slugs.lock"); }
  catch (e) { check(false, "lab_desk.json, bin.json, caliper.json and bin_slugs.lock read as JSON (" + e.message + ")"); return false; }

  /* 1 */
  check(JSON.stringify(draw(desk)) === JSON.stringify(bin), "bin.json is the one lab_desk.json draws (run node make_bin.js after any edit to lab_desk.json)");
  check(JSON.stringify(bin.filters) === JSON.stringify(FILTERS), "the four filters, in order: " + FILTERS.map(f => f.label).join(", "));

  /* 2 */
  const slugs = bin.entries.map(e => e.slug);
  const badSlug = slugs.filter(s => typeof s !== "string" || !SLUG.test(s) || s.length > 60);
  check(badSlug.length === 0, "every entry has a slug of lower case words and hyphens" + (badSlug.length ? ": " + badSlug.join(", ") : " (" + slugs.length + ")"));
  const dupe = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  check(dupe.length === 0, "no two entries share a slug" + (dupe.length ? ": " + dupe.join(", ") : ""));
  const layers = cal.layers || [];
  const slots = layers.map(l => l.slot);
  check(slots.every(s => typeof s === "string" && SLUG.test(s)) && slots.every((s, i) => slots.indexOf(s) === i), "every caliper layer has its own slot, lower case words and hyphens (" + slots.length + ")");

  /* 3 */
  const bySlug = Object.fromEntries(bin.entries.map(e => [e.slug, e]));
  const gone = Object.keys(lock.bin || {}).filter(s => !bySlug[s]);
  check(gone.length === 0, "every locked slug is still on file" + (gone.length ? "; removed or renamed: " + gone.join(", ") : " (" + Object.keys(lock.bin || {}).length + " locked)"));
  const moved = Object.entries(lock.bin || {}).filter(([s, p]) => bySlug[s] && p.date && bySlug[s].date !== p.date).map(([s]) => s);
  check(moved.length === 0, "every locked bin entry keeps the date it was locked with" + (moved.length ? ": " + moved.join(", ") : ""));
  const loose = slugs.filter(s => !(lock.bin || {})[s]);
  check(loose.length === 0, "every slug in bin.json is in bin_slugs.lock" + (loose.length ? " (run node make_bin.js --append): " + loose.join(", ") : ""));
  let main = null;
  try { main = JSON.parse(cp.execSync("git show origin/main:bin_slugs.lock", { cwd: HERE, stdio: ["ignore", "pipe", "ignore"] }).toString()); } catch (e) { main = null; }
  if (main) {
    const lostS = Object.keys(main.bin || {}).filter(s => !(lock.bin || {})[s]);
    const lostC = Object.entries(main.caliper || {}).filter(([s, p]) => !(lock.caliper || {})[s] || lock.caliper[s].published !== p.published).map(([s]) => s);
    check(lostS.length === 0 && lostC.length === 0, "nothing in main's lock was dropped" + (lostS.length || lostC.length ? ": " + lostS.concat(lostC).join(", ") : ""));
  } else console.log("  note  main has no bin_slugs.lock yet, so this upload sets the first one");

  /* 4 */
  const reserved = new Set(lock.reserved_sha256 || []);
  check([...reserved].every(h => /^[0-9a-f]{64}$/.test(h)), "the reserved list holds SHA-256 hashes only (" + reserved.size + " reserved)");
  const taken = slugs.concat(slots).filter(s => reserved.has(sha(s)));
  check(taken.length === 0, "no entry or layer uses a reserved slug before it is cleared" + (taken.length ? ": " + taken.join(", ") : ""));

  /* 5 and 6 */
  const tfs = [];
  for (const e of bin.entries) if (e.timeframe !== undefined) tfs.push(["bin " + e.slug, e.timeframe]);
  for (const l of layers) tfs.push(["caliper " + l.slot, l.timeframe]);
  const under = tfs.filter(([, tf]) => !(minutes(tf) >= FLOOR_MIN));
  check(under.length === 0, "every timeframe reads and is 30 minutes or more" + (under.length ? ": " + under.map(([w, tf]) => w + " " + JSON.stringify(tf)).join(", ") : " (" + tfs.length + " on file)"));
  const figs = [];
  for (const e of bin.entries) {
    if (e.sample_size !== undefined && !(Number.isInteger(e.sample_size) && e.sample_size > 0)) figs.push(e.slug + " sample_size");
    for (const k of ["sample_unit", "date_span"]) if (e[k] !== undefined && !(typeof e[k] === "string" && e[k].trim())) figs.push(e.slug + " " + k);
    if (e.sample_unit !== undefined && e.sample_size === undefined) figs.push(e.slug + " sample_unit without sample_size");
  }
  for (const e of desk.bench.concat(desk.shipped, desk.bin)) if (e.counted && !e.src) figs.push(e.slug + " counted without a source");
  check(figs.length === 0, "the optional figures are whole, plain and sourced" + (figs.length ? ": " + figs.join(", ") : ""));

  /* 7 */
  const today = todayMadrid();
  const lay = [];
  for (const l of layers) {
    for (const k of ["name", "market", "timeframe", "date_span", "src"]) if (!(typeof l[k] === "string" && l[k].trim())) lay.push(l.slot + " has no " + k);
    if (l.sample_size !== undefined && !(Number.isInteger(l.sample_size) && l.sample_size > 0)) lay.push(l.slot + " sample_size");
    if (l.published !== null && !(/^\d{4}-\d{2}-\d{2}$/.test(l.published) && l.published <= today)) lay.push(l.slot + " published must be null or a date no later than " + today);
    if (l.published && !((lock.caliper || {})[l.slot] && lock.caliper[l.slot].published === l.published)) lay.push(l.slot + " is published but not locked with that date");
  }
  for (const [s, p] of Object.entries(lock.caliper || {})) { const l = layers.find(x => x.slot === s); if (!l || l.published !== p.published) lay.push(s + " was published on " + p.published + " and must stay"); }
  check(lay.length === 0, "caliper layers are whole, and show only once published (" + layers.filter(l => l.published).length + " of " + layers.length + " published)" + (lay.length ? ": " + lay.join("; ") : ""));

  /* 8 */
  const words = [];
  const walk = (o, where) => {
    if (typeof o === "string") { for (const [re, what] of BAD) if (re.test(o)) words.push(where + " carries " + what); }
    else if (Array.isArray(o)) o.forEach((x, i) => walk(x, where + "[" + i + "]"));
    else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) walk(v, where + "." + k);
  };
  walk(bin, "bin.json"); walk(cal, "caliper.json");
  check(words.length === 0, "brand law: no em dash, exclamation mark, hashtag or emoji" + (words.length ? ": " + words.join("; ") : ""));

  /* 9 */
  const ids = [];
  const scan = (o, where) => {
    if (typeof o === "string") { if (CARD_ID.test(o)) ids.push(where + " (" + o.match(CARD_ID)[0] + ")"); }
    else if (Array.isArray(o)) o.forEach((x, i) => scan(x, where + "[" + i + "]"));
    else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) scan(v, where + "." + k);
  };
  scan(desk, "lab_desk.json"); scan(bin, "bin.json"); scan(cal, "caliper.json");
  check(ids.length === 0, "no internal card numbers in the public files" + (ids.length ? ": " + ids.join("; ") : ""));

  /* 10 */
  const fl = [];
  for (const e of bin.entries) {
    if (e.floor_note !== undefined && e.floor_note !== PRE_FLOOR) fl.push(e.slug + " floor_note must read: " + PRE_FLOOR);
    if (e.floor_note !== undefined && e.timeframe !== undefined) fl.push(e.slug + " is counted before the floor and carries a timeframe");
    const since = ((lock.bin || {})[e.slug] || {}).since || "";
    if (e.filter === "bin" && e.kind !== "draft" && since > GROUPED_UNTIL && (/\bideas\b/i.test(e.name) || /^(two|three|four|five|six|more)\b/i.test(e.name))) fl.push(e.slug + " groups ideas: one idea per entry, its headline naming the habit tested");
  }
  check(fl.length === 0, "pre-floor labels hold and new entries stand alone (" + bin.entries.filter(e => e.floor_note).length + " counted before the floor)" + (fl.length ? ": " + fl.join("; ") : ""));

  /* 11 */
  const rw = [];
  for (const l of layers) for (const r of l.rows || []) {
    if (!(typeof r.time_ny === "string" && /^\d{2}:\d{2}$/.test(r.time_ny) && typeof r.pct === "number" && Number.isInteger(r.n) && r.n > 0 && typeof r.ci_low === "number" && typeof r.ci_high === "number" && r.ci_low <= r.pct && r.pct <= r.ci_high)) rw.push(l.slot + " " + JSON.stringify(r));
  }
  check(rw.length === 0, "every caliper row carries its time, share, count and interval" + (rw.length ? ": " + rw.join("; ") : ""));

  /* 12: 15 Dec 2026 Pure-Light Lab 3-section architecture, Bin redirect stub, and Caliper page integrity */
  {
    const pgProbs = [];
    const labPath = path.join(HERE, "lab.html");
    const binPath = path.join(HERE, "bin.html");
    const calPath = path.join(HERE, "caliper.html");
    if (!fs.existsSync(labPath)) pgProbs.push("lab.html missing");
    else {
      const labHtml = fs.readFileSync(labPath, "utf8");
      const labMain = (labHtml.match(/<main[\s\S]*?<\/main>/) || [""])[0];
      const secIds = [...labMain.matchAll(/<section\b[^>]*\sid="([^"]+)"/g)].map(m => m[1]);
      if (JSON.stringify(secIds) !== JSON.stringify(["standard", "shipped", "rejected"])) pgProbs.push("lab.html sections [" + secIds.join(", ") + "] !== [standard, shipped, rejected]");
      if (/lb-log|lb-binl|lb-trk|Project 01|On the bench/.test(labMain)) pgProbs.push("lab.html still carries legacy log or bench markup");
      for (const tool of ["The Fan", "The Gate", "The Ratchet", "The Hinge", "The Furnace", "The Caliper", "The Assay", "The Flow"]) {
        if (!labMain.includes(tool)) pgProbs.push("lab.html missing shipped instrument " + tool);
      }
      for (const l of layers.filter(x => x.published)) {
        if (!labHtml.includes(String(l.all_hours_pct) + "%")) pgProbs.push("lab.html missing published caliper figure " + l.all_hours_pct + "%");
      }
    }
    if (!fs.existsSync(binPath)) pgProbs.push("bin.html missing");
    else {
      const binHtml = fs.readFileSync(binPath, "utf8");
      if (!/<meta name="robots" content="noindex">/.test(binHtml)) pgProbs.push("bin.html missing noindex");
      if (!/<link rel="canonical" href="https:\/\/thesimplifier7\.com\/lab\.html#rejected">/.test(binHtml)) pgProbs.push("bin.html canonical not lab.html#rejected");
      if (!/location\.replace\(/.test(binHtml) || !/url=lab\.html#rejected/.test(binHtml)) pgProbs.push("bin.html missing redirect to lab.html#rejected");
      if (/class="bn-l"|class="bn-r"/.test(binHtml)) pgProbs.push("bin.html still renders legacy bin rows");
    }
    if (!fs.existsSync(calPath)) pgProbs.push("caliper.html missing");
    else {
      const calHtml = fs.readFileSync(calPath, "utf8");
      if (!/data-caliper/.test(calHtml)) pgProbs.push("caliper.html missing data-caliper root");
      for (const l of layers.filter(x => x.published)) {
        if (!calHtml.includes('id="' + l.slot + '"')) pgProbs.push("caliper.html missing published layer #" + l.slot);
      }
    }
    check(pgProbs.length === 0, "clean 3-section lab.html, bin.html redirect stub, and caliper.html integrity hold" + (pgProbs.length ? ": " + pgProbs.join("; ") : ""));
  }

  console.log(fails.length ? "\n" + fails.length + " check" + (fails.length === 1 ? "" : "s") + " failed. Nothing uploads until it holds." : "\nThe bin and the caliper verify.");
  return fails.length === 0;
}

module.exports = { draw, run, todayMadrid, minutes, sha, FILTERS, PRE_FLOOR };
if (require.main === module) process.exit(run() ? 0 : 1);
