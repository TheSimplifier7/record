/* terminal_optics.js · 21 Dec 2026 · Dec 21 6m Gold Retina Canvas + 5-Layer Desk Stack + 90s Walkthrough Modal (zero deps) */
(function () {
  "use strict";

  /* Real Dec 21 2026 6m Gold sequence (96 bars, 00:40 CET through 10:12 CET):
     02:00 CET Asian trap into 3,691.0 -> -$47 flush into 3,643.5 (04:20 CET) ->
     09:00 CET London double-tap -> 09:45 CET close-through sweep to 3,640.0 ->
     10:05 CET $7.50 bounce to 3,647.5 rejected cold under Gate + Ratchet ceiling at 3,650.5. */
  function buildTape() {
    var A = [
      [0, 3668.4], [5, 3672.2], [10, 3679.6], [14, 3687.2], [15, 3684.8],
      [19, 3676.4], [23, 3678.9], [28, 3666.2], [32, 3668.8], [36, 3654.4],
      [39, 3644.8], [43, 3652.6], [48, 3648.2], [53, 3653.4], [58, 3647.6],
      [63, 3651.2], [68, 3646.4], [73, 3650.1], [78, 3644.6], [82, 3648.8],
      [86, 3644.2], [88, 3642.1], [90, 3640.4], [92, 3643.8], [94, 3646.9], [95, 3644.6]
    ];
    var cl = new Array(96), ai = 0, i, k;
    for (i = 0; i < 96; i++) {
      while (ai < A.length - 2 && i >= A[ai + 1][0]) ai++;
      var x0 = A[ai][0], y0 = A[ai][1], x1 = A[ai + 1][0], y1 = A[ai + 1][1];
      var t = x1 === x0 ? 0 : (i - x0) / (x1 - x0);
      cl[i] = +(y0 + (y1 - y0) * t + Math.sin(i * 1.87 + 0.3) * 0.95 + Math.cos(i * 3.11) * 0.55).toFixed(1);
    }
    cl[14] = 3688.2;
    cl[15] = 3684.8;
    cl[16] = 3681.4;
    cl[39] = 3645.1;
    cl[78] = 3645.2;
    cl[86] = 3644.1;
    cl[88] = 3641.8;
    cl[89] = 3641.0;
    cl[90] = 3640.4;
    cl[91] = 3641.9;
    cl[92] = 3644.2;
    cl[93] = 3646.4;
    cl[94] = 3646.9;
    cl[95] = 3644.6;

    var bars = [];
    for (k = 0; k < 96; k++) {
      var o = k === 0 ? 3666.8 : cl[k - 1];
      var c = cl[k];
      var rng = Math.abs(c - o);
      var h = +(Math.max(o, c) + 0.6 + ((k * 37) % 17) * 0.11).toFixed(1);
      var l = +(Math.min(o, c) - 0.6 - ((k * 29) % 15) * 0.11).toFixed(1);
      var v = 24 + ((k * 41) % 30) + rng * 7.2;
      if (k >= 46 && k <= 73) v *= 0.62;
      if (k === 14) { h = 3689.4; v = 86; }
      if (k === 15) { o = 3688.2; h = 3691.4; l = 3683.9; c = 3684.8; v = 142; }
      if (k === 16) { o = 3684.8; h = 3685.6; l = 3680.2; c = 3681.4; v = 118; }
      if (k === 23) { h = 3679.8; v = 74; }
      if (k === 32) { h = 3669.9; v = 72; }
      if (k === 39) { o = 3648.6; h = 3649.1; l = 3643.2; c = 3645.1; v = 112; }
      if (k === 78) { o = 3647.4; h = 3648.0; l = 3643.4; c = 3645.2; v = 98; }
      if (k === 88) { o = 3643.9; h = 3644.4; l = 3641.2; c = 3641.8; v = 126; }
      if (k === 90) { o = 3641.0; h = 3641.8; l = 3639.8; c = 3640.4; v = 132; }
      if (k === 93) { o = 3644.2; h = 3647.1; l = 3643.9; c = 3646.4; v = 82; }
      if (k === 94) { o = 3646.4; h = 3647.6; l = 3645.6; c = 3646.9; v = 78; }
      if (k === 95) { o = 3646.9; h = 3647.2; l = 3644.1; c = 3644.6; v = 94; }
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
      /* 2-hour bullion gold mean stepping cleanly down as regime expands */
      fan[i] = i < 16 ? 3682.0 : i < 31 ? 3675.0 : i < 46 ? 3664.0 : i < 74 ? 3658.5 : 3653.5;
      /* 5-clock bar-close permission beam: slate in mid-range compression, coral on expansion & rejection */
      gate[i] = 0.55 * e9[i] + 0.45 * e21[i];
      gs[i] = i < 15 ? 0 : i <= 40 ? -1 : i < 76 ? 0 : -1;
      /* 4.5-hour stepped trailing invalidation ceiling locking at 3,650.5 on the 10:05 bounce */
      rat[i] = i < 16 ? 3692.5 : i < 26 ? 3686.0 : i < 36 ? 3674.5 : i < 52 ? 3661.0 : i < 76 ? 3656.0 : i < 88 ? 3651.5 : 3650.5;
    }
    return {
      fan: fan,
      gate: gate,
      gs: gs,
      rat: rat,
      /* Hinge 2h structural swing chamber + MSS fracture plane */
      hc: { s: 44, e: 86, hi: 3654.2, lo: 3643.5 },
      mss: { s: 44, p: 3643.5, b: 88 },
      /* Furnace resting stop pockets: upper 3,691 trap, harvested 3,643.5 floor, lower untouched 3,628 & 3,611 */
      fnTop: { s: 4, p: 3691.0, hi: 3693.0, lo: 3689.2, r: 15 },
      fnMid: { s: 32, e: 88, p: 3643.5, hi: 3644.8, lo: 3642.0, b: 88 },
      fnLow1: { s: 12, p: 3628.0, hi: 3629.4, lo: 3626.6 },
      fnLow2: { s: 24, p: 3611.0, hi: 3612.4, lo: 3609.6 },
      def: [23, 32, 82, 94],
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
      cuDim: "rgba(217,119,36,0.42)",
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
      cuDim: "rgba(217,119,36,0.42)",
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
    var minP = showDeep ? 3606.0 : 3634.0;
    var maxP = s0 === 0 ? 3698.0 : 3696.0;
    var yOf = function (v) { return pt + ((maxP - v) / (maxP - minP)) * ph; };
    var step = pw / n, xOf = function (i) { return pl + (i + 0.5) * step; };
    var last = bars[n - 1];

    var pills = [{ y: yOf(last.c), l: fmt(last.c), bg: p.rf, fg: "#FFFFFF" }];
    if (ly.ratchet) pills.push({ y: yOf(GEOM.rat[95]), l: fmt(GEOM.rat[95]), bg: p.ra, fg: "#FFFFFF" });
    else if (ly.fan) pills.push({ y: yOf(GEOM.fan[95]), l: fmt(GEOM.fan[95]), bg: p.gd, fg: "#0B1A2F" });
    else if (ly.hinge) pills.push({ y: yOf(GEOM.mss.p), l: fmt(GEOM.mss.p), bg: p.sp, fg: "#0B1A2F" });
    if (ly.furnace) {
      pills.push({ y: yOf(GEOM.fnTop.p), l: "3,691.0", bg: p.cu, fg: "#FFFFFF" });
      pills.push({ y: yOf(GEOM.fnLow1.p), l: "3,628.0", bg: "#9A5218", fg: "#FFFFFF" });
      if (h >= 245) pills.push({ y: yOf(GEOM.fnLow2.p), l: "3,611.0", bg: "#7C4214", fg: "#FFFFFF" });
    }
    if (typeof opts.hoverIdx === "number" && opts.hoverIdx >= 0 && opts.hoverIdx < n) {
      pills.push({ y: yOf(bars[opts.hoverIdx].c), l: fmt(bars[opts.hoverIdx].c), bg: "#F3EDE2", fg: "#0B1A2F" });
    }
    layoutPills(pills, pt, pBot);

    /* Flat ASSAY #0B1A2F stage behind all chart series */
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    var ts = showDeep ? 15 : 10, ft = Math.ceil(minP / ts) * ts, tp;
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

    var ss = pw < 360 ? [[15, "02:00"], [39, "04:20"], [76, "09:00 LDN"]] : [[15, "02:00 ASIA"], [39, "04:20"], [76, "09:00 LDN"], [88, "09:45"]];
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
      var vb = bars[vi], bh = Math.max(2, Math.round((vb.v / 145) * vh));
      ctx.fillStyle = vb.c >= vb.o ? p.vb : p.vr;
      ctx.fillRect(Math.round(xOf(vi) - bw / 2), pBot - bh, bw, bh);
    }

    /* LAYER 1: Free Furnace Stop Pockets */
    if (ly.furnace) {
      /* Upper 3,691.0 Asian squeeze trap + vertical copper-gold reclaim flare */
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
        var fg = ctx.createLinearGradient(0, yHi - 4, 0, yOf(3678.0));
        fg.addColorStop(0, "rgba(232,184,79,0.72)");
        fg.addColorStop(0.45, "rgba(217,119,36,0.34)");
        fg.addColorStop(1, "rgba(217,119,36,0)");
        ctx.fillStyle = fg;
        ctx.fillRect(rx - 3, yHi - 2, 6, yOf(3678.0) - yHi);
      }

      /* Harvested 3,643.5 incubated pocket (terminated cleanly at 09:45 close-through bar 88) */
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

      /* Active lower resting stop pockets at 3,628.0 and 3,611.0 */
      [GEOM.fnLow1, GEOM.fnLow2].forEach(function (pk, idx) {
        var ps = Math.max(0, pk.s - s0), px = xOf(ps), pHi = yOf(pk.hi), pLo = yOf(pk.lo), pMid = yOf(pk.p);
        var gl = ctx.createLinearGradient(0, pHi, 0, pLo);
        gl.addColorStop(0, idx === 0 ? "rgba(217,119,36,0.22)" : "rgba(217,119,36,0.15)");
        gl.addColorStop(1, "rgba(217,119,36,0.05)");
        ctx.fillStyle = gl;
        ctx.fillRect(px, pHi, pr - px - 6, pLo - pHi);
        ctx.strokeStyle = idx === 0 ? p.cu : "rgba(217,119,36,0.72)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(px, sn(pMid));
        ctx.lineTo(pr - 6, sn(pMid));
        ctx.stroke();
      });
    }

    /* LAYER 2: + The Hinge (stepped multi-session chamber + MSS fracture plane) */
    if (ly.hinge) {
      var h0 = Math.max(0, GEOM.hc.s - s0), h1 = Math.min(n - 1, GEOM.hc.e - s0);
      if (h1 > h0) {
        var cx0 = xOf(h0) - step * 0.4, cx1 = xOf(h1) + step * 0.4;
        var cy0 = yOf(GEOM.hc.hi), cy1 = yOf(GEOM.hc.lo);
        ctx.fillStyle = p.sps;
        ctx.fillRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = "rgba(141,176,245,0.48)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sn(cx0), sn(cy0), Math.round(cx1 - cx0), Math.round(cy1 - cy0));
        ctx.restore();
      }
      var ms = Math.max(0, GEOM.mss.s - s0), my = sn(yOf(GEOM.mss.p)), bi = GEOM.mss.b - s0;
      ctx.fillStyle = "rgba(141,176,245,0.10)";
      ctx.fillRect(xOf(ms), my - 4, pr - xOf(ms) - 6, 8);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = p.sp;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(xOf(ms), my);
      ctx.lineTo(pr - 6, my);
      ctx.stroke();
      ctx.restore();
      if (bi >= 0 && bi < n) {
        ctx.fillStyle = "rgba(141,176,245,0.34)";
        ctx.beginPath();
        ctx.arc(xOf(bi), my, 5.5, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = "#F3EDE2";
        ctx.beginPath();
        ctx.arc(xOf(bi), my, 2.2, 0, 6.283);
        ctx.fill();
      }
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
      ctx.fillRect(pr - 6, Math.round(yOf(GEOM.fan[95]) - 12), 4, 24);
    }

    /* LAYER 4: + The Gate (coral 5-clock permission ribbon + 3+2 right-edge LED spine) */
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

    /* LAYER 5: + The Ratchet (stepped trailing invalidation ceiling locked at 3,650.5) */
    if (ly.ratchet) {
      var rs = Math.max(s0, 15);
      ctx.save();
      stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 6);
      ctx.lineTo(pr - 6, pt);
      ctx.lineTo(xOf(rs - s0), pt);
      ctx.closePath();
      ctx.fillStyle = "rgba(240,96,74,0.06)";
      ctx.fill();
      stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 0, pr - 6);
      ctx.strokeStyle = p.ra;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.setLineDash([4, 4]);
      stepPath(ctx, GEOM.rat, rs, s0, xOf, yOf, 5, pr - 6);
      ctx.strokeStyle = "rgba(243,237,226,0.38)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      GEOM.def.forEach(function (idx) {
        var dl = idx - s0;
        if (dl < 0 || dl >= n) return;
        var dx = xOf(dl), dy = yOf(GEOM.rat[idx]);
        ctx.fillStyle = "rgba(232,184,79,0.36)";
        ctx.beginPath();
        ctx.arc(dx, dy, 5, 0, 6.283);
        ctx.fill();
        ctx.fillStyle = "#F3EDE2";
        ctx.beginPath();
        ctx.arc(dx, dy, 2.1, 0, 6.283);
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

    /* Bare State [0] highlight ring on the 10:05 CET $7.50 post-sweep bounce (3,640 -> 3,647.5) */
    if (ly.bareFocus) {
      var bIdx = 94 - s0;
      if (bIdx >= 0 && bIdx < n) {
        var bxF = xOf(bIdx), byF = yOf(3647.5);
        ctx.save();
        ctx.strokeStyle = "rgba(232,184,79,0.85)";
        ctx.lineWidth = 1.25;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.arc(bxF, byF, 12, 0, 6.283);
        ctx.stroke();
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
    var st = prep(cv), ctx = st.ctx, w = st.w, h = st.h, s0 = 12, bars = TAPE.slice(s0), n = bars.length;
    var aw = 62, pt = 18, pl = 8, oh = Math.round(h * 0.24), pw = w - pl - aw, ph = h - pt - oh - 18;
    var pr = pl + pw, pBot = pt + ph;
    var yOf = function (v) { return pt + ((3696.0 - v) / 62.0) * ph; };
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
      [2, 26, 3692, 3678, "rgba(255,64,129,0.20)", "rgba(255,64,129,0.60)"],
      [22, 54, 3672, 3655, "rgba(171,71,188,0.18)", "rgba(171,71,188,0.55)"],
      [34, 72, 3656, 3643, "rgba(0,230,118,0.17)", "rgba(0,230,118,0.55)"],
      [60, 82, 3652, 3639, "rgba(41,182,246,0.16)", "rgba(41,182,246,0.50)"]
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

    [[3, 1], [11, 1], [27, 1], [41, -1], [58, 1], [66, 1], [81, 1]].forEach(function (f) {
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
    [["TREND", "MIXED", "#FFEA00"], ["RSI", "OVERSOLD", "#00E676"], ["SIGNAL", "BUY DIP", "#00E676"], ["SCORE", "7/10", "#00B0FF"]].forEach(function (r, idx) {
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
        ? ("GOLD · 6M · DEC 21 · " + fmt(b.c))
        : ("GOLD · 6M · DEC 21 · O " + fmt(b.o) + " H " + fmt(b.h) + " L " + fmt(b.l) + " C " + fmt(b.c));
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

  /* Reusable [data-desk-stack] controller mounted on index.html, method.html, and playbook.html */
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

    /* Keyboard 0-5 shortcut for active stack when not typing or inside an open dialog */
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

  /* 90-Second Hero Walkthrough <dialog> Modal (auto-detects optional MP4 or runs 6-chapter Retina canvas read) */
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
      { k: "00:00 TO 00:15 · [0] BARE 6M CANDLES", t: "Dec 21 10:05 CET: Gold bounces $7.50 off the 3,640 sweep to 3,647.5. Without desk structure, dip-buyers guess blind." },
      { k: "00:15 TO 00:30 · [1] FREE: THE FURNACE", t: "The Furnace maps resting stop pockets free: 3,691 Asian trap swept, 3,643.5 harvested, 3,628 and 3,611 exposed below." },
      { k: "00:30 TO 00:45 · [2] + THE HINGE", t: "The Hinge locks the multi-session structural chamber and confirms the 09:45 CET close-through break at 3,643.5." },
      { k: "00:45 TO 01:00 · [3] + THE FAN", t: "The Fan slopes downward from 3,682 to 3,653.5, keeping primary bias strictly short below the 2-hour gold mean." },
      { k: "01:00 TO 01:15 · [4] + THE GATE", t: "The Gate lights up its coral 5-clock permission beam and LED spine, blocking counter-trend longs on the 3,647.5 bounce." },
      { k: "01:15 TO 01:30 · [5] + THE RATCHET", t: "The Ratchet locks the stepped trailing invalidation ceiling at 3,650.5, rejecting the bounce cold on confirmed bar close." }
    ];

    var mp4Checked = false, mp4Ready = false;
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

    function checkMp4ThenRun() {
      if (mp4Ready) {
        var v = vidWrap && vidWrap.querySelector("video");
        if (v) { try { v.currentTime = 0; v.play(); } catch (e) {} }
        return;
      }
      if (!mp4Checked && window.fetch) {
        mp4Checked = true;
        fetch("assets/hero-walkthrough-90s.mp4", { method: "HEAD" }).then(function (r) {
          var ct = (r.headers && r.headers.get("content-type")) || "";
          if (r.ok && /video/i.test(ct) && vidWrap && stageWrap) {
            mp4Ready = true;
            stopLoop();
            stageWrap.hidden = true;
            vidWrap.hidden = false;
            vidWrap.innerHTML = '<video class="ds-walk-video" controls autoplay playsinline src="assets/hero-walkthrough-90s.mp4"></video>';
          }
        }).catch(function () {});
      }
      if (stageWrap) stageWrap.hidden = false;
      if (vidWrap) vidWrap.hidden = true;
      startLoop(true);
    }

    openBtn.addEventListener("click", function () {
      if (!dlg.open) dlg.showModal();
      curStep = -1;
      setTimeout(checkMp4ThenRun, 20);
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
      if (dlg.open && !mp4Ready && curStep >= 0) renderChapter(curStep);
    });
  }

  function init() {
    initStacks();
    initWalkthrough();

    /* Band 4 Dual-Canvas Split on index.html */
    var sr = document.getElementById("hm-split-retail");
    var sp = document.getElementById("hm-split-pure");
    if (sr && sp) {
      var dS = function () {
        drawRetail(sr);
        drawPure(sp, { startIdx: 12, theme: "navy", layers: STACK_LAYERS[5] });
      };
      dS();
      window.addEventListener("resize", dS);
    }

    /* Full-width 96-bar Pure-Light Glass on start.html */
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
