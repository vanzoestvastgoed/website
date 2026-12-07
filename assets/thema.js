/* Licht/donker-knop. Zonder eigen keuze toont de site de donkere weergave. */
(function () {
  var root = document.documentElement;
  function systeemDonker() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function huidig() {
    return root.getAttribute("data-theme") || (systeemDonker() ? "dark" : "light");
  }
  function zetLabel(knop) {
    var taalVak = knop.closest("[lang]");
    var nl = (taalVak ? taalVak.lang : root.lang) === "nl";
    var naarDonker = huidig() === "light";
    knop.setAttribute("aria-label", nl
      ? (naarDonker ? "Donkere weergave" : "Lichte weergave")
      : (naarDonker ? "Dark mode" : "Light mode"));
    knop.setAttribute("aria-pressed", huidig() === "dark" ? "true" : "false");
  }
  document.addEventListener("DOMContentLoaded", function () {
    var knoppen = document.querySelectorAll(".thema-knop");
    knoppen.forEach(zetLabel);
    knoppen.forEach(function (knop) {
      knop.addEventListener("click", function () {
        var nieuw = huidig() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", nieuw);
        try { localStorage.setItem("vanzoest-thema", nieuw); } catch (e) {}
        knoppen.forEach(zetLabel);
      });
    });
  });
})();

/* Voorstel 'minder plat': blokken rustig laten infaden zodra ze in beeld komen. */
(function () {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("met-beweging");
  document.addEventListener("DOMContentLoaded", function () {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add("zichtbaar"); io.unobserve(i.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".tekst > *, .kaart-blok, .uitgelicht li, .project, .blok, .verklaring h2").forEach(function (el, n) {
      el.classList.add("beweeg");
      el.style.transitionDelay = (n % 3) * 0.08 + "s";
      io.observe(el);
    });
  });
})();
