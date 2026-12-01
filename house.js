/* =========================================================================
   house.js  ·  THE HOUSE  ·  22 October 2026  ·  note 53 on the record

   What the head of every page beside the record does once it is open:
   1. THE STRIP. The count, from record.json's tally, by the record's rule:
      graded is held and wrong together, a hit is counted once as held,
      never reached and open count for neither side. Removed is 0: nothing
      on the record has been removed, which its edit history and the
      Internet Archive show (notes 40 and 49). The close that grades the
      open lines is Friday 23:00 in Madrid, from the open rows' own dates;
      the reader's clock only says how far away it is. If record.json does
      not load, the strip stays hidden. Nothing is typed.
   2. THE SWITCH. White by day and navy at night, following the device; the
      switch holds the reader's own choice, the same "theme" the record
      holds. A choice that matches the device is forgotten.
   3. THE COUNTER (note 37). A TradingView door used, by path alone:
      door-tradingview/<where>; a plan button, plan-click/<plan>; and from
      12 November 2026 a door to X, door-x/<where>. Nothing else.
   No cookie, no address, nothing sent but the counter's one event.
   ========================================================================= */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement;
  try { if (document.querySelector(".hs-bot")) document.body.classList.add("hs-has-bot"); } catch (e) {}

  /* 2. THE SWITCH */
  try {
    var sw = $("hs-theme"), word = $("hs-theme-word"), meta = document.querySelector('meta[name="theme-color"]');
    var mq = null; try { mq = window.matchMedia("(prefers-color-scheme: dark)"); } catch (e) {}
    var device = function () { return true; }; /* 29 Oct 2026, note 63: the ground is dark for everyone unless the reader chose light (the founder's ruling of 29 October 2026). It read: !!(mq && mq.matches) */
    var dark = function () { var t = root.getAttribute("data-theme"); return t ? t === "dark" : device(); };
    var keep = function (v) { try { if (v) localStorage.setItem("theme", v); else localStorage.removeItem("theme"); } catch (e) {} };
    var paint = function () {
      var d = dark();
      if (word) word.textContent = d ? "Light" : "Dark";
      if (sw) sw.setAttribute("aria-label", d ? "Switch to the light ground" : "Switch to the dark ground");
      if (meta) meta.setAttribute("content", "#0B1A2E"); /* 12 Nov 2026, note 70: the browser's own bar takes the ground. It read: d ? "#14244a" : "#0f1e3a" */
    };
    if (sw) sw.addEventListener("click", function () {
      var next = dark() ? "light" : "dark";
      if ((next === "dark") === device()) { root.setAttribute("data-theme", "dark"); keep(null); } else { root.setAttribute("data-theme", next); keep(next); }
      paint();
    });
    if (mq) { if (mq.addEventListener) mq.addEventListener("change", paint); else if (mq.addListener) mq.addListener(paint); }
    paint();
  } catch (e) {}

  /* 3. THE COUNTER */
  try {
    var ev = function (p, t) {
      var go = function () { try { window.goatcounter.count({ path: p, title: t, event: true }); } catch (e) {} };
      if (window.goatcounter && typeof window.goatcounter.count === "function") { go(); return; }
      var s = document.querySelector("script[data-goatcounter]");
      if (s) s.addEventListener("load", function () { if (window.goatcounter && typeof window.goatcounter.count === "function") go(); }, { once: true });
    };
    document.addEventListener("click", function (e) {
      /* 12 Nov 2026, note 70: a door to X used, by path alone: door-x/<where>. The follow buttons and the links to a day's post carry data-x. */
      var x = e.target && e.target.closest ? e.target.closest("a[data-x]") : null;
      if (x) { ev("door-x/" + (x.getAttribute("data-x") || ""), "A door used: X"); return; }
      var a = e.target && e.target.closest ? e.target.closest("a[data-tv], a[data-plan]") : null;
      if (!a) return;
      var plan = a.getAttribute("data-plan") || "";
      var tv = a.getAttribute("data-tv") || "";
      var to = a.getAttribute("href") || "";
      /* 15 Nov 2026, HALLMARK: each click is named by where it goes, so the funnel reads in steps: to-plans, then
         plan-click (the checkout opened), then welcome.html (a trial started). Every link carrying data-tv used to count
         as door-tradingview, the buttons to the plans included. */
      if (plan || /^buy-/.test(tv) || /^https:\/\/buy\.stripe\.com\//.test(to)) ev("plan-click/" + (plan || tv), "Checkout opened. Not a completed trial.");
      else if (/^https:\/\/www\.tradingview\.com\//.test(to)) ev((/aff_id=/.test(to) && !/\/u\/|\/script\/|\/scripts\//.test(to) ? "door-partner/" : "door-tradingview/") + tv, "A door used: TradingView");
      else if (/method\.html#plans/.test(to)) ev("to-plans/" + tv, "A step to the plans");
      else if (/mentorship\.html/.test(to)) ev("to-mentorship/" + tv, "A step to mentorship");
      else if (tv) ev("door/" + tv, "A door used");
    }, true);
  } catch (e) {}

  /* 15 Nov 2026, HALLMARK, his brief of 15 November. Every link to TradingView opens in a new tab and is marked sponsored,
     the record's own pages included, without touching a row or a note. Then TradingView's Black Friday sale: from 23 Nov
     09:00 to 2 Dec 08:59 Madrid the partner link becomes the sale link, and the $15 line steps aside. Outside the window,
     and without scripts, the page reads as written. */
  try {
    var tvs = document.querySelectorAll('a[href^="https://www.tradingview.com"]');
    for (var i = 0; i < tvs.length; i++) { tvs[i].setAttribute("target", "_blank"); tvs[i].setAttribute("rel", "sponsored noopener"); }
    var now = Date.now();
    if (now >= Date.UTC(2026, 10, 23, 8, 0, 0) && now < Date.UTC(2026, 11, 2, 8, 0, 0)) {
      var bf = document.querySelectorAll("a[data-bf-href]");
      for (var j = 0; j < bf.length; j++) { bf[j].setAttribute("href", bf[j].getAttribute("data-bf-href")); if (bf[j].getAttribute("data-bf-text")) bf[j].textContent = bf[j].getAttribute("data-bf-text"); }
      var off = document.querySelectorAll("[data-bf-off]");
      for (var k = 0; k < off.length; k++) off[k].hidden = true;
    }
  } catch (e) {}

  /* 1. THE STRIP */
  var strip = $("hs-strip");
  if (!strip || !window.fetch) return;
  var madridOffsetMin = function (d) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", timeZoneName: "longOffset" }).formatToParts(d);
      var tz = ""; for (var i = 0; i < parts.length; i++) if (parts[i].type === "timeZoneName") tz = parts[i].value;
      var m = tz.match(/([+-])(\d{2}):?(\d{2})?/); if (!m) return 120;
      return (m[1] === "-" ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || "0", 10));
    } catch (e) { return 120; }
  };
  var closeAfter = function (iso) {
    var d = new Date(iso + "T12:00:00Z"); if (isNaN(d)) return null;
    var add = (5 - d.getUTCDay() + 7) % 7; if (add === 0) add = 7;
    d.setUTCDate(d.getUTCDate() + add);
    /* note 60: 17:00 in New York, by New York's own clock. WAS:
    var guess = new Date(d.toISOString().slice(0, 10) + "T23:00:00Z");
    return new Date(guess.getTime() - madridOffsetMin(guess) * 60000); */
    var iso = d.toISOString().slice(0, 10), g = new Date(iso + "T21:00:00Z"), ny = -240;
    try {
      var p = new Intl.DateTimeFormat("en-GB", { timeZone: "America/New_York", timeZoneName: "longOffset" }).formatToParts(g), z = "";
      for (var k = 0; k < p.length; k++) if (p[k].type === "timeZoneName") z = p[k].value;
      var mm = z.match(/([+-])(\d{2}):?(\d{2})?/); if (mm) ny = (mm[1] === "-" ? -1 : 1) * (parseInt(mm[2], 10) * 60 + parseInt(mm[3] || "0", 10));
    } catch (e) {}
    return new Date(Date.parse(iso + "T17:00:00Z") - ny * 60000);
  };
  var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  fetch("record.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !j.tally) return;
    var t = j.tally, held = +t.held, wrong = +t.wrong, nr = +t.never_reached, open = +t.open;
    if (![held, wrong, nr, open].every(isFinite)) return;
    $("hs-graded").textContent = held + wrong; $("hs-held").textContent = held; $("hs-wrong").textContent = wrong;
    $("hs-nr").textContent = nr; $("hs-open").textContent = open;
    var cl = (j.rows || []).filter(function (r) { return r.grade === "pending" && r.named; }).map(function (r) { return closeAfter(r.named); }).filter(Boolean).sort(function (a, b) { return a - b; });
    if (cl.length) {
      var c = cl[0], local = new Date(c.getTime() + madridOffsetMin(c) * 60000);
      $("hs-when").textContent = DAY[local.getUTCDay()] + " " + local.getUTCDate() + " " + MON[local.getUTCMonth()] + " · " + String(local.getUTCHours()).padStart(2, "0") + ":" + String(local.getUTCMinutes()).padStart(2, "0") + " " + (madridOffsetMin(c) === 60 ? "CET" : "CEST");   /* note 60. This read: " · 23:00 " + ... */
      var tick = function () {
        var ms = c.getTime() - Date.now();
        if (ms <= 0) { $("hs-cd").textContent = "· close printed, grade pending"; return; }
        var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), hh = Math.floor((m % 1440) / 60), mm = m % 60;
        $("hs-cd").textContent = "· in " + (d ? d + "d " : "") + hh + "h " + (mm < 10 ? "0" : "") + mm + "m";
      };
      tick(); setInterval(tick, 30000);
      $("hs-next").hidden = false;
    }
    strip.classList.add("on");
  }).catch(function () {});
})();

/* 27 Nov 2026: the phone's menu closes after a tap on a link, on Escape, or on a tap outside it. */
(function () {
  function shut(except) { document.querySelectorAll("details.hs-menu[open]").forEach(function (d) { if (d !== except) d.removeAttribute("open"); }); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".hs-menu-p a");
    if (a) { shut(null); return; }
    shut(e.target.closest ? e.target.closest("details.hs-menu") : null);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") shut(null); });
})();

/* 1 Dec 2026: the session clock in the header. Gold's sessions on New York hours, the same as Gold's Sessions publishes
   them: Asia 18:00 to 03:00, London 03:00 to 08:00, New York 08:00 to 17:00; the daily break 17:00 to 18:00; closed from
   Friday 17:00 to Sunday 18:00. New York time carries its own summer and winter shift, so the clock moves when the tool does.
   Exchange holidays are not known here. The time shown beside it is Madrid's. */
function goldSession(wd, t) {
  if (wd === "Sat" || (wd === "Sun" && t < 1080) || (wd === "Fri" && t >= 1020)) return ["Gold closed", false];
  if (t >= 1020 && t < 1080) return ["Daily break", false];
  if (t >= 1080 || t < 180) return ["Asia session", true];
  if (t < 480) return ["London session", true];
  return ["New York session", true];
}
(function () {
  if (typeof document === "undefined") return;
  var el = document.querySelector(".hs-clock");
  if (!el || typeof Intl === "undefined") return;
  var S = el.querySelector(".hs-clock-s"), T = el.querySelector(".hs-clock-t");
  var ny = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  function part(p, k) { for (var i = 0; i < p.length; i++) if (p[i].type === k) return p[i].value; return ""; }
  function tick() {
    var now = new Date(), p = ny.formatToParts(now), r = goldSession(part(p, "weekday"), (+part(p, "hour") % 24) * 60 + +part(p, "minute"));
    S.textContent = r[0];
    T.textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }) + " Madrid";
    el.classList.toggle("on", r[1]);
    el.setAttribute("aria-label", r[0] + ", " + T.textContent);
  }
  try { tick(); setInterval(tick, 30000); el.hidden = false; } catch (e) {}
})();
