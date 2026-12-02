#!/usr/bin/env node
/* make_bin.js · writes bin.json, the public data file for /bin · 2 December 2026

   One source: lab_desk.json, which the lab writes from its own records and only ever adds to. This script copies
   its bench, shipped tools and bin into the shape /bin reads, with a permanent slug on every entry, and then runs
   verify_bin.js. It writes nothing else unless it is given --append.

     node make_bin.js            writes bin.json and checks it
     node make_bin.js --append   the same, and first adds any new slug to bin_slugs.lock

   A slug is a promise. Once it is in bin_slugs.lock it is never renamed and never removed, and a bin entry keeps
   the date it was locked with. A new entry gets its slug in lab_desk.json and goes into the lock with --append in
   the same upload. The optional figures (sample_size, sample_unit, date_span, timeframe) come from an entry's
   "counted" block and are filled only where the lab's records verify them; an empty field is left out, never
   guessed. Nothing under a 30 minute chart is accepted (the law of 26 November 2026).

   BRAND LAW. No em dashes, hashtags, exclamation marks, emoji, forecasting. */
"use strict";
const fs = require("fs");
const path = require("path");
const HERE = __dirname;
const V = require("./verify_bin.js");

const desk = JSON.parse(fs.readFileSync(path.join(HERE, "lab_desk.json"), "utf8"));
const bin = V.draw(desk);

if (process.argv.includes("--append")) {
  const lockPath = path.join(HERE, "bin_slugs.lock");
  const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
  const today = V.todayMadrid();
  let added = 0;
  for (const e of bin.entries) {
    if (lock.bin[e.slug]) continue;
    lock.bin[e.slug] = e.date ? { since: today, date: e.date } : { since: today };
    added++;
  }
  fs.writeFileSync(lockPath, JSON.stringify(lock, null, 1) + "\n");
  console.log("bin_slugs.lock: " + added + " slug" + (added === 1 ? "" : "s") + " added");
}

fs.writeFileSync(path.join(HERE, "bin.json"), JSON.stringify(bin, null, 1) + "\n");
console.log("bin.json: " + bin.entries.length + " entries");
process.exit(V.run() ? 0 : 1);
