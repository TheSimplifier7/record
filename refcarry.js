/* refcarry.js. A visit that lands with ?ref= or ?utm_source= keeps that tag on the
   links it follows inside the site, and hands it to Stripe as client_reference_id,
   only when the tag is on the campaign allowlist below. Anything else, including
   a name, a phone number or an email address, is ignored and the checkout is
   marked client_reference_id=site. test-grok stays test-grok. The site default is
   not written onto ordinary page links. Nothing is stored on the reader's device,
   except one thing the reader types: from 1 Dec 2026, the trial box below asks for
   the TradingView username before Stripe, carries it to Stripe after the tag
   (client_reference_id=site__tv__GoldTrader_UK) and keeps it in session storage
   under tsv_tvu until the tab closes, so the welcome page can show it back. */
(function (root) {
  "use strict";
  var DEFAULT_TAG = "site";
  /* Approved campaign tags only. x-bio and x-pin are the X bio and pin links;
     x-post and x-reply are links in a post and in a reply on X; tv-sig and
     tv-status are the TradingView signature and status links (12 Nov 2026).
     test-grok marks an authorised test. site is the untagged default. */
  /* x-0800 is the link in the 08:00 post on X (15 Nov 2026); until then its
     clicks reached Stripe marked site. */
  /* caliper marks a trial started from the Caliper page (2 Dec 2026, his plan): the page's own button carries
     data-ref="caliper", and it is used only when the visit came in untagged, so a campaign the reader arrived on
     (x-post, tv-sig) is never overwritten. */
  var CAMPAIGNS = { "test-grok": 1, "x-bio": 1, "x-pin": 1, "x-post": 1, "x-reply": 1, "x-0800": 1, "tv-sig": 1, "tv-status": 1, "caliper": 1, "site": 1 };
  function campaign(r) { return Object.prototype.hasOwnProperty.call(CAMPAIGNS, r) ? r : ""; }
  function pick(landing, own) { return landing === DEFAULT_TAG && own && own !== DEFAULT_TAG && campaign(own) ? own : landing; }
  function tagFrom(search) {
    var q;
    try { q = new URLSearchParams(search.charAt(0) === "?" ? search.slice(1) : search); }
    catch (e) { return DEFAULT_TAG; }
    return campaign(q.get("ref") || q.get("utm_source")) || DEFAULT_TAG;
  }
  function rewrite(href, pageHref, tag) {
    if (!campaign(tag) || !href) return null;
    try {
      if (/^https:\/\/buy\.stripe\.com\//.test(href)) {
        var u = new URL(href);
        u.searchParams.set("client_reference_id", tag);
        u.searchParams.set("utm_source", tag);
        u.searchParams.set("utm_medium", "site");
        return u.toString();
      }
      if (tag === DEFAULT_TAG) return null;
      if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.charAt(0) === "#") return null;
      var v = new URL(href, pageHref);
      var page = new URL(pageHref);
      if (v.origin !== page.origin) return null;
      if (!v.searchParams.has("ref")) v.searchParams.set("ref", tag);
      return v.pathname + v.search + v.hash;
    } catch (e) { return null; }
  }
  /* 16 Nov 2026: the email box sends where it sits as source_ref (home, levels), and an allowlisted campaign tag
     after it (home-x-0800), so the list learns which link a sign-up came from. Anything else is ignored, as at
     checkout. It read, before 12 November: any tag of up to 40 letters, digits, _ or -. */
  function sourceRef(base, tag) { return campaign(tag) && tag !== DEFAULT_TAG ? base + "-" + tag : base; }
  /* 1 Dec 2026: the TradingView username, typed once in the trial box. Stripe takes letters, digits, - and _ in
     client_reference_id and drops the whole value otherwise, so the name is cleaned (a leading @ and any spaces go)
     and checked before it travels. A name that fails the check never travels: the reader types it on Stripe's page. */
  var SET = "https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04";   /* the Desk Suite checkout, as house_parts SET_CHECKOUT */
  var SEP = "__tv__";
  function cleanUser(s) { return String(s == null ? "" : s).replace(/\s+/g, "").replace(/^@+/, ""); }
  function validUser(u) { return /^[A-Za-z0-9_-]{1,40}$/.test(u); }
  function withUser(href, user) {
    var u = cleanUser(user);
    if (!validUser(u)) return null;
    try {
      var url = new URL(href);
      if (!/^https:\/\/buy\.stripe\.com\//.test(url.href)) return null;
      var tag = campaign(url.searchParams.get("client_reference_id") || "") || DEFAULT_TAG;
      url.searchParams.set("client_reference_id", tag + SEP + u);
      if (!url.searchParams.has("utm_source")) { url.searchParams.set("utm_source", tag); url.searchParams.set("utm_medium", "site"); }
      return url.toString();
    } catch (e) { return null; }
  }
  function isSet(href) { return typeof href === "string" && href.indexOf(SET) === 0; }
  var api = { campaign: campaign, pick: pick, tagFrom: tagFrom, rewrite: rewrite, sourceRef: sourceRef, cleanUser: cleanUser, validUser: validUser, withUser: withUser, isSet: isSet, SET: SET, SEP: SEP, CAMPAIGNS: CAMPAIGNS, DEFAULT_TAG: DEFAULT_TAG };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;
  var tag = tagFrom(window.location.search);
  function stamp(a) {
    var next = rewrite(a.getAttribute("href") || "", window.location.href, pick(tag, a.getAttribute("data-ref")));
    if (next) a.href = next;
  }
  function stampAll() {
    var as = document.querySelectorAll("a[href]");
    for (var i = 0; i < as.length; i++) stamp(as[i]);
    var refs = document.querySelectorAll('input[name="source_ref"][data-ref-base]');
    for (var j = 0; j < refs.length; j++) refs[j].value = sourceRef(refs[j].getAttribute("data-ref-base"), tag);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", stampAll);
  else stampAll();
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a) stamp(a);
  }, true);
  root.Refcarry = api;

  /* 1 Dec 2026, the trial box (his overhaul brief, plates approved 1 Dec): every Desk Suite trial button opens it.
     The username first, the dates of the trial from today in Madrid, then Stripe. Without script the button is the
     plain Stripe link it always was. A click with a modifier key opens Stripe as before. */
  var KEY = "tsv_tvu";
  var box = null, last = null, target = "";
  function ymd(d) { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
  function dayOut(n) {
    var d = new Date(ymd(new Date()) + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function css() {
    if (document.getElementById("tb-css")) return;
    var st = document.createElement("style"); st.id = "tb-css";
    st.textContent = [
      ".tb-scrim{position:fixed;inset:0;z-index:1000;background:rgba(4,10,20,.6);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}",
      ".tb{position:fixed;z-index:1001;top:0;right:0;bottom:0;width:min(480px,100%);box-sizing:border-box;padding:28px 28px 24px;overflow:auto;border-radius:20px 0 0 20px;color:#F3EDE2;font:400 16px/1.55 Barlow,system-ui,sans-serif;",
      "background:linear-gradient(180deg,rgba(255,255,255,.085),rgba(255,255,255,.03) 45%,rgba(255,255,255,.012)),rgba(13,29,51,.94);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);",
      "box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.05),-30px 0 60px -20px rgba(0,0,0,.7)}",
      "html body .tb h2{margin:0 0 6px!important;padding:0 48px 0 0!important;font:700 34px/1 'Barlow Condensed','Barlow Condensed Fallback','Arial Narrow',sans-serif!important;text-transform:uppercase!important;letter-spacing:.005em!important;color:#F3EDE2!important;max-width:none!important}",
      ".tb .tb-sub{margin:0 0 22px;color:#B8C3D4}",
      ".tb label{display:block;margin:0 0 8px;font-weight:500}",
      ".tb input{box-sizing:border-box;width:100%;min-height:52px;padding:0 16px;border:0;border-radius:10px;background:rgba(7,17,31,.75);box-shadow:inset 0 0 0 1px rgba(243,237,226,.18);color:#F3EDE2;font:500 17px 'IBM Plex Mono',ui-monospace,monospace}",
      ".tb input:focus{outline:none;box-shadow:inset 0 0 0 1.5px #E8B84F}",
      ".tb .tb-help{margin:8px 0 0;font-size:14px;color:#94A3B8}",
      ".tb .tb-err{margin:8px 0 0;font-size:14px;color:#F7D88E}",
      ".tb .tb-err a{color:#F3EDE2}",
      ".tb ol{list-style:none;margin:22px 0;padding:0}",
      ".tb li{position:relative;padding:0 0 16px 30px}",
      ".tb li::before{content:'';position:absolute;left:5px;top:22px;bottom:0;width:1px;background:rgba(243,237,226,.18)}",
      ".tb li:last-child::before{display:none}",
      ".tb li::after{content:'';position:absolute;left:0;top:6px;width:11px;height:11px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #94A3B8}",
      ".tb li.tb-now::after{background:#E8B84F;box-shadow:0 0 0 4px rgba(232,184,79,.16)}",
      ".tb .tb-when{display:flex;justify-content:space-between;gap:12px;font-weight:500}",
      ".tb .tb-when b{font:500 15px 'IBM Plex Mono',ui-monospace,monospace;font-variant-numeric:tabular-nums}",
      ".tb li p{margin:4px 0 0;font-size:14px;line-height:1.5;color:#B8C3D4}",
      ".tb li p a{color:#F3EDE2}",
      ".tb .tb-go{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:54px;border:0;border-radius:10px;background:#E8B84F;color:#0B1A2E;font:600 17px Barlow,system-ui,sans-serif;cursor:pointer}",
      ".tb .tb-go:focus-visible{outline:2px solid #F3EDE2;outline-offset:3px}",
      ".tb .tb-trust{margin:12px 0 0;font-size:13px;line-height:1.5;color:#94A3B8}",
      ".tb .tb-x{position:absolute;right:18px;top:18px;width:44px;height:44px;border:0;border-radius:50%;background:none;box-shadow:inset 0 0 0 1px rgba(243,237,226,.18);color:#B8C3D4;font:400 22px/1 Barlow,sans-serif;cursor:pointer}",
      "@media (max-width:760px){.tb{top:auto;max-height:92vh;width:100%;border-radius:20px 20px 0 0;padding:24px 20px calc(20px + env(safe-area-inset-bottom,0px))}html body .tb h2{font-size:30px!important}}",
      "html body .tb p,html body .tb li{max-width:none!important}"
    ].join("");
    document.head.appendChild(st);
  }
  function step(cls, when, date, html) {
    var li = el("li", cls), w = el("div", "tb-when"); w.appendChild(el("span", null, when));
    if (date) w.appendChild(el("b", null, date));
    li.appendChild(w); var p = el("p"); p.innerHTML = html; li.appendChild(p); return li;
  }
  function build() {
    css();
    var scrim = el("div", "tb-scrim"); scrim.hidden = true;
    var d = el("div", "tb"); d.hidden = true;
    d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "tb-h");
    var x = el("button", "tb-x", "\u00D7"); x.type = "button"; x.setAttribute("aria-label", "Close");
    var h = el("h2", null, "Start your 7-day trial"); h.id = "tb-h";
    var sub = el("p", "tb-sub", "The Desk Suite on your own TradingView chart. Nothing is charged today.");
    var f = el("form"); f.noValidate = true;
    var lab = el("label", null, "Your TradingView username"); lab.htmlFor = "tb-u";
    var inp = el("input"); inp.id = "tb-u"; inp.type = "text"; inp.name = "tvu"; inp.autocomplete = "username";
    inp.setAttribute("autocapitalize", "none"); inp.setAttribute("autocorrect", "off"); inp.spellcheck = false; inp.setAttribute("aria-describedby", "tb-help");
    var help = el("p", "tb-help", "Username only, never your password. The tools are added to this account."); help.id = "tb-help";
    var err = el("p", "tb-err"); err.hidden = true; err.setAttribute("role", "alert");
    var ol = el("ol");
    ol.appendChild(step("tb-now", "Today", dayOut(0), "<b>\u20AC0</b> charged. Stripe checks your card."));
    ol.appendChild(step("", "Within the hour", "", "The Desk Suite lands on your username, or by 09:00 Madrid if you join overnight."));
    ol.appendChild(step("", "Until", dayOut(6), "Cancel any time from the billing link at the foot of every page, or with one message to me on X, and pay nothing."));
    ol.appendChild(step("", "Day 8", dayOut(7), "<b>\u20AC99</b> a month, VAT included, until you cancel. The full terms are in the <a href=\"terms.html\">Terms of sale</a>."));
    var go = el("button", "tb-go", "Continue to checkout, \u20AC0 today"); go.type = "submit";
    var trust = el("p", "tb-trust", "Card details go to Stripe, never to this site. Your username goes to Stripe with the order.");
    f.appendChild(lab); f.appendChild(inp); f.appendChild(help); f.appendChild(err); f.appendChild(ol); f.appendChild(go); f.appendChild(trust);
    d.appendChild(x); d.appendChild(h); d.appendChild(sub); d.appendChild(f);
    document.body.appendChild(scrim); document.body.appendChild(d);
    function fail(msg) {
      err.textContent = msg + " ";
      var a = el("a", null, "Continue and type it on the next page"); a.href = target; err.appendChild(a);
      err.hidden = false; inp.setAttribute("aria-invalid", "true"); inp.focus();
    }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var u = cleanUser(inp.value);
      if (!u) return fail("Type your TradingView username.");
      var next = withUser(target, u);
      if (!next) return fail("TradingView usernames use letters, numbers, hyphens and underscores.");
      try { sessionStorage.setItem(KEY, u); } catch (e2) {}
      window.location.href = next;
    });
    x.addEventListener("click", close); scrim.addEventListener("click", close);
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var fs = d.querySelectorAll("button,input,a[href]"), first = fs[0], end = fs[fs.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    });
    box = { scrim: scrim, d: d, inp: inp, err: err };
  }
  function open(href, from) {
    if (!box) build();
    target = href; last = from;
    box.err.hidden = true; box.inp.removeAttribute("aria-invalid");
    try { var kept = sessionStorage.getItem(KEY); if (kept && !box.inp.value) box.inp.value = kept; } catch (e) {}
    box.scrim.hidden = false; box.d.hidden = false;
    document.documentElement.classList.add("tb-open");
    box.inp.focus();
  }
  function close() {
    if (!box) return;
    box.scrim.hidden = true; box.d.hidden = true;
    document.documentElement.classList.remove("tb-open");
    if (last && last.focus) last.focus();
  }
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !isSet(a.href)) return;
    e.preventDefault();
    open(a.href, a);
  });
})(typeof window !== "undefined" ? window : globalThis);
