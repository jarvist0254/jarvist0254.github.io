(function () {
  // Ledger filters
  var buttons = document.querySelectorAll(".filters button");
  var rows = document.querySelectorAll(".ledger tbody tr");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      buttons.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      rows.forEach(function (r) {
        var cats = (r.getAttribute("data-c") || "").split(" ");
        r.hidden = !(f === "all" || cats.indexOf(f) !== -1);
      });
    });
  });

  // Theme toggle: system default, manual override remembered
  var root = document.documentElement;
  var toggle = document.querySelector(".theme");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
})();
