/* terminal_optics.js · 21 Dec 2026 (13:39 CET Update) · Full Dec 21 6m Gold 104-Bar Sequence + 5-Layer Stack + 90s Modal */
(function () {
  "use strict";

  /* Complete Dec 21 2026 Gold sequence through 13:39 CET (104 bars):
     - Bar 12 (02:00 CET): Asian squeeze into 3,691.0 upper Furnace buy-stop pocket -> -$47 flush.
     - Bar 46 (06:00 CET): Failed retest of 3,666.5 Hinge structural plane.
     - Bar 66-68 (09:45 CET): Close-through harvest of 3,643.5 pocket down to 3,640.0.
     - Bar 70-92 (10:00-12:45 CET): 3-hour midday sideways bull-trap (3,642 to 3,650.5, 4 trapped bounces)
       blocked by The Fan, coral Gate permission beam, and dashed red Ratchet ceiling (~3,647.0).
     - Bar 93-103 (12:55-13:39 CET): Breakdown to 3,637.10, stepping Hinge down to ~3,655.5 and tightening
       Ratchet dotted trail to ~3,641.0 above Friday's untouched 3,626.5-3,629.0 lower Furnace pocket. */
  function buildTape() {
    var A = [
      [0, 3669.0], [5, 3674.5], [10, 3684.8], [12, 3684.4],
      [16, 3675.2], [20, 3668.4], [24, 3659.8], [28, 3651.2], [32, 3644.8],
      [36, 3651.4], [41, 3658.6], [46, 3663.4], [50, 3656.8], [55, 3652.4],
      [60, 3647.2], [65, 3644.4], [66, 3641.8], [68, 3640.5],
      [71, 3643.4], [74, 3646.9], [77, 3642.8], [80, 3648.6],
      [83, 3643.2], [85, 3649.1], [88, 3643.4], [90, 3647.8], [92, 3643.0],
      [95, 3640.4], [98, 3639.2], [101, 3638.0], [103, 3637.1]
    ];
    var N = 104;
    var cl = new Array(N), ai = 0, i, k;
    for (i = 0; i < N; i++) {
      while (ai < A.length - 2 && i >= A[ai + 1][0]) ai++;
      var x0 = A[ai][0], y0 = A[ai][1], x1 = A[ai + 1][0], y1 = A[ai + 1][1];
      var t = x1 === x0 ? 0 : (i - x0) / (x1 - x0);
      cl[i] = +(y0 + (y1 - y0) * t + Math.sin(i * 1.91 + 0.25) * 0.8 + Math.cos(i * 3.13) * 0.45).toFixed(1);
    }
    cl[11] = 3688.2;
    cl[12] = 3684.6;
    cl[32] = 3644.9;
    cl[46] = 3663.2;
    cl[66] = 3641.6;
    cl[68] = 3640.4;
    cl[74] = 3646.8;
    cl[80] = 3648.4;
    cl[85] = 3649.0;
    cl[90] = 3647.5;
    cl[92] = 3642.8;
    cl[94] = 3640.8;
    cl[102] = 3638.1;
    cl[103] = 3637.1;

    var bars = [];
    for (k = 0; k < N; k++) {
      var o = k === 0 ? 3667.4 : cl[k - 1];
      var c = cl[k];
      var rng = Math.abs(c - o);
      var h = +(Math.max(o, c) + 0.55 + ((k * 37) % 17) * 0.10).toFixed(1);
      var l = +(Math.min(o, c) - 0.55 - ((k * 29) % 15) * 0.10).toFixed(1);
      var v = 24 + ((k * 41) % 28) + rng * 7.0;
      if (k >= 70 && k <= 92) v *= 0.72;
      if (k === 12) { o = 3688.2; h = 3691.4; l = 3683.8; c = 3684.6; v = 144; }
      if (k === 32) { o = 3648.2; h = 3648.8; l = 3643.2; c = 3644.9; v = 114; }
      if (k === 46) { o = 3664.8; h = 3666.8; l = 3662.4; c = 3663.2; v = 108; }
      if (k === 66) { o = 3644.1; h = 3644.5; l = 3641.1; c = 3641.6; v = 128; }
      if (k === 68) { o = 3641.4; h = 3641.9; l = 3640.0; c = 3640.4; v = 134; }
      if (k === 74) { o = 3645.1; h = 3647.8; l = 3644.6; c = 3646.8; v = 84; }
      if (k === 80) { o = 3646.4; h = 3649.6; l = 3645.8; c = 3648.4; v = 86; }
      if (k === 85) { o = 3646.9; h = 3650.5; l = 3646.5; c = 3649.0; v = 92; }
      if (k === 90) { o = 3645.8; h = 3648.9; l = 3645.4; c = 3647.5; v = 80; }
      if (k === 94) { o = 3642.4; h = 3642.8; l = 3640.2; c = 3640.8; v = 118; }
      if (k === 103) { o = 3638.1; h = 3638.6; l = 3636.8; c = 3637.1; v = 124; }
      bars.push({ i: k, o: o, h: h, l: l, c: c, v: Math.round(v) });
    }
    return bars;
  }

  function ema(a, n) {
    var o = new Array(a.length), k = 2 / (n + 1), p = a[0], i;
    for (i = 0; i < a.length; i++) {
      p = i ? a[i] * k + p * (1 - k) : a[0];
      o[i] = p;
    }
    return o;
  }

  function rsi(a, n) {
    var o = new Array(a.length), ag = 0, al = 0, i;
    for (i = 0; i < a.length; i++) {
      if (!i) { o[0] = 50; continue; }
      var d = a[i] - a[i - 1], g = d > 0 ? d : 0, l = d < 0 ? -d : 0;
      if (i <= n) { ag += g / n; al += l / n; }
      else { ag = (ag * (n - 1) + g) / n; al = (al * (n - 1) + l) / n; }
      o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return o;
  }

  function buildGeom(bars) {
    var n = bars.length, cl = bars.map(function (b) { return b.c; });
    var e9 = ema(cl, 9), e21 = ema(cl, 21);
    var fan = new Array(n), gate = new Array(n), gs = new Array(n), rat = new Array(n), i;
    for (i = 0; i < n; i++) {
      /* 2-hour bullion gold mean stepping cleanly down overhead throughout the entire sequence */
      fan[i] = i < 14 ? 3682.0 : i < 28 ? 3674.0 : i < 52 ? 3668.5 : i < 72 ? 3659.0 : i < 94 ? 3654.5 : 3650.5;
      /* 5-clock coral permission beam blocking longs through the entire 3-hour midday trap and breakdown */
      gate[i] = 0.55 * e9[i] + 0.45 * e21[i];
      gs[i] = i < 12 ? 0 : i <= 34 ? -1 : i < 46 ? 0 : -1;
      /* 4.5-hour stepped Ratchet ceiling holding ~3,647.0 across the 3-hour trap then tightening to ~3,641.0 at 13:39 */
      rat[i] = i < 13 ? 3692.5 : i < 24 ? 3682.0 : i < 48 ? 3669.5 : i < 66 ? 3656.5 : i < 94 ? 3647.0 : 3641.0;
    }
    return {
      fan: fan,
      gate: gate,
      gs: gs,
      rat: rat,
      /* Hinge structural planes: 06:00 failed retest at 3,666.5 -> stepped down to 3,655.5 at 12:55-13:39 breakdown */
      hc1: { s: 34, e: 50, hi: 3666.5, lo: 3654.0 },
      mss1: { s: 30, e: 93, p: 3666.5, b: 46 },
      mss2: { s: 93, p: 3655.5, b: 94 },
      /* Furnace resting stop pockets: 3,691 upper trap, 3,643.5 harvested at 09:45, 3,626.5-3,629.0 Friday untouched pocket */
      fnTop: { s: 2, p: 3691.0, hi: 3692.8, lo: 3689.2, r: 12 },
      fnMid: { s: 28, e: 66, p: 3643.5, hi: 3644.8, lo: 3642.0, b: 66 },
      fnLow1: { s: 10, p: 3627.8, hi: 3629.0, lo: 3626.5 },
      /* 4 trapped midday bull-trap highs + defended shelf glints */
      traps: [74, 80, 85, 90],
      def: [46, 74, 80, 85, 90, 95],
      e5: ema(cl, 5),
      e13: ema(cl, 13),
      e26: ema(cl, 26),
      e50: ema(cl, 44),
      rsi: rsi(cl, 10),
      st: rsi(cl, 6)
    };
  }

  var TAPE = buildTape();
  var GEOM = buildGeom(TAPE);

  var STACK_LAYERS = [
    { furnace: false, hinge: false, fan: false, gate: false, ratchet: false, bareFocus: true },
    { furnace: true, hinge: false, fan: false, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: false, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: false, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: true, ratchet: false },
    { furnace: true, hinge: true, fan: true, gate: true, ratchet: true }
  ];

  var PAL = {
    navy: {
      bg: "#0B1A2F",
      gr: "rgba(214,218,223,0.075)",
      sl: "rgba(214,218,223,0.16)",
      st: "#9EB0C7",
      al: "rgba(214,218,223,0.16)",
      at: "#9EB0C7",
      bf: "#3B82F6",
      bs: "#7FB3FF",
      rf: "#C94A42",
      rs: "#E06C65",
      vb: "rgba(96,165,250,0.20)",
      vr: "rgba(201,74,66,0.22)",
      gd: "#E8B84F",
      gg: "rgba(232,184,79,0.24)",
      sp: "#8DB0F5",
      sps: "rgba(141,176,245,0.11)",
      co: "#E06C65",
      cos: "rgba(224,108,101,0.16)",
      ra: "#F0604A",
      slc: "#7A8CA3",
      cu: "#D97724",
      cuDim: "rgba(217,119,36,0.44)",
      cr: "rgba(243,237,226,0.34)"
    },
    tv: {
      bg: "#131722",
      gr: "rgba(209,212,220,0.07)",
      sl: "rgba(209,212,220,0.14)",
      st: "#9598A1",
      al: "rgba(209,212,220,0.18)",
      at: "#9598A1",
      bf: "#26A69A",
      bs: "#26A69A",
      rf: "#EF5350",
      rs: "#EF5350",
      vb: "rgba(38,166,154,0.22)",
      vr: "rgba(239,83,80,0.22)",
      gd: "#E8B84F",
      gg: "rgba(232,184,79,0.24)",
      sp: "#8DB0F5",
      sps: "rgba(141,176,245,0.11)",
      co: "#F06A6A",
      cos: "rgba(240,106,106,0.15)",
      ra: "#F0604A",
      slc: "#787B86",
      cu: "#D97724",
      cuDim: "rgba(217,119,36,0.44)",
      cr: "rgba(209,212,220,0.35)"
    }
  };

  function fmt(v) {
    return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
  function sn(v) {
    return Math.round(v) + 0.5;
  }
  function prep(cv) {
    var r = cv.getBoundingClientRect();
    var w = Math.max(260, Math.round(r.width || cv.clientWidth || 640));
    var h = Math.max(180, Math.round(r.height || cv.clientHeight || 320));
    var dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 2));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function stepPath(ctx, arr, s0, s1, xOf, yOf, dy, endX) {
    ctx.beginPath();
    for (var i = s0; i < arr.length; i++) {
      var x = xOf(i - s1), y = yOf(arr[i]) + (dy || 0);
      if (i === s0) ctx.moveTo(x, y);
      else {
        var py = yOf(arr[i - 1]) + (dy || 0);
        if (py !== y) ctx.lineTo(x, py);
        ctx.lineTo(x, y);
      }
    }
    if (endX != null) ctx.lineTo(endX, yOf(arr[arr.length - 1]) + (dy || 0));
  }

  function layoutPills(pills, pTop, pBot) {
    pills.sort(function (a, b) { return a.y - b.y; });
    var i;
    for (i = 1; i < pills.length; i++) {
      if (pills[i].y - pills[i - 1].y < 18) pills[i].y = pills[i - 1].y + 18;
    }
    for (i = pills.length - 1; i >= 0; i--) {
      if (pills[i].y > pBot - 9) pills[i].y = pBot - 9;
      if (i > 0 && pills[i].y - pills[i - 1].y < 18) pills[i - 1].y = pills[i].y - 18;
    }
    return pills;
  }

  function drawPure(cv, opts) {
    var st = prep(cv), ctx = st.ctx, w = st.w, h = st.h;
    var p = PAL[opts.theme === "tv" ? "tv" : "navy"];
    var s0 = opts.startIdx || 0, bars = TAPE.slice(s0), n = bars.length;
    var aw = 68, pt = 22, pl = 10, pb = 20, pw = w - pl - aw, ph = h - pt - pb;
    var pr = pl + pw, pBot = pt + ph;
    var ly = opts.layers || {};
    var showDeep = !!ly.furnace;
    var minP = showDeep ? 3621.0 : 3632.0;
    var maxP = 3697.0;
    var yOf = function (v) { return pt + ((maxP - v) / (maxP - minP)) * ph; };
    var step = pw / n, xOf = function (i) { return pl + (i + 0.5) * step; };
    var last = bars[n - 1];

    var pills = [{ y: yOf(last.c), l: "3,637.1", bg: p.rf, fg: "#FFFFFF" }];
    if (ly.ratchet) pills.push({ y: yOf(GEOM.rat[TAPE.length - 1]), l: "3,641.0", bg: p.ra, fg: "#FFFFFF" });
    if (ly.hinge && (!ly.fan || h >= 260)) pills.push({ y: yOf(GEOM.mss2.p), l: "3,655.5", bg: p.sp, fg: "#0B1A2F" });
    if (ly.fan && !ly.ratchet) pills.push({ y: yOf(GEOM.fan[TAPE.length - 1]), l: fmt(GEOM.fan[TAPE.length - 1]), bg: p.gd, fg: "#0B1A2F" });
    if (ly.furnace) {
      pills.push({ y: yOf(GEOM.fnTop.p), l: "3,691.0", bg: p.cu, fg: "#FFFFFF" });
      pills.push({ y: yOf(GEOM.fnLow1.p), l: "3,627.8", bg: "#9A5218", fg: "#FFFFFF" });
    }
    if (typeof opts.hoverIdx === "number" && opts.hoverIdx >= 0 && opts.hoverIdx < n) {
      pills.push({ y: yOf(bars[opts.hoverIdx].c), l: fmt(bars[opts.hoverIdx].c), bg: "#F3EDE2", fg: "#0B1A2F" });
    }
    layoutPills(pills, pt, pBot);

    /* Flat ASSAY #0B1A2F stage behind all chart series */
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    var ts = 10, ft = Math.ceil(minP / ts) * ts, tp;
    ctx.strokeStyle = p.gr;
    ctx.lineWidth = 1;
    ctx.font = '500 10px "IBM Plex Mono",monospace';
    ctx.fillStyle = p.at;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    for (tp = ft; tp <= maxP - 3; tp += ts) {
      var ty = sn(yOf(tp)), coll = false;
      ctx.beginPath();
      ctx.moveTo(pl, ty);
      ctx.lineTo(pr, ty);
      ctx.stroke();
      for (var pi = 0; pi < pills.length; pi++) {
        if (Math.abs(pills[pi].y - ty) < 13) { coll = true; break; }
      }
      if (!coll) ctx.fillText(fmt(tp), pr + 6, ty);
    }

    var ss = pw < 360
      ? [[12, "02:00"], [46, "06:00"], [66, "09:45"], [93, "13:00"]]
      : [[12, "02:00 ASIA"], [46, "06:00"], [66, "09:45"], [71, "10:00-12:45 TRAP"], [93, "13:00"]];
    ctx.font = '600 9px "IBM Plex Mono",monospace';
    ctx.textBaseline = "top";
    for (var si = 0; si < ss.length; si++) {
      var li = ss[si][0] - s0;
      if (li <= 1 || li >= n - 2) continue;
      var sx = sn(xOf(li));
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = p.sl;
      ctx.beginPath();
      ctx.moveTo(sx, pt);
      ctx.lineTo(sx, pBot);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = p.st;
      ctx.fillText(ss[si][1], sx + 4, 6);
    }

    var bw = Math.max(2, Math.floor(step * 0.66)), vh = ph * 0.10, vi;
    if (bw % 2 === 0 && bw > 2) bw--;
    for (vi = 0; vi < n; vi++) {
      var vb = bars[vi], bh = Math.max(2, Math.round((vb.v / 146) * vh));
      ctx.fillStyle = vb.c >= vb.o ? p.vb : p.vr;
      ctx.fillRect(Math.round(xOf(vi) - bw / 2), pBot - bh, bw, bh);
    }

    /* LAYER 1: Free Furnace Stop Pockets */
    if (ly.furnace) {
      /* Upper 3,691.0 Asian squeeze buy-stop pocket + vertical copper-gold reclaim flare */
      var ft0 = Math.max(0, GEOM.fnTop.s - s0);
      var ftr = GEOM.fnTop.r - s0;
      var fx0 = xOf(ft0), yHi = yOf(GEOM.fnTop.hi), yLo = yOf(GEOM.fnTop.lo), yP = yOf(GEOM.fnTop.p);
      var gTop = ctx.createLinearGradient(0, yHi, 0, yLo);
      gTop.addColorStop(0, "rgba(217,119,36,0.08)");
      gTop.addColorStop(0.5, "rgba(217,119,36,0.28)");
      gTop.addColorStop(1, "rgba(232,184,79,0.16)");
      ctx.fillStyle = gTop;
      ctx.fillRect(fx0, yHi, pr - fx0 - 6, yLo - yHi);
      ctx.strokeStyle = p.cu;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(fx0, sn(yP));
      ctx.lineTo(pr - 6, sn(yP));
      ctx.stroke();
      if (ftr >= 0 && ftr < n) {
        var rx = sn(xOf(ftr));
        var fg = ctx.createLinearGradient(0, yHi - 4, 0, yOf(3677.0));
        fg.addColorStop(0, "rgba(232,184,79,0.72)");
        fg.addColorStop(0.45, "rgba(217,119,36,0.34)");
        fg.addColorStop(1, "rgba(217,119,36,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(rx - 3, yHi - 2, 6, yOf(3677.0) - yHi);
      }

      /* Harvested 3,643.5 pocket terminated cleanly at 09:45 close-through bar 66 */
      var fm0 = Math.max(0, GEOM.fnMid.s - s0);
      var fm1 = Math.min(n - 1, GEOM.fnMid.e - s0);
      if (fm1 > fm0) {
        var mx0 = xOf(fm0), mx1 = xOf(fm1), mHi = yOf(GEOM.fnMid.hi), mLo = yOf(GEOM.fnMid.lo), mP = yOf(GEOM.fnMid.p);
        ctx.fillStyle = "rgba(217,119,36,0.16)";
        ctx.fillRect(mx0, mHi, mx1 - mx0, mLo - mHi);
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = p.cuDim;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(mx0, sn(mP));
        ctx.lineTo(mx1, sn(mP));
        ctx.stroke();
        ctx.restore();
      }

      /* Untouched Friday lower Furnace pocket: 3,626.5 - 3,629.0 */
      var ps = Math.max(0, GEOM.fnLow1.s - s0), px = xOf(ps);
      var pHi = yOf(GEOM.fnLow1.hi), pLo = yOf(GEOM.fnLow1.lo), pMid = yOf(GEOM.fnLow1.p);
      var gl = ctx.createLinearGradient(0, pHi, 0, pLo);
      gl.addColorStop(0, "rgba(217,119,36,0.26)");
      gl.addColorStop(1, "rgba(217,119,36,0.08)");
      ctx.fillStyle = gl;
      ctx.fillRect(px, pHi, pr - px - 6, pLo - pHi);
      ctx.strokeStyle = p.cu;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px, sn(pMid));
      ctx.lineTo(pr - 6, sn(pMid));
      ctx.stroke();
    }

    /* LAYER 2: + The Hinge (06:00 3,666.5 failed retest plane -> stepped down to 3,655.5 at 12:55 breakdown) */
    if (ly.hinge) {
      var h0 = Math.max(0, GEOM.hc1.s - s0), h1 = Math.min(n - 1, GEOM.hc1.e - s0);
      if (h1 > h0) {
        var cx0 = xOf(h0) - step * 0.4, cx1 = xOf(h1) + step * 0.4;
        var cy0 = yOf(GEOM.hc1.hi), cy1 = yOf(GEOM.hc1.lo);
        ctx.fillStyle = p.sps;
        ctx.fillRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(141,176,245,0.44)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sn(cx0), sn(cy0), Math.round(cx1 - cx0), Math.round(cy1 - cy0));
        ctx.restore();
      }
      /* 3,666.5 plane up to bar 93, then stepped down to 3,655.5 */
      var m1s = Math.max(0, GEOM.mss1.s - s0), m1e = Math.min(n - 1, GEOM.mss1.e - s0);
      var m1y = sn(yOf(GEOM.mss1.p)), b1 = GEOM.mss1.b - s0;
      if (m1e > m1s) {
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = "rgba(141,176,245,0.72)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(xOf(m1s), m1y);
        ctx.lineTo(xOf(m1e), m1y);
        ctx.stroke();
        ctx.restore();
      }
      if (b1 >= 0 && b1 < n) {
        ctx.fillStyle = "rgba(141,176,245,0.34)";
        ctx.beginPath();
        ctx.arc(xOf(b1), m1y, 5, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = "#F3EDE2";
        ctx.beginPath();
        ctx.arc(xOf(b1), m1y, 2, 0, 6.283);
        ctx.fill();
      }
      var m2s = Math.max(0, GEOM.mss2.s - s0), m2y = sn(yOf(GEOM.mss2.p));
      ctx.fillStyle = "rgba(141,176,245,0.12)";
      ctx.fillRect(xOf(m2s), m2y - 4, pr - xOf(m2s) - 6, 8);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = p.sp;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(xOf(m2s), m1y);
      ctx.lineTo(xOf(m2s), m2y);
      ctx.lineTo(pr - 6, m2y);
      ctx.stroke();
      ctx.restore();
    }

    /* LAYER 3: + The Fan (2h bullion gold step-hysteresis mean + status fin) */
    if (ly.fan) {
      ctx.save();
      stepPath(ctx, GEOM.fan, s0, s0, xOf, yOf, 0, pr - 6);
      ctx.strokeStyle = p.gg;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = p.gd;
      ctx.lineWidth = 1.85;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = p.gd;
      ctx.fillRect(pr - 6, Math.round(yOf(GEOM.fan[TAPE.length - 1]) - 12), 4, 24);
    }

    /* LAYER 4: + The Gate (coral 5-clock permission beam blocking longs across 3H trap + 3+2 LED spine) */
    if (ly.gate) {
      for (var gi = 1; gi < n; gi++) {
        var gst = GEOM.gs[s0 + gi];
        var gx0 = xOf(gi - 1), gy0 = yOf(GEOM.gate[s0 + gi - 1]);
        var gx1 = xOf(gi), gy1 = yOf(GEOM.gate[s0 + gi]);
        if (gst) {
          ctx.strokeStyle = p.cos;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(gx0, gy0);
          ctx.lineTo(gx1, gy1);
          ctx.stroke();
        }
        ctx.strokeStyle = gst ? p.co : p.slc;
        ctx.lineWidth = gst ? 2.1 : 1.5;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(gx1, gy1);
        ctx.stroke();
      }
      [0, 9, 18, 31, 40].forEach(function (off) {
        ctx.fillStyle = p.co;
        ctx.fillRect(pr - 6, pt + 14 + off, 4, 6);
      });
    }

    /* LAYER 5: + The Ratchet (dashed red ~3,647.0 trap ceiling tightening to dotted ~3,641.0 at 13:39) */
    if (ly.ratchet) {
      var rs = Math.max(s0, 12);
      ctx.save();
      stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 6);
      ctx.lineTo(pr - 6, pt);
      ctx.lineTo(xOf(rs - s0), pt);
      ctx.closePath();
      ctx.fillStyle = "rgba(240,96,74,0.06)";
      ctx.fill();
      ctx.setLineDash([5, 3]);
      stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 6);
      ctx.strokeStyle = p.ra;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.setLineDash([2, 3]);
      stepPath(ctx, GEOM.rat, Math.max(s0, 93), s0, xOf, yOf, 4, pr - 6);
      ctx.strokeStyle = "rgba(243,237,226,0.52)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
      GEOM.def.forEach(function (idx) {
        var dl = idx - s0;
        if (dl < 0 || dl >= n) return;
        var dx = xOf(dl), dy = yOf(GEOM.rat[idx]);
        ctx.fillStyle = "rgba(232,184,79,0.36)";
        ctx.beginPath();
        ctx.arc(dx, dy, 4.5, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = "#F3EDE2";
        ctx.beginPath();
        ctx.arc(dx, dy, 1.9, 0, 6.283);
        ctx.fill();
      });
    }

    /* Sharp 0px-radius OHLC candlesticks */
    for (var ci = 0; ci < n; ci++) {
      var b = bars[ci], cx = sn(xOf(ci)), bull = b.c >= b.o;
      var bt = Math.round(Math.min(yOf(b.o), yOf(b.c)));
      var bh2 = Math.max(1, Math.round(Math.abs(yOf(b.c) - yOf(b.o))));
      var bx = Math.round(xOf(ci) - bw / 2);
      ctx.strokeStyle = bull ? p.bs : p.rs;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, sn(yOf(b.h)));
      ctx.lineTo(cx, sn(yOf(b.l)));
      ctx.stroke();
      if (bull) {
        ctx.fillStyle = p.bg;
        ctx.fillRect(bx, bt, bw, bh2);
        ctx.strokeStyle = p.bs;
        ctx.strokeRect(bx + 0.5, bt + 0.5, Math.max(1, bw - 1), Math.max(1, bh2 - 1));
      } else {
        ctx.fillStyle = p.rf;
        ctx.fillRect(bx, bt, bw, bh2);
      }
    }

    /* Bare State [0]: subtle dashed gold callout frame around the 3-hour midday bull-trap (3,642-3,650.5, 4 bounces) */
    if (ly.bareFocus) {
      var t0 = Math.max(0, 70 - s0), t1 = Math.min(n - 1, 92 - s0);
      if (t1 > t0) {
        var tx0 = xOf(t0) - step * 0.5, tx1 = xOf(t1) + step * 0.5;
        var ty0 = yOf(3651.2), ty1 = yOf(3641.8);
        ctx.save();
        ctx.strokeStyle = "rgba(232,184,79,0.78)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(sn(tx0), sn(ty0), Math.round(tx1 - tx0), Math.round(ty1 - ty0));
        ctx.restore();
      }
    }

    /* Price axis divider */
    ctx.strokeStyle = p.al;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sn(pr), 0);
    ctx.lineTo(sn(pr), h);
    ctx.stroke();

    /* Hover crosshair */
    if (typeof opts.hoverIdx === "number" && opts.hoverIdx >= 0 && opts.hoverIdx < n) {
      var hx = sn(xOf(opts.hoverIdx)), hy = sn(yOf(bars[opts.hoverIdx].c));
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = p.cr;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, pt);
      ctx.lineTo(hx, pBot);
      ctx.moveTo(pl, hy);
      ctx.lineTo(pr, hy);
      ctx.stroke();
      ctx.restore();
    }

    /* Right-axis tabular price pills */
    ctx.font = '600 10px "IBM Plex Mono",monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    pills.forEach(function (q) {
      if (q.y < pt + 8 || q.y > pBot - 6) return;
      var py = Math.round(q.y - 8);
      ctx.fillStyle = q.bg;
      ctx.fillRect(pr + 1, py, aw - 2, 16);
      ctx.fillStyle = q.fg;
      ctx.fillText(q.l, pr + 6, py + 8.5);
    });

    return { bars: bars, pl: pl, step: step, pr: pr };
  }

  function drawRetail(cv) {
    var st = prep(cv), ctx = st.ctx, w = st.w, h = st.h, s0 = 10, bars = TAPE.slice(s0), n = bars.length;
    var aw = 62, pt = 18, pl = 8, oh = Math.round(h * 0.24), pw = w - pl - aw, ph = h - pt - oh - 18;
    var pr = pl + pw, pBot = pt + ph;
    var yOf = function (v) { return pt + ((3696.0 - v) / 64.0) * ph; };
    var step = pw / n, xOf = function (i) { return pl + (i + 0.5) * step; };

    ctx.fillStyle = "#131722";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    ctx.font = '500 9.5px "IBM Plex Mono",monospace';
    ctx.textBaseline = "middle";
    for (var tp = 3640; tp <= 3690; tp += 10) {
      var ty = sn(yOf(tp));
      ctx.beginPath();
      ctx.moveTo(pl, ty);
      ctx.lineTo(pr, ty);
      ctx.stroke();
      ctx.fillStyle = "#787B86";
      ctx.fillText(fmt(tp), pr + 5, ty);
    }

    [
      [2, 24, 3692, 3674, "rgba(255,64,129,0.20)", "rgba(255,64,129,0.60)"],
      [24, 52, 3668, 3650, "rgba(171,71,188,0.18)", "rgba(171,71,188,0.55)"],
      [54, 86, 3652, 3640, "rgba(0,230,118,0.17)", "rgba(0,230,118,0.55)"],
      [62, 92, 3649, 3637, "rgba(41,182,246,0.16)", "rgba(41,182,246,0.50)"]
    ].forEach(function (z) {
      ctx.fillStyle = z[4];
      ctx.fillRect(xOf(z[0]), yOf(z[2]), xOf(z[1]) - xOf(z[0]), yOf(z[3]) - yOf(z[2]));
      ctx.strokeStyle = z[5];
      ctx.strokeRect(sn(xOf(z[0])), sn(yOf(z[2])), Math.round(xOf(z[1]) - xOf(z[0])), Math.round(yOf(z[3]) - yOf(z[2])));
    });

    [[GEOM.e5, "#00E676"], [GEOM.e13, "#FFEA00"], [GEOM.e26, "#FF4081"], [GEOM.e50, "#00B0FF"]].forEach(function (e) {
      ctx.strokeStyle = e[1];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (var k = 0; k < n; k++) {
        var ex = xOf(k), ey = yOf(e[0][s0 + k]);
        if (!k) ctx.moveTo(ex, ey); else ctx.lineTo(ex, ey);
      }
      ctx.stroke();
    });

    var bw = Math.max(2, Math.floor(step * 0.64));
    for (var ci = 0; ci < n; ci++) {
      var b = bars[ci], bull = b.c >= b.o, cx = sn(xOf(ci));
      ctx.strokeStyle = bull ? "#26A69A" : "#EF5350";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, sn(yOf(b.h)));
      ctx.lineTo(cx, sn(yOf(b.l)));
      ctx.stroke();
      ctx.fillStyle = bull ? "#26A69A" : "#EF5350";
      ctx.fillRect(Math.round(xOf(ci) - bw / 2), Math.round(Math.min(yOf(b.o), yOf(b.c))), bw, Math.max(1, Math.round(Math.abs(yOf(b.c) - yOf(b.o)))));
    }

    [[2, 1], [36, 1], [64, 1], [70, 1], [75, 1], [80, 1], [84, -1]].forEach(function (f) {
      var fb = bars[f[0]], fx = xOf(f[0]), fy = f[1] > 0 ? yOf(fb.l) + 9 : yOf(fb.h) - 9;
      ctx.fillStyle = f[1] > 0 ? "#00E676" : "#FF5252";
      ctx.beginPath();
      if (f[1] > 0) { ctx.moveTo(fx, fy - 6); ctx.lineTo(fx - 4.5, fy + 2); ctx.lineTo(fx + 4.5, fy + 2); }
      else { ctx.moveTo(fx, fy + 6); ctx.lineTo(fx - 4.5, fy - 2); ctx.lineTo(fx + 4.5, fy - 2); }
      ctx.closePath();
      ctx.fill();
    });

    var bx = pr - 116, by = pt + 8;
    ctx.fillStyle = "rgba(18,22,33,0.9)";
    ctx.fillRect(bx, by, 108, 56);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.strokeRect(sn(bx), sn(by), 108, 56);
    ctx.font = '600 8.5px "IBM Plex Mono",monospace';
    [["TREND", "MIXED", "#FFEA00"], ["RSI", "OVERSOLD", "#00E676"], ["SIGNAL", "BUY DIP", "#00E676"], ["TRAPS", "4/4 HIT", "#FF5252"]].forEach(function (r, idx) {
      ctx.fillStyle = "#9598A1";
      ctx.fillText(r[0], bx + 7, by + 11 + idx * 12);
      ctx.fillStyle = r[2];
      ctx.fillText(r[1], bx + 52, by + 11 + idx * 12);
    });

    var ot = pBot + 8, yO = function (v) { return ot + (1 - Math.max(0, Math.min(100, v)) / 100) * oh; };
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.moveTo(0, sn(ot));
    ctx.lineTo(w, sn(ot));
    ctx.stroke();
    ctx.fillStyle = "rgba(171,71,188,0.1)";
    ctx.fillRect(pl, ot + oh * 0.2, pw, oh * 0.6);
    [[GEOM.rsi, "#CE93D8", 1.3], [GEOM.st, "#4FC3F7", 1.1]].forEach(function (o) {
      ctx.strokeStyle = o[1];
      ctx.lineWidth = o[2];
      ctx.beginPath();
      for (var i = 0; i < n; i++) {
        var ox = xOf(i), oy = yO(o[0][s0 + i]);
        if (!i) ctx.moveTo(ox, oy); else ctx.lineTo(ox, oy);
      }
      ctx.stroke();
    });
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.beginPath();
    ctx.moveTo(sn(pr), 0);
    ctx.lineTo(sn(pr), h);
    ctx.stroke();
  }

  function bind(cv, getOpts, hud) {
    var lm = null;
    var upd = function (b) {
      if (!hud || !b) return;
      var narrow = (cv.getBoundingClientRect().width || 600) < 430;
      hud.textContent = narrow
        ? ("GOLD · DEC 21 · " + fmt(b.c))
        : ("GOLD · DEC 21 · 13:39 CET · O " + fmt(b.o) + " H " + fmt(b.h) + " L " + fmt(b.l) + " C " + fmt(b.c));
    };
    var ren = function (hi) {
      var o = getOpts();
      o.hoverIdx = hi;
      lm = drawPure(cv, o);
      upd(typeof hi === "number" ? lm.bars[hi] : lm.bars[lm.bars.length - 1]);
    };
    var mv = function (cx) {
      if (!lm) return;
      var r = cv.getBoundingClientRect(), x = cx - r.left;
      if (x < lm.pl || x > lm.pr) { ren(null); return; }
      ren(Math.max(0, Math.min(lm.bars.length - 1, Math.floor((x - lm.pl) / lm.step))));
    };
    cv.addEventListener("mousemove", function (e) { mv(e.clientX); });
    cv.addEventListener("mouseleave", function () { ren(null); });
    cv.addEventListener("touchmove", function (e) {
      if (e.touches && e.touches[0]) mv(e.touches[0].clientX);
    }, { passive: true });
    ren(null);
    return ren;
  }

  function initStacks() {
    var roots = [].slice.call(document.querySelectorAll("[data-desk-stack]"));
    if (!roots.length) return;
    var controllers = [];

    roots.forEach(function (root) {
      var cv = root.querySelector("canvas");
      if (!cv) return;
      var hud = root.querySelector("[data-stack-hud]");
      var tabs = [].slice.call(root.querySelectorAll("[data-stack-state]"));
      var panels = [].slice.call(root.querySelectorAll("[data-stack-panel]"));
      var cmpBtn = root.querySelector("[data-stack-compare]");
      var state = parseInt(root.getAttribute("data-stack-default") || "5", 10);
      if (isNaN(state) || state < 0 || state > 5) state = 5;

      var ren = bind(cv, function () {
        return { startIdx: 0, theme: "navy", layers: STACK_LAYERS[state] || STACK_LAYERS[5] };
      }, hud);

      function sync(next, focusTab) {
        state = Math.max(0, Math.min(5, next));
        root.setAttribute("data-stack-active", String(state));
        tabs.forEach(function (btn) {
          var s = parseInt(btn.getAttribute("data-stack-state"), 10);
          var on = s === state;
          btn.setAttribute("aria-selected", on ? "true" : "false");
          btn.tabIndex = on ? 0 : -1;
          if (on && focusTab) btn.focus();
        });
        panels.forEach(function (pn) {
          var s = parseInt(pn.getAttribute("data-stack-panel"), 10);
          pn.hidden = s !== state;
        });
        if (cmpBtn) {
          var isFreeOnly = state === 1;
          cmpBtn.setAttribute("aria-pressed", isFreeOnly ? "true" : "false");
          cmpBtn.textContent = isFreeOnly ? "Free Furnace · Show Full Suite" : "Compare: Free vs. Full Suite";
        }
        ren(null);
      }

      tabs.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          sync(parseInt(btn.getAttribute("data-stack-state"), 10), false);
        });
        btn.addEventListener("keydown", function (e) {
          var k = e.key;
          var nIdx = k === "ArrowRight" ? idx + 1 : k === "ArrowLeft" ? idx - 1 : k === "Home" ? 0 : k === "End" ? tabs.length - 1 : -9;
          if (nIdx === -9) return;
          e.preventDefault();
          var target = tabs[(nIdx + tabs.length) % tabs.length];
          sync(parseInt(target.getAttribute("data-stack-state"), 10), true);
        });
      });

      if (cmpBtn) {
        cmpBtn.addEventListener("click", function () {
          sync(state === 1 ? 5 : 1, false);
        });
      }

      sync(state, false);
      window.addEventListener("resize", function () { ren(null); });
      controllers.push({ root: root, sync: sync });
    });

    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!/^[0-5]$/.test(e.key)) return;
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("dialog[open]")) return;
      var target = controllers[0];
      if (!target) return;
      for (var i = 0; i < controllers.length; i++) {
        var rect = controllers[i].root.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) { target = controllers[i]; break; }
      }
      target.sync(parseInt(e.key, 10), false);
    });
  }

  /* 90-Second Hero Walkthrough <dialog> Modal (auto-plays assets/hero-walkthrough-90s.mp4 with poster fallback) */
  function initWalkthrough() {
    var dlg = document.querySelector("[data-walkthrough-modal]");
    var openBtn = document.getElementById("hm-watch-open");
    if (!dlg || !openBtn || typeof HTMLDialogElement === "undefined") return;

    var closeBtn = dlg.querySelector("[data-walk-close]");
    var cv = dlg.querySelector("[data-walk-canvas]");
    var vidWrap = dlg.querySelector("[data-walk-video-wrap]");
    var stageWrap = dlg.querySelector("[data-walk-stage]");
    var capK = dlg.querySelector("[data-walk-k]");
    var capT = dlg.querySelector("[data-walk-text]");
    var clk = dlg.querySelector("[data-walk-clock]");
    var bar = dlg.querySelector("[data-walk-fill]");
    var playBtn = dlg.querySelector("[data-walk-play]");
    var chBtns = [].slice.call(dlg.querySelectorAll("[data-walk-step]"));

    var CHAPTERS = [
      { k: "00:00 TO 00:15 · [0] BARE 6M CANDLES", t: "10:00 to 12:45 CET: Gold chops sideways (3,642 to 3,650.5) for three hours, trapping bare-candle dip-buyers four times before breaking to 3,637.10." },
      { k: "00:15 TO 00:30 · [1] FREE: THE FURNACE", t: "02:00 CET Asian squeeze sweeps 3,691.0 (-$47 flush). 09:45 harvests 3,643.5 down to 3,640.0, exposing Friday's untouched 3,626.5 to 3,629.0 pocket below." },
      { k: "00:30 TO 00:45 · [2] + THE HINGE", t: "06:00 CET fails its retest of the 3,666.5 Hinge plane. At 12:55 to 13:39 CET breakdown, The Hinge steps down cleanly to 3,655.5." },
      { k: "00:45 TO 01:00 · [3] + THE FAN", t: "The Fan's 2-hour bullion mean slopes down overhead from 3,682.0 to 3,650.5, keeping primary structural bias strictly short." },
      { k: "01:00 TO 01:15 · [4] + THE GATE", t: "Across all four 3-hour midday bounces (3,642 to 3,650.5), The Gate stays locked coral with its 3+2 LED spine blocking long permission." },
      { k: "01:15 TO 01:30 · [5] + THE RATCHET", t: "Dashed red Ratchet ceiling caps the trap at 3,647.0, then tightens its dotted trail to 3,641.0 on the 13:39 breakdown to 3,637.10." }
    ];

    var mp4Failed = false, mp4Mounted = false;
    var elapsed = 0, playing = false, rafId = 0, lastTs = 0, curStep = -1;

    function fmtClock(sec) {
      var s = Math.max(0, Math.min(90, Math.floor(sec)));
      var m = Math.floor(s / 60), r = s % 60;
      return "0" + m + ":" + (r < 10 ? "0" : "") + r + " / 01:30";
    }

    function renderChapter(stepIdx) {
      var idx = Math.max(0, Math.min(5, stepIdx));
      if (idx !== curStep) {
        curStep = idx;
        if (capK) capK.textContent = CHAPTERS[idx].k;
        if (capT) capT.textContent = CHAPTERS[idx].t;
        chBtns.forEach(function (b) {
          var on = parseInt(b.getAttribute("data-walk-step"), 10) === idx;
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }
      if (cv) drawPure(cv, { startIdx: 0, theme: "navy", layers: STACK_LAYERS[idx] });
    }

    function stopLoop() {
      playing = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (playBtn) playBtn.textContent = elapsed >= 89.9 ? "Replay 90s Read" : "Resume";
    }

    function tick(ts) {
      if (!playing || !dlg.open) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.25, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed = Math.min(90, elapsed + dt);
      var step = Math.min(5, Math.floor(elapsed / 15));
      if (step !== curStep) renderChapter(step);
      if (clk) clk.textContent = fmtClock(elapsed);
      if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
      if (elapsed >= 90) { stopLoop(); return; }
      rafId = requestAnimationFrame(tick);
    }

    function startLoop(reset) {
      if (reset || elapsed >= 89.9) elapsed = 0;
      playing = true;
      lastTs = 0;
      if (playBtn) playBtn.textContent = "Pause";
      renderChapter(Math.min(5, Math.floor(elapsed / 15)));
      if (clk) clk.textContent = fmtClock(elapsed);
      if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
      rafId = requestAnimationFrame(tick);
    }

    function fallbackToCanvas() {
      mp4Failed = true;
      if (vidWrap) vidWrap.hidden = true;
      if (stageWrap) stageWrap.hidden = false;
      startLoop(true);
    }

    function launchVideoOrFallback() {
      if (mp4Failed || !vidWrap) {
        fallbackToCanvas();
        return;
      }
      if (stageWrap) stageWrap.hidden = true;
      vidWrap.hidden = false;
      var v = vidWrap.querySelector("video");
      if (!mp4Mounted || !v) {
        mp4Mounted = true;
        vidWrap.innerHTML =
          '<video class="ds-walk-video" controls autoplay playsinline preload="metadata" poster="assets/hero-walkthrough-poster.jpg">' +
          '<source src="assets/hero-walkthrough-90s.mp4" type="video/mp4">' +
          '<track kind="captions" src="assets/hero-walkthrough-90s.vtt" srclang="en" label="English" default>' +
          '</video>';
        v = vidWrap.querySelector("video");
        if (v) {
          v.addEventListener("error", fallbackToCanvas);
          var srcEl = v.querySelector("source");
          if (srcEl) srcEl.addEventListener("error", fallbackToCanvas);
          v.addEventListener("loadedmetadata", function () {
            try {
              if (v.textTracks && v.textTracks.length) v.textTracks[0].mode = "showing";
            } catch (e) {}
          });
        }
      }
      if (v) {
        try {
          if (v.textTracks && v.textTracks.length) v.textTracks[0].mode = "showing";
          var p = v.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        } catch (e) {}
      }
    }

    openBtn.addEventListener("click", function () {
      if (!dlg.open) dlg.showModal();
      curStep = -1;
      setTimeout(launchVideoOrFallback, 15);
      try {
        if (window.goatcounter && typeof window.goatcounter.count === "function") {
          window.goatcounter.count({ path: "modal/watch-90s-desk-read", title: "90s Desk Read modal opened", event: true });
        }
      } catch (e) {}
    });

    if (closeBtn) closeBtn.addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () {
      stopLoop();
      var v = vidWrap && vidWrap.querySelector("video");
      if (v) { try { v.pause(); } catch (e) {} }
      openBtn.focus();
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (playing) stopLoop(); else startLoop(false);
      });
    }

    chBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var s = parseInt(b.getAttribute("data-walk-step"), 10) || 0;
        elapsed = s * 15;
        curStep = -1;
        renderChapter(s);
        if (clk) clk.textContent = fmtClock(elapsed);
        if (bar) bar.style.width = ((elapsed / 90) * 100).toFixed(2) + "%";
        if (!playing) startLoop(false);
      });
    });

    window.addEventListener("resize", function () {
      if (dlg.open && mp4Failed && curStep >= 0) renderChapter(curStep);
    });
  }

  function init() {
    initStacks();
    initWalkthrough();

    var sr = document.getElementById("hm-split-retail");
    var sp = document.getElementById("hm-split-pure");
    if (sr && sp) {
      var dS = function () {
        drawRetail(sr);
        drawPure(sp, { startIdx: 10, theme: "navy", layers: STACK_LAYERS[5] });
      };
      dS();
      window.addEventListener("resize", dS);
    }

    var scv = document.getElementById("st-optics-canvas");
    if (scv) {
      var th = "navy";
      var ly = { fan: true, hinge: true, gate: true, ratchet: true, furnace: true };
      var rS = bind(scv, function () {
        return { startIdx: 0, theme: th, layers: ly };
      }, document.getElementById("st-optics-hud"));
      var tt = [].slice.call(document.querySelectorAll("[data-st-theme]"));
      tt.forEach(function (b) {
        b.addEventListener("click", function () {
          th = b.getAttribute("data-st-theme") || "navy";
          tt.forEach(function (x) {
            var on = x === b;
            x.setAttribute("aria-selected", on ? "true" : "false");
            x.tabIndex = on ? 0 : -1;
          });
          rS(null);
        });
      });
      [].slice.call(document.querySelectorAll("[data-st-layer]")).forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.getAttribute("data-st-layer");
          ly[k] = !ly[k];
          b.setAttribute("aria-pressed", ly[k] ? "true" : "false");
          rS(null);
        });
      });
      window.addEventListener("resize", function () { rS(null); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
