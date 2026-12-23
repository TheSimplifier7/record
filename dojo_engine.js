/* dojo_engine.js · 24 Dec 2026 (D-034 amending D-033: 3-Tier 106-Setup Progressive Execution Dojo)
   Client-side WebCrypto PBKDF2-HMAC-SHA256 (210,000 iter) + AES-256-GCM keyring & on-demand plate decryptor.
   Zero plaintext emails/names in git.
   Tier 1 (trial): Phase 1 (8 setups) + locked Phases 2-6 (Full Desk) & 7-10 (1:1 Mentorship).
   Tier 2 (full): Phases 1-6 (56 setups) + locked Phases 7-10 (1:1 Mentorship Vault).
   Tier 3 (mentee): All 10 Phases (106 setups = 56 Core + 50 Senior Desk Discrimination Gauntlet) + Trap/Home-Run telemetry. */
(function () {
  "use strict";

  var UID_DOMAIN = "ts7-dojo-v1:";
  var KEYRING_URL = "assets/dojo/keyring.json";

  var MENTEE_PHASE_STUBS = [
    { phase: 7, shortTitle: "P7 · Fix Traps", title: "Phase 7: Session Fix & Open Fakeouts", rankTitle: "Rank 7 · Fix & Open Discriminator", tier: "mentee", count: 12, passMin: 9, zeroChopReq: false, passMinNetR: null, standDownEnabled: true, assets: "Gold 6m, Silver 15m, Nasdaq 15m" },
    { phase: 8, shortTitle: "P8 · Fan Traps", title: "Phase 8: Counter-Fan Lures & Exhaustion", rankTitle: "Rank 8 · Cycle & Spine Analyst", tier: "mentee", count: 12, passMin: 9, zeroChopReq: false, passMinNetR: null, standDownEnabled: true, assets: "Gold 6m/10m, WTI Oil 15m, Bitcoin 15m" },
    { phase: 9, shortTitle: "P9 · 5/5 Stack", title: "Phase 9: Partial-Stack Friction vs 5/5 Coaxial", rankTitle: "Rank 9 · Coaxial Stack Auditor", tier: "mentee", count: 12, passMin: 9, zeroChopReq: true, passMinNetR: null, standDownEnabled: true, assets: "Gold 6m, EURUSD 15m, S&P 500 15m, GBPUSD 15m" },
    { phase: 10, shortTitle: "P10 · Blind Exam", title: "Phase 10: Blind Senior Desk Final Exam", rankTitle: "Rank 10 · Senior Desk Mentee", tier: "mentee", count: 14, passMin: 11, zeroChopReq: false, passMinNetR: 18, standDownEnabled: true, assets: "All 8 Markets Shuffled" }
  ];

  var state = {
    uid: "",
    tier: "trial",
    epoch: 1,
    kTrial: null,
    kFull: null,
    kMentee: null,
    phases: [],
    setupsByPhase: {},
    activePhase: 1,
    lastOpenPhase: 1,
    queue: [],
    qIdx: 0,
    isRetryQueue: false,
    selectedSide: "",
    displaySide: "",
    revealed: false,
    frontA: true,
    progress: { passed: {}, results: {} },
    blobCache: {}
  };

  function encUtf8(s) {
    return new TextEncoder().encode(s);
  }

  function hexToBytes(hex) {
    var out = new Uint8Array(hex.length / 2);
    for (var i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }

  function bytesToHex(buf) {
    var arr = new Uint8Array(buf);
    var out = "";
    for (var i = 0; i < arr.length; i++) out += ("0" + arr[i].toString(16)).slice(-2);
    return out;
  }

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function fmtPx(val, dec) {
    var d = typeof dec === "number" ? dec : 2;
    return Number(val).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  async function computeUid(emailNorm) {
    var digest = await crypto.subtle.digest("SHA-256", encUtf8(UID_DOMAIN + emailNorm));
    return bytesToHex(digest).slice(0, 20);
  }

  async function deriveWrappingKey(emailNorm, password, saltHex, iterations) {
    var baseKey = await crypto.subtle.importKey(
      "raw",
      encUtf8(emailNorm + ":" + password),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: hexToBytes(saltHex), iterations: iterations || 210000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
  }

  async function aesGcmDecryptBytes(keyObj, combinedBytes) {
    if (!keyObj || !combinedBytes || combinedBytes.length < 28) {
      throw new Error("Invalid encrypted payload");
    }
    var iv = combinedBytes.slice(0, 12);
    var ctTag = combinedBytes.slice(12);
    var pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, keyObj, ctTag);
    return new Uint8Array(pt);
  }

  async function importContentKey(rawBytes) {
    return crypto.subtle.importKey("raw", rawBytes, { name: "AES-GCM" }, false, ["decrypt"]);
  }

  async function fetchDecryptJson(url, keyObj, epoch) {
    var resp = await fetch(url + "?e=" + encodeURIComponent(String(epoch || 1)), { cache: "no-store" });
    if (!resp.ok) throw new Error("Failed to fetch Dojo bundle (" + resp.status + ")");
    var raw = new Uint8Array(await resp.arrayBuffer());
    var pt = await aesGcmDecryptBytes(keyObj, raw);
    return JSON.parse(new TextDecoder().decode(pt));
  }

  async function fetchDecryptWebpUrl(encUrl, phaseNum) {
    if (state.blobCache[encUrl]) return state.blobCache[encUrl];
    var keyObj = phaseNum === 1 ? state.kTrial : (phaseNum <= 6 ? state.kFull : state.kMentee);
    if (!keyObj) throw new Error("Locked phase key unavailable");
    var resp = await fetch(encUrl + "?e=" + encodeURIComponent(String(state.epoch || 1)), { cache: "force-cache" });
    if (!resp.ok) throw new Error("Plate fetch failed (" + resp.status + ")");
    var raw = new Uint8Array(await resp.arrayBuffer());
    var pt = await aesGcmDecryptBytes(keyObj, raw);
    var url = URL.createObjectURL(new Blob([pt], { type: "image/webp" }));
    state.blobCache[encUrl] = url;
    return url;
  }

  function revokeAllBlobs() {
    Object.keys(state.blobCache).forEach(function (k) {
      try { URL.revokeObjectURL(state.blobCache[k]); } catch (e) {}
    });
    state.blobCache = {};
  }

  function loadProgress(uid) {
    try {
      var raw = localStorage.getItem("ts7_dojo_prog_" + uid);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            passed: parsed.passed || {},
            results: parsed.results || {}
          };
        }
      }
    } catch (e) {}
    return { passed: {}, results: {} };
  }

  function saveProgress() {
    if (!state.uid) return;
    try {
      localStorage.setItem("ts7_dojo_prog_" + state.uid, JSON.stringify(state.progress));
    } catch (e) {}
  }

  function fireGC(path, title) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: path, title: title, event: true });
      }
    } catch (e) {}
  }

  function initDojo() {
    var gateSec = document.querySelector("[data-dojo-gate]");
    var appSec = document.querySelector("[data-dojo-app]");
    var form = document.getElementById("dj-login-form");
    var emailIn = document.getElementById("dj-email");
    var passIn = document.getElementById("dj-pass");
    var submitBtn = document.getElementById("dj-submit");
    var errEl = document.getElementById("dj-err");
    if (!gateSec || !appSec || !form) return;

    var tierPill = appSec.querySelector("[data-dj-tier-pill]");
    var rankEl = appSec.querySelector("[data-dj-rank]");
    var netREl = appSec.querySelector("[data-dj-netr]");
    var clearedEl = appSec.querySelector("[data-dj-cleared]");
    var copyBtn = appSec.querySelector("[data-dj-copy]");
    var briefToggleBtn = appSec.querySelector("[data-dj-brief-toggle]");
    var logoutBtn = appSec.querySelector("[data-dj-logout]");
    var phasesWrap = appSec.querySelector("[data-dj-phases]");
    var phasesMenteeWrap = appSec.querySelector("[data-dj-phases-mentee]");

    var briefBox = appSec.querySelector("[data-dj-brief]");
    var briefK = appSec.querySelector("[data-dj-brief-k]");
    var briefH = appSec.querySelector("[data-dj-brief-h]");
    var briefList = appSec.querySelector("[data-dj-brief-list]");
    var briefStartBtn = appSec.querySelector("[data-dj-start-ph]");
    var briefMeta = appSec.querySelector("[data-dj-brief-meta]");

    var lockBox = appSec.querySelector("[data-dj-locked-panel]");
    var lockK = appSec.querySelector("[data-dj-lock-k]");
    var lockH = appSec.querySelector("[data-dj-lock-h]");
    var lockP = appSec.querySelector("[data-dj-lock-p]");
    var lockCta = appSec.querySelector("[data-dj-lock-cta]");
    var backP1Btn = appSec.querySelector("[data-dj-back-p1]");

    var stageEl = appSec.querySelector("[data-dj-stage]");
    var clockEl = appSec.querySelector("[data-dj-clock]");
    var studiesEl = appSec.querySelector("[data-dj-studies]");
    var archEl = appSec.querySelector("[data-dj-arch]");
    var dotsEl = appSec.querySelector("[data-dj-dots]");
    var qEl = appSec.querySelector("[data-dj-q]");
    var stepA = appSec.querySelector("[data-dj-step-a]");
    var stepB = appSec.querySelector("[data-dj-step-b]");
    var gateCheckEl = appSec.querySelector("[data-dj-gatecheck]");
    var gcScoreEl = appSec.querySelector("[data-dj-gc-score]");
    var gcSubEl = appSec.querySelector("[data-dj-gc-sub]");
    var gcActsEl = appSec.querySelector("[data-dj-gc-acts]");

    var btnLong = appSec.querySelector("[data-dj-pick='long']");
    var btnShort = appSec.querySelector("[data-dj-pick='short']");
    var btnFlat = appSec.querySelector("[data-dj-pick='flat']");
    var runBtn = appSec.querySelector("[data-dj-run]");
    var projEl = appSec.querySelector("[data-dj-proj]");
    var pillEl = appSec.querySelector("[data-dj-pill]");
    var resTitleEl = appSec.querySelector("[data-dj-res-title]");
    var coachEl = appSec.querySelector("[data-dj-coach]");
    var flipBtn = appSec.querySelector("[data-dj-flip]");
    var nextBtn = appSec.querySelector("[data-dj-next]");

    var imgA = appSec.querySelector("[data-dj-img-a]");
    var imgB = appSec.querySelector("[data-dj-img-b]");
    var veilEl = appSec.querySelector("[data-dj-veil]");
    var posWrap = appSec.querySelector("[data-dj-pos]");
    var rewardEl = appSec.querySelector("[data-dj-reward]");
    var riskEl = appSec.querySelector("[data-dj-risk]");
    var entryEl = appSec.querySelector("[data-dj-entry]");
    var tagReward = appSec.querySelector("[data-dj-tag-reward]");
    var tagRisk = appSec.querySelector("[data-dj-tag-risk]");
    var tagEntry = appSec.querySelector("[data-dj-tag-entry]");

    function phaseMeta(pNum) {
      for (var i = 0; i < state.phases.length; i++) {
        if (state.phases[i].phase === pNum) return state.phases[i];
      }
      return state.phases[0];
    }

    function hasTierAccessForPhase(pNum) {
      if (pNum === 1) return true;
      if (pNum <= 6) return state.tier === "full" || state.tier === "mentee";
      return state.tier === "mentee";
    }

    function isPhaseUnlocked(pNum) {
      if (!hasTierAccessForPhase(pNum)) return false;
      if (pNum === 1) return true;
      /* For 1:1 Mentees, Phase 7 (entry to Senior Mentee Exam) opens immediately; Phases 8-10 progress sequentially. */
      if (pNum === 7 && state.tier === "mentee") return true;
      return !!state.progress.passed[String(pNum - 1)];
    }

    function phaseStats(pNum) {
      var list = state.setupsByPhase[pNum] || [];
      var pm = phaseMeta(pNum);
      var wins = 0, losses = 0, netR = 0, chopForced = 0, answered = 0;
      var missed = [];
      for (var i = 0; i < list.length; i++) {
        var st = list[i];
        var res = state.progress.results[String(st.id)];
        if (!res) continue;
        answered++;
        if (res.ok) {
          wins++;
          netR += (st.win === "flat" ? 0 : 3);
        } else {
          losses++;
          netR -= 1;
          missed.push(st);
          if (st.win === "flat") chopForced++;
        }
      }
      var minNetROk = (pm.passMinNetR === null || pm.passMinNetR === undefined) ? true : (netR >= pm.passMinNetR);
      var passOk = wins >= pm.passMin && (!pm.zeroChopReq || chopForced === 0) && minNetROk;
      return { total: list.length, answered: answered, wins: wins, losses: losses, netR: netR, chopForced: chopForced, minNetROk: minNetROk, passOk: passOk, missed: missed };
    }

    function computeGlobalStats() {
      var maxPhase = state.tier === "mentee" ? 10 : 6;
      var cleared = 0, highestRank = "Rank 0 · Candidate", totalNetR = 0;
      var trapTot = 0, trapHit = 0, hrTot = 0, hrHit = 0;
      for (var p = 1; p <= maxPhase; p++) {
        if (state.progress.passed[String(p)]) {
          cleared++;
          var pm = phaseMeta(p);
          if (pm) highestRank = pm.rankTitle;
        }
        var list = state.setupsByPhase[p] || [];
        for (var i = 0; i < list.length; i++) {
          var st = list[i];
          var res = state.progress.results[String(st.id)];
          if (!res) continue;
          if (res.ok) totalNetR += (st.win === "flat" ? 0 : 3);
          else totalNetR -= 1;
          if (st.setupClass === "home_run") {
            hrTot++;
            if (res.ok) hrHit++;
          } else if (st.setupClass === "trap_reversal" || st.setupClass === "stand_down") {
            trapTot++;
            if (res.ok) trapHit++;
          }
        }
      }
      return { cleared: cleared, maxPhase: maxPhase, highestRank: highestRank, totalNetR: totalNetR, trapTot: trapTot, trapHit: trapHit, hrTot: hrTot, hrHit: hrHit };
    }

    function renderSessionHeader() {
      var g = computeGlobalStats();
      if (tierPill) {
        tierPill.setAttribute("data-tier", state.tier);
        if (state.tier === "mentee") tierPill.textContent = "TIER 3 · 1:1 MENTEE VAULT (106 SETUPS)";
        else if (state.tier === "full") tierPill.textContent = "TIER 2 · FULL DESK (56 SETUPS)";
        else tierPill.textContent = "TIER 1 · TRIAL ACCESS (PHASE 1)";
      }
      if (rankEl) rankEl.textContent = g.highestRank;
      if (netREl) netREl.textContent = (g.totalNetR >= 0 ? "+" : "") + g.totalNetR.toFixed(1) + "R";
      if (clearedEl) clearedEl.textContent = g.cleared + "/" + g.maxPhase + " Phases";
    }

    function buildPhaseButton(pm) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dj-ph-btn";
      btn.setAttribute("data-dj-phase", String(pm.phase));
      var tierOk = hasTierAccessForPhase(pm.phase);
      var unlocked = isPhaseUnlocked(pm.phase);
      var passed = !!state.progress.passed[String(pm.phase)];
      var stAttr = "locked";
      if (!tierOk && pm.phase >= 7) stAttr = "mentee-locked";
      else if (pm.phase === state.activePhase && unlocked) stAttr = "active";
      else if (passed) stAttr = "passed";
      else if (unlocked) stAttr = "open";
      btn.setAttribute("data-st", stAttr);
      var statusTxt = passed
        ? "Cleared"
        : (unlocked
          ? (pm.count + " Setups")
          : (!tierOk
            ? (pm.phase >= 7 ? "1:1 Mentorship" : "Full Desk")
            : ("Pass P" + (pm.phase - 1))));
      var gateLbl = "Gate " + pm.passMin + "/" + pm.count + (pm.passMinNetR ? (" · +" + pm.passMinNetR + "R") : "");
      btn.innerHTML =
        '<span class="dj-ph-k">' + pm.shortTitle + '</span>' +
        '<span class="dj-ph-n">' + gateLbl + '</span>' +
        '<span class="dj-ph-m">' + statusTxt + '</span>';
      btn.addEventListener("click", function () { selectPhase(pm.phase, true); });
      return btn;
    }

    function renderPhaseBar() {
      if (phasesWrap) phasesWrap.innerHTML = "";
      if (phasesMenteeWrap) phasesMenteeWrap.innerHTML = "";
      state.phases.forEach(function (pm) {
        var btn = buildPhaseButton(pm);
        if (pm.phase <= 6 && phasesWrap) phasesWrap.appendChild(btn);
        else if (pm.phase >= 7 && phasesMenteeWrap) phasesMenteeWrap.appendChild(btn);
      });
    }

    function swapImageUrl(blobUrl, altText) {
      var inc = state.frontA ? imgB : imgA;
      var out = state.frontA ? imgA : imgB;
      if (altText) inc.setAttribute("alt", altText);
      function done() {
        inc.classList.add("is-front");
        out.classList.remove("is-front");
        state.frontA = !state.frontA;
      }
      inc.onload = done;
      inc.src = blobUrl;
      if (inc.complete && inc.naturalWidth > 0) done();
    }

    function renderPositionBox(st, side) {
      if (!posWrap || !rewardEl || !riskEl || !entryEl) return;
      if (!side || side === "flat") { posWrap.hidden = true; return; }
      var isLong = side === "long";
      var leftPct = st.decX;
      var widthPct = Math.max(16, st.endX - st.decX);
      var entryY = st.entryY;
      var stopY = isLong ? st.lStopY : st.sStopY;
      var tgtY = isLong ? st.lTgtY : st.sTgtY;
      var stopPx = isLong ? st.lStop : st.sStop;
      var tgtPx = isLong ? st.lTgt : st.sTgt;

      var rewTop = Math.min(entryY, tgtY);
      var rewH = Math.max(2, Math.abs(entryY - tgtY));
      var rskTop = Math.min(entryY, stopY);
      var rskH = Math.max(1.8, Math.abs(entryY - stopY));

      rewardEl.style.left = leftPct.toFixed(3) + "%";
      rewardEl.style.width = widthPct.toFixed(3) + "%";
      rewardEl.style.top = rewTop.toFixed(3) + "%";
      rewardEl.style.height = rewH.toFixed(3) + "%";

      riskEl.style.left = leftPct.toFixed(3) + "%";
      riskEl.style.width = widthPct.toFixed(3) + "%";
      riskEl.style.top = rskTop.toFixed(3) + "%";
      riskEl.style.height = rskH.toFixed(3) + "%";

      entryEl.style.left = leftPct.toFixed(3) + "%";
      entryEl.style.width = widthPct.toFixed(3) + "%";
      entryEl.style.top = entryY.toFixed(3) + "%";

      var compact = window.innerWidth < 600;
      var tagLeft = (leftPct + 0.6).toFixed(3) + "%";
      if (tagReward) {
        tagReward.textContent = compact
          ? ("+3R " + fmtPx(tgtPx, st.dec))
          : ((isLong ? "LONG" : "SHORT") + " +3.0R · " + fmtPx(tgtPx, st.dec) + " (3.00 R:R)");
        tagReward.style.left = tagLeft;
        tagReward.style.top = Math.max(2.5, Math.min(88, isLong ? (rewTop + 1.2) : (rewTop + rewH - (compact ? 6.8 : 5.2)))).toFixed(3) + "%";
      }
      if (tagRisk) {
        tagRisk.textContent = compact
          ? ("-1R " + fmtPx(stopPx, st.dec))
          : ("STOP -1.0R · " + fmtPx(stopPx, st.dec));
        tagRisk.style.left = tagLeft;
        tagRisk.style.top = Math.max(2.5, Math.min(90, isLong ? (rskTop + rskH + 0.8) : (rskTop - (compact ? 6.4 : 4.8)))).toFixed(3) + "%";
      }
      if (tagEntry) {
        tagEntry.textContent = compact ? fmtPx(st.entry, st.dec) : ("ENTRY · " + fmtPx(st.entry, st.dec));
        tagEntry.style.left = (Math.max(4, leftPct - (compact ? 17.5 : 15.5))).toFixed(3) + "%";
        tagEntry.style.top = entryY.toFixed(3) + "%";
      }
      posWrap.hidden = false;
    }

    function renderDots() {
      if (!dotsEl) return;
      dotsEl.innerHTML = "";
      for (var i = 0; i < state.queue.length; i++) {
        var st = state.queue[i];
        var d = document.createElement("span");
        d.className = "pbs-dot";
        var res = state.progress.results[String(st.id)];
        if (i === state.qIdx && gateCheckEl.hidden) d.setAttribute("data-st", "cur");
        else if (res && res.ok) d.setAttribute("data-st", "win");
        else if (res && !res.ok) d.setAttribute("data-st", "loss");
        else d.setAttribute("data-st", "todo");
        dotsEl.appendChild(d);
      }
    }

    function showBriefing(pNum) {
      var pm = phaseMeta(pNum);
      lockBox.hidden = true;
      stageEl.hidden = true;
      var totalP = state.tier === "mentee" ? 10 : 6;
      briefK.textContent = "Phase " + pm.phase + " of " + totalP + " · " + pm.assets;
      briefH.textContent = pm.theoryTitle || pm.title;
      briefList.innerHTML = (pm.theoryPoints || []).map(function (pt) { return "<li>" + pt + "</li>"; }).join("");
      var gateExtra = (pm.zeroChopReq ? " + 0 Muted-Chop Clicks" : "") + (pm.passMinNetR ? (" + Min +" + pm.passMinNetR + ".0R Net") : "");
      briefMeta.textContent = "Pass Gate: " + pm.passMin + "/" + pm.count + gateExtra;
      briefStartBtn.textContent = "Begin Phase " + pm.phase + " Drills (" + pm.count + " Setups) \u2192";
      briefBox.hidden = false;
    }

    function showLockedPanel(pNum) {
      var pm = phaseMeta(pNum);
      briefBox.hidden = true;
      stageEl.hidden = true;
      if (pNum >= 7 && state.tier !== "mentee") {
        lockK.textContent = "1:1 Mentorship Vault · Phases 7 to 10 (50 Unhinted Senior Drills)";
        lockH.textContent = pm.title + " · 1:1 Mentorship Vault";
        lockP.textContent = "Phases 7 to 10 test unhinted trap discrimination, counter-Fan lures, and blind multi-asset execution across 50 locked-scale TradingView charts. Access unlocks exclusively inside 1:1 Private Desk Mentorship.";
        if (lockCta) {
          lockCta.href = "mentorship.html";
          lockCta.textContent = "Explore 1:1 Mentorship";
          lockCta.hidden = false;
        }
      } else if (state.tier === "trial" && pNum > 1 && pNum <= 6) {
        lockK.textContent = "Tier 2 Full Access Required · Phases 2 to 6 (48 Multi-Market Setups)";
        lockH.textContent = pm.title + " · Locked on Trial Tier";
        lockP.textContent = "Phases 2 to 6 unlock automatically with your same login once full membership settles, or message hello@thesimplifier7.com for instant upgrade.";
        if (lockCta) {
          lockCta.href = "start.html";
          lockCta.textContent = "Start 7-day free trial";
          lockCta.hidden = false;
        }
      } else {
        var prev = phaseMeta(pNum - 1);
        lockK.textContent = "Sequential Progression Gate";
        lockH.textContent = "Clear " + prev.shortTitle + " to Unlock " + pm.shortTitle;
        lockP.textContent = "Score at least " + prev.passMin + "/" + prev.count + (prev.zeroChopReq ? " with zero forced muted-chop trades" : "") + (prev.passMinNetR ? (" and +" + prev.passMinNetR + ".0R net") : "") + " in Phase " + prev.phase + " to unlock Phase " + pm.phase + ".";
        if (lockCta) lockCta.hidden = true;
      }
      lockBox.hidden = false;
    }

    function selectPhase(pNum, openBrief) {
      state.activePhase = pNum;
      renderPhaseBar();
      if (!isPhaseUnlocked(pNum)) {
        showLockedPanel(pNum);
        return;
      }
      state.lastOpenPhase = pNum;
      if (openBrief) showBriefing(pNum);
      else startPhaseDrills(pNum, false);
    }

    function startPhaseDrills(pNum, missedOnly) {
      var allList = state.setupsByPhase[pNum] || [];
      var ps = phaseStats(pNum);
      state.queue = (missedOnly && ps.missed.length) ? ps.missed.slice() : allList.slice();
      state.isRetryQueue = !!(missedOnly && ps.missed.length);
      state.qIdx = 0;
      briefBox.hidden = true;
      lockBox.hidden = true;
      stageEl.hidden = false;
      renderCurrentSetup();
    }

    async function renderCurrentSetup() {
      var st = state.queue[state.qIdx];
      var pm = phaseMeta(st.phase);
      state.selectedSide = "";
      state.displaySide = "";
      state.revealed = false;

      clockEl.textContent = st.clock;
      studiesEl.textContent = pm.studiesLabel;
      archEl.textContent = (state.isRetryQueue ? "Retry Drill " : "Setup ") + (state.qIdx + 1) + " of " + state.queue.length + " · " + st.archetype;
      qEl.textContent = st.question;
      qEl.hidden = false;

      btnLong.setAttribute("aria-pressed", "false");
      btnShort.setAttribute("aria-pressed", "false");
      if (btnFlat) {
        btnFlat.hidden = !pm.standDownEnabled;
        btnFlat.setAttribute("aria-pressed", "false");
      }
      runBtn.disabled = true;
      projEl.textContent = st.phase >= 7
        ? "Unhinted drill: commit Long 3R, Short 3R, or Stand Down (0R) strictly from the confirmed bar-close chart."
        : (pm.standDownEnabled
          ? "Select Long, Short, or Stand Down (0R) if The Gate holds muted-slate deadband chop."
          : "Tap Long or Short to project Entry, structural -1R Stop, and +3R Target onto the real price scale.");

      stepA.hidden = false;
      stepB.hidden = true;
      gateCheckEl.hidden = true;
      veilEl.style.left = (st.maskX + 1.4).toFixed(2) + "%";
      veilEl.hidden = false;
      renderPositionBox(st, "");
      renderDots();

      try {
        var bUrl = await fetchDecryptWebpUrl(st.beforeEnc, st.phase);
        swapImageUrl(bUrl, "Real TradingView chart " + st.clock + " before resolution");
        fetchDecryptWebpUrl(st.afterEnc, st.phase).catch(function () {});
        if (state.qIdx + 1 < state.queue.length) {
          var nxt = state.queue[state.qIdx + 1];
          fetchDecryptWebpUrl(nxt.beforeEnc, nxt.phase).catch(function () {});
        }
      } catch (e) {
        projEl.textContent = "Decryption error loading chart plate. Please reload and sign in again.";
      }
    }

    function pickSide(side) {
      if (state.revealed) return;
      var st = state.queue[state.qIdx];
      state.selectedSide = side;
      state.displaySide = side;
      btnLong.setAttribute("aria-pressed", side === "long" ? "true" : "false");
      btnShort.setAttribute("aria-pressed", side === "short" ? "true" : "false");
      if (btnFlat) btnFlat.setAttribute("aria-pressed", side === "flat" ? "true" : "false");
      runBtn.disabled = false;

      if (side === "flat") {
        projEl.textContent = "STAND DOWN (0R) selected: stay flat and protect capital while non-aligned tape clears.";
        renderPositionBox(st, "");
      } else {
        var stopPx = side === "long" ? st.lStop : st.sStop;
        var tgtPx = side === "long" ? st.lTgt : st.sTgt;
        var rPts = Math.abs(st.entry - stopPx);
        projEl.textContent = side.toUpperCase() + " projected: Entry " + fmtPx(st.entry, st.dec) +
          " · -1R Stop " + fmtPx(stopPx, st.dec) + " (" + fmtPx(rPts, st.dec) + " risk) · +3R Target " + fmtPx(tgtPx, st.dec) + ".";
        renderPositionBox(st, side);
      }
    }

    async function revealCurrent() {
      if (!state.selectedSide || state.revealed) return;
      var st = state.queue[state.qIdx];
      state.revealed = true;
      var isOk = state.selectedSide === st.win;
      state.progress.results[String(st.id)] = {
        pick: state.selectedSide,
        win: st.win,
        ok: isOk,
        phase: st.phase,
        setupClass: st.setupClass || "",
        blindSpot: st.blindSpot
      };
      saveProgress();
      renderSessionHeader();

      veilEl.hidden = true;
      try {
        var aUrl = await fetchDecryptWebpUrl(st.afterEnc, st.phase);
        swapImageUrl(aUrl, "Real TradingView chart " + st.clock + " after 30-bar resolution");
      } catch (e) {}

      renderPositionBox(st, state.selectedSide);
      stepA.hidden = true;

      if (isOk && st.win === "flat") {
        pillEl.setAttribute("data-out", "flat");
        pillEl.textContent = "0.0R CAPITAL SAVED";
      } else if (isOk) {
        pillEl.setAttribute("data-out", "win");
        pillEl.textContent = "+3.0R TARGET HIT";
      } else {
        pillEl.setAttribute("data-out", "loss");
        pillEl.textContent = state.selectedSide === "flat" ? "MISSED +3.0R IGNITION" : "-1.0R STOPPED OUT";
      }

      if (isOk) {
        resTitleEl.textContent = st.winTitle;
      } else if (state.selectedSide === "flat" && st.win !== "flat") {
        resTitleEl.textContent = "Stood down while directional permission was open: " + st.winTitle;
      } else {
        resTitleEl.textContent = st.lossTitle;
      }
      var bullets = isOk ? st.winBullets : st.lossBullets;
      coachEl.innerHTML = bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");

      if (!isOk && st.win !== "flat") {
        flipBtn.hidden = false;
        flipBtn.setAttribute("aria-pressed", "false");
        flipBtn.textContent = "View Winning +3R Side (" + st.win.toUpperCase() + ")";
      } else {
        flipBtn.hidden = true;
      }

      nextBtn.textContent = state.qIdx < state.queue.length - 1
        ? "Next Setup \u2192"
        : "Run Phase " + st.phase + " Gate Check \u2192";
      stepB.hidden = false;
      renderDots();
    }

    function showPhaseGateCheck() {
      var pNum = state.activePhase;
      var pm = phaseMeta(pNum);
      var ps = phaseStats(pNum);

      if (ps.passOk) {
        state.progress.passed[String(pNum)] = true;
        saveProgress();
        fireGC("dojo/phase-" + pNum + "-pass", "Dojo Phase " + pNum + " Cleared");
      }
      renderSessionHeader();
      renderPhaseBar();

      qEl.hidden = true;
      stepA.hidden = true;
      stepB.hidden = true;
      gcActsEl.innerHTML = "";

      var sign = ps.netR >= 0 ? "+" : "";
      if (ps.passOk) {
        gcScoreEl.textContent = "PHASE " + pNum + " CLEARED · " + ps.wins + "/" + ps.total + " HIT · " + sign + ps.netR.toFixed(1) + "R NET";
        if (state.tier === "trial" && pNum === 1) {
          gcSubEl.textContent = "Rank 1 (Macro Gravity) cleared. Phases 2 to 6 (48 multi-market setups across Oil, Nasdaq, S&P 500, FX, Crypto, and Bullion) unlock automatically with your same login once full membership settles, or message hello@thesimplifier7.com for instant upgrade.";
          var bUpgrade = document.createElement("a");
          bUpgrade.className = "hs-btn hs-gold";
          bUpgrade.href = "start.html";
          bUpgrade.textContent = "Start 7-day free trial";
          gcActsEl.appendChild(bUpgrade);
        } else if (state.tier === "full" && pNum === 6) {
          var gF = computeGlobalStats();
          gcSubEl.textContent = "Rank 6 Desk Certification complete across all 56 Core TradingView setups (" + (gF.totalNetR >= 0 ? "+" : "") + gF.totalNetR.toFixed(1) + "R cumulative). Phases 7 to 10 (50 unhinted trap-discrimination drills) unlock inside 1:1 Private Desk Mentorship.";
          var bMent = document.createElement("a");
          bMent.className = "hs-btn hs-gold";
          bMent.href = "mentorship.html";
          bMent.textContent = "Explore 1:1 Mentorship";
          gcActsEl.appendChild(bMent);
        } else if (pNum < (state.tier === "mentee" ? 10 : 6)) {
          gcSubEl.textContent = pm.rankTitle + " earned. Phase " + (pNum + 1) + " (" + phaseMeta(pNum + 1).title + ") is now unlocked.";
          var bAdv = document.createElement("button");
          bAdv.type = "button";
          bAdv.className = "pba-next";
          bAdv.setAttribute("data-dj-advance", String(pNum + 1));
          bAdv.textContent = "Advance to Phase " + (pNum + 1) + " \u2192";
          bAdv.addEventListener("click", function () { selectPhase(pNum + 1, true); });
          gcActsEl.appendChild(bAdv);
        } else {
          var gM = computeGlobalStats();
          var trapPct = gM.trapTot ? ((gM.trapHit / gM.trapTot) * 100).toFixed(1) + "%" : "n/a";
          var hrPct = gM.hrTot ? ((gM.hrHit / gM.hrTot) * 100).toFixed(1) + "%" : "n/a";
          gcSubEl.textContent = "Rank 10 Senior Desk Certification complete (" + (gM.totalNetR >= 0 ? "+" : "") + gM.totalNetR.toFixed(1) + "R cumulative · Trap Discrimination " + trapPct + " · Home-Run Capture " + hrPct + "). Copy your Mentee Scorecard for 1:1 Zoom review.";
        }
      } else {
        var extra = "";
        if (pm.zeroChopReq && ps.chopForced > 0) extra += " You forced " + ps.chopForced + " trade(s) inside muted-Gate chop traps (0 allowed).";
        if (!ps.minNetROk && pm.passMinNetR) extra += " Cumulative phase expectancy must reach at least +" + pm.passMinNetR + ".0R.";
        gcScoreEl.textContent = "PHASE " + pNum + " GATE LOCKED · " + ps.wins + "/" + ps.total + " (NEED " + pm.passMin + "/" + pm.total + ")";
        gcSubEl.textContent = "Net " + sign + ps.netR.toFixed(1) + "R." + extra + " Drill the missed setups until every bar-close structure check is automatic.";
      }

      if (ps.missed.length > 0) {
        var bRetryMiss = document.createElement("button");
        bRetryMiss.type = "button";
        bRetryMiss.className = "pbs-flip";
        bRetryMiss.textContent = "Retry Missed Setups (" + ps.missed.length + ")";
        bRetryMiss.addEventListener("click", function () { startPhaseDrills(pNum, true); });
        gcActsEl.appendChild(bRetryMiss);
      }

      var bRestart = document.createElement("button");
      bRestart.type = "button";
      bRestart.className = "pba-replay";
      bRestart.textContent = "Restart Full Phase " + pNum;
      bRestart.addEventListener("click", function () { startPhaseDrills(pNum, false); });
      gcActsEl.appendChild(bRestart);

      gateCheckEl.hidden = false;
    }

    function buildMenteeScorecardText() {
      var g = computeGlobalStats();
      var ps = phaseStats(state.activePhase);
      var missedMap = {};
      Object.keys(state.progress.results).forEach(function (sid) {
        var r = state.progress.results[sid];
        if (r && !r.ok && r.blindSpot) missedMap[r.blindSpot] = (missedMap[r.blindSpot] || 0) + 1;
      });
      var topMiss = Object.keys(missedMap).sort(function (a, b) { return missedMap[b] - missedMap[a]; }).slice(0, 3);
      var tierLabel = state.tier === "mentee"
        ? "1:1 Mentee Vault (106 Setups)"
        : (state.tier === "full" ? "Full Desk (56 Setups)" : "Trial (Phase 1)");
      var lines = [
        "THE SIMPLIFIER EXECUTION DOJO SCORECARD",
        "Tier: " + tierLabel,
        "Rank: " + g.highestRank + " (" + g.cleared + "/" + g.maxPhase + " Phases Cleared)",
        "Active Phase: Phase " + state.activePhase + " (" + ps.wins + "/" + ps.total + " Hit, " + (ps.netR >= 0 ? "+" : "") + ps.netR.toFixed(1) + "R)",
        "Cumulative Net R: " + (g.totalNetR >= 0 ? "+" : "") + g.totalNetR.toFixed(1) + "R at 1:3 R:R"
      ];
      if (state.tier === "mentee") {
        var trapStr = g.trapTot ? (g.trapHit + "/" + g.trapTot + " (" + ((g.trapHit / g.trapTot) * 100).toFixed(1) + "%)") : "Not started";
        var hrStr = g.hrTot ? (g.hrHit + "/" + g.hrTot + " (" + ((g.hrHit / g.hrTot) * 100).toFixed(1) + "%)") : "Not started";
        lines.push("Trap Discrimination %: " + trapStr + " | Home-Run Capture %: " + hrStr);
      }
      lines.push("Missed Archetypes: " + (topMiss.length ? topMiss.join("; ") : "None recorded"));
      return lines.join("\n");
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      errEl.hidden = true;
      var emailNorm = (emailIn.value || "").trim().toLowerCase();
      var pw = (passIn.value || "").trim();
      if (!emailNorm || !pw) {
        errEl.textContent = "Enter both your member email and Dojo password.";
        errEl.hidden = false;
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "Deriving key (PBKDF2 210k)...";

      try {
        var krResp = await fetch(KEYRING_URL + "?t=" + Date.now(), { cache: "no-store" });
        if (!krResp.ok) throw new Error("Keyring unavailable");
        var kr = await krResp.json();
        var uid = await computeUid(emailNorm);
        var rec = kr.users && kr.users[uid];
        if (!rec || !rec.s || !rec.t) {
          throw new Error("AUTH_FAIL");
        }
        var wk = await deriveWrappingKey(emailNorm, pw, rec.s, (kr.kdf && kr.kdf.iter) || 210000);
        var kTrialRaw = await aesGcmDecryptBytes(wk, b64ToBytes(rec.t));
        var kTrialObj = await importContentKey(kTrialRaw);

        var kFullObj = null;
        var kMenteeObj = null;
        var tier = "trial";
        if (rec.f) {
          var kFullRaw = await aesGcmDecryptBytes(wk, b64ToBytes(rec.f));
          kFullObj = await importContentKey(kFullRaw);
          tier = "full";
        }
        if (rec.m) {
          var kMenteeRaw = await aesGcmDecryptBytes(wk, b64ToBytes(rec.m));
          kMenteeObj = await importContentKey(kMenteeRaw);
          tier = "mentee";
        }

        var trialData = await fetchDecryptJson(kr.bundles.trial, kTrialObj, kr.key_epoch);
        var byPhase = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [] };
        (trialData.setups || []).forEach(function (s) {
          if (byPhase[s.phase]) byPhase[s.phase].push(s);
        });

        if (kFullObj && kr.bundles && kr.bundles.full) {
          var fullData = await fetchDecryptJson(kr.bundles.full, kFullObj, kr.key_epoch);
          (fullData.setups || []).forEach(function (s) {
            if (byPhase[s.phase]) byPhase[s.phase].push(s);
          });
        }

        var mergedPhases = (trialData.phases || []).slice();
        if (kMenteeObj && kr.bundles && kr.bundles.mentee) {
          var menteeData = await fetchDecryptJson(kr.bundles.mentee, kMenteeObj, kr.key_epoch);
          (menteeData.phases || []).forEach(function (mp) { mergedPhases.push(mp); });
          (menteeData.setups || []).forEach(function (s) {
            if (byPhase[s.phase]) byPhase[s.phase].push(s);
          });
        } else {
          MENTEE_PHASE_STUBS.forEach(function (st) { mergedPhases.push(st); });
        }

        state.uid = uid;
        state.tier = tier;
        state.epoch = kr.key_epoch || 1;
        state.kTrial = kTrialObj;
        state.kFull = kFullObj;
        state.kMentee = kMenteeObj;
        state.phases = mergedPhases;
        state.setupsByPhase = byPhase;
        state.progress = loadProgress(uid);

        passIn.value = "";
        gateSec.hidden = true;
        appSec.hidden = false;
        renderSessionHeader();
        selectPhase(1, true);
        fireGC("dojo/login-" + tier, "Execution Dojo Login (" + tier + ")");
      } catch (err) {
        errEl.textContent = "Invalid email or password, or access has been revoked. Check your Dojo login card or contact hello@thesimplifier7.com.";
        errEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Unlock Execution Dojo";
      }
    });

    btnLong.addEventListener("click", function () { pickSide("long"); });
    btnShort.addEventListener("click", function () { pickSide("short"); });
    if (btnFlat) btnFlat.addEventListener("click", function () { pickSide("flat"); });
    runBtn.addEventListener("click", revealCurrent);

    flipBtn.addEventListener("click", function () {
      var st = state.queue[state.qIdx];
      var showingWin = state.displaySide === st.win;
      state.displaySide = showingWin ? state.selectedSide : st.win;
      renderPositionBox(st, state.displaySide);
      flipBtn.setAttribute("aria-pressed", showingWin ? "false" : "true");
      flipBtn.textContent = showingWin
        ? ("View Winning +3R Side (" + st.win.toUpperCase() + ")")
        : ("Back to Your -1R Position (" + state.selectedSide.toUpperCase() + ")");
    });

    nextBtn.addEventListener("click", function () {
      if (state.qIdx < state.queue.length - 1) {
        state.qIdx++;
        renderCurrentSetup();
      } else {
        showPhaseGateCheck();
      }
    });

    briefStartBtn.addEventListener("click", function () {
      startPhaseDrills(state.activePhase, false);
    });

    briefToggleBtn.addEventListener("click", function () {
      if (!isPhaseUnlocked(state.activePhase)) return;
      if (briefBox.hidden) showBriefing(state.activePhase);
      else startPhaseDrills(state.activePhase, false);
    });

    backP1Btn.addEventListener("click", function () { selectPhase(state.lastOpenPhase || 1, true); });

    copyBtn.addEventListener("click", function () {
      var txt = buildMenteeScorecardText();
      window.__lastDojoScorecard = txt;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      copyBtn.textContent = "Scorecard Copied";
      setTimeout(function () { copyBtn.textContent = "Copy Mentee Scorecard"; }, 2200);
    });

    logoutBtn.addEventListener("click", function () {
      revokeAllBlobs();
      state.uid = "";
      state.kTrial = null;
      state.kFull = null;
      state.kMentee = null;
      state.setupsByPhase = {};
      appSec.hidden = true;
      gateSec.hidden = false;
      errEl.hidden = true;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initDojo);
  else initDojo();
})();
