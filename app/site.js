// NusaStat site behaviour: draw the charts on each page, wire the controls.
// No network, no storage — everything renders from data.js in this folder.

(function () {
  var D = window.NUSADATA;
  var N = window.NUSA;

  function shortYears() {
    return D.years.map(function (y) { return String(y).slice(2); });
  }

  function drawAll() {
    var el;
    if ((el = document.getElementById("chart-growth"))) N.line(el, shortYears(), D.growth, { format: function (v) { return v.toFixed(2) + "%"; } });
    if ((el = document.getElementById("chart-inflation"))) N.line(el, shortYears(), D.inflation, { format: function (v) { return v.toFixed(2) + "%"; }, color: "#1d4ed8" });
    if ((el = document.getElementById("chart-unemployment"))) N.line(el, shortYears(), D.unemployment, { format: function (v) { return v.toFixed(2) + "%"; }, color: "#be185d" });
    if ((el = document.getElementById("chart-gdp"))) N.bar(el, shortYears(), D.gdpNominal, { format: function (v) { return "$" + v.toFixed(2) + "T"; } });
    if ((el = document.getElementById("chart-trade"))) N.bar(el, shortYears(), D.tradeBalance, { format: function (v) { return (v > 0 ? "+" : "") + "$" + v.toFixed(1) + "B"; } });
    if ((el = document.getElementById("chart-provinces"))) {
      var top = D.provinces.slice(0, 8);
      var shortNames = ["W. Java", "E. Java", "C. Java", "N. Sum.", "Banten", "Jakarta", "S. Sul.", "Lampung"];
      N.bar(el, shortNames, top.map(function (p) { return p.pop; }), { format: function (v) { return v.toFixed(1) + "M"; } });
    }
    if ((el = document.getElementById("chart-age"))) N.donut(el, D.ageGroups, {});
    if ((el = document.getElementById("chart-energy"))) N.donut(el, D.energyMix, {});
    if ((el = document.getElementById("chart-power"))) N.donut(el, D.powerMix, {});
    if ((el = document.getElementById("chart-sectors"))) N.bar(el, D.gdpSectors.map(function (s) { return s.label.split(" ")[0]; }), D.gdpSectors.map(function (s) { return s.value; }), { format: function (v) { return v.toFixed(1) + "%"; } });
    if ((el = document.getElementById("chart-exports"))) N.bar(el, D.exportPartners.map(function (p) { return p.country.split(" ")[0]; }), D.exportPartners.map(function (p) { return p.value; }), { format: function (v) { return "$" + v.toFixed(0) + "B"; } });
    if ((el = document.getElementById("chart-poverty"))) N.line(el, shortYears(), D.poverty, { format: function (v) { return v.toFixed(2) + "%"; }, color: "#4d7c0f" });
  }

  // Economy page: one chart, three metric buttons.
  function wireMetricSwitcher() {
    var box = document.getElementById("metric-switcher");
    if (!box) return;
    var canvas = document.getElementById("chart-metric");
    var series = {
      growth: { data: D.growth, fmt: function (v) { return v.toFixed(2) + "%"; }, color: "#b45309", note: "Real GDP growth, year on year. Source: BPS, 2015–2024." },
      inflation: { data: D.inflation, fmt: function (v) { return v.toFixed(2) + "%"; }, color: "#1d4ed8", note: "Consumer price inflation, December year on year. Source: BPS, 2015–2024." },
      unemployment: { data: D.unemployment, fmt: function (v) { return v.toFixed(2) + "%"; }, color: "#be185d", note: "Open unemployment rate, August survey. Source: BPS, 2015–2024." },
    };
    function show(key) {
      var s = series[key];
      N.line(canvas, shortYears(), s.data, { format: s.fmt, color: s.color });
      document.getElementById("metric-note").textContent = s.note;
      box.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.metric === key ? "true" : "false");
      });
    }
    box.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.metric); });
    });
    show("growth");
  }

  // Province search filter.
  function wireProvinceSearch() {
    var input = document.getElementById("province-search");
    if (!input) return;
    var rows = Array.prototype.slice.call(document.querySelectorAll("#province-table tbody tr"));
    var count = document.getElementById("province-count");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (tr) {
        var hit = tr.textContent.toLowerCase().indexOf(q) !== -1;
        tr.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      count.textContent = shown + " of " + rows.length + " provinces shown";
    });
  }

  // Click a table header to sort that column (numeric-aware).
  function wireSortableTables() {
    document.querySelectorAll("table.sortable").forEach(function (table) {
      table.querySelectorAll("th[data-sort]").forEach(function (th) {
        th.style.cursor = "pointer";
        th.addEventListener("click", function () {
          var col = parseInt(th.dataset.sort, 10);
          var tbody = table.querySelector("tbody");
          var rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
          var asc = th.getAttribute("aria-sort") !== "ascending";
          rows.sort(function (a, b) {
            var av = a.cells[col].textContent.trim();
            var bv = b.cells[col].textContent.trim();
            var an = parseFloat(av.replace(/[^0-9.\-]/g, ""));
            var bn = parseFloat(bv.replace(/[^0-9.\-]/g, ""));
            if (!isNaN(an) && !isNaN(bn)) return asc ? an - bn : bn - an;
            return asc ? av.localeCompare(bv) : bv.localeCompare(av);
          });
          rows.forEach(function (r) { tbody.appendChild(r); });
          table.querySelectorAll("th").forEach(function (h) { h.removeAttribute("aria-sort"); });
          th.setAttribute("aria-sort", asc ? "ascending" : "descending");
        });
      });
    });
  }

  // Trade page: switch the partners chart between exports and imports.
  function wireTradeToggle() {
    var box = document.getElementById("trade-toggle");
    if (!box) return;
    var canvas = document.getElementById("chart-partners");
    function show(kind) {
      var list = kind === "exports" ? D.exportPartners : D.importPartners;
      N.bar(canvas, list.map(function (p) { return p.country.split(" ")[0]; }), list.map(function (p) { return p.value; }), { format: function (v) { return "$" + v.toFixed(0) + "B"; }, color: kind === "exports" ? "#0f766e" : "#1d4ed8" });
      document.getElementById("partners-note").textContent =
        kind === "exports"
          ? "Top export destinations, 2024, US$ billion. Source: BPS (approx.)."
          : "Top import origins, 2024, US$ billion. Source: BPS (approx.).";
      box.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.kind === kind ? "true" : "false");
      });
    }
    box.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.kind); });
    });
    show("exports");
  }

  // Mark the current page in the nav.
  function markNav() {
    var page = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach(function (a) {
      if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    markNav();
    drawAll();
    wireMetricSwitcher();
    wireProvinceSearch();
    wireSortableTables();
    wireTradeToggle();
  });
  window.addEventListener("resize", function () { drawAll(); });
})();
