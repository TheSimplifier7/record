#!/usr/bin/env node
"use strict";
const { tagFrom, rewrite, sourceRef, pick, CAMPAIGNS, cleanUser, validUser, withUser, isSet, SET, SEP, normUser, checkUser, MSG } = require("./refcarry.js");
const page = "https://thesimplifier7.com/method.html";
const fan = "https://buy.stripe.com/4gMbJ3gw91552dx4cm5kk00";
const method = "https://buy.stripe.com/9B628tfs5299cSb24e5kk01";
const set = "https://buy.stripe.com/fZufZjcfT155bO7gZ85kk04"; /* the set of four, 15 Nov 2026 */
const fails = [];
const check = (cond, msg) => { if (!cond) fails.push(msg); };

check(tagFrom("") === "site", "no tag defaults to site");
check(tagFrom("?ref=test-grok") === "test-grok", "test-grok is kept");
check(tagFrom("?utm_source=x-bio") === "x-bio", "the X bio tag is kept");
check(tagFrom("?ref=x-pin") === "x-pin", "the X pin tag is kept");
check(tagFrom("?ref=x-post") === "x-post" && tagFrom("?ref=x-reply") === "x-reply", "the X post and reply tags are kept (12 Nov 2026)");
check(tagFrom("?ref=tv-sig") === "tv-sig" && tagFrom("?ref=tv-status") === "tv-status", "the TradingView signature and status tags are kept (12 Nov 2026)");
check(tagFrom("?ref=x-dm") === "site", "an X tag that is not on the list falls back to site");
check(CAMPAIGNS["test-grok"] === 1, "test-grok is on the allowlist");

check(tagFrom("?ref=Bradley") === "site", "a name is not a campaign tag");
check(tagFrom("?ref=John-Smith") === "site", "a hyphenated name is not a campaign tag");
check(tagFrom("?ref=34600111222") === "site", "a phone number is not a campaign tag");
check(tagFrom("?utm_source=%2B34600111222") === "site", "a phone number with a plus is not a campaign tag");
check(tagFrom("?ref=someone@email.com") === "site", "an email is not a campaign tag");
check(tagFrom("?ref=has space") === "site", "a tag with a space is refused");
check(tagFrom("?ref=newsletter") === "site", "an unknown campaign falls back to site");

const bare = rewrite(fan, page, "site");
check(bare.includes("client_reference_id=site"), "untagged checkout is marked site");
check(bare.includes("utm_source=site"), "untagged checkout sets utm_source");
check(!bare.includes("Bradley") && !bare.includes("34600111222"), "a refused tag is not what Stripe receives");

const named = rewrite(fan, page, tagFrom("?ref=Bradley"));
check(named.includes("client_reference_id=site"), "a name becomes the site default on Stripe");
const phone = rewrite(fan, page, tagFrom("?ref=34600111222"));
check(phone.includes("client_reference_id=site") && !phone.includes("34600111222"), "a phone number becomes the site default on Stripe");

const tagged = rewrite(method, page + "?ref=test-grok", "test-grok");
check(tagged.includes("client_reference_id=test-grok"), "test-grok reaches Stripe");
check(tagged.startsWith(method), "the Method link is unchanged apart from the query");
const setTagged = rewrite(set, page + "?ref=x-0800", "x-0800");
check(setTagged && setTagged.startsWith(set + "?") && /client_reference_id=x-0800/.test(setTagged), "the set link carries the 08:00 tag to Stripe");

/* 16 Nov 2026: the email box's source_ref */
check(sourceRef("home", tagFrom("")) === "home", "an untagged sign-up on the front page is marked home");
check(sourceRef("levels", tagFrom("?ref=x-0800")) === "levels-x-0800", "an allowlisted tag follows the box's place");
check(sourceRef("home", tagFrom("?ref=Bradley")) === "home", "a name never reaches the list");
check(sourceRef("home", tagFrom("?ref=someone@email.com")) === "home", "an email never reaches the list as a tag");

const internal = rewrite("levels.html", page + "?ref=x-pin", "x-pin");
check(internal === "/levels.html?ref=x-pin", "an allowed tag is carried to the next page");
check(rewrite("levels.html", page, "Bradley") === null, "a name is not written onto a page link");
check(rewrite("levels.html#week", page, "site") === null, "the site default is not written onto ordinary links");
check(rewrite("https://billing.stripe.com/p/login/4gMbJ3gw91552dx4cm5kk00", page, "x-pin") === null, "the billing portal is not retagged");
check(rewrite("mailto:hello@thesimplifier7.com", page, "x-pin") === null, "mail links are left alone");

/* 1 Dec 2026: the trial box carries the TradingView username after the tag, and only a clean one */
check(SET === require("./house_parts.js").SET_CHECKOUT, "the trial box opens on the Desk Suite checkout and no other");
check(isSet(set) && isSet(set + "?client_reference_id=site") && !isSet(fan) && !isSet(method), "only the Desk Suite link opens the trial box");
check(cleanUser(" @GoldTrader_UK ") === "GoldTrader_UK" && cleanUser("Gold Trader") === "GoldTrader", "a leading @ and spaces are taken out");
check(validUser("GoldTrader_UK") && validUser("gold-trader-1"), "letters, digits, - and _ pass");
check(!validUser("") && !validUser("bad.name") && !validUser("me@mail.com") && !validUser("a".repeat(61)) && !validUser("Ñame"), "anything Stripe would drop is refused");
const u1 = withUser(rewrite(set, page, "site"), "GoldTrader_UK");
check(u1 && /client_reference_id=site__tv__GoldTrader_UK(&|$)/.test(u1) && u1.startsWith(set + "?"), "an untagged trial reaches Stripe as site__tv__ plus the username");
const u2 = withUser(rewrite(set, page + "?ref=x-0800", "x-0800"), "@Gold_UK");
check(u2 && /client_reference_id=x-0800__tv__Gold_UK(&|$)/.test(u2) && /utm_source=x-0800/.test(u2), "a campaign tag stays first, the username after it");
const u3 = withUser(set + "?client_reference_id=Bradley", "GoldTrader_UK");
check(u3 && /client_reference_id=site__tv__GoldTrader_UK/.test(u3) && !u3.includes("Bradley"), "a tag off the list still becomes site");
check(withUser(set, "bad.name") === null && withUser("https://example.com/", "GoldTrader_UK") === null, "a bad name or a link that is not Stripe never travels");
check(decodeURIComponent(new URL(withUser(set, "a".repeat(40))).searchParams.get("client_reference_id")).length <= 200, "the reference stays inside Stripe's 200 characters");
check(SEP === "__tv__", "the username sits after __tv__");

/* 2 Dec 2026: the Caliper page's trial button carries data-ref="caliper". */
check(tagFrom("?ref=caliper") === "caliper", "the caliper tag is on the allowlist");
check(pick("site", "caliper") === "caliper", "an untagged visit that starts the trial on the Caliper page reaches Stripe marked caliper");
check(pick("x-post", "caliper") === "x-post", "a campaign the reader arrived on is never overwritten by the page's own tag");
check(pick("site", "Bradley") === "site" && pick("site", "") === "site" && pick("site", null) === "site", "a page tag off the allowlist, or none, leaves site");
check(pick("site", "constructor") === "site" && tagFrom("?ref=toString") === "site", "names from the object's own prototype are not campaign tags");
check(rewrite(set, page, pick("site", "caliper")).includes("client_reference_id=caliper"), "the Caliper trial link carries client_reference_id=caliper");
check(sourceRef("caliper", "site") === "caliper", "the Caliper's email box says it sits on the Caliper");

/* 4 Dec 2026, P0-1 of the storefront brief: the username check, rules 1 to 8, in the brief's test matrix. A block stops
   it with its own message; a soft gate passes only once the reader ticks that they opened their profile. */
const ok = (raw, name) => { const c = checkUser(raw); return !c.block && !c.soft && c.name === name; };
const block = (raw, msg) => checkUser(raw).block === msg;
const soft = raw => { const c = checkUser(raw); return !c.block && typeof c.soft === "string" && c.soft.length > 0; };
check(block("213123", MSG.digits) && block("1212121", MSG.digits), "1. pure-numeric dummy handles (pasted IDs) are blocked with a calm inline hint");
check(ok("@TheSimplifier7", "TheSimplifier7"), "2. a leading @ is taken off");
check(ok("thesimplifier7", "thesimplifier7"), "3. a plain name passes as typed, case kept");
check(ok("https://www.tradingview.com/u/TheSimplifier7/", "TheSimplifier7"), "4. a pasted profile address gives the name");
check(ok(" es.tradingview.com/u/Gold_Bug-7/?utm=x ", "Gold_Bug-7") && ok("tradingview.com/u/Gold_UK", "Gold_UK"), "4b. a regional or bare profile address, with or without a query or slash");
check(block("john smith", MSG.space), "5. a display name with a space is stopped");
check(block("john@gmail.com", MSG.email), "6. an email address is stopped");
check(block("gold.trader", MSG.dot), "7. a dot is stopped");
check(block("", MSG.empty) && block("   ", MSG.empty) && block("@", MSG.empty), "8. empty is stopped");
check(block("Ñame", MSG.chars) && block("gold#1", MSG.chars) && block("<b>x</b>", MSG.chars), "9. other characters are stopped");
check(soft("tradingview_fan") && soft("Admin7") && soft("the_moderator"), "10. tradingview, admin and moderator need the tick");
check(soft("a".repeat(33)) && ok("a".repeat(32), "a".repeat(32)) && block("a".repeat(61), MSG.long), "11. over 32 needs the tick, over 60 is stopped");
check(soft("tradingview_fan") && checkUser("tradingview_fan").soft.includes("tradingview.com/u/tradingview_fan/"), "12. the tick message names the profile to open");
check(ok("GoldTrader7", "GoldTrader7") && ok("trader_2027", "trader_2027"), "12b. valid alphanumeric TradingView handles pass cleanly");
check(normUser("@@Gold_UK/") === "Gold_UK", "13. repeated @ and a trailing slash are taken off");
/* 5 Dec 2026: the trial flow audit. */
check(ok("Gold_UK\u200B", "Gold_UK") && ok("\uFEFF@Gold_UK", "Gold_UK") && ok("Gold\u2060_UK", "Gold_UK"), "13b. invisible characters from a paste are taken off");
check(ok("https://www.tradingview.com/u/Gold_UK/ideas/", "Gold_UK") && ok("tradingview.com/u/Gold_UK/#published-scripts", "Gold_UK"), "13c. a profile address with more after the name gives the name");
check(block("https://www.tradingview.com/chart/AbCd1234/", MSG.link) && block("tradingview.com/script/sVPjezsq-The-Ratchet/", MSG.link) && block("www.example.com/x", MSG.link) && block("https://x.com/TheSimplifier7", MSG.link), "13d. any other link is stopped with the link message");
check(block("gold.trader", MSG.dot) && block("john@gmail.com", MSG.email), "13e. a dot and an email keep their own messages");
for (const raw of ["@TheSimplifier7", "https://www.tradingview.com/u/TheSimplifier7/", "GoldTrader7", "tradingview_fan", "a".repeat(40)]) {
  const c = checkUser(raw);
  check(!c.block && withUser(set, c.name) && validUser(c.name), "14. every name that passes the check can travel to Stripe: " + raw.slice(0, 20));
}
for (const m of Object.values(MSG)) check(!/[\u2014!#]/.test(m), "15. the messages keep brand law: " + m.slice(0, 30));

/* 30 Dec 2026 (D-098): start.html is a clean ?ref=-preserving noindex redirect stub to ./#trial; index.html mounts the inline 2-field trial box directly. */
check(tagFrom("?ref=start") === "start" && pick("site", "start") === "start" && pick("x-bio", "start") === "x-bio", "the start tag is on the allowlist and never overwrites a campaign");
check(tagFrom("#trial?ref=vr-day0") === "vr-day0" && tagFrom("#trial?ref=sub-sun-20270103") === "sub-sun-20270103" && tagFrom("#trial?ref=sub-monograph02") === "sub-monograph02", "D-098 #anchor?ref= hash queries extract allowlisted campaign tags cleanly");
{
  const fs = require("fs"), st = fs.readFileSync(require("path").join(__dirname, "start.html"), "utf8");
  check(/<meta name="robots" content="noindex">/.test(st) && st.includes('"#trial"') && st.includes("window.location.replace"), "start.html redirects cleanly to ./#trial preserving ?ref=");
}

/* 30 Dec 2026 (D-098): tv.html redirects cleanly to ./#open-source defaulting untagged arrivals to tv-profile while preserving any incoming ?ref=. */
check(tagFrom("?ref=tv-profile") === "tv-profile" && pick("site", "tv-profile") === "tv-profile", "the tv-profile tag is on the allowlist");
{
  const tv = require("fs").readFileSync(require("path").join(__dirname, "tv.html"), "utf8");
  check(/tv-profile/.test(tv) && /<meta name="robots" content="noindex">/.test(tv) && tv.includes('"#open-source"') && tv.includes("window.location.replace"), "tv.html preserves tv-profile / incoming ?ref= and redirects to ./#open-source");
}

/* 15 Dec 2026: omnichannel campaign tags and start.html funnel routing across every page. */
{
  const { resolveTag, REF_KEY, REF_TTL_MS } = require("./refcarry.js");
  const makeStore = () => {
    const m = {};
    return {
      getItem: k => (Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null),
      setItem: (k, v) => { m[k] = String(v); },
      removeItem: k => { delete m[k]; }
    };
  };
  const ls = makeStore(), ss = makeStore(), t0 = 1797600000000;
  check(resolveTag("?ref=tv-sig", t0, ls, ss) === "tv-sig", "sticky first-touch stores incoming external ?ref=tv-sig");
  check(ss.getItem(REF_KEY) === "tv-sig" && Boolean(ls.getItem(REF_KEY)), "sticky first-touch writes both sessionStorage and localStorage");
  check(resolveTag("", t0 + 3600000, ls, ss) === "tv-sig", "internal navigation to untagged /playbook.html or /method.html preserves tv-sig");
  check(resolveTag("?ref=site", t0 + 5400000, ls, ss) === "tv-sig" && resolveTag("?ref=start", t0 + 5400000, ls, ss) === "tv-sig", "internal site or start query never overwrites stored external tv-sig");
  check(resolveTag("?ref=newsletter", t0 + 6000000, ls, ss) === "tv-sig", "unlisted ?ref= falls back to site and restores stored external tv-sig");
  check(pick(resolveTag("", t0 + 7200000, ls, ss), "start") === "tv-sig", "arrival on /start.html without query keeps sticky tv-sig instead of start/site");
  const ssNewTab = makeStore();
  check(resolveTag("", t0 + 5 * 86400000, ls, ssNewTab) === "tv-sig" && ssNewTab.getItem(REF_KEY) === "tv-sig", "new tab within 30 days recovers sticky tag from localStorage");
  check(resolveTag("?ref=substack", t0 + 6 * 86400000, ls, ssNewTab) === "substack" && ssNewTab.getItem(REF_KEY) === "substack", "a new valid external ?ref= in window.location.search updates stored attribution");
  check(resolveTag("", t0 + 7 * 86400000, ls, ssNewTab) === "substack", "subsequent untagged visit restores the updated external tag");
  check(resolveTag("?ref=yt-video", t0 + 7 * 86400000 + REF_TTL_MS + 1000, ls, ssNewTab) === "yt-video", "after 30-day TTL expiry a fresh external campaign tag takes over cleanly");
  const lsExp = makeStore(), ssExp = makeStore();
  resolveTag("?ref=x-post", t0, lsExp, ssExp);
  check(resolveTag("", t0 + REF_TTL_MS + 1000, lsExp, ssExp) === "site" && !lsExp.getItem(REF_KEY) && !ssExp.getItem(REF_KEY), "expired 30-day sticky tag clears cleanly back to site");
  const ls2 = makeStore(), ss2 = makeStore();
  check(resolveTag("?ref=start", t0, ls2, ss2) === "start" && !ls2.getItem(REF_KEY), "internal start/site/caliper tags never pollute sticky first-touch storage");
  check(resolveTag("?ref=test-grok", t0, ls2, ss2) === "test-grok" && !ls2.getItem(REF_KEY), "test-grok stays ephemeral and never writes sticky storage");
}
{
  const existingTags = ["test-grok", "x-bio", "x-pin", "x-post", "x-reply", "x-0800", "tv-sig", "tv-status", "tv-profile", "caliper", "start", "playbook-audit", "playbook-cta", "playbook-principal", "stripe-retry", "tick", "briefing-2c", "site"];
  const omniTags = ["yt-bio", "yt-video", "yt-short", "ig-bio", "ig-reel", "substack", "substack-note", "ss-note", "sunday-read", "sub-sun-20270103", "sub-monograph02", "tv-furnace", "tv-idea", "tv-hub", "x-monograph01", "x-monograph02", "email-onboard", "email-d5", "email-d7", "email-ps", "vr-day0", "vr-day2", "vr-day4", "vr-day7", "vr-day7-ps"];
  check(Object.keys(CAMPAIGNS).length === existingTags.length + omniTags.length, "CAMPAIGNS holds all 18 existing/internal tags and all 25 omnichannel tags");
  for (const t of existingTags) check(CAMPAIGNS[t] === 1, "existing campaign tag stays on allowlist: " + t);
  for (const t of omniTags) {
    check(CAMPAIGNS[t] === 1, "omnichannel tag is on allowlist: " + t);
    check(tagFrom("?ref=" + t) === t, "tagFrom reads ?ref=" + t);
    check(tagFrom("?utm_source=" + t) === t, "tagFrom reads ?utm_source=" + t);
    check(pick("site", t) === t, "pick promotes page tag when visit is untagged: " + t);
    check(pick(t, "caliper") === t && pick(t, "start") === t, "incoming omnichannel tag is never overwritten by caliper or start: " + t);
    check(sourceRef("tools", t) === "tools-" + t && sourceRef("home-mid", t) === "home-mid-" + t, "sourceRef carries omnichannel tag to email form: " + t);
    const toStart = rewrite("start.html", "https://thesimplifier7.com/mentorship.html?ref=" + t, t);
    check(toStart === "/start.html?ref=" + t, "internal funnel routing to start.html preserves ?ref=" + t);
    const finalStripe = withUser(rewrite(set, "https://thesimplifier7.com/start.html?ref=" + t, t), "GoldTrader_UK");
    const parsed = finalStripe ? new URL(finalStripe) : null;
    check(
      Boolean(parsed) &&
      finalStripe.startsWith(set + "?") &&
      parsed.searchParams.get("client_reference_id") === t + "__tv__GoldTrader_UK" &&
      parsed.searchParams.get("utm_source") === t &&
      parsed.searchParams.get("utm_medium") === "site",
      "Stripe checkout carries client_reference_id=" + t + "__tv__GoldTrader_UK and utm_source=" + t
    );
  }
  for (const bad of ["yt-comment", "ig-story", "tiktok", "substack-dm", "tv-chat"]) {
    check(tagFrom("?ref=" + bad) === "site" && sourceRef("tools", tagFrom("?ref=" + bad)) === "tools", "unlisted tag falls back to site: " + bad);
  }
  check(
    rewrite("start.html", "https://thesimplifier7.com/caliper.html", pick("site", "caliper")) === "/start.html?ref=caliper",
    "untagged trial click on caliper.html routes to start.html?ref=caliper"
  );
  check(
    (rewrite("start.html", "https://thesimplifier7.com/tools.html", pick("site", null)) || "start.html") === "start.html",
    "untagged trial click without data-ref routes cleanly to start.html"
  );
  const rcSrc = require("fs").readFileSync(require("path").join(__dirname, "refcarry.js"), "utf8");
  const stSrc = require("fs").readFileSync(require("path").join(__dirname, "start.html"), "utf8");
  check(
    rcSrc.includes('!a.hasAttribute("data-tb-modal")') &&
    rcSrc.includes('rewrite("./#trial", window.location.href, eff) || "./#trial"'),
    "refcarry.js routes all non-modal Desk Suite trial CTAs to ./#trial with campaign preservation"
  );
  /* 21 Dec 2026: strip stray trailing/leading punctuation (backticks, quotes, periods) on incoming ?ref= tags. */
  check(tagFrom("?ref=tv-profile`") === "tv-profile", "trailing backtick on tv-profile normalizes cleanly");
  check(tagFrom("?ref=x-post%60") === "x-post", "percent-encoded trailing backtick normalizes cleanly");
  check(tagFrom('?ref="x-reply".') === "x-reply", "quotes and trailing period around x-reply normalize cleanly");
  check(tagFrom("?ref=ss-note,") === "ss-note", "trailing comma on ss-note normalizes cleanly");
  check(tagFrom("?ref=Bradley`") === "site", "unlisted tag with trailing punctuation still falls back to site");
  {
    const lsP = {}, ssP = {};
    const mk = o => ({ getItem: k => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null), setItem: (k, v) => { o[k] = String(v); }, removeItem: k => { delete o[k]; } });
    const { resolveTag } = require("./refcarry.js");
    check(resolveTag("?ref=tv-profile`", 1797900000000, mk(lsP), mk(ssP)) === "tv-profile", "resolveTag persists cleaned tv-profile into sticky 30-day storage");
    check(ssP.tsv_ref === "tv-profile", "sticky sessionStorage stores clean tv-profile without backtick");
  }
  /* 22 Dec 2026: playbook-audit promotes on untagged /playbook.html audit completions without overwriting external ?ref= tags. */
  check(tagFrom("?ref=playbook-audit") === "playbook-audit" && pick("site", "playbook-audit") === "playbook-audit", "playbook-audit promotes when visitor is untagged");
  check(pick("tv-sig", "playbook-audit") === "tv-sig" && pick("x-reply", "playbook-audit") === "x-reply", "playbook-audit never overwrites external tv-sig or x-reply attribution");
  check(rewrite("start.html", "https://thesimplifier7.com/playbook.html", pick("site", "playbook-audit")) === "/start.html?ref=playbook-audit", "untagged playbook audit CTA routes to start.html?ref=playbook-audit");
  {
    const { resolveTag, REF_KEY } = require("./refcarry.js");
    const lsA = {}, ssA = {};
    const mkA = o => ({ getItem: k => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null), setItem: (k, v) => { o[k] = String(v); }, removeItem: k => { delete o[k]; } });
    check(resolveTag("?ref=playbook-audit", 1797900000000, mkA(lsA), mkA(ssA)) === "playbook-audit" && !lsA[REF_KEY], "internal playbook-audit tag never pollutes sticky external localStorage");
  }
  check(
    !rcSrc.includes("Continue and type it") && !stSrc.includes("Continue and type it"),
    "start.html and refcarry.js hard-gate TradingView username entry before opening Stripe Checkout"
  );
  /* 23 Dec 2026: GoatCounter referrer hook forwards normalized ?ref= and unexpired 30-day sticky external tags cleanly. */
  {
    const { gcReferrer, resolveTag } = require("./refcarry.js");
    const lsG = {}, ssG = {};
    const mkG = o => ({ getItem: k => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null), setItem: (k, v) => { o[k] = String(v); }, removeItem: k => { delete o[k]; } });
    const tG = 1798000000000;
    check(gcReferrer("?ref=x-reply", "", tG, mkG(lsG), mkG(ssG)) === "x-reply", "gcReferrer forwards explicit allowlisted ?ref=x-reply");
    check(gcReferrer("?ref=x-post`", "", tG, mkG(lsG), mkG(ssG)) === "x-post", "gcReferrer strips stray backtick punctuation on ?ref=x-post");
    check(gcReferrer("", "https://t.co/abc123", tG, mkG(lsG), mkG(ssG)) === "https://t.co/abc123", "gcReferrer preserves organic external document.referrer when URL has no ?ref=");
    resolveTag("?ref=tv-sig", tG, mkG(lsG), mkG(ssG));
    check(gcReferrer("", "", tG + 3600000, mkG(lsG), mkG(ssG)) === "tv-sig", "gcReferrer forwards 30-day sticky external tag on direct return visit");
    check(gcReferrer("", "https://thesimplifier7.com/playbook.html", tG + 3600000, mkG(lsG), mkG(ssG)) === "tv-sig", "gcReferrer forwards 30-day sticky external tag across internal navigation");
    check(gcReferrer("", "", tG + 3600000, mkG({}), mkG({})) === "", "gcReferrer stays empty for truly direct untagged visitor");
  }
  /* 23 Dec 2026: Tally mentorship application links carry sticky ?ref= attribution, and /tick.html promotes internal tick tag cleanly. */
  check(
    rewrite("https://tally.so/r/EkVxJA", "https://thesimplifier7.com/mentorship.html?ref=tv-sig", "tv-sig") === "https://tally.so/r/EkVxJA?ref=tv-sig&utm_source=tv-sig&utm_medium=site",
    "Tally mentorship intake URL carries sticky ?ref= and utm_source"
  );
  check(tagFrom("?ref=tick") === "tick" && pick("site", "tick") === "tick" && pick("x-reply", "tick") === "x-reply", "internal tick tag promotes when untagged and never overwrites external attribution");
  check(sourceRef("playbook", "tv-sig") === "playbook-tv-sig" && sourceRef("playbook", "site") === "playbook", "playbook off-desk kit email form carries sticky ref in source_ref");
  /* 23 Dec 2026: /start.html mobile Apple Pay fast-lane passes <tag>__tv__PENDING_MOBILE cleanly and fires funnel micro-events. */
  {
    const { mobileSkipUrl, PENDING_MOBILE } = require("./refcarry.js");
    check(
      mobileSkipUrl(SET, "https://thesimplifier7.com/start.html?ref=x-reply", "x-reply") === SET + "?client_reference_id=x-reply__tv__" + PENDING_MOBILE + "&utm_source=x-reply&utm_medium=site",
      "mobileSkipUrl routes x-reply to Stripe with client_reference_id=x-reply__tv__PENDING_MOBILE"
    );
    check(
      mobileSkipUrl(SET, "https://thesimplifier7.com/start.html", "start") === SET + "?client_reference_id=start__tv__" + PENDING_MOBILE + "&utm_source=start&utm_medium=site",
      "mobileSkipUrl routes untagged start visits with client_reference_id=start__tv__PENDING_MOBILE"
    );
  }
  /* 25 Dec 2026 / 30 Dec 2026 (D-098): zero-cookie GoatCounter conversion beacons + /welcome.html checks on 1-page storefront. */
  {
    const { sanitizeRef, beaconPath } = require("./refcarry.js");
    const fs = require("fs"), path = require("path");
    check(sanitizeRef("x-reply") === "x-reply", "sanitizeRef keeps clean allowlisted tag");
    check(sanitizeRef("site") === "direct" && sanitizeRef("") === "direct" && sanitizeRef(null) === "direct", "sanitizeRef defaults untagged/site to direct");
    check(sanitizeRef("TV-Sig`!") === "tv-sig", "sanitizeRef lowercases and strips unsafe characters");
    check(sanitizeRef("a".repeat(40)).length === 24, "sanitizeRef clamps to 24 characters");
    check(beaconPath("playbook-sim-complete", "x-reply") === "ev/playbook-sim-complete/x-reply", "beaconPath formats ev/playbook-sim-complete/<ref>");
    check(beaconPath("playbook-to-start", "site") === "ev/playbook-to-start/direct", "beaconPath maps site to direct");
    check(beaconPath("stripe-trial-click", "tv-sig") === "ev/stripe-trial-click/tv-sig", "beaconPath formats ev/stripe-trial-click/<ref>");
    check(beaconPath("mentorship-apply-click", "x-bio") === "ev/mentorship-apply-click/x-bio", "beaconPath formats ev/mentorship-apply-click/<ref>");
    const wlSrc = fs.readFileSync(path.join(__dirname, "welcome.html"), "utf8");
    const homeSrc = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
    check(
      wlSrc.includes("First 5 Minutes Desk Activation Checklist") &&
      wlSrc.includes("The 4-Line Map Key (Read 1 to 4 Before You Click)") &&
      wlSrc.includes("assets/walkthrough-sovereign-v1.mp4") &&
      wlSrc.includes("F35NzqEV-The-Sovereign-TheSimplifier7") &&
      wlSrc.includes("mlmldiu3-The-Gate-TheSimplifier7") &&
      wlSrc.includes("KuPS5Ajp-The-Hinge-TheSimplifier7") &&
      wlSrc.includes("sVPjezsq-The-Ratchet-TheSimplifier7") &&
      wlSrc.includes("Ratchet Signal State") &&
      wlSrc.includes('href="dojo.html"') &&
      !wlSrc.includes("First 25 Founding") &&
      !wlSrc.includes("56-setup Execution Dojo"),
      "welcome.html mounts the v2027.2 First 5 Minutes Desk Activation Checklist with zero stale pre-v2027.2 copy"
    );
    check(
      homeSrc.includes("playbook-sim-complete") &&
      homeSrc.includes("stripe-trial-click") &&
      homeSrc.includes("mentorship-apply-click"),
      "zero-cookie GoatCounter conversion beacons are wired on the 1-page storefront (drills, trial submit, mentorship apply)"
    );
  }
  /* 26 Dec 2026 (D-049): Founding Annual €990/yr Stripe Payment Link sticky attribution & username carry. */
  {
    const { isStripeBuy, mobileSkipUrl, PENDING_MOBILE, beaconPath } = require("./refcarry.js");
    const sampleAnn = "https://buy.stripe.com/testAnnualFounding990";
    check(isStripeBuy(SET) && isStripeBuy(sampleAnn) && !isStripeBuy("https://thesimplifier7.com/start.html"), "isStripeBuy validates both monthly and Founding Annual Stripe links");
    const annRewritten = rewrite(sampleAnn, "https://thesimplifier7.com/start.html?ref=x-reply", "x-reply");
    check(
      withUser(annRewritten, "GoldDesk_EU") === sampleAnn + "?client_reference_id=x-reply__tv__GoldDesk_EU&utm_source=x-reply&utm_medium=site",
      "Founding Annual Stripe URL carries sticky ?ref= and TradingView username"
    );
    check(
      mobileSkipUrl(sampleAnn, "https://thesimplifier7.com/start.html?ref=tv-sig", "tv-sig") === sampleAnn + "?client_reference_id=tv-sig__tv__" + PENDING_MOBILE + "&utm_source=tv-sig&utm_medium=site",
      "Founding Annual mobile skip routes cleanly with PENDING_MOBILE sentinel"
    );
    check(beaconPath("stripe-annual-click", "x-post") === "ev/stripe-annual-click/x-post", "stripe-annual-click beacon formats cleanly");
  }
  /* 30 Dec 2026 (D-098 / D-099): /briefing.html redirects cleanly to /#mentorship preserving ?ref=, while internal briefing-2c tag stays clean. */
  {
    const { resolveTag, REF_KEY } = require("./refcarry.js");
    const fs = require("fs"), path = require("path");
    const lsB = {}, ssB = {};
    const mkB = o => ({ getItem: k => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null), setItem: (k, v) => { o[k] = String(v); }, removeItem: k => { delete o[k]; } });
    check(resolveTag("?ref=briefing-2c", 1798500000000, mkB(lsB), mkB(ssB)) === "briefing-2c" && !lsB[REF_KEY], "internal briefing-2c tag never pollutes sticky external localStorage");
    check(pick("site", "briefing-2c") === "briefing-2c" && pick("email-ps", "briefing-2c") === "email-ps", "briefing-2c promotes untagged visitors without overwriting external email-ps attribution");
    const brSrc = fs.readFileSync(path.join(__dirname, "briefing.html"), "utf8");
    const lbSrc = fs.readFileSync(path.join(__dirname, "lab.html"), "utf8");
    check(
      brSrc.includes('"#mentorship"') && brSrc.includes("tsv_ref") && /<meta name="robots" content="noindex">/.test(brSrc) &&
      lbSrc.includes('"#how-it-works"') && lbSrc.includes("tsv_ref") && /<meta name="robots" content="noindex">/.test(lbSrc),
      "briefing.html and lab.html carry D-099 noindex ?ref=-preserving redirect stubs to #mentorship and #how-it-works"
    );
  }
  /* 29 Dec 2026 (D-089 Hopkins C-001): prefilled_email handoff, /tv.html parameter manual bridges, /start.html 2-field capture & zero-due disclosure, and /playbook.html two-path footer. */
  {
    const { validEmail, cleanEmail, resolveTag, REF_KEY } = require("./refcarry.js");
    const fs = require("fs"), path = require("path");
    check(validEmail("Trader@Desk.com") && cleanEmail("  Trader@Desk.com ") === "trader@desk.com", "validEmail and cleanEmail normalize clean addresses");
    check(!validEmail("") && !validEmail("not-an-email") && !validEmail("a@b") && !validEmail("a b@c.com"), "validEmail rejects malformed email addresses");
    const withEm = withUser(rewrite(set, "https://thesimplifier7.com/start.html?ref=tv-hub", "tv-hub"), "GoldDesk_7", "Trader@Desk.com");
    const parsedEm = withEm ? new URL(withEm) : null;
    check(
      Boolean(parsedEm) &&
      parsedEm.searchParams.get("client_reference_id") === "tv-hub__tv__GoldDesk_7" &&
      parsedEm.searchParams.get("prefilled_email") === "trader@desk.com" &&
      parsedEm.searchParams.get("utm_source") === "tv-hub",
      "withUser appends prefilled_email alongside client_reference_id for zero double-typing in Stripe Checkout"
    );
    const lsC = {}, ssC = {};
    const mkC = o => ({ getItem: k => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null), setItem: (k, v) => { o[k] = String(v); }, removeItem: k => { delete o[k]; } });
    check(resolveTag("?ref=playbook-cta", 1798570000000, mkC(lsC), mkC(ssC)) === "playbook-cta" && !lsC[REF_KEY], "internal playbook-cta tag never pollutes sticky external localStorage");
    check(resolveTag("?ref=playbook-principal", 1798570000000, mkC(lsC), mkC(ssC)) === "playbook-principal" && !lsC[REF_KEY], "internal playbook-principal tag never pollutes sticky external localStorage");
    check(resolveTag("?ref=stripe-retry", 1798570000000, mkC(lsC), mkC(ssC)) === "stripe-retry" && !lsC[REF_KEY], "internal stripe-retry tag never pollutes sticky external localStorage");
    check(resolveTag("?ref=tv-hub", 1798570000000, mkC(lsC), mkC(ssC)) === "tv-hub" && Boolean(lsC[REF_KEY]), "external tv-hub tag persists in sticky 30-day localStorage");
    check(tagFrom("?ref=tv-sig") === "tv-sig" && tagFrom("?ref=tv-profile") === "tv-profile" && tagFrom("?ref=playbook-cta") === "playbook-cta" && tagFrom("?ref=playbook-principal") === "playbook-principal", "all 5 D-089 campaign tags resolve cleanly");
    const homeSrc2 = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
    const smSrc = fs.readFileSync(path.join(__dirname, "sitemap.xml"), "utf8");
    check(
      homeSrc2.includes('id="st-email"') &&
      homeSrc2.includes('id="st-u"') &&
      homeSrc2.includes('id="st-disc-d8"') &&
      homeSrc2.indexOf('class="op-tc-summary"') > 0 && homeSrc2.indexOf('class="op-tc-summary"') < homeSrc2.indexOf('id="st-form"') &&
      homeSrc2.indexOf('id="testimonials"') > 0 && homeSrc2.indexOf('id="testimonials"') < homeSrc2.indexOf('id="trial"') &&
      homeSrc2.includes('id="op-drill-bridge"') &&
      homeSrc2.includes('id="sunday-note"') &&
      homeSrc2.includes('terrace_2026-12-30-620.webp') &&
      homeSrc2.includes('assets/walkthrough-sovereign-v1.mp4') &&
      homeSrc2.includes('assets/walkthrough-sovereign-v1-poster.webp') &&
      homeSrc2.includes('controls playsinline preload="metadata"') &&
      !/<video[^>]*\bautoplay\b/i.test(homeSrc2) &&
      !homeSrc2.includes('id="op-video-notes"') &&
      !homeSrc2.includes('data-partner="home"') &&
      homeSrc2.includes("EUR 0.00") &&
      homeSrc2.includes("EUR 99.00/mo VAT included") &&
      homeSrc2.includes("Founding 15 rate:") &&
      homeSrc2.includes("EUR 149.00/mo") &&
      !homeSrc2.includes("Founding 50") &&
      !homeSrc2.includes("1 Feb 2027") &&
      homeSrc2.includes("Cancel in 2 clicks inside Stripe Billing Portal before Day 8") &&
      homeSrc2.includes("setTimeout(go,400)") &&
      homeSrc2.includes("LNuzrrDp-The-Crucible-TheSimplifier7") &&
      homeSrc2.includes("K4788dnV-The-Furnace") &&
      homeSrc2.includes("2MWmSDgx-The-Assay") &&
      homeSrc2.includes("https://tally.so/r/EkVxJA") &&
      homeSrc2.includes("hello@thesimplifier7.com"),
      "index.html mounts the D-101 polished 1-page storefront with terrace portrait, testimonials above #trial, clean 1-line trial summary, post-drill bridge, zero mid-page partner box, free open-source links, and mentorship CTA"
    );
    for (const [stub, anc] of [["start.html", "trial"], ["playbook.html", "how-it-works"], ["tv.html", "open-source"], ["tools.html", "open-source"], ["mentorship.html", "mentorship"], ["briefing.html", "mentorship"], ["lab.html", "how-it-works"]]) {
      const sh = fs.readFileSync(path.join(__dirname, stub), "utf8");
      check(sh.includes(`"#${anc}"`) && sh.includes("tsv_ref") && /<meta name="robots" content="noindex">/.test(sh), `${stub} preserves ?ref= into storage and redirects cleanly to ./#${anc}`);
    }
    check(
      tagFrom("#how-it-works?ref=vr-day2") === "vr-day2" &&
      tagFrom("#trial?ref=vr-day4") === "vr-day4" &&
      tagFrom("#trial?ref=vr-day7") === "vr-day7" &&
      tagFrom("#mentorship?ref=vr-day7-ps") === "vr-day7-ps",
      "D-099 Velvet Rope Emails 2-4 #anchor?ref= tags resolve cleanly"
    );
    check(smSrc.includes("https://thesimplifier7.com/"), "sitemap.xml keeps root indexable");
  }
}

if (fails.length) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log("refcarry: only allowlisted campaign tags reach Stripe, and only a clean TradingView username after them.");
