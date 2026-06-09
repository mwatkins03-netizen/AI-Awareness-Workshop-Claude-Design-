/* ============================================================
   certificate.html behaviour
   ============================================================ */
(function () {
  "use strict";
  var A = window.AII;
  var S = A.SESSIONS;

  var nameInput = document.getElementById("f-name");
  var dateInput = document.getElementById("f-date");
  var elName = document.getElementById("cert-name");
  var elDate = document.getElementById("cert-date");
  var elCount = document.getElementById("cert-count");
  var elSessions = document.getElementById("cert-sessions");
  var elId = document.getElementById("cert-id");
  var emptyHint = document.getElementById("empty-hint");

  var meta = A.loadMeta();

  /* ---- date helpers ---- */
  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function prettyDate(iso) {
    if (!iso) return "";
    var parts = iso.split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  }

  /* ---- stable certificate id from attended set + name ---- */
  function makeId(name, ids) {
    var basis = (name || "") + "|" + ids.join(",");
    var h = 0;
    for (var i = 0; i < basis.length; i++) { h = (h * 31 + basis.charCodeAt(i)) >>> 0; }
    var stamp = (new Date().getFullYear());
    return "AII-" + stamp + "-" + ("00000" + (h % 100000)).slice(-5);
  }

  function render() {
    var attended = A.attendedIds();
    var name = (nameInput.value || "").trim();
    elName.textContent = name || "Your Name";
    elName.style.color = name ? "" : "#c9c2b4";

    elCount.textContent = attended.length + " of " + S.length;

    elDate.innerHTML = dateInput.value
      ? '<span class="sig-name">' + prettyDate(dateInput.value) + "</span>"
      : "&nbsp;";

    // sessions ribbon
    if (attended.length) {
      elSessions.innerHTML = S.filter(function (s) { return attended.indexOf(s.id) > -1; })
        .map(function (s) { return '<span class="cs-item">' + s.title + "</span>"; })
        .join("");
      emptyHint.hidden = true;
    } else {
      elSessions.innerHTML = "";
      emptyHint.hidden = false;
    }

    elId.innerHTML = "No.&nbsp;" + makeId(name, attended);

    A.saveMeta({ name: name, date: dateInput.value });
  }

  /* ---- init values ---- */
  nameInput.value = meta.name || "";
  dateInput.value = meta.date || todayISO();
  render();

  nameInput.addEventListener("input", render);
  dateInput.addEventListener("change", render);

  /* ---- toast ---- */
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove("show"); }, 1900);
  }

  /* ---- print ---- */
  document.getElementById("btn-print").addEventListener("click", function () {
    if (!nameInput.value.trim()) {
      nameInput.focus();
      toast("Add your name first");
      return;
    }
    window.print();
  });

  /* ---- PNG download ---- */
  document.getElementById("btn-png").addEventListener("click", function () {
    if (!nameInput.value.trim()) {
      nameInput.focus();
      toast("Add your name first");
      return;
    }
    var node = document.getElementById("certificate");
    if (typeof html2canvas !== "function") { toast("Image export unavailable — use Print instead"); return; }
    toast("Building image\u2026");
    html2canvas(node, { scale: 2, backgroundColor: "#ffffff", useCORS: true }).then(function (canvas) {
      var safe = (nameInput.value.trim() || "certificate").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
      var a = document.createElement("a");
      a.download = "AI-Institute-Certificate-" + safe + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast("Image downloaded \u2713");
    }).catch(function () {
      toast("Couldn't build image — use Print / Save as PDF");
    });
  });
})();
