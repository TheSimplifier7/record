#!/usr/bin/env node
/* verify_record.js · the pre-upload gate for the record
   Added 6 September 2026. Replaces verify_page.js, verify_card.js and
   verify_ledger.js, all three of which had stopped matching the page they
   were written for (verify_page.js was reading the theme script as the
   page script and crashing; nobody noticed because nobody ran it).

   Run before every upload, from the repo folder:
     node verify_record.js
   Exits non-zero on the first thing that would ship wrong. Nothing here
   edits a file; it only reads.

   What it checks, and why each one exists:
     1. Every row carries a grade this page can draw.
     2. The tally typed into the HTML placeholders equals the tally the
        script computes, so a reader with scripts off sees the same count.
     3. Every row date has a provenance line; open rows are marked open;
        graded rows carry the date they were graded.
     4. LAST_UPDATED is not behind the newest provenance date.
     5. The standing board's arithmetic holds (the same gate the page runs).
     6. The og:image named in the head exists in this folder, 1200 x 630.
     7. The meta description carries no figure (it cached stale once).
     8. No em dash and no exclamation mark in any published string.
     9. Note numbers are unique (they are never renumbered).
    10. record.json agrees with the page on the tally and the stamp.
    11. misses.html carries the same count of wrong rows.
    12. No paper tally card, no card.png, no desk-01.html, no xdesk.py and
        no __pycache__ sits beside the page (the 6 September review).
    13. The call grammar, 24 September 2026, note 34: every row named from
        GRAMMAR_FROM carries side, line, room and odds, the room on the
        called side, the line a box edge as read or an own level inside
        last week's range, a kill that matches both, and once graded a close
        that agrees with CLOSES and a grade word the arithmetic gives.
    14. The address of a row, 24 September 2026, note 35: no two rows share
        one, record.json and misses.html carry the address the page builds.
    15. A page for every bank row, 24 September 2026, note 35: record.json
        names the same page the record builds for every target, the page
        and its 1200 x 630 card sit beside the record (note 36: no folder,
        because a plain upload flattens one), and the page is the page, not
        its card's source, written with the row's current grade.
    16. A link card for every page, 24 September 2026, note 37: each page
        make_link_cards.js draws for carries its own og:image, title,
        description and large card; the card sits beside the record at
        1200 x 630; the ?v= on its address is the card's own hash; and the
        figures it was drawn from are the ones record.json holds today.
    17. The counter, 24 September 2026, note 37: the record and every page
        beside it load GoatCounter from the one address; the embed and the
        seal, which say they track nothing and make no request, load none.
    18. The rulings of 24 September 2026, notes 38 to 40: the standing offer
        is on the record; the email door no longer says no forecasts; the
        sample email the door links, when there is one, is beside the record;
        the seal page hashes the same string verify_ticks.js recomputes, so a
        seal made on the phone can always be opened; grade_week.js is here.
    19. What a price is made of, 25 September 2026, note 41: descent.js is
        beside the record, the record mounts it and loads it, its captions
        carry no em dash, exclamation mark, hashtag or emoji, and it asks the
        network for record.json and nothing else. Until 11 October 2026 the
        Method page mounted it too; from then it carries movement.js (25).
    20. Not in use. A page and a card for every graded row were built for
        the upload of 10 October 2026 and taken out of it before it shipped,
        by the founder's call that night: the cards were carved stone, and
        the record's look is the table's.
    21. The stories, 10 October 2026, note 47: every story page a crowd
        row links, with its cover, is beside the record.
    22. The running score, 10 October 2026, note 47: every line of
        days.txt reads with the page's own parseDays, falls on a Tuesday,
        Wednesday or Thursday inside a week of lines, reads every metal named
        that week with its close and the odds above and below, and names a snapshot
        beside the record or a TradingView snapshot link; and, read against
        the edit history, no line was edited or removed, written before the
        close it reads or after the close that graded its week.
    23. The read's own line, 10 October 2026, note 49: READ_LINE holds the
        rows, the close, the arithmetic and the words note 49 set, and none
        of them has moved; note 49 is on the record; record.json carries the
        line as this file recomputes it from the rows.
    24. The archive, 10 October 2026, note 49: in a clone, the workflow that
        keeps every upload with the Internet Archive is in .github/workflows,
        read only, saving the record and record.json under each commit, and
        writing nothing back; the offer and the integrity line name it.
    25. The inner workings, 11 October 2026, note 50: movement.js is beside
        the record, its words between CAPTIONS-START and CAPTIONS-END; the
        Method page mounts it and loads it and no longer mounts descent.js;
        its words carry no em dash, exclamation mark, hashtag or emoji and
        none of the house words; it asks the network for record.json and
        nothing else.
    26. The Fan by the month, 12 October 2026: the Method page prints $1,299
        a month through TradingView (note 50; $199 from the upload of 17:32
        CEST until then, nowhere outside a comment now) and no quarter's or
        year's price, its
        payment button can point only at tradingview.com, and the seat line
        no longer carries the tool (TradingView's rule from 1 November
        2026: paid access only through its Marketplace, never inside
        another paid product).
    27. The scene, 22 October 2026, note 55: scene.js, scene.css and
        make_scene.js are beside the record and index.html loads them; the
        still of the head in index.html is the one record.json gives; the
        Space in the funnel shows no price while METHOD_SPACE is blank; and
        the scene's words carry no em dash, exclamation mark, hashtag, emoji
        or house word. */
const fs = require("fs");
const path = require("path");
const HERE = __dirname;
const rd = f => fs.readFileSync(path.join(HERE, f), "utf8");
const idx = rd("record.html");
/* Head tags are matched on the page with its HTML comments removed, because
   replaced lines are kept in comments beside the line that replaced them. */
const head = idx.split("<style>")[0].replace(/<!--[\s\S]*?-->/g, "");

const grab = (name, open, close) => {
  const m = idx.match(new RegExp("const " + name + " = (" + open + "[\\s\\S]*?\\n" + close + ");"));
  if (!m) throw new Error(name + " not found in record.html");
  return eval("(" + m[1] + ")");
};
const CALLS = grab("CALLS", "\\[", "\\]");
const NOTES = grab("NOTES", "\\[", "\\]");
const STANDING = grab("STANDING", "\\[", "\\]");
const PROVENANCE = grab("PROVENANCE", "\\{", "\\}");
const LAST_UPDATED = (idx.match(/const LAST_UPDATED\s*=\s*"([\d-]+)"/) || [])[1];

const fails = [];
const check = (ok, msg) => { console.log((ok ? "  ok    " : "  FAIL  ") + msg); if (!ok) fails.push(msg); };

/* 1. grades */
const GRADES = ["pass", "miss", "partial", "notest", "pending", "nokill"];
check(CALLS.every(c => GRADES.includes(c.grade)), "every row carries a grade the page can draw (" + CALLS.length + " rows)");

/* 2. tally in the static placeholders */
const n = g => CALLS.filter(c => c.grade === g).length;
const tally = { pass: n("pass"), miss: n("miss"), partial: n("partial"), notest: n("notest"), open: n("pending") };
tally.resolved = tally.pass + tally.miss + tally.partial;
/* 23 Oct 2026: read the live markup only. The placeholders a note keeps word for word inside a comment (note 54's
   table note among them) are the page's history, not its count. It read:
const ph = id => +((idx.match(new RegExp('id="' + id + '">\\s*(\\d+)\\s*<')) || [])[1]); */
const idxNoComment = idx.replace(/<!--[\s\S]*?-->/g, "");
const ph = id => +((idxNoComment.match(new RegExp('id="' + id + '">\\s*(\\d+)\\s*<')) || [])[1]);
check(ph("t-resolved") === tally.resolved && ph("t-pass") === tally.pass && ph("t-miss") === tally.miss && ph("t-open") === tally.open,
  `static tally placeholders read ${ph("t-resolved")}/${ph("t-pass")}/${ph("t-miss")}/${ph("t-open")}, computed ${tally.resolved}/${tally.pass}/${tally.miss}/${tally.open}`);

/* 3. provenance */
const dates = [...new Set(CALLS.map(c => c.date))];
const noProv = dates.filter(d => !PROVENANCE[d]);
check(noProv.length === 0, "every row date has a provenance line" + (noProv.length ? " (missing: " + noProv.join(", ") + ")" : ""));
const openDates = [...new Set(CALLS.filter(c => c.grade === "pending").map(c => c.date))];
check(openDates.every(d => PROVENANCE[d] && PROVENANCE[d].open === true), "open rows are marked open in provenance (" + openDates.join(", ") + ")");
const gradedDates = dates.filter(d => !openDates.includes(d) && PROVENANCE[d] && !PROVENANCE[d].first);
check(gradedDates.every(d => PROVENANCE[d].graded), "graded rows carry the date they were graded");

/* 4. stamp */
const provDates = Object.values(PROVENANCE).flatMap(p => [p.written, p.graded, p.first]).filter(Boolean).sort();
check(LAST_UPDATED && LAST_UPDATED >= provDates[provDates.length - 1], `LAST_UPDATED ${LAST_UPDATED} is not behind the newest provenance date ${provDates[provDates.length - 1]}`);

/* 5. the standing board, same arithmetic as boardFault */
const num = s => Number(String(s).replace(/[,%+\s]/g, ""));
const boardRows = STANDING.flatMap(s => (s.board && s.board.rows) || []);
check(boardRows.length > 0, "the standing board carries rows (" + boardRows.length + ")");
for (const r of boardRows) {
  const dist = num(r.close) - num(r.line), pct = dist / num(r.line) * 100;
  check(Math.abs(dist - num(r.dist)) <= 0.0015 && Math.abs(pct - num(r.pct)) <= 0.01,
    `standing board ${r.name}: ${r.close} against ${r.line} is ${r.dist}, ${r.pct}`);
}

/* 5b. THE CLOSES, added 22 September 2026, note 32. The ladder and This Week
   anchor on the last entry of CLOSES, so a Friday grade written without its
   closes would ship a first screen measured from last week. */
let CLOSES = [];
try { CLOSES = grab("CLOSES", "\\[", "\\]"); } catch (e) {}
let recRows = [];
try { recRows = JSON.parse(rd("record.json")).rows || []; } catch (e) {}
const lastGraded = recRows.map(r => r.graded_on_close).filter(Boolean).sort().pop() || "";
const lastClose = CLOSES.length ? CLOSES[CLOSES.length - 1].date : "";
check(CLOSES.length > 0 && lastClose >= lastGraded, `CLOSES ends on ${lastClose || "nothing"}, not behind the newest graded close ${lastGraded}`);
check(CLOSES.every((c, i) => /^\d{4}-\d{2}-\d{2}$/.test(c.date) && new Date(c.date + "T12:00:00Z").getUTCDay() === 5 && (i === 0 || c.date > CLOSES[i - 1].date)),
  "every CLOSES entry is a Friday, in date order");

/* 6. og:image */
/* 10 Oct 2026, note 48: the week card's address carries ?v= and its fingerprint, as the link and bank cards' do,
   and this reads the file name before it. It read:
   const og = (head.match(/<meta property="og:image" content="[^"]*\/([^"\/]+)">/) || [])[1]; */
const og = (head.match(/<meta property="og:image" content="[^"]*\/([^"\/?]+)(?:\?v=[0-9a-f]{10})?">/) || [])[1];
const ogPath = og && path.join(HERE, og);
let ogOk = false, ogDims = "missing";
if (og && fs.existsSync(ogPath)) {
  const b = fs.readFileSync(ogPath);
  /* 12 Nov 2026, note 71: the card is a JPG now, so its size is read from the JPG's own frame header as well as from a PNG's. It read the PNG header alone. */
  let w = 0, h = 0;
  if (b[0] === 0xFF && b[1] === 0xD8) { for (let i = 2; i + 9 < b.length;) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1]; if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; } i += 2 + b.readUInt16BE(i + 2); } }
  else { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  ogDims = w + " x " + h; ogOk = w === 1200 && h === 630;
}
check(ogOk, `og:image ${og} is in this folder at 1200 x 630 (${ogDims})`);

/* 7. meta description carries no figure */
const desc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
check(desc && !/\d/.test(desc), "meta description is figure-free");

/* 8. brand law in published strings */
const strings = [];
const walk = v => { if (typeof v === "string") strings.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); };
walk(CALLS); walk(NOTES); walk(STANDING);
const emd = strings.filter(s => s.includes("—")), bang = strings.filter(s => s.includes("!"));
check(emd.length === 0, "no em dash in any ledger, note or standing string" + (emd.length ? " (" + emd.length + " found)" : ""));
check(bang.length === 0, "no exclamation mark in any ledger, note or standing string" + (bang.length ? " (" + bang.length + " found)" : ""));

/* 9. notes */
const nums = NOTES.map(x => x.n);
check(new Set(nums).size === nums.length, "note numbers are unique (" + NOTES.length + " notes)");

/* 10. record.json */
let rec = null; try { rec = JSON.parse(rd("record.json")); } catch (e) {}
check(rec && rec.tally && rec.tally.held === tally.pass && rec.tally.wrong === tally.miss && rec.tally.open === tally.open && rec.last_updated === LAST_UPDATED,
  "record.json agrees with the page (run node make_record_json.js after any edit)");

/* 11. misses.html */
let missCount = null; try { missCount = (rd("misses.html").match(/class="miss-row"|class="mrow"/g) || []).length || null; } catch (e) {}
const missesText = fs.existsSync(path.join(HERE, "misses.html")) ? rd("misses.html") : "";
check(missesText.includes(`${tally.miss} calls, named before the move, graded wrong`) || missesText.includes(`content="${tally.miss} `),
  `misses.html states ${tally.miss} wrong rows (run node make_misses.js after any grade)`);

/* 11b. THE COUNT INSIDE A SENTENCE, added 13 September 2026, note 27.
   The closing paragraph of misses.html said "Two of these four" for a day
   while the table above it listed six, because that number was typed once and
   the ledger moved. Any prose count of the wrong rows on that page is checked
   against the ledger here, so the same defect cannot ship twice. */
const WORDN = { one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12 };
const afterM = missesText.match(/<p class="after">([\s\S]*?)<\/p>/);
const ofThese = afterM && afterM[1].match(/of these ([a-z]+)/i);
check(!ofThese || WORDN[ofThese[1].toLowerCase()] === tally.miss,
  `misses.html prose count agrees with the ledger` + (ofThese ? ` ("of these ${ofThese[1]}" against ${tally.miss} wrong)` : " (no prose count on the page)"));

/* 12. nothing stale beside the page */
const STALE = ["card.png", "card.html", "card_2026-08-16_gold_4281.png", "desk-01.html", "verify_page.js", "verify_card.js", "verify_ledger.js",
  "xdesk.py", "last_post.json", "__pycache__", "tally_card_vertical.png", "tally_card_vertical.html", "tally_card_landscape.png", "tally_card_landscape.html"];
const present = STALE.filter(f => fs.existsSync(path.join(HERE, f)));
check(present.length === 0, "no superseded file beside the page" + (present.length ? " (still here: " + present.join(", ") + ")" : ""));

/* 13. THE CALL GRAMMAR, added 24 September 2026, note 34. */
const GRAMMAR_FROM = (idx.match(/const GRAMMAR_FROM\s*=\s*"([\d-]+)"/) || [])[1] || "";
check(!!GRAMMAR_FROM, "GRAMMAR_FROM is set (" + (GRAMMAR_FROM || "missing") + ")");
/* 14 Oct 2026, note 51: from GRAMMAR2_FROM a row is a line alone (grammar:2) and is checked below on its own. */
const GRAMMAR2_FROM = (idx.match(/const GRAMMAR2_FROM\s*=\s*"([\d-]+)"/) || [])[1] || "";
check(GRAMMAR2_FROM === "2026-10-19", "GRAMMAR2_FROM is set as ruled (" + (GRAMMAR2_FROM || "missing") + ")");
const GR = CALLS.filter(c => c.grammar && c.grammar !== 2);
const G2 = CALLS.filter(c => c.grammar === 2);
const late = CALLS.filter(c => GRAMMAR_FROM && c.date >= GRAMMAR_FROM && !c.grammar);
check(late.length === 0, "every row named from " + GRAMMAR_FROM + " is named under the grammar" + (late.length ? " (not: " + late.map(c => c.date + " " + c.metal).join(", ") + ")" : ""));
check(GR.every(c => c.date >= GRAMMAR_FROM), "no grammar row is dated before " + GRAMMAR_FROM);
check(GR.every(c => c.grammar === 1 && c.date < GRAMMAR2_FROM) && G2.every(c => c.date >= GRAMMAR2_FROM) && CALLS.every(c => c.date < GRAMMAR2_FROM || c.grammar === 2),
  "every row named from " + GRAMMAR2_FROM + " is a line alone (grammar:2), and every grammar row before it is grammar:1");
check(CALLS.every(c => !c.hit || (c.grammar === 1 && c.grade === "pass")), "a hit is marked only on a held grammar row named before " + GRAMMAR2_FROM);
const PN = s => Number(String(s).replace(/,/g, ""));
const fridayOf = iso => { const d = new Date(iso + "T12:00:00Z"); let a = (5 - d.getUTCDay() + 7) % 7; if (a === 0) a = 7; d.setUTCDate(d.getUTCDate() + a); return d.toISOString().slice(0, 10); };
const gprob = [];
for (const c of GR) {
  const lv = PN(c.level), rm = PN(c.room), sl = c.side === "slate", e = [];
  if (!["slate", "copper"].includes(c.side)) e.push("side is not slate or copper");
  if (!isFinite(lv) || !isFinite(rm)) e.push("line or room is not a number");
  else if (sl ? !(rm > lv) : !(rm < lv)) e.push("the room is not on the called side of the line");
  if (!(Number.isInteger(c.odds) && c.odds >= 1 && c.odds <= 99)) e.push("odds are not a whole number from 1 to 99");
  if (!["data window", "formula"].includes(c.oddsFrom)) e.push("oddsFrom is not data window or formula");
  if (c.lineFrom === "box high" || c.lineFrom === "box low") {
    const b = (c.box || []).map(PN), edge = c.lineFrom === "box high" ? b[1] : b[0];
    if (b.length !== 2 || !(b[0] < b[1])) e.push("box is not a low and a high");
    else if (Math.abs(lv - edge) > edge * 0.0003) e.push("the line is not the " + c.lineFrom + " as read");
  } else if (c.lineFrom === "own level") {
    const r = (c.lastRange || []).map(PN);
    if (r.length !== 2 || !(r[0] < r[1])) e.push("lastRange is not a low and a high");
    else if (lv < r[0] || lv > r[1]) e.push("an own level outside last week's range");
    if (c.oddsFrom !== "formula") e.push("an own level's odds come from the formula");
  } else e.push("lineFrom is not box high, box low or own level");
  const k = /Kill:\s*a weekly close (below|above) ([\d,.]+?)\.?\s*$/.exec(c.call || "");
  if (!k) e.push("the call does not end with the kill sentence");
  else if ((k[1] === "below") !== sl || PN(k[2]) !== lv) e.push("the kill does not match the side and the line");
  if (!["pending", "pass", "miss"].includes(c.grade)) e.push("grade " + c.grade + " does not exist under the grammar");
  if (c.grade === "pass" || c.grade === "miss") {
    const cl = PN(c.close);
    if (!c.close || !isFinite(cl)) e.push("graded without its close");
    else {
      const want = sl ? (cl < lv ? "wrong" : cl >= rm ? "hit" : "held") : (cl > lv ? "wrong" : cl <= rm ? "hit" : "held");
      const got = c.grade === "miss" ? "wrong" : c.hit ? "hit" : "held";
      if (want !== got) e.push("graded " + got + ", the close says " + want);
      if (!new RegExp("\\b" + got.toUpperCase() + "\\b").test(c.result || "")) e.push("the result does not carry " + got.toUpperCase());
      const fr = CLOSES.find(x => x.date === fridayOf(c.date));
      if (!fr || PN(fr[c.metal]) !== cl) e.push("the close does not match CLOSES for " + fridayOf(c.date));
    }
  }
  if (e.length) gprob.push(c.date + " " + c.metal + ": " + e.join("; "));
}
check(gprob.length === 0, "the call grammar holds on every grammar row (" + GR.length + ")" + (gprob.length ? "\n          " + gprob.join("\n          ") : ""));
/* 14 Oct 2026, note 51: THE LINE ALONE. A row named from GRAMMAR2_FROM carries its side, its line, where it
   comes from, its read time and its kill, and nothing more: no room, no odds, no hit. HELD or WRONG by the close. */
const g2prob = [];
for (const c of G2) {
  const lv = PN(c.level), sl = c.side === "slate", e = [];
  if (!["slate", "copper"].includes(c.side)) e.push("side is not slate or copper");
  if (!isFinite(lv)) e.push("the line is not a number");
  ["room", "odds", "oddsFrom", "hit"].forEach(k => { if (k in c) e.push("carries " + k + ", which a line alone never does"); });
  if (/\bodds\b|\broom\b|next level|\btarget|in 100/i.test(c.call || "")) e.push("the call speaks of odds, a room, a target or a next level");
  if (!c.readAt) e.push("no read time");
  if (c.lineFrom === "box high" || c.lineFrom === "box low") {
    const b = (c.box || []).map(PN), edge = c.lineFrom === "box high" ? b[1] : b[0];
    if (b.length !== 2 || !(b[0] < b[1])) e.push("box is not a low and a high");
    else if (Math.abs(lv - edge) > edge * 0.0003) e.push("the line is not the " + c.lineFrom + " as read");
  } else if (c.lineFrom === "own level") {
    const r = (c.lastRange || []).map(PN);
    if (r.length !== 2 || !(r[0] < r[1])) e.push("lastRange is not a low and a high");
    else if (lv < r[0] || lv > r[1]) e.push("an own level outside last week's range");
  } else e.push("lineFrom is not box high, box low or own level");
  const k = /Kill:\s*a weekly close (below|above) ([\d,.]+?)\.?\s*$/.exec(c.call || "");
  if (!k) e.push("the call does not end with the kill sentence");
  else if ((k[1] === "below") !== sl || PN(k[2]) !== lv) e.push("the kill does not match the side and the line");
  if (!["pending", "pass", "miss"].includes(c.grade)) e.push("grade " + c.grade + " does not exist for a line alone");
  if (c.grade === "pass" || c.grade === "miss") {
    const cl = PN(c.close);
    if (!c.close || !isFinite(cl)) e.push("graded without its close");
    else {
      const want = sl ? (cl < lv ? "wrong" : "held") : (cl > lv ? "wrong" : "held"), got = c.grade === "miss" ? "wrong" : "held";
      if (want !== got) e.push("graded " + got + ", the close says " + want);
      if (!new RegExp("\\b" + got.toUpperCase() + "\\b").test(c.result || "")) e.push("the result does not carry " + got.toUpperCase());
      if (/\bHIT\b/.test(c.result || "")) e.push("the result speaks of a hit");
      const fr = CLOSES.find(x => x.date === fridayOf(c.date));
      if (!fr || PN(fr[c.metal]) !== cl) e.push("the close does not match CLOSES for " + fridayOf(c.date));
    }
  }
  if (e.length) g2prob.push(c.date + " " + c.metal + ": " + e.join("; "));
}
check(g2prob.length === 0, "every line alone is its side, its line and its kill, graded HELD or WRONG (" + G2.length + ")" + (g2prob.length ? "\n          " + g2prob.join("\n          ") : ""));
{
  const NA = (() => { try { return eval("(" + (idx.match(/\nconst NOT_ADVICE = (\[[^\n]*\]);/) || [])[1] + ")"); } catch (e) { return null; } })();
  check(Array.isArray(NA) && NA.length === 2 && NA[0] === "This is structural analysis. It is not a recommendation to buy or sell." && NA[1] === "I develop and sell The Fan, the indicator these levels are read from.",
    "the page carries counsel's two lines word for word (note 51)");
  const foot = (idx.match(/\n      <p class="integrity" id="not-advice" style="margin-top:10px">([^<\n]*)<\/p>\n    <\/div>\n    <div class="foot-meta">/) || [])[1];
  check(foot === "This is structural analysis. It is not a recommendation to buy or sell. I develop and sell The Fan, the indicator these levels are read from.", "the foot of the page carries the two lines word for word, as static text (note 51)");
}
const GG = GR.filter(c => c.grade === "pass" || c.grade === "miss");
const expd = +GG.reduce((s, c) => s + c.odds / 100, 0).toFixed(2);
check(!!(rec && rec.grammar && rec.grammar.named === GR.length && rec.grammar.graded === GG.length && rec.grammar.held === GG.filter(c => c.grade === "pass").length
  && rec.grammar.hit === GG.filter(c => c.hit).length && Math.abs(rec.grammar.expected - expd) < 0.005),
  "record.json carries the odds board's figures (" + GR.length + " named, " + GG.length + " graded, expected " + expd + ")");

/* 14. THE ADDRESS OF A ROW, added 24 September 2026, note 35. */
const fnFrom = (name) => { const m = idx.match(new RegExp("const " + name + " = ([^\\n]+);\\n")); return m ? eval("(" + m[1] + ")") : null; };
const rowAnchor = fnFrom("rowAnchor");
check(typeof rowAnchor === "function", "the page builds a row address (rowAnchor)");
if (typeof rowAnchor === "function") {
  const A = CALLS.map(rowAnchor);
  const dup = A.filter((a, i) => A.indexOf(a) !== i);
  check(dup.length === 0 && A.every(a => /^r-\d{4}-\d{2}-\d{2}-[a-z]+-[0-9]+(-[0-9]+)*$/.test(a)), "every row has an address of its own (" + A.length + ")" + (dup.length ? " (shared: " + dup.join(", ") + ")" : ""));
  const rr = (rec && rec.rows) || [];
  check(rr.length === CALLS.length && rr.every((r, i) => r.anchor === A[i]), "record.json carries the address the page builds on every row");
  const ml = [...missesText.matchAll(/href="(?:index|record)\.html#([^"]+)"/g)].map(m => m[1]).filter(h => /^(r-|lrow-)/.test(h));
  check(ml.length > 0 && ml.every(h => A.includes(h)), "misses.html links every row by its address (" + ml.length + ")");
}

/* 15. A PAGE FOR EVERY BANK ROW, added 24 September 2026, note 35. */
const bankSlug = fnFrom("bankSlug");
let TG = []; try { TG = grab("TARGETS", "\\[", "\\]"); } catch (e) {}
const rt = (rec && rec.targets) || [];
check(typeof bankSlug === "function" && rt.length === TG.length && TG.every((t, i) => rt[i].page === bankSlug(t) + ".html"),
  "record.json names the page the record builds for every bank row (" + TG.length + ")");
const pngWH = f => { try { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; } catch (e) { return [0, 0]; } };
const noPage = rt.filter(t => { const slug = String(t.page || "").replace(/\.html$/, ""); const wh = pngWH(path.join(HERE, slug + ".png"));
  return !/^[a-z0-9.-]+$/.test(slug) || !fs.existsSync(path.join(HERE, slug + ".html")) || wh[0] !== 1200 || wh[1] !== 630; });
check(rt.length > 0 && noPage.length === 0, "every bank row has its page and its 1200 x 630 card beside the record" + (noPage.length ? " (missing: " + noPage.map(t => t.page).join(", ") + ")" : ""));
const stalePg = rt.filter(t => { try { return !rd(t.page).includes('<body data-grade="' + t.grade + '">'); } catch (e) { return true; } });
check(stalePg.length === 0, "every bank page carries its row's grade (run node make_bank_pages.js after any bank grade)" + (stalePg.length ? " (stale: " + stalePg.map(t => t.page).join(", ") + ")" : ""));

/* 16. A LINK CARD FOR EVERY PAGE, added 24 September 2026, note 37. */
let LC = null; try { LC = JSON.parse(rd("link_cards.json")); } catch (e) {}
let LCM = null; try { LCM = require(path.join(HERE, "make_link_cards.js")); } catch (e) {}
check(!!(LC && Array.isArray(LC.cards) && LCM && typeof LCM.figuresFor === "function"), "link_cards.json and make_link_cards.js are beside the record");
if (LC && LCM && typeof LCM.figuresFor === "function") {
  const want = LCM.figuresFor(rec || {}), lprob = [];
  for (const p of LCM.CARD_PAGES) {
    const c = LC.cards.find(x => x.name === p.name);
    if (!c) { lprob.push(p.name + ": no card in link_cards.json"); continue; }
    let h = ""; try { h = rd(p.page).replace(/<!--[\s\S]*?-->/g, ""); } catch (e) { lprob.push(p.page + ": missing"); continue; }
    const img = (h.match(/<meta property="og:image" content="([^"]+)">/) || [])[1] || "";
    if (img !== c.image) lprob.push(p.page + ": og:image is not its card (" + (img || "none") + ")");
    ["og:title", "og:description"].forEach(k => { if (!new RegExp('<meta property="' + k + '" content="[^"]+">').test(h)) lprob.push(p.page + ": no " + k); });
    if (!h.includes('<meta name="twitter:card" content="summary_large_image">')) lprob.push(p.page + ": no large card for X");
    const f = path.join(HERE, c.file || ""), wh = pngWH(f);
    if (wh[0] !== 1200 || wh[1] !== 630) lprob.push((c.file || p.name) + ": not beside the record at 1200 x 630");
    else {
      const v = require("crypto").createHash("sha256").update(fs.readFileSync(f)).digest("hex").slice(0, 10);
      if (v !== c.v || !String(c.image).endsWith(c.file + "?v=" + v)) lprob.push(c.file + ": its address does not carry its hash");
    }
    if (JSON.stringify(c.figures) !== JSON.stringify(want[p.name])) lprob.push(p.name + ": drawn from figures record.json no longer holds");
  }
  check(lprob.length === 0, "every page has a link card of its own, current with record.json (" + LCM.CARD_PAGES.length + "; run node make_link_cards.js after any grade)" + (lprob.length ? "\n          " + lprob.join("\n          ") : ""));
}

/* 17. THE COUNTER, added 24 September 2026, note 37. */
const GC_ADDR = "https://thesimplifier.goatcounter.com/count";
const GC_TAG = '<script data-goatcounter="' + GC_ADDR + '" async src="https://gc.zgo.at/count.js"></script>';
const COUNTER_V = (idx.match(/\nconst COUNTER\s*=\s*"([^"]*)"/) || [])[1];
const counted = ["targets.html", "misses.html", "method.html", "guest.html", "advisers.html", "year.html"].concat(rt.map(t => t.page));
const uncounted = counted.filter(f => { try { return !rd(f).replace(/<!--[\s\S]*?-->/g, "").includes(GC_TAG); } catch (e) { return true; } });
check(COUNTER_V === GC_ADDR && uncounted.length === 0, "the counter is on the record and on every page beside it (" + (counted.length + 1) + ")" + (COUNTER_V === GC_ADDR ? "" : " (COUNTER is not the address)") + (uncounted.length ? " (not on: " + uncounted.join(", ") + ")" : ""));
const leaks = ["embed.html", "record-embed.js"].filter(f => { try { return /goatcounter|gc\.zgo\.at/i.test(rd(f)); } catch (e) { return false; } });
check(leaks.length === 0, "the embed loads no counter" + (leaks.length ? " (found in: " + leaks.join(", ") + ")" : ""));

/* 18. THE RULINGS OF 24 SEPTEMBER 2026, added with notes 38 to 40. */
const idxLive = idx.replace(/<!--[\s\S]*?-->/g, "");
const offer = (idxLive.match(/<p class="integrity bounty" id="bounty">[\s\S]*?<\/p>/) || [""])[0];
check(/\$1,000/.test(offer) && /after it was first published/.test(offer) && /changed after it was given/.test(offer) && /already disclosed/.test(offer), "the standing offer is on the record, whole (note 40)");
/* 12 Nov 2026, note 71: the door reads "Every level names its Exit." It read "No forecast without its kill." (note 40), and this check asked for those words. */
check(!/No forecasts\./.test(idxLive) && /Every level names its Exit\./.test(idxLive), "the door to the daily levels says every level names its Exit (note 71)");
const sampleV = (idx.match(/\n\s*sample:\s*"([^"]*)"/) || [])[1] || "";
check(!sampleV || /^https:\/\//.test(sampleV) || fs.existsSync(path.join(HERE, sampleV)), "the sample email the door links is beside the record" + (sampleV ? " (" + sampleV + ")" : " (none named yet)"));
/* 12 Nov 2026, note 71: the tick book is retired and the film is removed. The two checks that stood here held seal.html to the
   string verify_ticks.js recomputed and asked for grade_week.js beside the record. Now none of those files may be here. */
const GONE = ["ticks.js", "seal.html", "seal_tick.js", "grade_tick.js", "grade_week.js", "verify_ticks.js", "movement.js"];
const stillHere = GONE.filter(f => fs.existsSync(path.join(HERE, f)));
const loadsOne = fs.readdirSync(HERE).filter(f => f.endsWith(".html")).filter(f => /src\s*=\s*"(?:ticks|seal_tick|movement)\.js/.test(rd(f)));
check(stillHere.length === 0 && loadsOne.length === 0, "the tick book's files and the film are not beside the record, and no page loads one (note 71)" + (stillHere.length ? " (still here: " + stillHere.join(", ") + ")" : "") + (loadsOne.length ? " (loaded by: " + loadsOne.join(", ") + ")" : ""));

/* 19. WHAT A PRICE IS MADE OF, added with note 41. */
let dsc = ""; try { dsc = rd("descent.js"); } catch (e) {}
const dA = dsc.indexOf("/* CAPTIONS-START */"), dB = dsc.indexOf("/* CAPTIONS-END */");
const dCaps = dA >= 0 && dB > dA ? dsc.slice(dA, dB) : "";
check(dsc.length > 0 && dCaps.length > 200, "descent.js is beside the record, its captions between CAPTIONS-START and CAPTIONS-END (note 41)");
/* Until 11 October 2026, note 50, the Method page mounted it too, and this read:
   const dMounted = ["index.html", "method.html"].filter(...);
   check(dMounted.length === 2, "the record and the Method page mount the animation and load descent.js" ...); */
const dMounted = ["record.html", "method.html"].filter(f => { let s = ""; try { s = rd(f).replace(/<!--[\s\S]*?-->/g, ""); } catch (e) {} return /<div[^>]*\bdata-descent\b/.test(s) && /<script[^>]+src="descent\.js"|\.src="descent\.js"/.test(s); });
check(dMounted.length === 1 && dMounted[0] === "record.html", "the record mounts the animation and loads descent.js" + (dMounted.length === 1 && dMounted[0] === "record.html" ? "" : " (mounted on: " + (dMounted.join(", ") || "neither") + ")"));
const dBad = [["em dash", /\u2014/], ["exclamation mark", /!/], ["hashtag", /(^|[\s"'])#\w/], ["emoji", /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u]].filter(([, re]) => re.test(dCaps)).map(b => b[0]);
check(dCaps.length > 0 && dBad.length === 0, "the animation's captions carry no em dash, exclamation mark, hashtag or emoji" + (dBad.length ? " (found: " + dBad.join(", ") + ")" : ""));
const dCode = dsc.replace(/\/\*[\s\S]*?\*\//g, "");
check(dsc.length > 0 && !/https?:\/\//.test(dCode) && !/XMLHttpRequest|sendBeacon|WebSocket|import\(/.test(dCode) && (dCode.match(/fetch\(/g) || []).length === 1 && /fetch\(src \|\| "record\.json"/.test(dCode), "descent.js asks the network for record.json and nothing else");

/* 20. Not in use: the row pages and their carved cards were taken out of the
   upload of 10 October 2026 before it shipped (see the list at the top). */

/* 21. THE STORIES, added 10 October 2026, note 47. Every story a crowd row
   links from STORIES, with its cover, is beside the record. */
let ST = {}; try { const m = idx.match(/\nconst STORIES = (\{[\s\S]*?\n\});/); if (m) ST = eval("(" + m[1] + ")"); } catch (e) { ST = null; }
const stMiss = ST ? Object.values(ST).flatMap(s => [s.page, s.cover]).filter(Boolean).filter(f => !/^[a-z0-9._-]+$/i.test(f) || !fs.existsSync(path.join(HERE, f))) : ["STORIES did not read"];
check(stMiss.length === 0, "every story the crowd rows link, and its cover, is beside the record (" + (ST ? Object.keys(ST).length : 0) + ")" + (stMiss.length ? " (missing: " + stMiss.join(", ") + ")" : ""));

/* 22. THE RUNNING SCORE, added 10 October 2026, note 47, by the
   founder's ruling of 8 October 2026. days.txt is beside the record, and
   this check reads it with parseDays, taken from the page, so the page and
   the check read every line the same way. Every line reads, or stays as
   typed with its day read again on a later line or a note naming it
   ("days.txt, line N"). Its date is a
   Tuesday, Wednesday or Thursday from DAYS_FROM, inside a week of lines
   named under the call grammar, after the day they were named and before
   their Friday, one line a day and in date order. It reads every metal
   named that week and no other, each close a number and the chart's odds
   above and below the week's range as printed, from 0 to 100 and together
   no more than 100, and names its snapshot: a file beside the record
   or a TradingView snapshot link. Nothing in the file breaks the brand law.
   Read against the edit history when this folder is a clone: every earlier
   version's lines are the start of the next version's lines, so a line is
   never edited or removed; and no line was first written before the close
   it reads, or after the Friday close that graded its week. */
const DAYS_FROM = (idx.match(/\nconst DAYS_FROM\s*=\s*"([\d-]+)"/) || [])[1] || "";
const parseDays = fnFrom("parseDays");
let daysTxt = null; try { daysTxt = rd("days.txt"); } catch (e) {}
check(!!DAYS_FROM && typeof parseDays === "function" && daysTxt !== null, "days.txt is beside the record and the page reads it with parseDays from DAYS_FROM (" + (DAYS_FROM || "not set") + ")");
if (DAYS_FROM && typeof parseDays === "function" && daysTxt !== null) {
  const madridOff = d => { try { const tz = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", timeZoneName: "longOffset" }).formatToParts(d).find(p => p.type === "timeZoneName").value; const m = tz.match(/([+-])(\d{2}):?(\d{2})?/); return m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +(m[3] || 0)) : 120; } catch (e) { return 120; } };
  const closeAt = iso => { const g = new Date(iso + "T23:00:00Z"); return new Date(g.getTime() - madridOff(g) * 60000); };
  const D = parseDays(daysTxt), dprob = [], weekOf = {}, readOn = {};
  let prevD = "";
  for (const x of D) {
    const at = "line " + x.n + " (" + x.date + ")";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(x.date) || isNaN(new Date(x.date + "T12:00:00Z"))) continue;
    const wd = new Date(x.date + "T12:00:00Z").getUTCDay();
    if (wd < 2 || wd > 4) dprob.push(at + ": not a Tuesday, Wednesday or Thursday");
    if (x.date < DAYS_FROM) dprob.push(at + ": before " + DAYS_FROM + ", the first week the odds are read again");
    if (prevD && x.date < prevD) dprob.push(at + ": not after the line before it, " + prevD);
    else if (x.date === prevD && readOn[x.date]) dprob.push(at + ": reads " + x.date + " again, and line " + readOn[x.date] + " already read it as typed");
    prevD = x.date;
    if (!x.errors.length && !readOn[x.date]) readOn[x.date] = x.n;
    const named = [...new Set(CALLS.filter(c => c.grammar && c.grammar !== 2 && c.date < x.date && fridayOf(c.date) > x.date).map(c => c.date))];   /* note 51: a week of lines alone is never read */
    if (named.length !== 1) { dprob.push(at + ": " + (named.length ? "falls inside more than one week of lines" : "no week of lines is open on that day")); continue; }
    weekOf[x.n] = named[0];
    if (x.none || x.errors.length) continue;
    const want = CALLS.filter(c => c.grammar && c.date === named[0]).map(c => c.metal).sort(), got = Object.keys(x.metals).sort();
    if (JSON.stringify(want) !== JSON.stringify(got)) dprob.push(at + ": reads " + (got.join(", ") || "no metal") + ", and the week named " + named[0] + " carries " + want.join(", "));
    x.charts.forEach(c => {
      if (/^https?:\/\//i.test(c)) { if (!/^https:\/\/(www\.)?tradingview\.com\/x\/[A-Za-z0-9]+\/?$/.test(c) && !/^https:\/\/s3\.tradingview\.com\/snapshots\/[a-z0-9]\/[A-Za-z0-9]+\.png$/.test(c)) dprob.push(at + ": " + c + " is not a TradingView snapshot link"); }
      else if (!/^[A-Za-z0-9._-]+\.(png|jpe?g|webp)$/i.test(c) || !fs.existsSync(path.join(HERE, c))) dprob.push(at + ": the snapshot " + c + " is not beside the record");
    });
  }
  /* a line that cannot be read stays in the file, as typed. It stands when a later line reads the same day as
     typed, or when a note of the record names it: "days.txt, line N". Until then it holds every upload. */
  const noteText = NOTES.map(nt => (nt.title || "") + " " + (nt.body || "")).join(" ");
  for (const x of D.filter(y => y.errors.length)) {
    const later = D.some(y => y.n > x.n && y.date === x.date && !y.errors.length);
    const noted = new RegExp("days\\.txt,? line " + x.n + "(?!\\d)|line " + x.n + " of days\\.txt", "i").test(noteText);
    if (!later && !noted) x.errors.forEach(e => dprob.push("line " + x.n + " (" + x.date + "): " + e + "; type the day again on a later line, or correct it by a note naming days.txt, line " + x.n));
  }
  const dLaw = [["em dash", /\u2014/], ["exclamation mark", /!/], ["hashtag", /(^|\s)#\w/], ["emoji", /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u]].filter(([, re]) => re.test(daysTxt)).map(b => b[0]);
  if (dLaw.length) dprob.push("days.txt carries " + dLaw.join(", "));
  let hist = "not a clone, so the edit history was not read";
  if (fs.existsSync(path.join(HERE, ".git"))) {
    try {
      const cp = require("child_process"), git = a => cp.execFileSync("git", a, { cwd: HERE, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
      const vers = git(["log", "--format=%H %cI", "--", "days.txt"]).trim().split("\n").filter(Boolean).map(l => l.split(" ")).reverse();
      let prevL = null; const first = {};
      for (const [sha, when] of vers) {
        let t = null; try { t = git(["show", sha + ":days.txt"]); } catch (e) { t = null; }
        if (t === null) { dprob.push("commit " + sha.slice(0, 7) + " removed days.txt"); continue; }
        const L = parseDays(t).map(x => x.raw.trim());
        if (prevL && (L.length < prevL.length || prevL.some((r, i) => L[i] !== r))) dprob.push("commit " + sha.slice(0, 7) + " changed or removed a line days.txt already held");
        L.forEach(r => { if (!first[r]) first[r] = when; });
        prevL = L;
      }
      const now = D.map(x => x.raw.trim());
      if (prevL && (now.length < prevL.length || prevL.some((r, i) => now[i] !== r))) dprob.push("this copy of days.txt changes or removes a line the last commit held");
      for (const x of D) {
        const when = first[x.raw.trim()], wk = weekOf[x.n];
        if (!when || !wk || x.none) continue;
        if (new Date(when) < closeAt(x.date)) dprob.push("line " + x.n + " (" + x.date + "): first written " + when + ", before the close it reads");
        if (new Date(when) > closeAt(fridayOf(wk))) dprob.push("line " + x.n + " (" + x.date + "): first written " + when + ", after the close that graded its week");
      }
      hist = vers.length + (vers.length === 1 ? " version" : " versions") + " read from the edit history";
    } catch (e) { hist = "the edit history could not be read"; dprob.push("the edit history of days.txt could not be read"); }
  }
  const nRead = D.filter(x => !x.none && !x.errors.length).length, nNone = D.filter(x => x.none).length;
  check(dprob.length === 0, "every line of days.txt reads and stands (" + nRead + " read, " + nNone + " with no reading, " + hist + ")" + (dprob.length ? "\n          " + dprob.slice(0, 12).join("\n          ") + (dprob.length > 12 ? "\n          and " + (dprob.length - 12) + " more" : "") : ""));
}

/* 23. THE READ'S OWN LINE, added 10 October 2026, note 49. Nothing in note 49
   moves: these values are the ruling, typed here as well as in index.html, so
   a change to either fails this check. */
{
  const FIXED = { set: "2026-10-10", note: "49", from: "2026-09-28", to: "2027-09-20", close: "2027-09-24", weeks: 52, z: 1.645, rowShare: 0.5 };
  let RL = null; try { RL = grab("READ_LINE", "\\{", "\\}"); } catch (e) {}
  const moved = !RL ? ["READ_LINE is not in index.html"] : Object.keys(FIXED).filter(k => RL[k] !== FIXED[k]).map(k => k + " reads " + JSON.stringify(RL[k]) + ", set as " + JSON.stringify(FIXED[k]))
    .concat(Object.keys(RL).filter(k => !(k in FIXED)).map(k => k + " was added"));
  const n49 = NOTES.find(x => x.n === "49"), b49 = n49 ? n49.title + " " + n49.body : "";
  const words = ["24 September 2027", "1.645", "half a row", "AHEAD OF THE ODDS", "BEHIND THE ODDS", "LEVEL WITH THE ODDS", "28 September 2026", "20 September 2027"].filter(w => !b49.includes(w));
  const inWin = c => c.grammar && c.date >= FIXED.from && c.date <= FIXED.to;
  const R = CALLS.filter(c => inWin(c) && (c.grade === "pass" || c.grade === "miss") && +c.odds > 0);
  const held = R.filter(c => c.grade === "pass").length, exp = R.reduce((t, c) => t + c.odds / 100, 0);
  const spread = Math.sqrt(R.reduce((t, c) => t + (c.odds / 100) * (1 - c.odds / 100), 0) / FIXED.rowShare);
  const line = exp + FIXED.z * spread, mirror = exp - FIXED.z * spread;
  /* 14 Oct 2026, note 51: READ_LINE_CLOSED closes the line with the last rows named with odds; it is graded on that close by note 49's arithmetic. */
  const FIXED_CLOSED = { on: "2026-10-16", note: "51", last: "2026-10-12" };
  let RC = null; try { RC = grab("READ_LINE_CLOSED", "\\{", "\\}"); } catch (e) {}
  const closedOff = !RC ? ["READ_LINE_CLOSED is not in index.html"] : Object.keys(FIXED_CLOSED).filter(k => RC[k] !== FIXED_CLOSED[k]).map(k => "READ_LINE_CLOSED." + k + " reads " + JSON.stringify(RC[k]) + ", ruled as " + JSON.stringify(FIXED_CLOSED[k]))
    .concat(Object.keys(RC).filter(k => !(k in FIXED_CLOSED)).map(k => "READ_LINE_CLOSED." + k + " was added"));
  const oddsLate = CALLS.filter(c => c.date > FIXED_CLOSED.last && ("odds" in c || "room" in c)).map(c => "a row named " + c.date + " (" + c.metal + ") carries odds or a room after the line closed");
  const done = CLOSES.some(x => x.date === FIXED_CLOSED.on) && !CALLS.some(c => inWin(c) && +c.odds > 0 && c.grade === "pending");
  const word = !done ? null : held >= line ? "AHEAD OF THE ODDS" : held <= mirror ? "BEHIND THE ODDS" : "LEVEL WITH THE ODDS";
  const J = rec && rec.grammar && rec.grammar.read_line;
  const off = !J ? ["record.json carries no read_line"] : [
    ["graded", J.graded === R.length], ["held", J.held === held], ["expected", Math.abs(J.expected - exp) < 0.005],
    ["line", Math.abs(J.line - line) < 0.005], ["mirror", Math.abs(J.mirror - mirror) < 0.005],
    ["weeks_graded", J.weeks_graded === new Set(R.map(c => c.date)).size], ["result", J.result === word],
    ["graded_on", J.graded_on === FIXED.close], ["rows_from", J.rows_from === FIXED.from], ["rows_to", J.rows_to === FIXED.to]
  ].filter(x => !x[1]).map(x => "record.json read_line." + x[0] + " disagrees with the rows");
  const drawn = /const readLineNow = \(\) =>/.test(idx) && /READ_LINE\.close/.test(idx) && /id="odds-board"/.test(idx);
  const closedJ = J && J.closed && J.closed.on === FIXED_CLOSED.on && J.closed.note === FIXED_CLOSED.note && J.closed.last === FIXED_CLOSED.last && J.closed.done === done ? [] : ["record.json read_line.closed disagrees with READ_LINE_CLOSED"];
  const probs = moved.concat(n49 ? [] : ["note 49 is not on the record"], words.map(w => "note 49 does not say " + w), off, drawn ? [] : ["the board does not draw the line"], closedOff, oddsLate, closedJ);
  check(probs.length === 0, "the read's own line stands as note 49 set it: " + R.length + " rows graded, " + held + " held against " + exp.toFixed(2) + " expected, the line " + line.toFixed(2) + (word ? ", graded " + word + " on " + FIXED_CLOSED.on : ", graded on " + FIXED_CLOSED.on + ", note 51")
    + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

/* 24. THE ARCHIVE, added 10 October 2026, note 49. The workflow lives in the
   repository, not on the page, so it is read only in a clone. */
{
  const probs = [];
  if (!/Internet Archive/.test(offer)) probs.push("the standing offer does not name the Internet Archive");
  if (!/<p class="integrity" style="margin-top:10px">[^\n]*web\.archive\.org\/web\/\*\/thesimplifier7\.github\.io\/record\*/.test(idxLive)) probs.push("the integrity line does not link the archive's copies");
  let how = "not a clone, so the workflow was not read";
  if (fs.existsSync(path.join(HERE, ".git"))) {
    const wf = path.join(HERE, ".github", "workflows", "archive.yml");
    let y = ""; try { y = fs.readFileSync(wf, "utf8"); } catch (e) {}
    /* 12 October 2026, note 50: the label named a clone without the workflow "not a clone". This line read:
    if (!y) probs.push(".github/workflows/archive.yml is not in this clone; create it on GitHub before the next upload (note 49)"); */
    if (!y) { how = "this clone has no workflow"; probs.push(".github/workflows/archive.yml is not in this clone; create it on GitHub before the next upload (note 49)"); }
    else {
      const body = y.replace(/^\s*#.*$/gm, "");
      if (!/\non:\s*\n\s+push:\s*\n\s+branches:\s*\[\s*main\s*\]/.test(body)) probs.push("the workflow does not run on every upload to main");
      if (!/\npermissions:\s*\n\s+contents:\s*read\s*\n/.test(body) || /contents:\s*write|pages:\s*write|id-token:\s*write/.test(body)) probs.push("the workflow is not read only");
      if (/git\s+(push|commit)|git",\s*"(push|commit)"|"push",|createCommit|update-ref/.test(body)) probs.push("the workflow could write to the repository");
      ["web.archive.org/save", "?commit=", "record.json?commit=", "/commit/", "archive.org/wayback/available"].forEach(w => { if (!body.includes(w)) probs.push("the workflow does not carry " + w); });
      how = "the workflow is in the clone, read only";
    }
  }
  check(probs.length === 0, "every upload is kept by the Internet Archive (" + how + ")" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

/* 25. THE INNER WORKINGS, added 11 October 2026, note 50. */
/* 12 Nov 2026, note 71: movement.js is removed, so the checks on its captions and its network use are removed with it. */
let methodLive = ""; try { methodLive = rd("method.html").replace(/<!--[\s\S]*?-->/g, ""); } catch (e) {}
/* 6 Nov 2026: the sales page no longer mounts the inner-workings film. movement.js stays beside the record.
   The record page may still load it. The sales page must not mount descent.js either. */
const mOn = /<div[^>]*\bdata-movement\b/.test(methodLive) || /src="movement\.js"|\.src="movement\.js"/.test(methodLive), mOld = /\bdata-descent\b|src="descent\.js"/.test(methodLive);
check(!mOn && !mOld, "the sales page does not mount the inner workings or descent.js (6 Nov 2026)" + (mOn ? " (movement still mounted)" : "") + (mOld ? " (descent.js still on it)" : ""));

/* 26. THE FAN BY THE MONTH, added 12 October 2026. From 1 November 2026 TradingView permits paid access to
   an invite-only script only through its Marketplace, billed monthly, and never as part of another paid
   product or service. The Method page is read with its HTML, CSS and script comments removed, because
   every replaced line is kept in a comment beside what replaced it. */
{
  const mp = methodLive.replace(/\/\*[\s\S]*?\*\//g, "");
  const probs = [];
  /* 12 October 2026, evening, note 50: the founder's ruling, $1,299 a month. These two lines read:
  if (!/<b>\$199<\/b>\s*a month, through TradingView\./.test(mp)) probs.push("the price line does not read $199 a month, through TradingView");
  if (!/<div class="n">\$199<\/div>/.test(mp)) probs.push("the price block does not print $199"); */
  /* 31 Oct 2026, note 64, the founder's word: The Fan by a Stripe trial, 7 days free, then 149.99 euros a month. These three lines read:
  if (!/<b>\$1,299<\/b>\s*a month, through TradingView\./.test(mp)) probs.push("the price line does not read $1,299 a month, through TradingView");
  if (!/<div class="n">\$1,299<\/div>/.test(mp)) probs.push("the price block does not print $1,299");
  if (/\$199\b/.test(mp)) probs.push("$199 is still on the page outside a comment"); */
  /* 15 Nov 2026, the founder's word: one set of four, The Fan, The Keel, The Method and The Hinge, at €99 a month by one Stripe trial.
     The two plans of 1 Nov 2026 (the founder's two briefs: The Fan and The Method side by side, each by its own Stripe trial, one way out) read:
    const BUY = { fan: "https://buy.stripe.com/4gMbJ3gw91552dx4cm5kk00", method: "https://buy.stripe.com/9B628tfs5299cSb24e5kk01" }, MANAGE = "https://billing.stripe.com/p/login/4gMbJ3gw91552dx4cm5kk00";
    if (!/id="plans"/.test(mp)) probs.push("the two plans are not on the page");
    const fanN = (mp.match(new RegExp('href="' + BUY.fan.replace(/[.?/]/g, "\\$&") + '"', "g")) || []).length;
    const methodN = (mp.match(new RegExp('href="' + BUY.method.replace(/[.?/]/g, "\\$&") + '"', "g")) || []).length;
    if (fanN < 1) probs.push("the Fan checkout is not on the page");
    if (methodN < 1) probs.push("the Method checkout is not on the page");
    const otherBuy = (mp.match(/https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+/g) || []).filter(u => u !== BUY.fan && u !== BUY.method);
    if (otherBuy.length) probs.push("a checkout link is not the Fan or Method link");
    if (!/<b>€149\.99<\/b> a month/.test(mp) || !/<b>€59<\/b> a month/.test(mp)) probs.push("a plan does not print its price");
    const fanTerms = "7 days free. Card required at checkout. Nothing charged during the trial. Cancel before day 8 and pay nothing. Otherwise, €149.99 including VAT on day 8, then every month until you cancel.";
    const methodTerms = "7 days free. Card required at checkout. Nothing charged during the trial. Cancel before day 8 and pay nothing. Otherwise, €59 including VAT on day 8, then every month until you cancel.";
    if ((mp.split(fanTerms).length - 1) < 2) probs.push("the Fan trial terms are not beside each Fan button");
    if (!mp.includes(methodTerms)) probs.push("the Method trial terms are not beside its button");
    if (!mp.includes('href="' + MANAGE + '"')) probs.push("the way to manage or cancel is not on the page");
    if (/METHOD_SPACE|METHOD_FORM|METHOD_TERMS|Request access|Access by invitation|Access is by request/.test(mp)) probs.push("the page still carries the Space, the request form or access by request");
    if (/\$199\b|\$1,299/.test(mp)) probs.push("an old price is still on the page outside a comment");
    if (/€\s?4,500|€\s?16,000|by the quarter|a quarter ·|a year · paid once|by the year/.test(mp)) probs.push("a quarter's or a year's price is still on the page");
    if (/comes with it/.test(mp)) probs.push("the seat line still carries the tool");
    if (/id="pay-quarter"|id="pay-year"|METHOD_PAY_QUARTER|METHOD_PAY_YEAR/.test(mp)) probs.push("a quarter's or a year's payment link is still live");
    check(probs.length === 0, "The Fan and The Method are offered side by side, each by a 7 day trial through Stripe, the seat without them (12 October 2026; the trial, 31 Oct 2026, note 64; two plans, 1 Nov 2026)" + (probs.length ? "\n          " + probs.join("\n          ") : "")); */
  const SET = "https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04", MANAGE = "https://billing.stripe.com/p/login/4gMbJ3gw91552dx4cm5kk00";
  if (!/id="plans"/.test(mp)) probs.push("the plan is not on the page");
  const setN = (mp.match(new RegExp('href="' + SET.replace(/[.?/]/g, "\\$&") + '"', "g")) || []).length;
  if (setN < 2) probs.push("the set's checkout is not on both buttons");
  const otherBuy = (mp.match(/https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+/g) || []).filter(u => u !== SET);
  if (otherBuy.length) probs.push("a checkout link is not the set's link");
  if (!/<b>€99<\/b> a month/.test(mp)) probs.push("the set does not print its price");
  /* 15 Nov 2026, HALLMARK, his brief: the terms line under each trial button is the brief's, kept in house_parts.js. It read: 7 days free. Card required at checkout. Nothing charged during the trial. Cancel before day 8 and pay nothing. Otherwise, €99 including VAT on day 8, then every month until you cancel. */
  const setTerms = require("./house_parts.js").SET_TERMS;
  if ((mp.split(setTerms).length - 1) < 2) probs.push("the trial terms are not beside each button");
  if (/€149\.99|€59\b/.test(mp)) probs.push("a price from the two plans is still on the page outside a comment");
  if (!mp.includes('href="' + MANAGE + '"')) probs.push("the way to manage or cancel is not on the page");
  if (/METHOD_SPACE|METHOD_FORM|METHOD_TERMS|Request access|Access by invitation|Access is by request/.test(mp)) probs.push("the page still carries the Space, the request form or access by request");
  if (/\$199\b|\$1,299/.test(mp)) probs.push("an old price is still on the page outside a comment");
  if (/€\s?4,500|€\s?16,000|by the quarter|a quarter ·|a year · paid once|by the year/.test(mp)) probs.push("a quarter's or a year's price is still on the page");
  if (/comes with it/.test(mp)) probs.push("the seat line still carries the tool");
  if (/id="pay-quarter"|id="pay-year"|METHOD_PAY_QUARTER|METHOD_PAY_YEAR/.test(mp)) probs.push("a quarter's or a year's payment link is still live");
  check(probs.length === 0, "The set of four is offered by one 7 day trial through Stripe at €99 a month, the seat without it (12 October 2026; the trial, 31 Oct 2026, note 64; the set, 15 Nov 2026)" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

/* 26b. NO COMMENT ON ANY PAGE, added 1 November 2026. Every page is read by anyone with view-source; the history
   of every line stays in the repository's commits. */
{
  const withC = fs.readdirSync(HERE).filter(f => f.endsWith(".html")).filter(f => rd(f).includes("<!--"));
  check(withC.length === 0, "no page carries an HTML comment (1 November 2026)" + (withC.length ? " (" + withC.join(", ") + ")" : ""));
  /* 15 Nov 2026, his word: the home hero's button goes straight to the set's checkout, so index.html carries that one
     checkout and no other. It read: the checkouts are on method.html alone (1 November 2026). */
  /* 18 Nov 2026, the team's report by his word: one button wording, "Start 7 days free", and every checkout link on every
     page is the set's own Stripe link. It read: the checkouts are on method.html, and on index.html only the hero's and
     the price block's buttons. */
  const HPb = require("./house_parts.js");
  const buyOff = [];
  for (const f of fs.readdirSync(HERE).filter(f => f.endsWith(".html"))) {
    for (const m of rd(f).matchAll(/<a\b[^>]*href="(https:\/\/buy\.stripe\.com\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
      const words = m[2].replace(/<[^>]+>/g, "").trim();
      /* 27 Nov 2026 / 26 Dec 2026 (D-049): the yearly Desk Suite's own link, once live, reads Pay yearly or Founding Annual · €990/yr; nothing else may. */
      if (HPb.ANNUAL.live && HPb.ANNUAL.url && m[1] === HPb.ANNUAL.url && (words === "Pay yearly" || words === HPb.ANNUAL.cta)) continue;
      if (m[1] !== HPb.SET_CHECKOUT || words !== HPb.BUY) buyOff.push(f + " (" + words + ")");
    }
  }
  check(buyOff.length === 0, "every checkout link is the set's own Stripe link and reads " + HPb.BUY + " (18 Nov 2026, wording of 27 Nov)" + (buyOff.length ? " (" + buyOff.slice(0, 8).join(", ") + ")" : ""));
}

/* 27. THE SCENE, added 22 October 2026, note 55. */
{
  const probs = [];
  const has = f => { try { return rd(f).length > 0; } catch (e) { return false; } };
  ["scene.js", "scene.css", "make_scene.js"].forEach(f => { if (!has(f)) probs.push(f + " is not beside the record"); });
  const live = idx;
  if (!/<script src="scene\.js\?v=[0-9a-f]{10}"><\/script>/.test(live)) probs.push("record.html does not load scene.js");
  if (!/<link rel="stylesheet" href="scene\.css\?v=[0-9a-f]{10}">/.test(live)) probs.push("record.html does not load scene.css");
  if (!probs.length) {
    try { const ex = require(path.join(HERE, "make_scene.js")).expected(idx).s; if (ex !== idx) probs.push("the still in record.html is not the one record.json gives: run node make_scene.js"); }
    catch (e) { probs.push("make_scene.js could not build the still: " + e.message); }
  }
  const f3 = (idx.match(/<article class="r3f-step">\s*<div class="r3f-top"><span class="r3f-num">03<\/span>[\s\S]*?<\/article>/) || [""])[0];
  const sp = (methodLive.replace(/\/\*[\s\S]*?\*\//g, "").match(/const METHOD_SPACE\s*=\s*"([^"]*)"/) || [])[1];
  if (!f3) probs.push("the funnel's third step is not on the page");
  else if (!sp && /\$\s?\d/.test(f3)) probs.push("the Space shows a price while METHOD_SPACE is blank");
  const words = [rd("scene.js").match(/"[^"\n]*"|`[^`]*`/g) || [], [f3]].flat().join(" ").replace(/<[^>]+>/g, " ");
  const bad = [["em dash", /\u2014/], ["exclamation mark", /![^=]/], ["emoji", /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u], ["a house word", /\b(box|room|kill|naming)\b/i]].filter(([, re]) => re.test(words)).map(b => b[0]);
  if (bad.length) probs.push("the scene's words carry: " + bad.join(", "));
  check(probs.length === 0, "the scene is beside the record, its still is the one record.json gives, and the Space shows no price before TradingView says yes (note 55)" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

/* 15 Nov 2026, HALLMARK, his brief of 15 November: the buy blocks carry the record as their proof, counted from record.json;
   the Paid Space's link is on no page until TradingView approves it; every partner button shows its disclosure; and
   every page's menu reaches mentorship in one tap. */
{
  const HP = require("./house_parts.js");
  const RJ = JSON.parse(fs.readFileSync(path.join(__dirname, "record.json"), "utf8"));
  const want = HP.proof(RJ);
  const pages = fs.readdirSync(__dirname).filter(f => f.endsWith(".html"));
  const probs = [];
  for (const f of pages) {
    const h = fs.readFileSync(path.join(__dirname, f), "utf8");
    for (const m of h.match(/<p class="as-proof" data-proof>[\s\S]*?<\/p>/g) || []) if (m !== want) probs.push(f + ": a proof line does not match record.json's tally");
    if (!HP.SPACE_LIVE && h.includes("scripts/marketplace/TheSimplifier7")) probs.push(f + ": carries the Paid Space's link before it is live");
    for (const a of h.match(/<aside class="as-partner"[\s\S]*?<\/aside>/g) || []) if (!/data-tv="partner-block"[\s\S]*?<p class="as-partner-d">Partner link\./.test(a)) probs.push(f + ": a partner button without its disclosure under it");
    if (/<footer class="hs-foot">/.test(h) && !/<footer class="hs-foot">[\s\S]*?href="mentorship.html"[\s\S]*?<\/footer>/.test(h)) probs.push(f + ": the foot does not reach mentorship");
    if (/<footer class="hs-foot">/.test(h) && !/<footer class="hs-foot">[\s\S]*?href="method.html">Desk Suite<\/a>[\s\S]*?<\/footer>/.test(h)) probs.push(f + ": the foot does not lead with Desk Suite");
    if (/<header class="hs-band[\s\S]*?href="(?:lab|bin)\.html"[\s\S]*?<\/header>/.test(h)) probs.push(f + ": the top band still links to retired lab.html or bin.html");
    if (/<footer class="hs-foot">[\s\S]*?href="(?:lab|bin)\.html"[\s\S]*?<\/footer>/.test(h)) probs.push(f + ": the foot still links to retired lab.html or bin.html");
    const mark = h.replace(/<script[\s\S]*?<\/script>/g, "");
    for (const u of mark.match(/href="https:\/\/www\.tradingview\.com[^"]*"/g) || []) if (!u.includes("aff_id=1174265")) { probs.push(f + ": a TradingView link without his partner tag"); break; }
    if (/<footer class="hs-foot">|id="not-advice"/.test(h) && !h.includes(HP.PARTNER_LINE)) probs.push(f + ": the foot does not carry the partner line");
    /* 6 Dec 2026, the churn pass: /welcome, where a new trial lands, carries "Open TradingView" in its phone bar instead
       of the trial button; every other page's bar carries the trial button as before. */
    if (f === "welcome.html" && /<nav class="hs-bot"/.test(h) && !/<nav class="hs-bot"[\s\S]*?href="https:\/\/www\.tradingview\.com\/chart\/\?aff_id=1174265"[^>]*>Open TradingView<\/a>/.test(h)) probs.push(f + ": the phone's bar does not point a new trial at TradingView");
    if (f !== "welcome.html" && /<nav class="hs-bot"/.test(h) && !new RegExp('<nav class="hs-bot"[\\s\\S]*?href="' + HP.SET_CHECKOUT.replace(/[.\/]/g, "\\$&") + '"[^>]*>' + HP.BUY + '</a>').test(h)) probs.push(f + ": the phone's bar does not carry the trial button");
  }
  /* 5 Dec 2026: every merged stylesheet (site-<hash>.css, written by make_css.js) is the merge of the sources its link
     names, as they stand now; a stale one means a source changed and make_css.js was not run. */
  { let mk; try { const src = fs.readFileSync(path.join(__dirname, "make_css.js"), "utf8"); mk = (new Function("return " + src.match(/const mini = ([\s\S]*?\.trim\(\));/)[1]))(); } catch (e) { mk = null; }
    if (!mk) probs.push("make_css.js: its minifier could not be read");
    else for (const f of fs.readdirSync(__dirname).filter(x => x.endsWith(".html"))) {
      const h = fs.readFileSync(path.join(__dirname, f), "utf8");
      for (const m of h.matchAll(/<link rel="stylesheet" href="(site-[0-9a-f]{10}\.css)" data-css="([^"]+)">/g)) {
        const want = m[2].split(" ").map(s => "/* " + s + " */\n" + mk(fs.readFileSync(path.join(__dirname, s), "utf8"))).join("\n") + "\n";
        if (!fs.existsSync(path.join(__dirname, m[1])) || fs.readFileSync(path.join(__dirname, m[1]), "utf8") !== want) probs.push(f + ": " + m[1] + " is not the merge of " + m[2] + " as they stand (run node make_css.js)");
      }
    } }
  const idx = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  /* 18 Nov 2026, the team's report by his word: the front page starts trials. At least five buttons in the page itself,
     every one the set's Stripe link reading Start 7 days free with its own click name; the hero's button straight under
     the sub; no mentorship, no record and no levels above the foot but the one line under the desk story; every
     #anchor on the page is kept by its own redirect script. */
  { const main = (idx.match(/<main[\s\S]*?<\/main>/) || [""])[0];
    const btns = [...main.matchAll(/<a class="hs-btn hs-gold" href="([^"]+)" data-tv="([^"]+)">([^<]+)<\/a>/g)];
    if (btns.length < 5 || btns.some(b => b[1] !== HP.SET_CHECKOUT || b[3] !== HP.BUY)) probs.push(`index.html: ${btns.length} trial buttons in the page, not five or more reading ${HP.BUY}`);
    if (new Set(btns.map(b => b[2])).size !== btns.length) probs.push("index.html: two trial buttons share a click name");
    if (!/<p class="hm-say">[^<]*<\/p>\s*<p class="hm-acts"><a class="hs-btn hs-gold" href="[^"]+" data-tv="home-hero">/.test(main)) probs.push("index.html: the hero's button is not straight under the sub");
    /* 27 Nov 2026, his brief of 02:17: the three-tier funnel. The Remora section, three ways in (the lab, the Desk Suite,
       mentorship), and a mentorship section that reaches the application. It read:
       if (/href="mentorship.html"/.test(main)) probs.push("index.html: mentorship is above the foot"); */
    if (!/id="remora"/.test(main)) probs.push("index.html: no Remora section");
    { const tiers = (main.match(/<article class="hm-tier[^"]*"/g) || []).length;
      if (tiers !== 3) probs.push(`index.html: ${tiers} tiers, not three`); }
    /* 4 Dec 2026, his ruling of 21:41: mentorship lives only in its card in Three ways in, the price anchor; the hero link,
       the mentorship section and the clients' words left the home page (they stay on mentorship.html). It read:
       if (!/<section[^>]*id="mentorship"[\s\S]*?href="mentorship.html"[\s\S]*?<\/section>/.test(main)) probs.push("index.html: the mentorship section does not reach the application"); */
    if (!/<article class="hm-tier[^"]*"[^>]*>\s*<h3>1:1 Desk Mentorship<\/h3>[\s\S]*?href="mentorship.html"[\s\S]*?<\/article>/.test(main)) probs.push("index.html: the mentorship card does not reach the application");
    if (/id="mentorship"|data-x="home-hero-mentorship"/.test(main)) probs.push("index.html: mentorship is back outside its card");
    /* 4 Dec 2026: the Remora section's press quote (blockquote class hm-pull) is not a testimonial. */
    if (/<blockquote(?! class="hm-pull")[\s\S]*?<\/blockquote>/.test(main) && !/one trader's experience, not a promise of your result/i.test(main)) probs.push("index.html: a testimonial runs without its small print");
    /* 28 Nov 2026: every quote on a voice card is the client's own words, found whole in the full note; a summary that is
       not his words is labelled as Bradley's. */
    for (const v of require("./house_parts.js").VOICES) {
      if (!v.paras) continue;
      const full = v.paras.join(" ").replace(/\s+/g, " ");
      for (const k of ["lead", "also"]) if (v[k] && !full.includes(v[k])) probs.push(`voices: ${v.who}'s ${k} quote is not word for word from the note`);
      if (v.before && !v.summary) probs.push(`voices: ${v.who}'s Before and Now are not his words and carry no summary label`);
    }
    /* 21 Nov 2026, his word of 19:57 ("i don't use the record anymore") and 20:18 (showcase the lab): the desk story's one line
       points to the lab, and the record is above the foot nowhere. It read:
       if ((main.match(/href="record.html"/g) || []).length !== 1 || /href="levels.html"/.test(main)) probs.push("index.html: the record or the levels are above the foot beyond the desk story's one line"); */
    /* 4 Dec 2026, his ruling of 21:41: the proof strip under Three ways in is built from the public graded record and links
       to it. The record is above the foot there and nowhere else; the levels are above the foot nowhere. */
    { const rest = main.replace(/<section class="hm-strip hm-proof"[\s\S]*?<\/section>/, "");
      if (/href="record.html"/.test(rest) || /href="levels.html"/.test(main)) probs.push("index.html: the record or the levels are above the foot outside the proof strip"); }
    /* 15 Dec 2026: The lab and The bin are retired from public navigation and content; index.html routes free visitors to Open-Source Tools (tools.html) and Desk Suite (method.html). */
    if (/href="(?:lab|bin)\.html/.test(main)) probs.push("index.html: still links to retired lab.html or bin.html");
    const keep = (idx.match(/var keep=(\{[^}]*\})/) || [])[1]; const ids = [...main.matchAll(/\sid="([^"]+)"/g)].map(m => "#" + m[1]);
    const lost = !keep ? ids : ids.filter(id => !keep.includes(JSON.stringify(id)));
    if (lost.length) probs.push("index.html: these anchors would bounce to the record: " + lost.join(" ")); }
  { const meth = fs.readFileSync(path.join(__dirname, "method.html"), "utf8");
    /* 4 Dec 2026, 22:35: one voice. method.html carries each tool's One job, Reads and Wrong when lines from H.SET_TOOLS,
       the same words as the home cards. It read: !meth.includes(HP.esc(x.q)) || !meth.includes(HP.esc(x.not)) */
    const drift = HP.SET_TOOLS.filter(x => !x.job || x.job.some(l => !meth.includes(HP.esc(l))));
    if (drift.length) probs.push("method.html no longer carries the words the front page gives " + drift.map(x => x.name).join(", ")); }
  check(probs.length === 0, "the buy blocks carry the record from record.json, the Paid Space waits for TradingView, every partner button shows its disclosure, every TradingView link carries aff_id=1174265 with the partner line in every foot, and mentorship is one tap from every page (his brief, 15 Nov 2026)" + (probs.length ? "\n          " + probs.slice(0, 12).join("\n          ") : ""));
}

/* 6 Dec 2026, his rulings of 13:54: the Founding 50 rate. While house_parts.js FOUNDING.open is true, the home page's
   Desk Suite card and method.html's plans carry FOUNDING_LINE word for word, the trial box (refcarry.js) agrees, and the
   Terms carry the clause. When it closes, the line leaves the site and the trial box, and the Terms keep the clause for
   the founding members it binds. From FOUNDING.until (Madrid) this fails while the rate is still open, so the date
   cannot pass unnoticed: close it, and swap SET_CHECKOUT to the €149 payment link. */
{
  const HP = require("./house_parts.js");
  const F = HP.FOUNDING, probs = [];
  const rd = f => fs.readFileSync(path.join(__dirname, f), "utf8");
  const home = rd("index.html"), meth = rd("method.html"), rc = rd("refcarry.js"), terms = rd("terms.html");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  if (F.open && today >= F.until) probs.push(`${F.until} has come and the Founding 50 rate is still open in house_parts.js: close it and swap SET_CHECKOUT to the €${F.next} payment link`);
  for (const [f, h] of [["index.html", home], ["method.html", meth]]) {
    const has = h.includes(HP.foundingHtml());
    if (F.open && !has) probs.push(f + " does not carry the Founding 50 line word for word");
    if (!F.open && /Founding 50 rate:/.test(h)) probs.push(f + " still offers the Founding 50 rate after it closed");
  }
  if (!new RegExp("var FOUNDING_OPEN = " + F.open + ";").test(rc)) probs.push("refcarry.js's FOUNDING_OPEN does not match house_parts.js FOUNDING.open");
  if (!/<section id="founding"[\s\S]*?€99 a month[\s\S]*?€149 a month[\s\S]*?<\/section>/.test(terms)) probs.push("terms.html does not carry the Founding 50 clause");
  if (probs.length) console.log("          " + probs.join("\n          "));
  check(probs.length === 0, "the Founding 50 rate reads the same on the home page, /method, the trial box and the Terms, and it cannot outlive its date");
}

/* 16 Nov 2026, his word (note 75): the weekly email's box is on the front page and levels.html and nowhere else; it
   posts to his own Apps Script with the fields the script has always taken, keeps the trap and the consent tick, and
   loads no one else's script. The list's pages no longer say it is closed, and the privacy page names who runs it. */
{
  const HP = require("./house_parts.js");
  const probs = [];
  const pages = fs.readdirSync(__dirname).filter(f => f.endsWith(".html"));
  for (const f of pages) {
    const h = fs.readFileSync(path.join(__dirname, f), "utf8");
    const forms = h.match(/<form class="as-mail"[\s\S]*?<\/form>/g) || [];
    const posts = (h.match(/script\.google\.com\/macros/g) || []).length;
    /* 27 Nov 2026, 10:18, his word: the box for The Monday Level sits on the front page (mid-page), on the lab above the last
       call, and on levels.html. It read: const want = f === "levels.html"; (18 Nov 2026: the front page no longer carried it)
       15 Dec 2026: lab.html streamlined to 3 Pure-Light architectural sections and bin.html converted to a canonical redirect stub to lab.html#rejected. */
    const want = f === "levels.html" || f === "index.html" || f === "tools.html" || f === "caliper.html" || f === "playbook.html";
    if (want !== (forms.length === 1) || posts !== (want ? 1 : 0)) { probs.push(f + (want ? ": does not carry the one email box" : ": carries an email box or the script's address")); continue; }
    if (!want) continue;
    const m = forms[0], base = { "levels.html": "levels", "index.html": "home-mid", "tools.html": "tools", "caliper.html": "caliper", "playbook.html": "playbook" }[f];
    if (!m.includes(`action="${HP.MAIL_ENDPOINT}"`) || !/method="POST"/.test(m)) probs.push(f + ": the box does not post to the list's own script");
    if (!m.includes('<input type="hidden" name="action" value="signup">')) probs.push(f + ": the box does not ask the script to sign up");
    if (!m.includes(`name="source_ref" value="${base}" data-ref-base="${base}"`)) probs.push(f + ": the box does not say where it sits");
    if (!/name="email" type="email"[^>]*required/.test(m)) probs.push(f + ": the address is not required");
    if (!/class="as-mail-trap" aria-hidden="true">[\s\S]*?name="company"/.test(m)) probs.push(f + ": the trap is missing");
    if (!/name="consent" value="yes" required/.test(m) || !m.includes('href="privacy.html"')) probs.push(f + ": the consent tick or the privacy link is missing");
    if (!/A confirmation email comes first, and nothing else is sent until you confirm\./.test(m)) probs.push(f + ": the box does not say a confirmation comes first");
    const off = (h.match(/<script[^>]*\ssrc="(https?:)?\/\/[^"]+"/g) || []).filter(t => !/gc\.zgo\.at\/count\.js/.test(t));
    if (off.length) probs.push(f + ": loads a script from another site: " + off.join(" "));
  }
  for (const f of ["check-email.html", "confirmed.html", "unsubscribed.html", "privacy.html"]) {
    const t = fs.readFileSync(path.join(__dirname, f), "utf8").replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<[^>]+>/g, " ");
    /* 27 Nov 2026, 10:31, his word: the email is The Sunday Desk Note, on Sunday evening; the old name and the Saturday send
       are gone from the list's pages. (10:18 had briefly allowed The Monday Level.) */
    if (/closed to new|list is then deleted|closing email|Monday Level|Monday evening|Saturday morning/i.test(t)) probs.push(f + ": still says the list is closed, the old name or the old day");
  }
  const pv = fs.readFileSync(path.join(__dirname, "privacy.html"), "utf8");
  if (!/Google Sheets and Apps Script/.test(pv) || !/<b>Resend<\/b>/.test(pv) || /\bKit\b|kit\.com/.test(pv)) probs.push("privacy.html: does not name Google Sheets, Apps Script and Resend, or still names Kit");
  check(probs.length === 0, "the weekly email's box is on the front page and levels.html only, posts to his own script with double opt-in and loads no one else's script, and the list's pages and privacy page say the list is open and who runs it (16 Nov 2026, note 75)" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

/* 16 Nov 2026, his word: the legal notice Spanish law asks for (LSSI-CE art. 10) lives on aviso-legal.html, kept out of
   search, and is one tap from every page through the small print in the foot. The tax number and the street are on no
   other page, except the model withdrawal form in the Terms. */
{
  const probs = [];
  const NIF = "Y7256974M", STREET = /R[ií]o Guadiana/;
  const av = fs.existsSync(path.join(__dirname, "aviso-legal.html")) ? fs.readFileSync(path.join(__dirname, "aviso-legal.html"), "utf8") : "";
  if (!av) probs.push("aviso-legal.html is missing");
  else {
    if (!/<meta name="robots" content="noindex">/.test(av)) probs.push("aviso-legal.html does not ask not to be indexed");
    if (!av.includes(NIF) || !STREET.test(av) || !av.includes("hello@thesimplifier7.com")) probs.push("aviso-legal.html does not carry the tax number, the address and the email");
  }
  for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith(".html") && f !== "aviso-legal.html")) {
    const h = fs.readFileSync(path.join(__dirname, f), "utf8");
    if (h.includes(NIF)) probs.push(f + ": carries the tax number");
    const streets = (h.match(/R[ií]o Guadiana/g) || []).length;
    if (streets > (f === "terms.html" ? 1 : 0)) probs.push(f + ": carries the street address");
    if (/<footer class="hs-foot">/.test(h) && !/<footer class="hs-foot">[\s\S]*?href="aviso-legal.html"[\s\S]*?<\/footer>/.test(h)) probs.push(f + ": the foot does not link the Aviso legal");
  }
  if (!/The small print[^<]*<a href="terms.html">Terms<\/a>[\s\S]{0,120}href="aviso-legal.html"/.test(fs.readFileSync(path.join(__dirname, "record.html"), "utf8"))) probs.push("record.html: the small print does not link the Aviso legal");
  check(probs.length === 0, "the Aviso legal carries the owner, tax number, address and email, is kept out of search, and is one tap from every page; the tax number and the street are on no other page but the Terms' withdrawal form (16 Nov 2026)" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}
{
  /* 2 Dec 2026: a plate build (PLATE=1) draws stand-ins for his review; none may ever reach a committed page. */
  const stand = fs.readdirSync(HERE).filter(f => f.endsWith(".html")).filter(f => /plate-stand|PLATE_(?:BEFORE|AFTER)|Stand-in:/.test(rd(f)));
  check(stand.length === 0, "no plate stand-in is on any page (a PLATE=1 build is for review only)" + (stand.length ? ": " + stand.join(", ") : ""));
}
{
  /* 15 Dec 2026: Public Lab & Bin complete retirement. Neither lab.html nor bin.html appears in header/footer chrome,
     active commercial pages, or sitemap.xml; both files are lightweight noindex canonical redirect stubs to method.html
     preserving incoming ?ref= query tags. */
  const probs = [];
  for (const stub of ["lab.html", "bin.html"]) {
    const s = fs.existsSync(path.join(HERE, stub)) ? rd(stub) : "";
    if (!s) { probs.push(stub + ": missing"); continue; }
    if (!/<meta name="robots" content="noindex">/.test(s)) probs.push(stub + ": missing noindex meta tag");
    if (!/<link rel="canonical" href="https:\/\/thesimplifier7\.com\/method\.html">/.test(s)) probs.push(stub + ": canonical does not point to method.html");
    if (!/window\.location\.replace\("method\.html"\+\(window\.location\.search\|\|""\)\)/.test(s)) probs.push(stub + ": missing query-preserving instant JS redirect to method.html");
    if (!/<noscript><meta http-equiv="refresh" content="0; url=method\.html"><\/noscript>/.test(s)) probs.push(stub + ": missing noscript refresh to method.html");
  }
  for (const f of ["index.html", "method.html", "tools.html", "mentorship.html", "start.html", "welcome.html", "playbook.html", "levels.html"]) {
    const h = fs.existsSync(path.join(HERE, f)) ? rd(f) : "";
    if (/href="(?:lab|bin)\.html/.test(h)) probs.push(f + ": still carries a link to retired lab.html or bin.html");
  }
  const sm = fs.existsSync(path.join(HERE, "sitemap.xml")) ? rd("sitemap.xml") : "";
  if (/\/(?:lab|bin)\.html</.test(sm)) probs.push("sitemap.xml: still lists retired lab.html or bin.html");
  check(probs.length === 0, "The lab and The bin are retired from chrome, active pages and sitemap.xml, and both redirect cleanly to method.html preserving ?ref= (15 Dec 2026)" + (probs.length ? "\n          " + probs.join("\n          ") : ""));
}

console.log(fails.length ? `\n${fails.length} CHECK(S) FAILED. Do not upload.` : "\nThe record verifies. Safe to upload.");
process.exit(fails.length ? 1 : 0);
