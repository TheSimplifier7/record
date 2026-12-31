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
  /* tv-profile marks a visit from the Website field of his TradingView profile, which points at thesimplifier7.com/tv;
     tv.html is counted, then forwards here with ?ref=tv-profile (4 Dec 2026). */
  /* start marks a trial begun on thesimplifier7.com/start, the shareable address that opens the trial box (4 Dec 2026,
     P0-1); like caliper, only for a visit that came in untagged. */
  /* caliper marks a trial started from the Caliper page (2 Dec 2026, his plan): the page's own button carries
     data-ref="caliper", and it is used only when the visit came in untagged, so a campaign the reader arrived on
     (x-post, tv-sig) is never overwritten. */
  /* 15 Dec 2026: omnichannel tags for YouTube (yt-bio, yt-video, yt-short), Instagram (ig-bio, ig-reel),
     Substack and Sunday Desk Note (substack, sunday-read), and The Furnace on TradingView (tv-furnace).
     20 Dec 2026: add substack-note and tv-idea alongside existing x-reply for full 30-day sticky attribution.
     21 Dec 2026: add ss-note alias alongside substack-note for Substack Note attribution links.
     22 Dec 2026: add internal playbook-audit tag for untagged /playbook.html 3-bar replay audit trial clicks. */
  /* 29 Dec 2026 (D-089 Hopkins C-001): add tv-hub (external TradingView manual hub), vr-day4 (external Velvet-Rope Day 4),
     and internal funnel routing tags playbook-cta, playbook-principal, stripe-retry. */
  /* 30 Dec 2026 (D-098 / D-099): add vr-day0, vr-day2, vr-day7, vr-day7-ps, sub-sun-20270103, and sub-monograph02 external acquisition tags and #anchor?ref= hash-query parsing. */
  var CAMPAIGNS = { "test-grok": 1, "x-bio": 1, "x-pin": 1, "x-post": 1, "x-reply": 1, "x-0800": 1, "x-monograph01": 1, "x-monograph02": 1, "tv-sig": 1, "tv-status": 1, "tv-profile": 1, "tv-idea": 1, "tv-hub": 1, "caliper": 1, "start": 1, "playbook-audit": 1, "playbook-cta": 1, "playbook-principal": 1, "stripe-retry": 1, "tick": 1, "briefing-2c": 1, "site": 1, "yt-bio": 1, "yt-video": 1, "yt-short": 1, "ig-bio": 1, "ig-reel": 1, "substack": 1, "substack-note": 1, "ss-note": 1, "sunday-read": 1, "sub-sun-20270103": 1, "sub-monograph02": 1, "email-onboard": 1, "email-d5": 1, "email-d7": 1, "email-ps": 1, "vr-day0": 1, "vr-day2": 1, "vr-day4": 1, "vr-day7": 1, "vr-day7-ps": 1, "tv-furnace": 1 };
  function normTag(r) {
    if (typeof r !== "string") return "";
    return r.trim().replace(/^[`'".,;:!?()[\]{}<>/\\]+|[`'".,;:!?()[\]{}<>/\\]+$/g, "");
  }
  function campaign(r) {
    var k = normTag(r);
    return k && Object.prototype.hasOwnProperty.call(CAMPAIGNS, k) ? k : "";
  }
  function pick(landing, own) { return landing === DEFAULT_TAG && own && own !== DEFAULT_TAG && campaign(own) ? campaign(own) : landing; }
  function extractQuery(raw) {
    if (typeof raw !== "string" || !raw) return "";
    var qi = raw.indexOf("?");
    if (qi >= 0) return raw.slice(qi + 1);
    if (raw.charAt(0) === "#") return "";
    return raw;
  }
  function tagFrom(search) {
    var q, qs = extractQuery(search);
    if (!qs) return DEFAULT_TAG;
    try { q = new URLSearchParams(qs); }
    catch (e) { return DEFAULT_TAG; }
    return campaign(q.get("ref") || q.get("utm_source")) || DEFAULT_TAG;
  }
  /* 19 Dec 2026, his word: 30-day sticky first-touch attribution in localStorage + sessionStorage so internal navigation
     across /, /playbook.html, /method.html, /tools.html and /start.html never overwrites an external acquisition tag
     with site, start or caliper, updating stored attribution only when a new valid external ?ref= arrives. */
  var REF_KEY = "tsv_ref";
  var REF_TTL_MS = 30 * 24 * 60 * 60 * 1000;
  var INTERNAL_TAGS = { "site": 1, "start": 1, "caliper": 1, "playbook-audit": 1, "playbook-cta": 1, "playbook-principal": 1, "stripe-retry": 1, "tick": 1, "briefing-2c": 1, "test-grok": 1 };
  function isExternalTag(t) { return Boolean(campaign(t) && !Object.prototype.hasOwnProperty.call(INTERNAL_TAGS, t)); }
  function readStoredTag(nowMs, ls, ss) {
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    try {
      var lStore = ls || (typeof localStorage !== "undefined" ? localStorage : null);
      if (lStore) {
        var raw = lStore.getItem(REF_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed.tag === "string" && isExternalTag(parsed.tag)) {
            if (typeof parsed.exp === "number" && parsed.exp > now) {
              try {
                var sSync = ss || (typeof sessionStorage !== "undefined" ? sessionStorage : null);
                if (sSync) sSync.setItem(REF_KEY, parsed.tag);
              } catch (eSync) {}
              return parsed.tag;
            }
            lStore.removeItem(REF_KEY);
            try {
              var sExp = ss || (typeof sessionStorage !== "undefined" ? sessionStorage : null);
              if (sExp) sExp.removeItem(REF_KEY);
            } catch (eExp) {}
            return "";
          }
        }
      }
    } catch (e) {}
    try {
      var sStore = ss || (typeof sessionStorage !== "undefined" ? sessionStorage : null);
      if (sStore) {
        var sv = sStore.getItem(REF_KEY);
        if (sv && isExternalTag(sv)) return sv;
      }
    } catch (e2) {}
    return "";
  }
  function saveStoredTag(t, nowMs, ls, ss) {
    if (!isExternalTag(t)) return;
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    try {
      var sStore = ss || (typeof sessionStorage !== "undefined" ? sessionStorage : null);
      if (sStore) sStore.setItem(REF_KEY, t);
    } catch (e) {}
    try {
      var lStore = ls || (typeof localStorage !== "undefined" ? localStorage : null);
      if (lStore) lStore.setItem(REF_KEY, JSON.stringify({ tag: t, ts: now, exp: now + REF_TTL_MS }));
    } catch (e2) {}
  }
  function resolveTag(search, nowMs, ls, ss) {
    var incoming = tagFrom(search);
    if (incoming === "test-grok") return incoming;
    if (isExternalTag(incoming)) {
      saveStoredTag(incoming, nowMs, ls, ss);
      return incoming;
    }
    var kept = readStoredTag(nowMs, ls, ss);
    if (kept) return kept;
    return incoming;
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
      if (/^https:\/\/tally\.so\/r\//.test(href)) {
        var tu = new URL(href);
        tu.searchParams.set("ref", tag);
        tu.searchParams.set("utm_source", tag);
        tu.searchParams.set("utm_medium", "site");
        return tu.toString();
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
     and checked before it travels. 19 Dec 2026: checkout requires a validated username in client_reference_id so
     Stripe never needs to ask for the username a second time. */
  var SET = "https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04";   /* the Desk Suite checkout, as house_parts SET_CHECKOUT */
  var ANNUAL = "";                                             /* D-049 Founding Annual €990/yr checkout, populated when live */
  var SEP = "__tv__";
  var PENDING_MOBILE = "PENDING_MOBILE";
  function cleanUser(s) { return String(s == null ? "" : s).replace(/\s+/g, "").replace(/^@+/, ""); }
  function validUser(u) { return /^[A-Za-z0-9_-]{1,60}$/.test(u); }
  /* 4 Dec 2026, P0-1 of his storefront brief: the username is checked in this order before it travels.
     1 trimmed, a leading @ and a pasted profile address (tradingview.com/u/NAME/) taken off; 2 empty, 3 an @ or a dot,
     4 a space, 5 anything but letters, numbers, _ and -: each stops it with its own message; 6 over 32 characters,
     7 digits only and 8 a name holding tradingview, admin or moderator pass only once the reader ticks that they checked
     their profile. Rule 6 is a soft gate, not a stop: TradingView publishes no length cap that could be checked, so a
     real long name is never turned away. Over 60 characters stops it, well past any name seen. TradingView's own rules: English letters, numbers, underscores and hyphens, and no new name with
     admin, moderator or tradingview in it (its help page on changing a username, read 4 Dec 2026). No network check here:
     nothing can stop a real buyer with a valid TradingView username. */
  var MSG = {
    empty: "Enter your TradingView username.",
    email: "That looks like an email address. We need your TradingView username, the name in your profile address.",
    space: "Usernames have no spaces. Your display name can, your username cannot.",
    chars: "Use only letters, numbers, underscores and hyphens, as TradingView does.",
    dot: "Usernames have no dots. Yours is the name in your profile address, tradingview.com/u/yourname/.",
    long: "That is longer than a TradingView username.",
    link: "That is a link, not a username. Paste your profile address, tradingview.com/u/yourname/, or type the name after /u/.",
    digits: "That looks like a numeric ID, not a TradingView username. Enter the handle from tradingview.com/u/yourname/."
  };
  /* 5 Dec 2026, his trader research audit (check the username input on the trial flow). Three gaps closed: invisible
     characters a paste can carry (zero-width spaces, word joiners, byte-order marks) are taken off; a profile address
     with more after the name (tradingview.com/u/NAME/ideas/) gives the name, the first part after /u/; and any other
     link (a chart, a script, any address) is stopped with its own message instead of "no dots". */
  function normUser(raw) {
    var t = String(raw == null ? "" : raw).replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").trim().replace(/^@+/, "");
    var m = /^(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?tradingview\.com\/u\/([^?#]*)/i.exec(t);
    if (m) t = m[1].replace(/^\/+/, "").split("/")[0];
    return t.replace(/\/+$/, "");
  }
  function isLink(n) { return /^(?:https?:)?\/\//i.test(n) || /^www\./i.test(n) || /(?:^|\.)tradingview\.com(?:\/|$)/i.test(n) || /\.[a-z]{2,}\//i.test(n); }
  function checkUser(raw) {
    var n = normUser(raw);
    if (!n) return { name: n, block: MSG.empty };
    if (isLink(n)) return { name: n, block: MSG.link };
    if (/@/.test(n)) return { name: n, block: MSG.email };
    if (/\./.test(n)) return { name: n, block: MSG.dot };
    if (/\s/.test(n)) return { name: n, block: MSG.space };
    if (!/^[A-Za-z0-9_-]+$/.test(n)) return { name: n, block: MSG.chars };
    if (n.length > 60) return { name: n, block: MSG.long };
    if (n.length > 32) return { name: n, soft: "That is a long username. Open tradingview.com/u/" + n + "/ and check it is your profile." };
    if (/^\d+$/.test(n)) return { name: n, block: MSG.digits };
    if (/tradingview|admin|moderator/i.test(n)) return { name: n, soft: "TradingView does not allow new usernames with that word in them. Open tradingview.com/u/" + n + "/ and check it is your profile." };
    return { name: n };
  }
  function cleanEmail(raw) {
    return String(raw == null ? "" : raw).replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").trim().toLowerCase();
  }
  function validEmail(raw) {
    var em = cleanEmail(raw);
    return em.length >= 5 && em.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em);
  }
  function withUser(href, user, email) {
    var u = cleanUser(user);
    if (!validUser(u)) return null;
    try {
      var url = new URL(href);
      if (!/^https:\/\/buy\.stripe\.com\//.test(url.href)) return null;
      var tag = campaign(url.searchParams.get("client_reference_id") || "") || DEFAULT_TAG;
      var utmS = url.searchParams.get("utm_source") || tag;
      var utmM = url.searchParams.get("utm_medium") || "site";
      var extras = [];
      url.searchParams.forEach(function (v, k) {
        if (k !== "prefilled_email" && k !== "client_reference_id" && k !== "utm_source" && k !== "utm_medium") {
          extras.push([k, v]);
        }
      });
      url.search = "";
      if (email != null && validEmail(email)) {
        url.searchParams.set("prefilled_email", cleanEmail(email));
      }
      url.searchParams.set("client_reference_id", tag + SEP + u);
      url.searchParams.set("utm_source", utmS);
      url.searchParams.set("utm_medium", utmM);
      for (var ei = 0; ei < extras.length; ei++) url.searchParams.append(extras[ei][0], extras[ei][1]);
      return url.toString();
    } catch (e) { return null; }
  }
  /* 23 Dec 2026: clean GoatCounter referrer resolver so normalized ?ref= / ?utm_source= tags and unexpired 30-day
     sticky external tags reach GoatCounter toprefs cleanly without stripping location.search or overriding external
     organic referrers. */
  function isInternalReferrer(ref) {
    if (!ref || typeof ref !== "string") return true;
    return /^https?:\/\/(?:www\.)?thesimplifier7\.com(?:\/|$|\?|#)/i.test(ref.trim());
  }
  function gcReferrer(search, docRef, nowMs, ls, ss) {
    var incoming = tagFrom(search || "");
    if (incoming && incoming !== DEFAULT_TAG) return incoming;
    if (docRef && !isInternalReferrer(docRef)) return docRef;
    var kept = readStoredTag(nowMs, ls, ss);
    if (kept) return kept;
    return docRef || "";
  }
  function mobileSkipUrl(href, pageHref, tag) {
    var base = rewrite(href || SET, pageHref, tag) || SET;
    return withUser(base, PENDING_MOBILE);
  }
  /* 25 Dec 2026: zero-cookie, zero-PII GoatCounter conversion event beacons encoding sticky first-touch ref
     (sanitized to [a-z0-9_-]{1,24}, defaulting to "direct" when untagged or "site"). */
  function sanitizeRef(r) {
    var k = normTag(r).toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24);
    if (!k || k === DEFAULT_TAG) return "direct";
    return k;
  }
  function beaconPath(evName, refVal) {
    var ev = String(evName || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
    return "ev/" + (ev || "event") + "/" + sanitizeRef(refVal);
  }
  function fireEvent(evName, title, refOverride) {
    var refTag = refOverride;
    if (refTag == null && typeof window !== "undefined") {
      try { refTag = resolveTag(window.location.search || ""); } catch (e0) { refTag = DEFAULT_TAG; }
    }
    var p = beaconPath(evName, refTag);
    try {
      if (typeof window !== "undefined" && window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: p, title: title || evName, event: true });
      }
    } catch (e1) {}
    return p;
  }
  function isSet(href) { return typeof href === "string" && href.indexOf(SET) === 0; }
  function isAnnual(href) { return Boolean(ANNUAL) && typeof href === "string" && href.indexOf(ANNUAL) === 0; }
  function isStripeBuy(href) { return typeof href === "string" && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+/.test(href); }
  var api = { campaign: campaign, pick: pick, tagFrom: tagFrom, resolveTag: resolveTag, readStoredTag: readStoredTag, saveStoredTag: saveStoredTag, isExternalTag: isExternalTag, gcReferrer: gcReferrer, isInternalReferrer: isInternalReferrer, sanitizeRef: sanitizeRef, beaconPath: beaconPath, fireEvent: fireEvent, REF_KEY: REF_KEY, REF_TTL_MS: REF_TTL_MS, rewrite: rewrite, sourceRef: sourceRef, cleanUser: cleanUser, validUser: validUser, cleanEmail: cleanEmail, validEmail: validEmail, normUser: normUser, checkUser: checkUser, MSG: MSG, withUser: withUser, mobileSkipUrl: mobileSkipUrl, PENDING_MOBILE: PENDING_MOBILE, isSet: isSet, isAnnual: isAnnual, isStripeBuy: isStripeBuy, SET: SET, ANNUAL: ANNUAL, SEP: SEP, CAMPAIGNS: CAMPAIGNS, DEFAULT_TAG: DEFAULT_TAG };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;
  var initSearch = window.location.search || (window.location.hash && window.location.hash.indexOf("?") >= 0 ? window.location.hash.slice(window.location.hash.indexOf("?")) : "");
  var tag = resolveTag(initSearch);
  function stamp(a) {
    var rawHref = a.getAttribute("href") || "";
    if (a.hasAttribute("data-mobile-skip") && isStripeBuy(rawHref)) {
      var baseLink = isSet(rawHref) ? SET : rawHref.split("?")[0];
      var skipNext = mobileSkipUrl(baseLink, window.location.href, pick(tag, a.getAttribute("data-ref")));
      if (skipNext) a.href = skipNext;
      return;
    }
    var next = rewrite(rawHref, window.location.href, pick(tag, a.getAttribute("data-ref")));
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
  /* 6 Dec 2026, his ruling: the trial's dates are read on the visitor's own clock, so a reader in New York at 20:00 sees
     today's date, not Madrid's tomorrow. Midday stops a daylight-saving change from moving a date. They read Madrid's:
     var d = new Date(ymd(new Date()) + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); ... timeZone: "UTC". */
  function dayOut(n) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }
  /* 31 Dec 2026 (D-104): the Founding 15 rate on Day 8 while house_parts.js FOUNDING.open is true (verify_record
     checks the two agree), and Option A for the reminder: Stripe's own trial email, which he turns on in his dashboard. */
  var FOUNDING_OPEN = true;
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
      "@media (max-width:760px){.tb{top:auto;max-height:92vh;width:100%;border-radius:20px 20px 0 0;background:#0F2039!important;padding:24px 20px calc(20px + env(safe-area-inset-bottom,0px))}html body .tb h2{font-size:30px!important}}",
      ".tb .tb-cf{margin:4px 0 18px}",
      ".tb .tb-cf-h{margin:0 0 6px;color:#B8C3D4}",
      ".tb .tb-cf-u{margin:0;font:500 17px/1.4 'IBM Plex Mono',ui-monospace,monospace;color:#F3EDE2;word-break:break-all}",
      ".tb .tb-cf-row{display:flex;gap:18px;margin:10px 0 14px}",
      ".tb .tb-cf-open,.tb .tb-cf-change{min-height:44px;display:inline-flex;align-items:center;padding:0;border:0;background:none;font:inherit;font-size:15px;color:#F3EDE2;text-decoration:underline;text-decoration-color:rgba(243,237,226,.35);text-underline-offset:4px;cursor:pointer}",
      ".tb .tb-soft{margin:0 0 10px;font-size:14px;line-height:1.5;color:#F7D88E}",
      ".tb .tb-tick{display:flex;gap:10px;align-items:flex-start;margin:0 0 16px;font-size:15px;color:#F3EDE2;cursor:pointer}",
      "html body .tb .tb-tick input{flex:none;width:20px!important;height:20px!important;min-width:0!important;min-height:0!important;margin:2px 0 0!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;-webkit-appearance:checkbox!important;appearance:auto!important;accent-color:#E8B84F}",
      ".tb .tb-go[disabled]{opacity:.4;cursor:not-allowed}",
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
    ol.appendChild(step("tb-now", "Today", dayOut(0), "<b>\u20AC0</b> charged. Stripe checks your card and emails you your trial end date."));
    ol.appendChild(step("", "Within 60 seconds", "", "The Desk Suite activates automatically on your username."));
    ol.appendChild(step("", "Until", dayOut(6), "Cancel any time from the billing link at the foot of every page, or with one message to me on X, and pay nothing."));
    ol.appendChild(step("", "Day 8", dayOut(7), "<b>\u20AC99</b> a month, VAT included, until you cancel." + (FOUNDING_OPEN ? " Locks the EUR 99.00/mo Founding 15 rate for the first 15 Founding members (locked while active), then EUR 149.00/mo." : "") + " The full terms are in the <a href=\"terms.html\">Terms of sale</a>."));
    var go = el("button", "tb-go", "Continue, \u20AC0 today"); go.type = "submit";
    var trust = el("p", "tb-trust", "Card details go to Stripe, never to this site. Your username goes to Stripe with the order.");
    f.appendChild(lab); f.appendChild(inp); f.appendChild(help); f.appendChild(err); f.appendChild(go);
    /* The confirm card (P0-1): the reader sees the profile address the tools will go to, can open it, and confirms or
       changes it. A rare name (rule 7 or 8) needs the tick before the confirm button works. */
    var cf = el("div", "tb-cf"); cf.hidden = true; cf.setAttribute("aria-live", "polite");
    var cfh = el("p", "tb-cf-h", "We will add the tools to:");
    var cfu = el("p", "tb-cf-u"); cfu.id = "tb-cf-u";
    var soft = el("p", "tb-soft"); soft.hidden = true;
    var tick = el("label", "tb-tick"); tick.hidden = true;
    var tickIn = el("input"); tickIn.type = "checkbox"; tickIn.id = "tb-tick";
    tick.appendChild(tickIn); tick.appendChild(document.createTextNode(" I opened it. This is my TradingView profile."));
    var cfRow = el("div", "tb-cf-row");
    var openA = el("a", "tb-cf-open", "Open to check"); openA.target = "_blank"; openA.rel = "noopener";
    var change = el("button", "tb-cf-change", "Change"); change.type = "button";
    cfRow.appendChild(openA); cfRow.appendChild(change);
    var yes = el("button", "tb-go", "This is my username"); yes.type = "button";
    cf.appendChild(cfh); cf.appendChild(cfu); cf.appendChild(cfRow); cf.appendChild(soft); cf.appendChild(tick); cf.appendChild(yes);
    d.appendChild(x); d.appendChild(h); d.appendChild(sub); d.appendChild(f); d.appendChild(cf); d.appendChild(ol); d.appendChild(trust);
    document.body.appendChild(scrim); document.body.appendChild(d);
    function fail(msg) {
      err.textContent = msg;
      err.hidden = false; inp.setAttribute("aria-invalid", "true"); inp.focus();
    }
    var chosen = null;
    function showEntry() {
      chosen = null; cf.hidden = true; f.hidden = false;
      inp.focus();
    }
    function sync() { yes.disabled = !tick.hidden && !tickIn.checked; }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var c = checkUser(inp.value);
      inp.value = c.name;
      if (c.block) return fail(c.block);
      err.hidden = true; inp.removeAttribute("aria-invalid");
      chosen = c.name;
      cfu.textContent = "tradingview.com/u/" + c.name + "/";
      openA.href = "https://www.tradingview.com/u/" + encodeURIComponent(c.name) + "/";
      soft.textContent = c.soft || ""; soft.hidden = !c.soft;
      tick.hidden = !c.soft; tickIn.checked = false; sync();
      f.hidden = true; cf.hidden = false;
      yes.focus();
    });
    tickIn.addEventListener("change", sync);
    change.addEventListener("click", showEntry);
    yes.addEventListener("click", function () {
      if (!chosen || yes.disabled) return;
      var next = withUser(target, chosen);
      if (!next) { showEntry(); return fail(MSG.chars); }
      try { sessionStorage.setItem(KEY, chosen); } catch (e2) {}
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
    box = { scrim: scrim, d: d, inp: inp, err: err, f: f, cf: cf, entry: showEntry };
  }
  function open(href, from) {
    if (!box) build();
    target = href; last = from;
    box.err.hidden = true; box.inp.removeAttribute("aria-invalid"); box.cf.hidden = true; box.f.hidden = false;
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
    if (e.defaultPrevented || e.button !== 0 || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var onPlaybook = /\/playbook(?:\.html)?$/i.test(window.location.pathname || "");
    var rawH = a.getAttribute("href") || "";
    var isPlaybookStartLink = onPlaybook && (isSet(a.href) || /^\/?start\.html(?:[?#]|$)/i.test(rawH) || a.hasAttribute("data-pbs-cta"));
    if (isPlaybookStartLink && !a.hasAttribute("data-pbs-cta")) {
      fireEvent("playbook-to-start", "Playbook to start trial CTA", tag);
    }
    if (!isSet(a.href) || a.hasAttribute("data-mobile-skip")) return;
    e.preventDefault();
    /* 15 Dec 2026: all Desk Suite trial buttons route to start.html carrying the allowlisted campaign tag
       (or page-level data-ref such as caliper when untagged), unless the anchor explicitly carries data-tb-modal;
       on start.html itself, where st-u is mounted, header and phone-bar trial buttons focus the inline activation card. */
    var inlineEmail = document.getElementById("st-email");
    var inlineIn = document.getElementById("st-u");
    if (inlineEmail || inlineIn) {
      var targetEl = inlineEmail || inlineIn;
      var trialSec = document.getElementById("trial");
      if (trialSec) trialSec.scrollIntoView({ behavior: "smooth", block: "start" });
      else targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () { try { targetEl.focus({ preventScroll: true }); } catch (eF) { targetEl.focus(); } }, 240);
      return;
    }
    if (!a.hasAttribute("data-tb-modal")) {
      var eff = pick(tag, a.getAttribute("data-ref"));
      var trialHref = rewrite("./#trial", window.location.href, eff) || "./#trial";
      if (e.metaKey || e.ctrlKey) { window.open(trialHref, "_blank", "noopener"); return; }
      window.location.href = trialHref;
      return;
    }
    open(a.href, a);
  });
  /* 4 Dec 2026, P0-1: start.html opens the box on arrival, so /start is a link that can be shared. Its own button
     (data-tb-auto) is the target, stamped with the tag above first. 15 Dec 2026: when start.html mounts the inline
     activation card (data-start-inline), skip opening the slide-over dialog on top of it. */
  function auto() {
    if (document.querySelector("[data-start-inline]")) return;
    var a = document.querySelector("a[data-tb-auto]");
    if (a && isSet(a.href)) { stamp(a); open(a.href, a); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto);
  else auto();
})(typeof window !== "undefined" ? window : globalThis);
