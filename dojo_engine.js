/* dojo_engine.js · 28 Dec 2026 (D-061 Institutional Auction Doctrine Edition: 232 native plates across Fan v12.0, Hinge v11.0, Gate v12.0, Ratchet v11.0, and Furnace v5.2)
   Client-side WebCrypto PBKDF2-HMAC-SHA256 (210,000 iter) + AES-256-GCM keyring & plate decryptor.
   Phases 1 to 3 run 24 Diagnostic Eye-Calibration drills (3-choice Institutional Auction read, zero fake trades).
   Phase 0 and Phases 4 to 10 run 92 full-stack wave-carry drills: exact t=0 with-trend Ribbon-Kiss / Dual-Line Knuckle
   ignitions and Macro Ribbon shelf reloads, protective stops tucked outside the outer Wide Ribbon,
   and anti-choke wave-carry exit on confirmed bar close across the outer Ribbon. */
(function () {
  "use strict";

  var UID_DOMAIN = "ts7-dojo-v1:";
  var KEYRING_URL = "assets/dojo/keyring.json";
  var BELTS = [
    { minCleared: 0,  name: "Slate Initiate",            short: "01 Slate" },
    { minCleared: 1,  name: "Iron Practitioner",         short: "02 Iron" },
    { minCleared: 3,  name: "Copper Operator",           short: "03 Copper" },
    { minCleared: 5,  name: "Sapphire Specialist",       short: "04 Sapphire" },
    { minCleared: 8,  name: "Bullion Senior",            short: "05 Bullion" },
    { minCleared: 11, name: "Obsidian Sensei Certified", short: "06 Obsidian" }
  ];

  var PAID_PHASE_STUBS = [
    { phase: 1, shortTitle: "P1 · Fan Gravity", title: "Phase 1: The Fan Diagnostic (Macro Equilibrium Gravity & Elastic Stretch)", rankTitle: "Rank 1 · Macro Gravity Eye-Calibrated", tier: "full", count: 8, passMin: 6, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: true, standDownEnabled: false, assets: "Gold 10m/15m, GC1 15m, Platinum 15m" },
    { phase: 2, shortTitle: "P2 · Hinge Map", title: "Phase 2: Fan + The Hinge Diagnostic (3-Job Spatial Auction Map)", rankTitle: "Rank 2 · Spatial Auction Eye-Calibrated", tier: "full", count: 8, passMin: 6, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: true, standDownEnabled: false, assets: "Gold 10m/15m, GC1 15m, Silver 15m, WTI Oil 15m" },
    { phase: 3, shortTitle: "P3 · Gate Tape", title: "Phase 3: Fan + Hinge + The Gate Diagnostic (Live Tape Sponsorship vs Grey Wire)", rankTitle: "Rank 3 · Tape Sponsorship Eye-Calibrated", tier: "full", count: 8, passMin: 6, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: true, standDownEnabled: false, assets: "Gold 10m/15m, GC1 15m, Nasdaq 15m, EURUSD 15m" },
    { phase: 4, shortTitle: "P4 · Auction Stack", title: "Phase 4: Full 4-Tool Auction Engine (+The Ratchet Polarity & Carry)", rankTitle: "Rank 4 · Auction Stack Operator", tier: "full", count: 10, passMin: 7, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "Gold 10m/15m, Silver 15m, Nasdaq 15m, Bitcoin 15m" },
    { phase: 5, shortTitle: "P5 · +Furnace", title: "Phase 5: Bullion 5-Tool Auction Stack (+The Furnace)", rankTitle: "Rank 5 · Bullion Full Stack", tier: "full", count: 10, passMin: 7, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "Gold, Gold Futures, Silver, Platinum" },
    { phase: 6, shortTitle: "P6 · Multi-Asset", title: "Phase 6: Multi-Asset Institutional Auction Certification", rankTitle: "Rank 6 · Certified Desk Operator", tier: "full", count: 12, passMin: 9, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "All Liquid Global Feeds" }
  ];

  var MENTEE_PHASE_STUBS = [
    { phase: 7, shortTitle: "P7 · Spine vs Fortress", title: "Phase 7: Spine Obedience vs Swept-Fortress Unshackling", rankTitle: "Rank 7 · Contextual Auction Discriminator", tier: "mentee", count: 12, passMin: 9, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "Gold 10m/15m, Silver 15m, Nasdaq 15m" },
    { phase: 8, shortTitle: "P8 · Shelf Deferral", title: "Phase 8: Blocking-Shelf Deferral & Exhaustion Immunity", rankTitle: "Rank 8 · Vacuum Timing Specialist", tier: "mentee", count: 12, passMin: 9, zeroChopReq: false, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "Gold, Platinum, WTI Oil, Bitcoin" },
    { phase: 9, shortTitle: "P9 · Pullback-Snap", title: "Phase 9: Pullback-Snap Timing & Grey-Wire Immunity", rankTitle: "Rank 9 · Coaxial Auction Auditor", tier: "mentee", count: 12, passMin: 9, zeroChopReq: true, passMinNetR: null, isDiagnosticPhase: false, standDownEnabled: true, assets: "Gold, Platinum, EURUSD, S&P 500, GBPUSD" },
    { phase: 10, shortTitle: "P10 · Blind Exam", title: "Phase 10: Blind Principal Contextual Auction Final Exam", rankTitle: "Rank 10 · Senior Desk Mentee", tier: "mentee", count: 14, passMin: 11, zeroChopReq: false, passMinNetR: 20, isDiagnosticPhase: false, standDownEnabled: true, assets: "All Markets Shuffled" }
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
    activePhase: 0,
    lastOpenPhase: 0,
    mode: "phase",
    morningHand: [],
    morningResults: [],
    queue: [],
    qIdx: 0,
    isRetryQueue: false,
    kataStepIdx: 0,
    kataFrontA: true,
    selectedDiagIdx: -1,
    selectedGrade: "",
    selectedSide: "",
    displaySide: "",
    revealed: false,
    activeXrayNum: 2,
    scanChecked: {},
    scanOptOpen: false,
    clockEnabled: false,
    clockLeft: 20,
    clockInterval: 0,
    frontA: true,
    dossier: { passed: {}, results: {}, history: [], kataSeen: {}, morningCompleted: 0 },
    blobCache: {}
  };

  function encUtf8(s) { return new TextEncoder().encode(s); }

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

  function fmtR(val) {
    var v = Number(val || 0);
    return (v >= 0 ? "+" : "") + v.toFixed(2) + "R";
  }

  async function computeUid(emailNorm) {
    var digest = await crypto.subtle.digest("SHA-256", encUtf8(UID_DOMAIN + emailNorm));
    return bytesToHex(digest).slice(0, 20);
  }

  async function deriveWrappingKey(emailNorm, password, saltHex, iterations) {
    var baseKey = await crypto.subtle.importKey("raw", encUtf8(emailNorm + ":" + password), { name: "PBKDF2" }, false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: hexToBytes(saltHex), iterations: iterations || 210000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
  }

  async function aesGcmDecryptBytes(keyObj, combinedBytes) {
    if (!keyObj || !combinedBytes || combinedBytes.length < 28) throw new Error("Invalid encrypted payload");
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
    var keyObj = phaseNum === 0 ? state.kTrial : (phaseNum <= 6 ? state.kFull : state.kMentee);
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

  function dossierStorageKey(uid) {
    return "ts7_dojo_dossier_" + uid;
  }

  function loadDossier(uid) {
    var empty = { passed: {}, results: {}, history: [], kataSeen: {}, morningCompleted: 0 };
    try {
      var raw = localStorage.getItem(dossierStorageKey(uid));
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === "object") {
          return {
            passed: p.passed || {},
            results: p.results || {},
            history: Array.isArray(p.history) ? p.history : [],
            kataSeen: p.kataSeen || {},
            morningCompleted: Number(p.morningCompleted || 0)
          };
        }
      }
      /* Seamless migration if legacy v2 key exists */
      var leg = localStorage.getItem("ts7_dojo_prog_v2_" + uid);
      if (leg) {
        var lp = JSON.parse(leg);
        if (lp && typeof lp === "object") {
          empty.passed = lp.passed || {};
          empty.results = lp.results || {};
        }
      }
    } catch (e) {}
    return empty;
  }

  function saveDossier() {
    if (!state.uid) return;
    try {
      if (state.dossier.history.length > 240) {
        state.dossier.history = state.dossier.history.slice(-240);
      }
      localStorage.setItem(dossierStorageKey(state.uid), JSON.stringify(state.dossier));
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
    var morningBtn = appSec.querySelector("[data-dj-morning-btn]");
    var clockToggleBtn = appSec.querySelector("[data-dj-clock-btn]");
    var kataOpenBtn = appSec.querySelector("[data-dj-kata-open]");
    var dossierToggleBtn = appSec.querySelector("[data-dj-dossier-toggle]");
    var copyBtn = appSec.querySelector("[data-dj-copy]");
    var logoutBtn = appSec.querySelector("[data-dj-logout]");

    var dossierSec = appSec.querySelector("[data-dj-dossier]");
    var dosRankEl = appSec.querySelector("[data-dj-dos-rank]");
    var copyDosBtn = appSec.querySelector("[data-dj-copy-dossier]");
    var closeDosBtn = appSec.querySelector("[data-dj-dossier-close]");
    var beltsWrap = appSec.querySelector("[data-dj-belts]");
    var curveSvg = appSec.querySelector("[data-dj-curve]");
    var metersWrap = appSec.querySelector("[data-dj-meters]");

    var phasesTrialWrap = appSec.querySelector("[data-dj-phases-trial]");
    var phasesWrap = appSec.querySelector("[data-dj-phases]");
    var phasesMenteeWrap = appSec.querySelector("[data-dj-phases-mentee]");

    var kataSec = appSec.querySelector("[data-dj-kata]");
    var kataClockEl = appSec.querySelector("[data-dj-kata-clock]");
    var kataMoveEl = appSec.querySelector("[data-dj-kata-move]");
    var kataTagEl = appSec.querySelector("[data-dj-kata-tag]");
    var kataSkipBtn = appSec.querySelector("[data-dj-kata-skip]");
    var kataStepsWrap = appSec.querySelector("[data-dj-kata-steps]");
    var kataTitleEl = appSec.querySelector("[data-dj-kata-title]");
    var kataNoteEl = appSec.querySelector("[data-dj-kata-note]");
    var kataPrevBtn = appSec.querySelector("[data-dj-kata-prev]");
    var kataNextBtn = appSec.querySelector("[data-dj-kata-next]");
    var kataImgA = appSec.querySelector("[data-dj-kata-img-a]");
    var kataImgB = appSec.querySelector("[data-dj-kata-img-b]");
    var kataPinsWrap = appSec.querySelector("[data-dj-kata-pins]");

    var briefBox = appSec.querySelector("[data-dj-brief]");
    var briefK = appSec.querySelector("[data-dj-brief-k]");
    var briefH = appSec.querySelector("[data-dj-brief-h]");
    var briefList = appSec.querySelector("[data-dj-brief-list]");
    var briefStartBtn = appSec.querySelector("[data-dj-start-ph]");
    var briefKataBtn = appSec.querySelector("[data-dj-open-kata]");
    var briefMeta = appSec.querySelector("[data-dj-brief-meta]");

    var lockBox = appSec.querySelector("[data-dj-locked-panel]");
    var lockK = appSec.querySelector("[data-dj-lock-k]");
    var lockH = appSec.querySelector("[data-dj-lock-h]");
    var lockP = appSec.querySelector("[data-dj-lock-p]");
    var lockCta = appSec.querySelector("[data-dj-lock-cta]");
    var backP0Btn = appSec.querySelector("[data-dj-back-p0]");

    var stageEl = appSec.querySelector("[data-dj-stage]");
    var clockEl = appSec.querySelector("[data-dj-clock]");
    var studiesEl = appSec.querySelector("[data-dj-studies]");
    var archEl = appSec.querySelector("[data-dj-arch]");
    var timerEl = appSec.querySelector("[data-dj-timer]");
    var dotsEl = appSec.querySelector("[data-dj-dots]");
    var qEl = appSec.querySelector("[data-dj-q]");
    var stepA = appSec.querySelector("[data-dj-step-a]");
    var stepB = appSec.querySelector("[data-dj-step-b]");
    var gateCheckEl = appSec.querySelector("[data-dj-gatecheck]");
    var gcScoreEl = appSec.querySelector("[data-dj-gc-score]");
    var gcSubEl = appSec.querySelector("[data-dj-gc-sub]");
    var gcActsEl = appSec.querySelector("[data-dj-gc-acts]");

    var scanWrap = appSec.querySelector("[data-dj-scan]");
    var scanTallyEl = appSec.querySelector("[data-dj-scan-tally]");
    var scanChipsWrap = appSec.querySelector("[data-dj-scan-chips]");
    var scanOptWrap = appSec.querySelector("[data-dj-scan-opt-wrap]");
    var scanOptBtn = appSec.querySelector("[data-dj-scan-opt-btn]");

    var diagBar = appSec.querySelector("[data-dj-diag-bar]");
    var diagOptBtns = [].slice.call(appSec.querySelectorAll("[data-dj-diag-opt]"));
    var diagRunBtn = appSec.querySelector("[data-dj-diag-run]");
    var gradeBar = appSec.querySelector("[data-dj-grade-bar]");
    var strikeBar = appSec.querySelector("[data-dj-strike-bar]");
    var gradeBtns = [].slice.call(appSec.querySelectorAll("[data-dj-grade]"));
    var btnGradeAP = appSec.querySelector("[data-dj-grade='A_PLUS']");
    var btnGradeA = appSec.querySelector("[data-dj-grade='A']");
    var btnGradeBA = appSec.querySelector("[data-dj-grade='BELOW_A']");
    var btnLong = appSec.querySelector("[data-dj-pick='long']");
    var btnShort = appSec.querySelector("[data-dj-pick='short']");
    var runBtn = appSec.querySelector("[data-dj-run]");
    var projEl = appSec.querySelector("[data-dj-proj]");

    var pillEl = appSec.querySelector("[data-dj-pill]");
    var resTitleEl = appSec.querySelector("[data-dj-res-title]");
    var faultBannerEl = appSec.querySelector("[data-dj-fault-banner]");
    var pillarAuditEl = appSec.querySelector("[data-dj-pillar-audit]");
    var xrayBarEl = appSec.querySelector("[data-dj-xray-bar]");
    var coachEl = appSec.querySelector("[data-dj-coach]");
    var flipBtn = appSec.querySelector("[data-dj-flip]");
    var nextBtn = appSec.querySelector("[data-dj-next]");

    var imgA = appSec.querySelector("[data-dj-img-a]");
    var imgB = appSec.querySelector("[data-dj-img-b]");
    var veilEl = appSec.querySelector("[data-dj-veil]");
    var posWrap = appSec.querySelector("[data-dj-pos]");
    var swingLineEl = appSec.querySelector("[data-dj-swing-line]");
    var swingTickEl = appSec.querySelector("[data-dj-swing-tick]");
    var swingRingEl = appSec.querySelector("[data-dj-swing-ring]");
    var rewardEl = appSec.querySelector("[data-dj-reward]");
    var riskEl = appSec.querySelector("[data-dj-risk]");
    var entryEl = appSec.querySelector("[data-dj-entry]");
    var exitLineEl = appSec.querySelector("[data-dj-exit-line]");
    var tick3rEl = appSec.querySelector("[data-dj-tick-3r]");
    var tick5rEl = appSec.querySelector("[data-dj-tick-5r]");
    var tagReward = appSec.querySelector("[data-dj-tag-reward]");
    var tagRisk = appSec.querySelector("[data-dj-tag-risk]");
    var tagEntry = appSec.querySelector("[data-dj-tag-entry]");
    var xrayLayer = appSec.querySelector("[data-dj-xray]");

    function phaseMeta(pNum) {
      for (var i = 0; i < state.phases.length; i++) {
        if (state.phases[i].phase === pNum) return state.phases[i];
      }
      return state.phases[0];
    }

    function hasTierAccessForPhase(pNum) {
      if (pNum === 0) return true;
      if (pNum <= 6) return state.tier === "full" || state.tier === "mentee";
      return state.tier === "mentee";
    }

    function isPhaseUnlocked(pNum) {
      if (!hasTierAccessForPhase(pNum)) return false;
      if (pNum === 0) return true;
      if (pNum === 1 && (state.tier === "full" || state.tier === "mentee")) return true;
      if (pNum === 7 && state.tier === "mentee") return true;
      return !!state.dossier.passed[String(pNum - 1)];
    }

    function stopShotClock() {
      if (state.clockInterval) {
        clearInterval(state.clockInterval);
        state.clockInterval = 0;
      }
    }

    function startShotClock() {
      stopShotClock();
      if (!timerEl) return;
      if (!state.clockEnabled) {
        timerEl.hidden = true;
        return;
      }
      state.clockLeft = 20;
      timerEl.hidden = false;
      timerEl.classList.remove("is-hot");
      timerEl.textContent = "CLOCK 20s";
      state.clockInterval = setInterval(function () {
        if (state.revealed || stageEl.hidden) {
          stopShotClock();
          return;
        }
        state.clockLeft = Math.max(0, state.clockLeft - 1);
        if (state.clockLeft === 0) {
          timerEl.textContent = "CLOCK 0s · ACT NOW";
          timerEl.classList.add("is-hot");
          stopShotClock();
        } else {
          timerEl.textContent = "CLOCK " + state.clockLeft + "s";
          if (state.clockLeft <= 5) timerEl.classList.add("is-hot");
        }
      }, 1000);
    }

    function currentBelt(clearedCount) {
      var cur = BELTS[0];
      for (var i = 0; i < BELTS.length; i++) {
        if (clearedCount >= BELTS[i].minCleared) cur = BELTS[i];
      }
      return cur;
    }

    function phaseStats(pNum) {
      var list = state.setupsByPhase[pNum] || [];
      var pm = phaseMeta(pNum);
      var wins = 0, losses = 0, netR = 0, chopForced = 0, faults = 0, answered = 0;
      var missed = [];
      for (var i = 0; i < list.length; i++) {
        var st = list[i];
        var res = state.dossier.results[String(st.id)];
        if (!res) continue;
        answered++;
        var rVal = typeof res.rDelta === "number" ? res.rDelta : (res.ok ? (st.win === "flat" ? 0 : 3) : -1);
        netR += rVal;
        if (res.ok) {
          wins++;
        } else {
          losses++;
          missed.push(st);
          if (!st.isDiagnostic && (st.belowASubtype === "C_CHOP" || st.win === "flat")) chopForced++;
          if (res.processFault) faults++;
        }
      }
      var minNetROk = (pm.passMinNetR === null || pm.passMinNetR === undefined) ? true : (netR >= pm.passMinNetR);
      var passOk = wins >= pm.passMin && (!pm.zeroChopReq || chopForced === 0) && minNetROk;
      return { total: list.length, answered: answered, wins: wins, losses: losses, netR: netR, chopForced: chopForced, faults: faults, minNetROk: minNetROk, passOk: passOk, missed: missed };
    }

    function computeGlobalMetrics() {
      var maxPhaseIdx = state.tier === "mentee" ? 10 : (state.tier === "full" ? 6 : 0);
      var totalPhases = maxPhaseIdx + 1;
      var cleared = 0, totalNetR = 0;
      var calTot = 0, calHit = 0;
      var diagTot = 0, diagHit = 0;
      var baTot = 0, baHit = 0;
      var chopTot = 0, chopHit = 0;
      var dirTot = 0, dirHit = 0;
      var trapTot = 0, trapHit = 0, hrTot = 0, hrHit = 0;
      var faultCnt = 0, logged = 0;

      for (var p = 0; p <= maxPhaseIdx; p++) {
        if (state.dossier.passed[String(p)]) cleared++;
        var list = state.setupsByPhase[p] || [];
        for (var i = 0; i < list.length; i++) {
          var st = list[i];
          var res = state.dossier.results[String(st.id)];
          if (!res) continue;
          logged++;
          var rVal = typeof res.rDelta === "number" ? res.rDelta : 0;
          totalNetR += rVal;
          if (res.processFault) faultCnt++;

          if (st.isDiagnostic) {
            diagTot++;
            if (res.ok) diagHit++;
            continue;
          }

          var tg = st.setupGrade || (st.win === "flat" ? "BELOW_A" : "A_PLUS");
          if (tg === "BELOW_A") {
            baTot++;
            if (res.ok) baHit++;
            if (st.belowASubtype === "C_CHOP" || st.win === "flat") {
              chopTot++;
              if (res.ok) chopHit++;
            }
          } else {
            dirTot++;
            if (res.pick === st.win) dirHit++;
            calTot++;
            if (res.exactGrade) calHit++;
          }

          if (p >= 7) {
            if (st.setupClass === "home_run" && tg !== "BELOW_A") {
              hrTot++;
              if (res.ok) hrHit++;
            } else if (st.setupClass === "trap_reversal" || st.setupClass === "stand_down" || tg === "BELOW_A") {
              trapTot++;
              if (res.ok) trapHit++;
            }
          }
        }
      }
      var belt = currentBelt(cleared);
      return {
        cleared: cleared, totalPhases: totalPhases, belt: belt, totalNetR: totalNetR, logged: logged,
        diagTot: diagTot, diagHit: diagHit,
        calTot: calTot, calHit: calHit,
        baTot: baTot, baHit: baHit,
        chopTot: chopTot, chopHit: chopHit,
        dirTot: dirTot, dirHit: dirHit,
        trapTot: trapTot, trapHit: trapHit,
        hrTot: hrTot, hrHit: hrHit,
        faultCnt: faultCnt
      };
    }

    function renderEquityCurveSvg() {
      if (!curveSvg) return;
      var hist = state.dossier.history || [];
      var W = 640, H = 160, padL = 46, padR = 16, padT = 18, padB = 22;
      var pts = [0];
      var run = 0;
      for (var i = 0; i < hist.length; i++) {
        run += Number(hist[i].rDelta || 0);
        pts.push(Math.round(run * 100) / 100);
      }
      var minV = Math.min(0, Math.min.apply(null, pts));
      var maxV = Math.max(3, Math.max.apply(null, pts));
      var span = Math.max(4, maxV - minV);
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;
      var xOf = function (idx) {
        return pts.length <= 1 ? padL : (padL + (idx / (pts.length - 1)) * plotW);
      };
      var yOf = function (v) {
        return padT + ((maxV - v) / span) * plotH;
      };
      var yZero = yOf(0);

      var svgParts = [];
      svgParts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#071120"/>');
      svgParts.push('<line x1="' + padL + '" y1="' + yZero.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yZero.toFixed(1) + '" stroke="rgba(203,213,225,0.28)" stroke-dasharray="4 4" stroke-width="1"/>');
      svgParts.push('<text x="6" y="' + (padT + 4) + '" fill="#94A3B8" font-family="IBM Plex Mono,monospace" font-size="10">' + fmtR(maxV) + '</text>');
      svgParts.push('<text x="6" y="' + (yZero + 3).toFixed(1) + '" fill="#CBD5E1" font-family="IBM Plex Mono,monospace" font-size="10">0.00R</text>');
      if (minV < -0.1) {
        svgParts.push('<text x="6" y="' + (H - padB + 4) + '" fill="#FCA5A5" font-family="IBM Plex Mono,monospace" font-size="10">' + fmtR(minV) + '</text>');
      }

      if (pts.length <= 1) {
        svgParts.push('<text x="' + (padL + plotW / 2) + '" y="' + (H / 2 + 4) + '" text-anchor="middle" fill="#94A3B8" font-family="IBM Plex Mono,monospace" font-size="11">COMPLETE YOUR FIRST DRILL TO PLOT LIVE NET-R EQUITY</text>');
      } else {
        var coords = [];
        for (var j = 0; j < pts.length; j++) {
          coords.push(xOf(j).toFixed(1) + "," + yOf(pts[j]).toFixed(1));
        }
        svgParts.push('<polyline fill="none" stroke="#E8B84F" stroke-width="2.2" stroke-linejoin="round" points="' + coords.join(" ") + '"/>');
        var lastX = xOf(pts.length - 1), lastY = yOf(pts[pts.length - 1]);
        svgParts.push('<circle cx="' + lastX.toFixed(1) + '" cy="' + lastY.toFixed(1) + '" r="4" fill="#E8B84F" stroke="#071120" stroke-width="1.5"/>');
        svgParts.push('<text x="' + (W - padR) + '" y="' + (H - 6) + '" text-anchor="end" fill="#E8B84F" font-family="IBM Plex Mono,monospace" font-size="10">' + hist.length + ' DRILLS · CUR ' + fmtR(pts[pts.length - 1]) + '</text>');
      }
      curveSvg.innerHTML = svgParts.join("");
    }

    function renderDossierPanel() {
      var g = computeGlobalMetrics();
      if (dosRankEl) {
        var sWord = g.logged === 1 ? "Setup" : "Setups";
        var fWord = g.faultCnt === 1 ? "Process Fault" : "Process Faults";
        dosRankEl.textContent = g.belt.name + " · " + g.logged + " " + sWord + " Logged · " + g.faultCnt + " " + fWord;
      }
      if (beltsWrap) {
        beltsWrap.innerHTML = BELTS.map(function (b) {
          var earned = g.cleared >= b.minCleared;
          var isCur = g.belt.name === b.name;
          return '<div class="dj-belt" data-earned="' + (earned ? "true" : "false") + '" data-cur="' + (isCur ? "true" : "false") + '">' + b.short + '</div>';
        }).join("");
      }
      if (metersWrap) {
        var pct = function (h, t) { return t > 0 ? Math.round((h / t) * 100) : 0; };
        var calP = pct(g.calHit, g.calTot);
        var dgP = pct(g.diagHit, g.diagTot);
        var baP = pct(g.baHit, g.baTot);
        var chP = pct(g.chopHit, g.chopTot);
        var drP = pct(g.dirHit, g.dirTot);
        var rBar = Math.max(4, Math.min(100, Math.round(((g.totalNetR + 10) / 140) * 100)));
        var rows = [
          { lbl: "A+ / A Sniper Grade Calibration", val: g.calTot ? (calP + "% (" + g.calHit + "/" + g.calTot + ")") : "0% (0/0)", w: calP, em: calP >= 75 },
          { lbl: "Below-A Trap Refusal Discipline", val: g.baTot ? (baP + "% (" + g.baHit + "/" + g.baTot + ")") : "0% (0/0)", w: baP, em: baP >= 80 },
          { lbl: "Diagnostic Eye Calibration (P1 to P3)", val: g.diagTot ? (dgP + "% (" + g.diagHit + "/" + g.diagTot + ")") : "0% (0/0)", w: dgP, em: dgP >= 75 },
          { lbl: "Directional Strike Accuracy", val: g.dirTot ? (drP + "% (" + g.dirHit + "/" + g.dirTot + ")") : "0% (0/0)", w: drP, em: drP >= 75 },
          { lbl: "Cumulative Wave-Ride Net R", val: fmtR(g.totalNetR) + " · Faults: " + g.faultCnt, w: rBar, em: g.totalNetR > 0 }
        ];
        metersWrap.innerHTML = rows.map(function (r) {
          return '<div class="dj-meter-row"><div class="dj-meter-head"><span>' + r.lbl + '</span><b>' + r.val + '</b></div>' +
            '<div class="dj-meter-track"><div class="dj-meter-fill' + (r.em ? ' is-em' : '') + '" style="width:' + r.w + '%"></div></div></div>';
        }).join("");
      }
      renderEquityCurveSvg();
    }

    function renderSessionHeader() {
      var g = computeGlobalMetrics();
      if (tierPill) {
        tierPill.setAttribute("data-tier", state.tier);
        if (state.tier === "mentee") tierPill.textContent = "TIER 3 · 1:1 MENTEE VAULT (116 SETUPS)";
        else if (state.tier === "full") tierPill.textContent = "TIER 2 · PAID DESK SUITE (66 SETUPS)";
        else tierPill.textContent = "TIER 1 · 7-DAY TRIAL FLIGHT DECK (PHASE 0)";
      }
      if (rankEl) rankEl.textContent = g.belt.name;
      if (netREl) netREl.textContent = fmtR(g.totalNetR);
      if (clearedEl) clearedEl.textContent = g.cleared + "/" + g.totalPhases + (g.totalPhases === 1 ? " Phase" : " Phases");
      renderDossierPanel();
    }

    function buildPhaseButton(pm) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dj-ph-btn";
      btn.setAttribute("data-dj-phase", String(pm.phase));
      var tierOk = hasTierAccessForPhase(pm.phase);
      var unlocked = isPhaseUnlocked(pm.phase);
      var passed = !!state.dossier.passed[String(pm.phase)];
      var stAttr = "locked";
      if (!tierOk && pm.phase >= 7) stAttr = "mentee-locked";
      else if (!tierOk && pm.phase >= 1 && pm.phase <= 6) stAttr = "paid-locked";
      else if (state.mode === "phase" && pm.phase === state.activePhase && unlocked) stAttr = "active";
      else if (passed) stAttr = "passed";
      else if (unlocked) stAttr = "open";
      btn.setAttribute("data-st", stAttr);
      var statusTxt = passed
        ? "Cleared"
        : (unlocked
          ? (pm.phase === 0 ? "10 Full-Stack Setups · All 5 Tools Live (Gold, Silver, NQ1, BTCUSD, CL1, EURUSD)" : (pm.count + " Setups"))
          : (!tierOk ? (pm.phase >= 7 ? "1:1 Mentorship" : "Paid Desk Suite") : ("Pass P" + (pm.phase - 1))));
      var gateLbl = "Gate " + pm.passMin + "/" + pm.count + (pm.passMinNetR ? (" · +" + pm.passMinNetR + "R") : "");
      btn.innerHTML =
        '<span class="dj-ph-k">' + pm.shortTitle + '</span>' +
        '<span class="dj-ph-n">' + gateLbl + '</span>' +
        '<span class="dj-ph-m">' + statusTxt + '</span>';
      btn.addEventListener("click", function () {
        state.mode = "phase";
        if (morningBtn) morningBtn.setAttribute("aria-pressed", "false");
        selectPhase(pm.phase, true);
      });
      return btn;
    }

    function renderPhaseBar() {
      if (phasesTrialWrap) phasesTrialWrap.innerHTML = "";
      if (phasesWrap) phasesWrap.innerHTML = "";
      if (phasesMenteeWrap) phasesMenteeWrap.innerHTML = "";
      state.phases.forEach(function (pm) {
        var btn = buildPhaseButton(pm);
        if (pm.phase === 0 && phasesTrialWrap) phasesTrialWrap.appendChild(btn);
        else if (pm.phase >= 1 && pm.phase <= 6 && phasesWrap) phasesWrap.appendChild(btn);
        else if (pm.phase >= 7 && phasesMenteeWrap) phasesMenteeWrap.appendChild(btn);
      });
    }

    function swapImagePair(elA, elB, frontFlagKey, blobUrl, altText) {
      var inc = state[frontFlagKey] ? elB : elA;
      var out = state[frontFlagKey] ? elA : elB;
      if (altText) inc.setAttribute("alt", altText);
      function done() {
        inc.classList.add("is-front");
        out.classList.remove("is-front");
        state[frontFlagKey] = !state[frontFlagKey];
      }
      inc.onload = done;
      inc.src = blobUrl;
      if (inc.complete && inc.naturalWidth > 0) done();
    }

    /* =======================================================================
       SYSTEM 1: ANNOTATED 4-STEP SENSEI KATA ROOM
       ======================================================================= */
    async function renderKataStep(pNum, stepIdx) {
      var pm = phaseMeta(pNum);
      var kata = pm && pm.phaseKata;
      if (!kata || !kata.steps || !kata.steps.length) {
        startPhaseDrills(pNum, false);
        return;
      }
      state.kataStepIdx = Math.max(0, Math.min(kata.steps.length - 1, stepIdx));
      var cur = kata.steps[state.kataStepIdx];

      kataClockEl.textContent = kata.blueprintClock;
      kataMoveEl.textContent = kata.moveName;
      kataTagEl.textContent = cur.phaseLabel + " · STEP " + cur.step + " OF " + kata.steps.length;
      kataTitleEl.textContent = cur.title;
      kataNoteEl.textContent = cur.note;
      kataPrevBtn.disabled = state.kataStepIdx === 0;
      kataNextBtn.textContent = state.kataStepIdx < kata.steps.length - 1 ? "Next Kata Step \u2192" : "Enter Phase " + pNum + " Sparring \u2192";

      kataStepsWrap.innerHTML = "";
      kata.steps.forEach(function (stObj, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dj-kata-step-btn";
        b.setAttribute("data-dj-kata-step", String(stObj.step));
        b.setAttribute("aria-pressed", i === state.kataStepIdx ? "true" : "false");
        b.textContent = stObj.step + " · " + stObj.phaseLabel.replace(/^(?:STEP|PIN)\s+\d+\s*·\s*/i, "");
        b.addEventListener("click", function () { renderKataStep(pNum, i); });
        kataStepsWrap.appendChild(b);
      });

      kataPinsWrap.innerHTML = "";
      kata.steps.forEach(function (stObj, i) {
        if (i > state.kataStepIdx) return;
        var pin = document.createElement("button");
        pin.type = "button";
        pin.className = "dj-kata-pin" + (i === state.kataStepIdx ? " is-active" : "");
        pin.style.left = stObj.xPct.toFixed(2) + "%";
        pin.style.top = stObj.yPct.toFixed(2) + "%";
        pin.textContent = String(stObj.step);
        pin.setAttribute("aria-label", stObj.phaseLabel + ": " + stObj.title);
        pin.addEventListener("click", function () { renderKataStep(pNum, i); });
        kataPinsWrap.appendChild(pin);
      });

      try {
        var imgUrl = await fetchDecryptWebpUrl(cur.showAfter ? kata.blueprintAfter : kata.blueprintBefore, pNum);
        swapImagePair(kataImgA, kataImgB, "kataFrontA", imgUrl, kata.blueprintClock + " " + cur.phaseLabel);
        fetchDecryptWebpUrl(kata.blueprintAfter, pNum).catch(function () {});
      } catch (e) {}
    }

    function openSenseiKata(pNum) {
      stopShotClock();
      briefBox.hidden = true;
      lockBox.hidden = true;
      stageEl.hidden = true;
      kataSec.hidden = false;
      state.dossier.kataSeen[String(pNum)] = true;
      saveDossier();
      renderKataStep(pNum, 0);
    }

    /* =======================================================================
       SYSTEM 2: 5-PILLAR PRE-FLIGHT SCAN CHIPS
       ======================================================================= */
    function renderScanChips(st, pm) {
      state.scanChecked = {};
      state.scanOptOpen = false;
      var keys = (pm && pm.activePillars) ? pm.activePillars : ["fan", "hinge", "gate", "ratchet", "furnace"];
      var scanMode = state.mode === "morning"
        ? (state.tier === "trial" ? "required" : "optional")
        : ((pm && pm.scanMode) || "hidden");

      if (scanMode === "hidden") {
        scanWrap.hidden = true;
        scanOptWrap.hidden = true;
        return;
      }

      scanChipsWrap.innerHTML = "";
      var labels = { fan: "Fan Gravity & Stretch", hinge: "Hinge 3-Job Spatial Map", gate: "Gate Tape Sponsorship", ratchet: "Ratchet Polarity & Carry", furnace: "Furnace Stop Fuel" };
      function updateTally() {
        var cnt = 0;
        for (var i = 0; i < keys.length; i++) if (state.scanChecked[keys[i]]) cnt++;
        scanTallyEl.textContent = cnt + "/" + keys.length + " Pillars Scanned";
      }
      keys.forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dj-scan-chip";
        b.setAttribute("data-dj-pillar-chip", k);
        b.setAttribute("aria-pressed", "false");
        b.textContent = labels[k] || k;
        b.addEventListener("click", function () {
          state.scanChecked[k] = !state.scanChecked[k];
          b.setAttribute("aria-pressed", state.scanChecked[k] ? "true" : "false");
          updateTally();
        });
        scanChipsWrap.appendChild(b);
      });
      updateTally();

      if (scanMode === "required") {
        scanWrap.hidden = false;
        scanOptWrap.hidden = true;
      } else {
        scanWrap.hidden = true;
        scanOptWrap.hidden = false;
        scanOptBtn.setAttribute("aria-pressed", "false");
        scanOptBtn.textContent = "Show Optional Pre-Flight Scan";
      }
    }

    function hasRatchetActive(st) {
      if (!st) return false;
      return st.phase === 0 || st.phase >= 4;
    }

    function clampPct(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function updateGradeButtonLabels(st) {
      if (btnGradeAP) {
        btnGradeAP.textContent = "Grade A+ · Ribbon-Kiss / Knuckle Ignition (1.0R · Wave Ride)";
      }
      if (btnGradeA) {
        btnGradeA.textContent = "Grade A · Macro Ribbon Shelf Reload (0.75R · Wave Ride)";
      }
      if (btnGradeBA) {
        btnGradeBA.textContent = "Below-A · Stand Down / Refuse (0.0R)";
      }
    }

    /* =======================================================================
       SYSTEM 3 + 4: SNIPER DUAL-LINE STOP & WAVE-RIDE EXIT OVERLAY + X-RAY PINS
       ======================================================================= */
    function renderPositionBox(st, side, forceWinReveal) {
      if (!posWrap || !rewardEl || !riskEl || !entryEl) return;
      if (!side || side === "flat" || st.isDiagnostic) {
        posWrap.hidden = true;
        if (exitLineEl) exitLineEl.hidden = true;
        if (tick3rEl) tick3rEl.hidden = true;
        if (tick5rEl) tick5rEl.hidden = true;
        return;
      }
      var isLong = side === "long";
      var riskMult = (forceWinReveal ? (st.setupGrade === "A" ? 0.75 : 1.0) : (state.selectedGrade === "A" ? 0.75 : 1.0));
      var leftPct = st.decX;
      var fullWidthPct = Math.max(14, st.endX - st.decX);
      var entryY = st.entryY;
      var stopY = isLong ? st.lStopY : st.sStopY;
      var seamY = isLong ? (typeof st.lSeamY === "number" ? st.lSeamY : stopY) : (typeof st.sSeamY === "number" ? st.sSeamY : stopY);
      var stopPx = isLong ? st.lStop : st.sStop;
      var isPostWave = (state.revealed || forceWinReveal) && (side === st.win) && (st.setupGrade === "A_PLUS" || st.setupGrade === "A") && (st.exitReason === "wave_exit") && (typeof st.exitX === "number") && (typeof st.exitY === "number");

      var widthPct = isPostWave ? Math.max(5.5, Math.min(fullWidthPct, st.exitX - leftPct)) : fullWidthPct;
      var waveEndY;
      if (isPostWave) {
        waveEndY = st.exitY;
      } else {
        var rawT5 = isLong ? st.lTgt5Y : st.sTgt5Y;
        var rawT3 = isLong ? st.lTgtY : st.sTgtY;
        waveEndY = clampPct(typeof rawT5 === "number" ? rawT5 : rawT3, 3.5, 95.5);
      }

      var rewTop = Math.min(entryY, waveEndY);
      var rewH = Math.max(2.4, Math.abs(entryY - waveEndY));
      var rskTop = Math.min(entryY, stopY);
      var rskH = Math.max(1.8, Math.abs(entryY - stopY));

      rewardEl.classList.toggle("is-open-wave", !isPostWave);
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

      /* Crisp Dual-Line Band seam pointer hugging (decX - 2.6%, seamY) */
      var dlTickX = Math.max(4.0, leftPct - 2.8);
      if (swingLineEl && swingTickEl && swingRingEl) {
        swingLineEl.style.left = dlTickX.toFixed(3) + "%";
        swingLineEl.style.width = Math.max(0.8, leftPct - dlTickX).toFixed(3) + "%";
        swingLineEl.style.top = stopY.toFixed(3) + "%";
        swingLineEl.hidden = false;

        swingTickEl.style.left = dlTickX.toFixed(3) + "%";
        swingTickEl.style.top = Math.min(seamY, stopY).toFixed(3) + "%";
        swingTickEl.style.height = Math.max(0.4, Math.abs(stopY - seamY)).toFixed(3) + "%";
        swingTickEl.hidden = false;

        swingRingEl.style.left = dlTickX.toFixed(3) + "%";
        swingRingEl.style.top = seamY.toFixed(3) + "%";
        swingRingEl.hidden = false;
      }

      /* Vertical Dual-Line Exit marker post-reveal */
      if (exitLineEl) {
        if (isPostWave) {
          var exTop = Math.min(entryY, waveEndY, stopY);
          var exBot = Math.max(entryY, waveEndY, stopY);
          exitLineEl.style.left = st.exitX.toFixed(3) + "%";
          exitLineEl.style.top = Math.max(2, exTop - 1.5).toFixed(3) + "%";
          exitLineEl.style.height = Math.min(96, Math.max(10, exBot - exTop + 3.0)).toFixed(3) + "%";
          exitLineEl.hidden = false;
        } else {
          exitLineEl.hidden = true;
        }
      }

      /* Optional +3R and +5R dotted reference ladder ticks inside/along the wave box */
      var t3Y = isLong ? st.lTgtY : st.sTgtY;
      var t5Y = isLong ? st.lTgt5Y : st.sTgt5Y;
      if (tick3rEl) {
        if (typeof t3Y === "number" && t3Y > 3.5 && t3Y < 94.5) {
          tick3rEl.style.left = leftPct.toFixed(3) + "%";
          tick3rEl.style.width = widthPct.toFixed(3) + "%";
          tick3rEl.style.top = t3Y.toFixed(3) + "%";
          tick3rEl.hidden = false;
        } else tick3rEl.hidden = true;
      }
      if (tick5rEl) {
        if (typeof t5Y === "number" && t5Y > 3.5 && t5Y < 94.5) {
          tick5rEl.style.left = leftPct.toFixed(3) + "%";
          tick5rEl.style.width = widthPct.toFixed(3) + "%";
          tick5rEl.style.top = t5Y.toFixed(3) + "%";
          tick5rEl.hidden = false;
        } else tick5rEl.hidden = true;
      }

      var compact = window.innerWidth < 600;
      var tagLeft = (leftPct + 0.6).toFixed(3) + "%";
      if (tagReward) {
        if (isPostWave) {
          var scaledR = Number(st.realizedWaveR || 0) * riskMult;
          var exitBarsTxt = st.exitBars + (st.exitBars === 1 ? " BAR" : " BARS");
          tagReward.textContent = compact
            ? ("DL EXIT +" + scaledR.toFixed(2) + "R")
            : ("DUAL-LINE EXIT · +" + scaledR.toFixed(2) + "R (" + exitBarsTxt + " · " + fmtPx(st.exitPrice, st.dec) + ")");
        } else {
          tagReward.textContent = compact
            ? ("WAVE RIDE (DL EXIT)")
            : ("WAVE RIDE (3R / 5R+ · EXIT ON DUAL-LINE CLOSE)");
        }
        tagReward.style.left = tagLeft;
        tagReward.style.top = Math.max(2.5, Math.min(88, isLong ? (rewTop + 1.2) : (rewTop + rewH - (compact ? 6.8 : 5.2)))).toFixed(3) + "%";
      }
      if (tagRisk) {
        var dlWord = isLong ? "UNDER DUAL-LINE" : "ABOVE DUAL-LINE";
        tagRisk.textContent = compact
          ? ("-" + riskMult.toFixed(2) + "R DL " + fmtPx(stopPx, st.dec))
          : ("STOP -" + riskMult.toFixed(2) + "R · " + dlWord + " (" + fmtPx(stopPx, st.dec) + ")");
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

    function setActiveXrayPin(st, num) {
      state.activeXrayNum = num;
      var pins = st.xrayPins || [];
      var target = null;
      for (var i = 0; i < pins.length; i++) if (pins[i].num === num) target = pins[i];
      [].slice.call(xrayLayer.querySelectorAll("[data-dj-xray-pin]")).forEach(function (el) {
        el.classList.toggle("is-active", Number(el.getAttribute("data-dj-xray-pin")) === num);
      });
      [].slice.call(coachEl.querySelectorAll("[data-dj-xray-row]")).forEach(function (el) {
        el.classList.toggle("is-active", Number(el.getAttribute("data-dj-xray-row")) === num);
      });
      if (target && xrayBarEl) {
        xrayBarEl.innerHTML = '<b>PIN ' + target.num + ' · ' + target.title + '</b>' + target.note;
        xrayBarEl.hidden = false;
      }
    }

    function renderXrayPins(st) {
      if (!xrayLayer) return;
      xrayLayer.innerHTML = "";
      var pins = st.xrayPins || [];
      if (!pins.length) {
        xrayLayer.hidden = true;
        if (xrayBarEl) xrayBarEl.hidden = true;
        return;
      }
      pins.forEach(function (p) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dj-xray-pin";
        btn.setAttribute("data-dj-xray-pin", String(p.num));
        btn.style.left = p.xPct.toFixed(2) + "%";
        btn.style.top = p.yPct.toFixed(2) + "%";
        btn.textContent = String(p.num);
        btn.setAttribute("aria-label", "X-Ray Pin " + p.num + ": " + p.title);
        btn.addEventListener("click", function () { setActiveXrayPin(st, p.num); });
        btn.addEventListener("mouseenter", function () { setActiveXrayPin(st, p.num); });
        xrayLayer.appendChild(btn);
      });
      xrayLayer.hidden = false;
      setActiveXrayPin(st, 2);
    }

    function renderDots() {
      if (!dotsEl) return;
      dotsEl.innerHTML = "";
      for (var i = 0; i < state.queue.length; i++) {
        var st = state.queue[i];
        var d = document.createElement("span");
        d.className = "pbs-dot";
        var res = state.mode === "morning" ? state.morningResults[i] : state.dossier.results[String(st.id)];
        if (i === state.qIdx && gateCheckEl.hidden) d.setAttribute("data-st", "cur");
        else if (res && res.processFault) d.setAttribute("data-st", "fault");
        else if (res && res.ok) d.setAttribute("data-st", "win");
        else if (res && !res.ok) d.setAttribute("data-st", "loss");
        else d.setAttribute("data-st", "todo");
        dotsEl.appendChild(d);
      }
    }

    function showBriefing(pNum) {
      stopShotClock();
      var pm = phaseMeta(pNum);
      lockBox.hidden = true;
      stageEl.hidden = true;
      kataSec.hidden = true;
      briefK.textContent = (pm.phase === 0 ? "7-Day Trial Flight Deck" : ("Phase " + pm.phase + " of 10")) + " · " + pm.assets;
      briefH.textContent = pm.theoryTitle || pm.title;
      briefList.innerHTML = (pm.theoryPoints || []).map(function (pt) { return "<li>" + pt + "</li>"; }).join("");
      var gateExtra = (pm.zeroChopReq ? " + 0 Muted-Chop Clicks" : "") + (pm.passMinNetR ? (" + Min +" + pm.passMinNetR + ".0R Net") : "");
      briefMeta.textContent = "Pass Gate: " + pm.passMin + "/" + pm.count + gateExtra;
      briefStartBtn.textContent = "Begin Phase " + pm.phase + " Sparring (" + pm.count + " Setups) \u2192";
      briefBox.hidden = false;
    }

    function showLockedPanel(pNum) {
      stopShotClock();
      var pm = phaseMeta(pNum);
      briefBox.hidden = true;
      stageEl.hidden = true;
      kataSec.hidden = true;
      if (pNum >= 7 && state.tier !== "mentee") {
        lockK.textContent = "1:1 Mentorship Vault · Phases 7 to 10 (50 Unhinted Senior Drills)";
        lockH.textContent = pm.title + " · 1:1 Mentorship Vault";
        lockP.textContent = "Phases 7 to 10 test unhinted trap discrimination, B-Mirage restraint, and blind multi-asset execution across 50 locked-scale TradingView charts. Access unlocks inside 1:1 Private Desk Mentorship.";
        if (lockCta) { lockCta.href = "mentorship.html"; lockCta.textContent = "Explore 1:1 Mentorship"; lockCta.hidden = false; }
      } else if (state.tier === "trial" && pNum >= 1 && pNum <= 6) {
        lockK.textContent = "Paid Desk Suite Paywall · Phases 1 to 6 (56 Component-by-Component Setups)";
        lockH.textContent = pm.title + " · Paid Desk Suite Members";
        lockP.textContent = "Phases 1 to 6 isolate every instrument step by step (The Fan, +The Hinge, +The Gate, +The Ratchet, +The Furnace, and Multi-Asset Certification) across 56 locked-scale charts. They unlock automatically with your same login once paid Desk Suite membership settles, or message hello@thesimplifier7.com for instant activation.";
        if (lockCta) { lockCta.href = "start.html"; lockCta.textContent = "Start 7-day free trial"; lockCta.hidden = false; }
      } else {
        var prev = phaseMeta(pNum - 1);
        lockK.textContent = "Sequential Progression Gate";
        lockH.textContent = "Clear " + prev.shortTitle + " to Unlock " + pm.shortTitle;
        lockP.textContent = "Score at least " + prev.passMin + "/" + prev.count + (prev.zeroChopReq ? " with zero forced muted-chop trades" : "") + (prev.passMinNetR ? (" and +" + prev.passMinNetR + ".0R net") : "") + " in Phase " + prev.phase + " to unlock Phase " + pm.phase + ".";
        if (lockCta) lockCta.hidden = true;
      }
      lockBox.hidden = false;
    }

    function selectPhase(pNum, allowAutoKata) {
      state.activePhase = pNum;
      state.mode = "phase";
      if (morningBtn) morningBtn.setAttribute("aria-pressed", "false");
      renderPhaseBar();
      if (!isPhaseUnlocked(pNum)) {
        showLockedPanel(pNum);
        return;
      }
      state.lastOpenPhase = pNum;
      var pm = phaseMeta(pNum);
      if (allowAutoKata && pm && pm.phaseKata && !state.dossier.kataSeen[String(pNum)]) {
        openSenseiKata(pNum);
      } else {
        showBriefing(pNum);
      }
    }

    function startPhaseDrills(pNum, missedOnly) {
      state.mode = "phase";
      if (morningBtn) morningBtn.setAttribute("aria-pressed", "false");
      var allList = state.setupsByPhase[pNum] || [];
      var ps = phaseStats(pNum);
      state.queue = (missedOnly && ps.missed.length) ? ps.missed.slice() : allList.slice();
      state.isRetryQueue = !!(missedOnly && ps.missed.length);
      state.qIdx = 0;
      briefBox.hidden = true;
      lockBox.hidden = true;
      kataSec.hidden = true;
      stageEl.hidden = false;
      renderCurrentSetup();
    }

    /* =======================================================================
       SYSTEM 6: 4-MINUTE MORNING 5-CHART KATA (2 A+ · 1 A · 1 B-Mirage · 1 C-Chop)
       ======================================================================= */
    function startMorningKata() {
      var maxP = state.tier === "mentee" ? 10 : (state.tier === "full" ? 6 : 0);
      var pool = [];
      for (var p = 0; p <= maxP; p++) {
        if (!isPhaseUnlocked(p)) continue;
        var lst = state.setupsByPhase[p] || [];
        for (var i = 0; i < lst.length; i++) {
          if (!lst[i].isDiagnostic) pool.push(lst[i]);
        }
      }
      function pickN(arr, n, used) {
        var avail = arr.filter(function (x) { return !used[x.id]; });
        /* Deterministic light rotation using morningCompleted so each morning deals a fresh hand */
        var shift = (state.dossier.morningCompleted * 3) % Math.max(1, avail.length);
        var out = [];
        for (var k = 0; k < Math.min(n, avail.length); k++) {
          var item = avail[(shift + k) % avail.length];
          used[item.id] = true;
          out.push(item);
        }
        return out;
      }
      var used = {};
      var hand = []
        .concat(pickN(pool.filter(function (s) { return s.setupGrade === "A_PLUS"; }), 2, used))
        .concat(pickN(pool.filter(function (s) { return s.setupGrade === "A"; }), 1, used))
        .concat(pickN(pool.filter(function (s) { return s.belowASubtype === "B_MIRAGE"; }), 1, used))
        .concat(pickN(pool.filter(function (s) { return s.belowASubtype === "C_CHOP"; }), 1, used));
      while (hand.length < 5 && pool.length > hand.length) {
        var extra = pickN(pool, 1, used);
        if (!extra.length) break;
        hand.push(extra[0]);
      }

      state.mode = "morning";
      state.morningHand = hand;
      state.morningResults = [];
      state.queue = hand.slice();
      state.qIdx = 0;
      state.isRetryQueue = false;
      if (morningBtn) morningBtn.setAttribute("aria-pressed", "true");
      briefBox.hidden = true;
      lockBox.hidden = true;
      kataSec.hidden = true;
      stageEl.hidden = false;
      renderPhaseBar();
      renderCurrentSetup();
    }

    async function renderCurrentSetup() {
      var st = state.queue[state.qIdx];
      var pm = phaseMeta(st.phase);
      state.selectedDiagIdx = -1;
      state.selectedGrade = "";
      state.selectedSide = "";
      state.displaySide = "";
      state.revealed = false;

      clockEl.textContent = state.mode === "morning"
        ? ("MORNING 5-CHART KATA · CARD " + (state.qIdx + 1) + " OF " + state.queue.length + " · " + st.symbol + " (" + st.tf.toUpperCase() + ")")
        : st.clock;
      studiesEl.textContent = pm.studiesLabel;
      archEl.textContent = state.mode === "morning"
        ? ("Morning Warmup " + (state.qIdx + 1) + " of " + state.queue.length + " · Blind Sniper Calibration")
        : ((state.isRetryQueue ? "Retry Drill " : (st.isDiagnostic ? "Diagnostic Drill " : "Setup ")) + (state.qIdx + 1) + " of " + state.queue.length + " · " + st.archetype);
      qEl.textContent = state.mode === "morning"
        ? ("Confirmed bar close at " + fmtPx(st.entry, st.dec) + " (" + st.ts + "). Grade A+ (Ribbon-Kiss / Knuckle ignition), A (Macro Ribbon shelf reload), or Below-A Refuse.")
        : st.question;
      qEl.hidden = false;

      renderScanChips(st, pm);

      if (st.isDiagnostic) {
        if (gradeBar) gradeBar.hidden = true;
        if (strikeBar) strikeBar.hidden = true;
        if (diagBar) diagBar.hidden = false;
        var opts = st.diagOptions || ["Option A", "Option B", "Option C"];
        diagOptBtns.forEach(function (b, idxOpt) {
          b.textContent = opts[idxOpt] || "";
          b.setAttribute("aria-pressed", "false");
        });
        if (diagRunBtn) diagRunBtn.disabled = true;
        projEl.textContent = "Diagnostic Eye-Calibration (Zero Trades Without The Ratchet): Select the exact structural state at confirmed bar close, then reveal 40 bars.";
      } else {
        if (diagBar) diagBar.hidden = true;
        if (gradeBar) gradeBar.hidden = false;
        if (strikeBar) strikeBar.hidden = false;
        updateGradeButtonLabels(st);
        gradeBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btnLong.setAttribute("aria-pressed", "false");
        btnShort.setAttribute("aria-pressed", "false");
        btnLong.disabled = true;
        btnShort.disabled = true;
        btnLong.textContent = "Long Sniper (Locked)";
        btnShort.textContent = "Short Sniper (Locked)";
        runBtn.disabled = true;
        runBtn.textContent = "Execute Bar Close \u2192";
        projEl.textContent = "Step 1: Grade A+ (with-trend Ribbon-Kiss or Dual-Line Knuckle ignition), A (Macro Ribbon shelf reload), or Below-A Refuse before touching directional triggers.";
      }

      stepA.hidden = false;
      stepB.hidden = true;
      gateCheckEl.hidden = true;
      if (xrayLayer) { xrayLayer.hidden = true; xrayLayer.innerHTML = ""; }
      if (xrayBarEl) xrayBarEl.hidden = true;
      if (faultBannerEl) faultBannerEl.hidden = true;
      veilEl.style.left = (st.maskX + 1.4).toFixed(2) + "%";
      veilEl.hidden = false;
      renderPositionBox(st, "");
      renderDots();
      startShotClock();

      try {
        var bUrl = await fetchDecryptWebpUrl(st.beforeEnc, st.phase);
        swapImagePair(imgA, imgB, "frontA", bUrl, "Real TradingView chart " + st.clock + " before resolution");
        fetchDecryptWebpUrl(st.afterEnc, st.phase).catch(function () {});
        if (state.qIdx + 1 < state.queue.length) {
          var nxt = state.queue[state.qIdx + 1];
          fetchDecryptWebpUrl(nxt.beforeEnc, nxt.phase).catch(function () {});
        }
      } catch (e) {
        projEl.textContent = "Decryption error loading chart plate. Please reload and sign in again.";
      }
    }

    function selectDiagOption(idxOpt) {
      if (state.revealed) return;
      var st = state.queue[state.qIdx];
      if (!st || !st.isDiagnostic) return;
      state.selectedDiagIdx = idxOpt;
      diagOptBtns.forEach(function (b, i) {
        b.setAttribute("aria-pressed", i === idxOpt ? "true" : "false");
      });
      if (diagRunBtn) diagRunBtn.disabled = false;
      var opts = st.diagOptions || [];
      projEl.textContent = "Selected: " + (opts[idxOpt] || "") + " · Tap Reveal Next 40 Bars to verify structural behavior.";
    }

    async function revealDiagnostic() {
      var st = state.queue[state.qIdx];
      if (!st || !st.isDiagnostic || state.selectedDiagIdx < 0 || state.revealed) return;
      stopShotClock();
      state.revealed = true;

      var isOk = (state.selectedDiagIdx === st.diagCorrectIdx);
      var rec = {
        id: st.id, phase: st.phase, isDiagnostic: true,
        diagPick: state.selectedDiagIdx, diagCorrectIdx: st.diagCorrectIdx,
        ok: isOk, exactGrade: isOk, processFault: false, rDelta: 0.0,
        setupClass: "diagnostic", blindSpot: st.blindSpot, ts: Date.now()
      };
      state.dossier.results[String(st.id)] = rec;
      state.dossier.history.push(rec);
      saveDossier();
      renderSessionHeader();

      veilEl.hidden = true;
      try {
        var aUrl = await fetchDecryptWebpUrl(st.afterEnc, st.phase);
        swapImagePair(imgA, imgB, "frontA", aUrl, "Real TradingView chart " + st.clock + " after 40-bar diagnostic reveal");
      } catch (e) {}

      renderPositionBox(st, "");
      renderXrayPins(st);
      stepA.hidden = true;
      pillEl.setAttribute("data-out", isOk ? "win" : "loss");
      pillEl.textContent = isOk ? "EYE CALIBRATED · STRUCTURE VERIFIED (DIAGNOSTIC)" : "MISREAD STRUCTURE · REVIEW PINS 1 TO 3";
      resTitleEl.textContent = isOk ? st.winTitle : st.lossTitle;
      if (faultBannerEl) faultBannerEl.hidden = true;

      if (pillarAuditEl) {
        var pm = phaseMeta(st.phase);
        var aKeys = (pm && pm.activePillars) || ["fan"];
        var pil = st.pillars || {};
        pillarAuditEl.innerHTML = aKeys.map(function (k) {
          var pObj = pil[k] || { ok: true, label: k };
          return '<span class="dj-pa-chip" data-ok="' + (pObj.ok ? "true" : "false") + '">' + (pObj.label || k) + ': ' + (pObj.ok ? "CLEAR" : "WALL/VETO") + '</span>';
        }).join("");
      }

      var bullets = isOk ? st.winBullets : st.lossBullets;
      coachEl.innerHTML = "";
      bullets.forEach(function (bHtml, idx) {
        var li = document.createElement("li");
        var pinNum = Math.min(3, idx + 1);
        li.setAttribute("data-dj-xray-row", String(pinNum));
        if (pinNum === 2) li.classList.add("is-active");
        li.innerHTML = '<span class="dj-pin-badge">' + pinNum + '</span>' + bHtml;
        li.addEventListener("click", function () { setActiveXrayPin(st, pinNum); });
        coachEl.appendChild(li);
      });

      flipBtn.hidden = true;
      nextBtn.textContent = state.qIdx < state.queue.length - 1 ? "Next Diagnostic Drill \u2192" : ("Run Phase " + st.phase + " Gate Check \u2192");
      stepB.hidden = false;
      renderDots();
    }

    function selectGrade(grade) {
      if (state.revealed) return;
      var st = state.queue[state.qIdx];
      state.selectedGrade = grade;
      gradeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-dj-grade") === grade ? "true" : "false");
      });

      if (grade === "BELOW_A") {
        state.selectedSide = "flat";
        state.displaySide = "flat";
        btnLong.disabled = true;
        btnShort.disabled = true;
        btnLong.setAttribute("aria-pressed", "false");
        btnShort.setAttribute("aria-pressed", "false");
        btnLong.textContent = "Long Locked (Refuse)";
        btnShort.textContent = "Short Locked (Refuse)";
        runBtn.disabled = false;
        runBtn.textContent = "Stand Down & Reveal Bars \u2192";
        projEl.textContent = "BELOW-A REFUSE (0.00R) armed: trade triggers locked out. Reveal subsequent bars to verify Sniper restraint.";
        renderPositionBox(st, "");
        return;
      }

      var rSz = grade === "A" ? "0.75R unit · Wave Ride to Dual-Line Exit" : "1.00R unit · Wave Ride to Dual-Line Exit";
      btnLong.disabled = false;
      btnShort.disabled = false;
      btnLong.textContent = grade === "A" ? "Long Sniper (0.75R · Wave)" : "Long Sniper (1.0R · Wave)";
      btnShort.textContent = grade === "A" ? "Short Sniper (0.75R · Wave)" : "Short Sniper (1.0R · Wave)";
      runBtn.textContent = "Execute Bar Close \u2192";
      if (state.selectedSide === "flat") state.selectedSide = "";
      if (state.selectedSide === "long" || state.selectedSide === "short") {
        pickSide(state.selectedSide);
      } else {
        runBtn.disabled = true;
        projEl.textContent = "Grade " + (grade === "A" ? "A" : "A+") + " (" + rSz + ") selected. Now choose Long or Short to tuck your -1.0R stop outside the Dual-Line Band.";
      }
    }

    function pickSide(side) {
      if (state.revealed || !state.selectedGrade || state.selectedGrade === "BELOW_A") return;
      var st = state.queue[state.qIdx];
      state.selectedSide = side;
      state.displaySide = side;
      btnLong.setAttribute("aria-pressed", side === "long" ? "true" : "false");
      btnShort.setAttribute("aria-pressed", side === "short" ? "true" : "false");
      runBtn.disabled = false;

      var isLong = side === "long";
      var stopPx = isLong ? st.lStop : st.sStop;
      var riskAtr = isLong ? st.lRiskAtr : st.sRiskAtr;
      var rRisk = state.selectedGrade === "A" ? "0.75R" : "1.00R";
      var dlPos = isLong ? "under lower Dual-Line seam" : "above upper Dual-Line seam";
      var atrStr = typeof riskAtr === "number" ? (" · " + riskAtr.toFixed(2) + " ATR") : "";
      projEl.textContent = (state.selectedGrade === "A" ? "GRADE A " : "GRADE A+ ") + side.toUpperCase() +
        ": Entry " + fmtPx(st.entry, st.dec) + " · Stop (-" + rRisk + ") " + fmtPx(stopPx, st.dec) +
        " (" + dlPos + atrStr + ") · Exit: confirmed close across outer Dual-Line Band.";
      renderPositionBox(st, side, false);
    }

    async function revealCurrent() {
      if (!state.selectedGrade || !state.selectedSide || state.revealed) return;
      stopShotClock();
      var st = state.queue[state.qIdx];
      state.revealed = true;

      var trueGrade = st.setupGrade || (st.win === "flat" ? "BELOW_A" : "A_PLUS");
      var sub = st.belowASubtype || (st.win === "flat" ? "C_CHOP" : null);
      var riskUnit = state.selectedGrade === "A" ? 0.75 : 1.0;
      var waveR = Number(st.realizedWaveR || 0);
      var trapLbl = st.trapFaultLabel || (sub === "B_MIRAGE" ? "SNIPER B-MIRAGE" : "GREY-WIRE C-CHOP");

      var isOk = false;
      var exactGrade = (state.selectedGrade === trueGrade);
      var processFault = false;
      var rDelta = 0.0;
      var pillOut = "loss";
      var pillTxt = "-1.00R STOPPED OUT AT DUAL-LINE";
      var titleTxt = st.lossTitle;

      if (trueGrade === "BELOW_A") {
        if (state.selectedGrade === "BELOW_A") {
          isOk = true;
          exactGrade = true;
          rDelta = 0.0;
          pillOut = "flat";
          pillTxt = "0.00R CAPITAL SAVED · " + trapLbl + " REFUSED";
          titleTxt = st.winTitle;
        } else {
          isOk = false;
          exactGrade = false;
          rDelta = -riskUnit;
          if (sub === "B_MIRAGE") {
            processFault = true;
            pillOut = "fault";
            pillTxt = "SENSEI PROCESS FAULT · " + trapLbl + " (" + fmtR(-riskUnit) + ")";
          } else {
            pillOut = "loss";
            pillTxt = "GREY-WIRE C-CHOP VIOLATION (" + fmtR(-riskUnit) + ")";
          }
          titleTxt = st.lossTitle;
        }
      } else {
        if (state.selectedGrade === "BELOW_A") {
          isOk = false;
          exactGrade = false;
          rDelta = 0.0;
          pillOut = "loss";
          pillTxt = "MISSED VALID GRADE " + (trueGrade === "A_PLUS" ? "A+" : "A") + " SNIPER (+" + waveR.toFixed(2) + "R WAVE)";
          titleTxt = "Refused a valid bar-close Sniper setup: " + st.winTitle;
        } else if (state.selectedSide === st.win) {
          isOk = true;
          pillOut = "win";
          rDelta = Math.round(riskUnit * waveR * 100) / 100;
          var ebTxt = st.exitBars + (st.exitBars === 1 ? " BAR" : " BARS");
          if (trueGrade === "A_PLUS") {
            pillTxt = state.selectedGrade === "A_PLUS"
              ? (fmtR(rDelta) + " DUAL-LINE WAVE EXIT (" + ebTxt + ") · GRADE A+ CALIBRATED")
              : (fmtR(rDelta) + " WAVE EXIT (0.75R SIZE) · SENSEI GRADED A+ WITH-TREND CROSS");
          } else {
            pillTxt = state.selectedGrade === "A"
              ? (fmtR(rDelta) + " DUAL-LINE WAVE EXIT (" + ebTxt + ") · GRADE A CALIBRATED")
              : (fmtR(rDelta) + " WAVE EXIT · SENSEI GRADED A (STRUCTURAL SHELF RELOAD)");
          }
          titleTxt = st.winTitle;
        } else {
          isOk = false;
          rDelta = -riskUnit;
          pillOut = "loss";
          pillTxt = fmtR(-riskUnit) + " STOPPED OUT AT DUAL-LINE";
          titleTxt = st.lossTitle;
        }
      }

      var rec = {
        id: st.id,
        phase: st.phase,
        gradePick: state.selectedGrade,
        trueGrade: trueGrade,
        subtype: sub,
        pick: state.selectedSide,
        win: st.win,
        ok: isOk,
        exactGrade: exactGrade,
        processFault: processFault,
        rDelta: Math.round(rDelta * 100) / 100,
        setupClass: st.setupClass || "",
        blindSpot: st.blindSpot,
        ts: Date.now()
      };

      if (state.mode === "morning") {
        state.morningResults[state.qIdx] = rec;
      } else {
        state.dossier.results[String(st.id)] = rec;
      }
      state.dossier.history.push(rec);
      saveDossier();
      renderSessionHeader();

      veilEl.hidden = true;
      try {
        var aUrl = await fetchDecryptWebpUrl(st.afterEnc, st.phase);
        swapImagePair(imgA, imgB, "frontA", aUrl, "Real TradingView chart " + st.clock + " after Dual-Line wave reveal");
      } catch (e) {}

      renderPositionBox(st, state.selectedSide, false);
      renderXrayPins(st);
      stepA.hidden = true;

      pillEl.setAttribute("data-out", pillOut);
      pillEl.textContent = pillTxt;
      resTitleEl.textContent = titleTxt;

      if (faultBannerEl) {
        if (processFault && st.mirageNote) {
          faultBannerEl.textContent = st.mirageNote;
          faultBannerEl.hidden = false;
        } else {
          faultBannerEl.hidden = true;
        }
      }

      if (pillarAuditEl) {
        var pm = phaseMeta(st.phase);
        var aKeys = (pm && pm.activePillars) || ["fan", "hinge", "gate", "ratchet", "furnace"];
        var pil = st.pillars || {};
        pillarAuditEl.innerHTML = aKeys.map(function (k) {
          var pObj = pil[k] || { ok: true, label: k };
          return '<span class="dj-pa-chip" data-ok="' + (pObj.ok ? "true" : "false") + '">' + (pObj.label || k) + ': ' + (pObj.ok ? "OK" : "VETO") + '</span>';
        }).join("");
      }

      var bullets = isOk ? st.winBullets : st.lossBullets;
      coachEl.innerHTML = "";
      bullets.forEach(function (bHtml, idx) {
        var li = document.createElement("li");
        var pinNum = Math.min(3, idx + 1);
        li.setAttribute("data-dj-xray-row", String(pinNum));
        if (pinNum === 2) li.classList.add("is-active");
        li.innerHTML = '<span class="dj-pin-badge">' + pinNum + '</span>' + bHtml;
        li.addEventListener("click", function () { setActiveXrayPin(st, pinNum); });
        coachEl.appendChild(li);
      });

      if (!isOk && trueGrade !== "BELOW_A" && st.win !== "flat") {
        flipBtn.hidden = false;
        flipBtn.setAttribute("aria-pressed", "false");
        flipBtn.textContent = "View Winning +" + waveR.toFixed(1) + "R Wave (" + st.win.toUpperCase() + ")";
      } else {
        flipBtn.hidden = true;
      }

      nextBtn.textContent = state.qIdx < state.queue.length - 1
        ? "Next Setup \u2192"
        : (state.mode === "morning" ? "View Morning Readiness Verdict \u2192" : ("Run Phase " + st.phase + " Gate Check \u2192"));
      stepB.hidden = false;
      renderDots();
    }

    function showMorningSummary() {
      stopShotClock();
      var hits = 0, faults = 0, chops = 0, netR = 0;
      for (var i = 0; i < state.morningResults.length; i++) {
        var r = state.morningResults[i];
        if (!r) continue;
        netR += Number(r.rDelta || 0);
        if (r.ok) hits++;
        if (r.processFault) faults++;
        if (!r.ok && r.subtype === "C_CHOP") chops++;
      }
      state.dossier.morningCompleted = Number(state.dossier.morningCompleted || 0) + 1;
      saveDossier();
      renderSessionHeader();

      var calibrated = hits >= 4 && faults === 0 && chops === 0;
      qEl.hidden = true;
      stepA.hidden = true;
      stepB.hidden = true;
      gcActsEl.innerHTML = "";

      gcScoreEl.textContent = calibrated
        ? ("DESK CALIBRATED · " + hits + "/5 HIT · " + fmtR(netR))
        : ("TRIGGER OVER-ACTIVE: REVIEW MISSED TRAPS · " + hits + "/5 HIT · " + fmtR(netR));
      gcSubEl.textContent = calibrated
        ? "Morning 5-Chart Kata cleared with zero B-Mirage faults and zero C-Chop violations. Your eye is calibrated for live bar-close execution."
        : ("Morning warmup logged " + faults + " B-Mirage Process Fault(s) and " + chops + " C-Chop violation(s). Review your Desk Dossier and re-run a 5-chart hand before risking live capital.");

      var bAgain = document.createElement("button");
      bAgain.type = "button";
      bAgain.className = "pba-next";
      bAgain.textContent = "Deal Fresh 5-Chart Hand \u2192";
      bAgain.addEventListener("click", startMorningKata);
      gcActsEl.appendChild(bAgain);

      var bBack = document.createElement("button");
      bBack.type = "button";
      bBack.className = "pba-replay";
      bBack.textContent = "Return to Phase " + state.lastOpenPhase;
      bBack.addEventListener("click", function () { selectPhase(state.lastOpenPhase, false); });
      gcActsEl.appendChild(bBack);

      gateCheckEl.hidden = false;
      fireGC("dojo/morning-kata", "Morning 5-Chart Kata Complete");
    }

    function showPhaseGateCheck() {
      stopShotClock();
      var pNum = state.activePhase;
      var pm = phaseMeta(pNum);
      var ps = phaseStats(pNum);

      if (ps.passOk) {
        state.dossier.passed[String(pNum)] = true;
        saveDossier();
        fireGC("dojo/phase-" + pNum + "-pass", "Dojo Phase " + pNum + " Cleared");
      }
      renderSessionHeader();
      renderPhaseBar();

      qEl.hidden = true;
      stepA.hidden = true;
      stepB.hidden = true;
      gcActsEl.innerHTML = "";

      if (ps.passOk) {
        gcScoreEl.textContent = "PHASE " + pNum + " CLEARED · " + ps.wins + "/" + ps.total + " HIT · " + fmtR(ps.netR) + " NET";
        if (state.tier === "trial" && pNum === 0) {
          gcSubEl.textContent = "Phase 0 Trial Flight Deck cleared across all five live tools. Phases 1 to 6 (56 component-by-component setups) unlock automatically with your same login once paid Desk Suite membership settles, or message hello@thesimplifier7.com for instant activation.";
          var bUpgrade = document.createElement("a");
          bUpgrade.className = "hs-btn hs-gold";
          bUpgrade.href = "start.html";
          bUpgrade.textContent = "Start 7-day free trial";
          gcActsEl.appendChild(bUpgrade);
        } else if (state.tier === "full" && pNum === 6) {
          var gF = computeGlobalMetrics();
          gcSubEl.textContent = "Phases 0 to 6 cleared (" + fmtR(gF.totalNetR) + " cumulative · Belt: " + gF.belt.name + "). Phases 7 to 10 (50 unhinted trap-discrimination drills) unlock inside 1:1 Private Desk Mentorship.";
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
          var gM = computeGlobalMetrics();
          var trapPct = gM.trapTot ? ((gM.trapHit / gM.trapTot) * 100).toFixed(1) + "%" : "n/a";
          var hrPct = gM.hrTot ? ((gM.hrHit / gM.hrTot) * 100).toFixed(1) + "%" : "n/a";
          gcSubEl.textContent = gM.belt.name + " earned (" + fmtR(gM.totalNetR) + " cumulative · Trap Discrimination " + trapPct + " · Home-Run Capture " + hrPct + "). Copy your Mentee Dossier for 1:1 Zoom review.";
        }
      } else {
        var extra = "";
        if (pm.zeroChopReq && ps.chopForced > 0) extra += " Forced " + ps.chopForced + " C-Chop violation(s) (0 allowed).";
        if (ps.faults > 0) extra += " Logged " + ps.faults + " B-Mirage Process Fault(s).";
        if (!ps.minNetROk && pm.passMinNetR) extra += " Phase expectancy must reach at least +" + pm.passMinNetR + ".00R.";
        gcScoreEl.textContent = "PHASE " + pNum + " GATE LOCKED · " + ps.wins + "/" + ps.total + " (NEED " + pm.passMin + "/" + pm.total + ")";
        gcSubEl.textContent = "Net " + fmtR(ps.netR) + "." + extra + " Drill the missed setups until every bar-close grade is automatic.";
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

    function buildMenteeDossierText() {
      var g = computeGlobalMetrics();
      var ps = phaseStats(state.activePhase);
      var missedMap = {};
      Object.keys(state.dossier.results).forEach(function (sid) {
        var r = state.dossier.results[sid];
        if (r && !r.ok && r.blindSpot) missedMap[r.blindSpot] = (missedMap[r.blindSpot] || 0) + 1;
      });
      var topMiss = Object.keys(missedMap).sort(function (a, b) { return missedMap[b] - missedMap[a]; }).slice(0, 3);
      var pct = function (h, t) { return t > 0 ? (h + "/" + t + " (" + ((h / t) * 100).toFixed(1) + "%)") : "0/0"; };
      var tierLabel = state.tier === "mentee"
        ? "1:1 Mentee Vault (116 Setups)"
        : (state.tier === "full" ? "Paid Desk Suite (66 Setups)" : "7-Day Trial (Phase 0 Flight Deck)");
      var lines = [
        "THE SIMPLIFIER EXECUTION DOJO · SENSEI DESK DOSSIER",
        "Tier: " + tierLabel,
        "Belt Rank: " + g.belt.name + " (" + g.cleared + "/" + g.totalPhases + " Phases Cleared)",
        "Active Phase: Phase " + state.activePhase + " (" + ps.wins + "/" + ps.total + " Hit, " + fmtR(ps.netR) + ")",
        "Cumulative Net R: " + fmtR(g.totalNetR) + " | B-Mirage Process Faults: " + g.faultCnt,
        "A+/A Calibration %: " + pct(g.calHit, g.calTot) + " | Below-A Refusal %: " + pct(g.baHit, g.baTot),
        "C-Chop Immunity %: " + pct(g.chopHit, g.chopTot) + " | Directional Strike %: " + pct(g.dirHit, g.dirTot)
      ];
      if (state.tier === "mentee") {
        lines.push("Trap Discrimination %: " + pct(g.trapHit, g.trapTot) + " | Home-Run Capture %: " + pct(g.hrHit, g.hrTot));
      }
      lines.push("Morning 5-Chart Katas Completed: " + state.dossier.morningCompleted);
      lines.push("Missed Archetypes: " + (topMiss.length ? topMiss.join("; ") : "None recorded"));
      return lines.join("\n");
    }

    function copyDossierNow(btnEl, defaultLbl) {
      var txt = buildMenteeDossierText();
      window.__lastDojoScorecard = txt;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      if (btnEl) {
        btnEl.textContent = "Dossier Copied";
        setTimeout(function () { btnEl.textContent = defaultLbl; }, 2200);
      }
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
        if (!rec || !rec.s || !rec.t) throw new Error("AUTH_FAIL");
        var wk = await deriveWrappingKey(emailNorm, pw, rec.s, (kr.kdf && kr.kdf.iter) || 210000);
        var kTrialRaw = await aesGcmDecryptBytes(wk, b64ToBytes(rec.t));
        var kTrialObj = await importContentKey(kTrialRaw);

        var kFullObj = null, kMenteeObj = null, tier = "trial";
        if (rec.f) {
          kFullObj = await importContentKey(await aesGcmDecryptBytes(wk, b64ToBytes(rec.f)));
          tier = "full";
        }
        if (rec.m) {
          kMenteeObj = await importContentKey(await aesGcmDecryptBytes(wk, b64ToBytes(rec.m)));
          tier = "mentee";
        }

        var byPhase = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [] };
        var trialData = await fetchDecryptJson(kr.bundles.trial, kTrialObj, kr.key_epoch);
        var mergedPhases = (trialData.phases || []).slice();
        (trialData.setups || []).forEach(function (s) { if (byPhase[s.phase]) byPhase[s.phase].push(s); });

        if (kFullObj && kr.bundles && kr.bundles.full) {
          var fullData = await fetchDecryptJson(kr.bundles.full, kFullObj, kr.key_epoch);
          (fullData.phases || []).forEach(function (fp) { mergedPhases.push(fp); });
          (fullData.setups || []).forEach(function (s) { if (byPhase[s.phase]) byPhase[s.phase].push(s); });
        } else {
          PAID_PHASE_STUBS.forEach(function (st) { mergedPhases.push(st); });
        }

        if (kMenteeObj && kr.bundles && kr.bundles.mentee) {
          var menteeData = await fetchDecryptJson(kr.bundles.mentee, kMenteeObj, kr.key_epoch);
          (menteeData.phases || []).forEach(function (mp) { mergedPhases.push(mp); });
          (menteeData.setups || []).forEach(function (s) { if (byPhase[s.phase]) byPhase[s.phase].push(s); });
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
        state.dossier = loadDossier(uid);

        passIn.value = "";
        gateSec.hidden = true;
        appSec.hidden = false;
        renderSessionHeader();
        selectPhase(0, true);
        fireGC("dojo/login-" + tier, "Execution Dojo Sensei Login (" + tier + ")");
      } catch (err) {
        errEl.textContent = "Invalid email or password, or access has been revoked. Check your Dojo login card or contact hello@thesimplifier7.com.";
        errEl.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Unlock Execution Dojo";
      }
    });

    diagOptBtns.forEach(function (b, idxOpt) {
      b.addEventListener("click", function () { selectDiagOption(idxOpt); });
    });
    if (diagRunBtn) diagRunBtn.addEventListener("click", revealDiagnostic);

    gradeBtns.forEach(function (b) {
      b.addEventListener("click", function () { selectGrade(b.getAttribute("data-dj-grade")); });
    });
    btnLong.addEventListener("click", function () { pickSide("long"); });
    btnShort.addEventListener("click", function () { pickSide("short"); });
    runBtn.addEventListener("click", revealCurrent);

    if (scanOptBtn) {
      scanOptBtn.addEventListener("click", function () {
        state.scanOptOpen = !state.scanOptOpen;
        scanWrap.hidden = !state.scanOptOpen;
        scanOptBtn.setAttribute("aria-pressed", state.scanOptOpen ? "true" : "false");
        scanOptBtn.textContent = state.scanOptOpen ? "Hide Optional Pre-Flight Scan" : "Show Optional Pre-Flight Scan";
      });
    }

    flipBtn.addEventListener("click", function () {
      var st = state.queue[state.qIdx];
      var showingWin = state.displaySide === st.win;
      state.displaySide = showingWin ? state.selectedSide : st.win;
      renderPositionBox(st, state.displaySide, !showingWin);
      flipBtn.setAttribute("aria-pressed", showingWin ? "false" : "true");
      var wR = Number(st.realizedWaveR || 3).toFixed(1);
      flipBtn.textContent = showingWin
        ? ("View Winning +" + wR + "R Wave (" + st.win.toUpperCase() + ")")
        : ("Back to Your Position (" + state.selectedSide.toUpperCase() + ")");
    });

    nextBtn.addEventListener("click", function () {
      if (state.qIdx < state.queue.length - 1) {
        state.qIdx++;
        renderCurrentSetup();
      } else if (state.mode === "morning") {
        showMorningSummary();
      } else {
        showPhaseGateCheck();
      }
    });

    kataPrevBtn.addEventListener("click", function () { renderKataStep(state.activePhase, state.kataStepIdx - 1); });
    kataNextBtn.addEventListener("click", function () {
      var pm = phaseMeta(state.activePhase);
      var totalSteps = (pm && pm.phaseKata && pm.phaseKata.steps) ? pm.phaseKata.steps.length : 4;
      if (state.kataStepIdx < totalSteps - 1) renderKataStep(state.activePhase, state.kataStepIdx + 1);
      else startPhaseDrills(state.activePhase, false);
    });
    kataSkipBtn.addEventListener("click", function () { startPhaseDrills(state.activePhase, false); });
    if (kataOpenBtn) kataOpenBtn.addEventListener("click", function () { if (isPhaseUnlocked(state.activePhase)) openSenseiKata(state.activePhase); });
    if (briefKataBtn) briefKataBtn.addEventListener("click", function () { openSenseiKata(state.activePhase); });
    briefStartBtn.addEventListener("click", function () { startPhaseDrills(state.activePhase, false); });
    backP0Btn.addEventListener("click", function () { selectPhase(state.lastOpenPhase, false); });

    if (dossierToggleBtn) {
      dossierToggleBtn.addEventListener("click", function () {
        var open = dossierSec.hidden;
        dossierSec.hidden = !open;
        dossierToggleBtn.setAttribute("aria-pressed", open ? "true" : "false");
        if (open) renderDossierPanel();
      });
    }
    if (closeDosBtn) {
      closeDosBtn.addEventListener("click", function () {
        dossierSec.hidden = true;
        if (dossierToggleBtn) dossierToggleBtn.setAttribute("aria-pressed", "false");
      });
    }
    if (morningBtn) {
      morningBtn.addEventListener("click", function () {
        if (state.mode === "morning") {
          selectPhase(state.lastOpenPhase, false);
        } else {
          startMorningKata();
        }
      });
    }
    if (clockToggleBtn) {
      clockToggleBtn.addEventListener("click", function () {
        state.clockEnabled = !state.clockEnabled;
        clockToggleBtn.setAttribute("aria-pressed", state.clockEnabled ? "true" : "false");
        if (state.clockEnabled && !stageEl.hidden && !state.revealed) startShotClock();
        else { stopShotClock(); if (timerEl) timerEl.hidden = true; }
      });
    }
    if (copyBtn) copyBtn.addEventListener("click", function () { copyDossierNow(copyBtn, "Copy Dossier"); });
    if (copyDosBtn) copyDosBtn.addEventListener("click", function () { copyDossierNow(copyDosBtn, "Copy Mentee Dossier"); });

    // Collapsible 40-Symbol Pine Screener & Bar-Close Alerts reference drawer
    var scrDrawer = document.querySelector("[data-dj-screener-drawer]");
    var scrToggles = Array.prototype.slice.call(document.querySelectorAll("[data-dj-screener-toggle]"));
    var scrCloseBtn = document.querySelector("[data-dj-screener-close]");
    function setScreenerOpen(open) {
      if (!scrDrawer) return;
      scrDrawer.hidden = !open;
      scrToggles.forEach(function (btn) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.setAttribute("aria-pressed", open ? "true" : "false");
      });
    }
    scrToggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!scrDrawer) return;
        setScreenerOpen(scrDrawer.hidden);
      });
    });
    if (scrCloseBtn) {
      scrCloseBtn.addEventListener("click", function () { setScreenerOpen(false); });
    }
    try {
      var qp = new URLSearchParams(window.location.search || "");
      if (qp.get("screener") === "1" || window.location.hash === "#screener") setScreenerOpen(true);
    } catch (eScr) {}

    logoutBtn.addEventListener("click", function () {
      stopShotClock();
      revokeAllBlobs();
      state.uid = "";
      state.kTrial = null;
      state.kFull = null;
      state.kMentee = null;
      state.setupsByPhase = {};
      if (dossierSec) dossierSec.hidden = true;
      appSec.hidden = true;
      gateSec.hidden = false;
      errEl.hidden = true;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initDojo);
  else initDojo();
})();
