/* ============================================================
   index.html behaviour — wire the tracker from static markup.
   Session cards and checklist rows live as plain HTML in
   index.html (directly editable). This script only powers the
   check/uncheck interaction, progress, and reset.
   ============================================================ */
(function () {
  "use strict";

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  var checklistEl = document.getElementById("checklist");
  if (!checklistEl) return;

  var rows = [].slice.call(checklistEl.querySelectorAll(".check-row"));
  var total = rows.length;

  var pDone = document.getElementById("p-done");
  var pTotal = document.getElementById("p-total");
  var pBar = document.getElementById("p-bar");
  var pHint = document.getElementById("p-hint");
  var pCta = document.getElementById("p-cta");
  var pReset = document.getElementById("p-reset");
  if (pTotal) pTotal.textContent = total;

  function hintFor(n) {
    if (n === 0) return "Check off a session to begin.";
    if (n < total) return (total - n) + " to go — your certificate updates automatically.";
    return "Every session complete. Your certificate is ready.";
  }

  function refresh() {
    var state = window.AII.load();
    var done = 0;
    rows.forEach(function (row) {
      var on = !!state[row.getAttribute("data-id")];
      row.setAttribute("aria-checked", on ? "true" : "false");
      if (on) done++;
    });
    if (pDone) pDone.textContent = done;
    if (pBar) pBar.style.width = (done / total * 100) + "%";
    if (pHint) pHint.textContent = hintFor(done);
    if (pCta) pCta.textContent = done > 0 ? "Generate My Certificate" : "Preview the Certificate";
  }

  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function flip(row) {
    var id = row.getAttribute("data-id");
    var state = window.AII.toggle(id);
    refresh();
    toast(state[id] ? "Marked as attended \u2713" : "Unmarked");
  }

  checklistEl.addEventListener("click", function (e) {
    var row = e.target.closest(".check-row");
    if (row) flip(row);
  });
  checklistEl.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") {
      var row = e.target.closest(".check-row");
      if (row) { e.preventDefault(); flip(row); }
    }
  });

  if (pReset) {
    pReset.addEventListener("click", function () {
      window.AII.save({});
      refresh();
      toast("Progress reset");
    });
  }

  refresh();
})();
