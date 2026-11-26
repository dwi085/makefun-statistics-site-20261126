// NusaStat charts — small canvas chart helpers, no libraries.
// Every chart is drawn from NUSADATA with plain Canvas 2D calls.

(function () {
  var COLORS = ["#0f766e", "#b45309", "#1d4ed8", "#be185d", "#4d7c0f", "#7c3aed", "#0369a1", "#a16207"];
  var GRID = "#d7dee3";
  var AXIS = "#5b6b76";
  var BAR = "#0f766e";
  var LINE = "#b45309";

  function setup(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 600;
    var h = canvas.clientHeight || 260;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function niceMax(max) {
    var p = Math.pow(10, Math.floor(Math.log10(max)));
    var n = max / p;
    var steps = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    for (var i = 0; i < steps.length; i++) {
      if (n <= steps[i]) return steps[i] * p;
    }
    return 10 * p;
  }

  function axes(ctx, w, h, pad, ymin, ymax, yLabel) {
    ctx.strokeStyle = GRID;
    ctx.fillStyle = AXIS;
    ctx.font = "11px system-ui, sans-serif";
    ctx.lineWidth = 1;
    var steps = 4;
    var plotH = h - pad.t - pad.b;
    for (var i = 0; i <= steps; i++) {
      var v = ymin + ((ymax - ymin) * i) / steps;
      var y = pad.t + plotH * (1 - i / steps);
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(yLabel(v), pad.l - 6, y + 4);
    }
  }

  function barChart(canvas, labels, values, opts) {
    opts = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var pad = { t: 14, r: 12, b: 26, l: 52 };
    var min = opts.min !== undefined ? opts.min : Math.min(0, Math.min.apply(null, values));
    var max = niceMax(Math.max.apply(null, values));
    if (min > 0) min = 0;
    axes(ctx, w, h, pad, min, max, function (v) { return (opts.format || function (x) { return x; })(v); });
    var plotH = h - pad.t - pad.b;
    var n = values.length;
    var slot = (w - pad.l - pad.r) / n;
    var bw = Math.min(slot * 0.62, 46);
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    for (var i = 0; i < n; i++) {
      var x = pad.l + slot * i + (slot - bw) / 2;
      var y0 = pad.t + plotH * (1 - (0 - min) / (max - min));
      var y1 = pad.t + plotH * (1 - (values[i] - min) / (max - min));
      ctx.fillStyle = values[i] < 0 ? "#b91c1c" : (opts.color || BAR);
      ctx.fillRect(x, Math.min(y0, y1), bw, Math.abs(y1 - y0));
      ctx.fillStyle = "#334155";
      ctx.fillText(String(labels[i]), pad.l + slot * i + slot / 2, h - 8);
      ctx.fillStyle = "#0f172a";
      ctx.fillText((opts.format || function (x) { return x; })(values[i]), pad.l + slot * i + slot / 2, Math.min(y0, y1) - 5);
    }
  }

  function lineChart(canvas, labels, values, opts) {
    opts = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var pad = { t: 16, r: 14, b: 26, l: 52 };
    var min = opts.min !== undefined ? opts.min : Math.min(0, Math.min.apply(null, values));
    var max = niceMax(Math.max.apply(null, values));
    if (min > 0) min = 0;
    axes(ctx, w, h, pad, min, max, function (v) { return (opts.format || function (x) { return x; })(v); });
    var plotH = h - pad.t - pad.b;
    var n = values.length;
    function px(i) { return pad.l + ((w - pad.l - pad.r) * i) / (n - 1); }
    function py(v) { return pad.t + plotH * (1 - (v - min) / (max - min)); }
    ctx.strokeStyle = opts.color || LINE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (var i = 0; i < n; i++) {
      if (i === 0) ctx.moveTo(px(i), py(values[i]));
      else ctx.lineTo(px(i), py(values[i]));
    }
    ctx.stroke();
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "center";
    for (var j = 0; j < n; j++) {
      ctx.fillStyle = opts.color || LINE;
      ctx.beginPath();
      ctx.arc(px(j), py(values[j]), 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      if (j % 2 === 0 || j === n - 1) ctx.fillText((opts.format || function (x) { return x; })(values[j]), px(j), py(values[j]) - 8);
      ctx.fillStyle = "#334155";
      ctx.fillText(String(labels[j]), px(j), h - 8);
    }
  }

  function donutChart(canvas, items, opts) {
    opts = opts || {};
    var s = setup(canvas);
    var ctx = s.ctx, w = s.w, h = s.h;
    var cx = w * 0.32, cy = h / 2, r = Math.min(h / 2 - 14, 92), inner = r * 0.58;
    var total = 0;
    items.forEach(function (it) { total += it.value; });
    var a = -Math.PI / 2;
    items.forEach(function (it, i) {
      var sweep = (it.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, a, a + sweep);
      ctx.arc(cx, cy, inner, a + sweep, a, true);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      a += sweep;
    });
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("100%", cx, cy - 2);
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = "#5b6b76";
    ctx.fillText("share", cx, cy + 14);
    // Legend.
    var lx = w * 0.62, ly = 18;
    ctx.textAlign = "left";
    ctx.font = "12px system-ui, sans-serif";
    items.forEach(function (it, i) {
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fillRect(lx, ly - 10, 12, 12);
      ctx.fillStyle = "#0f172a";
      ctx.fillText(it.label + " — " + it.value + "%", lx + 18, ly + 1);
      ly += 24;
    });
  }

  window.NUSA = {
    bar: barChart,
    line: lineChart,
    donut: donutChart,
  };
})();
