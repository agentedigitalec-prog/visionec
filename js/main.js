/* La Visión TV — interacciones del sitio */
(function () {
  "use strict";

  // ----- Menú móvil -----
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  // ----- Año dinámico en el footer -----
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ----- Sombra del header al hacer scroll -----
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 8
        ? "0 8px 24px rgba(10,42,94,.18)"
        : "0 2px 8px rgba(10,42,94,.06)";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
