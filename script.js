/* ============================================================
   TechBridge — script.js
   Small, independent enhancements. Each one only touches the
   elements it owns, so they can be read (or removed) on their own.
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav toggle ---------- */
  function initNavToggle() {
    var toggle = document.getElementById("nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 5. Sticky nav: react to scroll position ---------- */
  function initStickyNav() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var threshold = 8;
    var ticking = false;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > threshold);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update(); // set initial state (e.g. on reload mid-page)
  }

  /* ---------- 1. Magnetic buttons ---------- */
  function initMagnetic() {
    var buttons = document.querySelectorAll(".magnetic");
    if (!buttons.length) return;

    var strength = 0.35; // how much of the cursor offset is followed
    var maxShift = 10; // px, keeps the pull subtle at a button's size

    buttons.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var offsetX = e.clientX - (rect.left + rect.width / 2);
        var offsetY = e.clientY - (rect.top + rect.height / 2);
        var x = Math.max(-maxShift, Math.min(maxShift, offsetX * strength));
        var y = Math.max(-maxShift, Math.min(maxShift, offsetY * strength));
        btn.style.transform = "translate(" + x + "px, " + y + "px)";
      });

      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- 2. Cursor spotlight ---------- */
  function initSpotlight() {
    var zones = document.querySelectorAll(".spotlight");
    if (!zones.length) return;

    zones.forEach(function (zone) {
      zone.addEventListener("mousemove", function (e) {
        var rect = zone.getBoundingClientRect();
        zone.style.setProperty("--spot-x", e.clientX - rect.left + "px");
        zone.style.setProperty("--spot-y", e.clientY - rect.top + "px");
      });
      zone.addEventListener("mouseenter", function () {
        zone.classList.add("is-active");
      });
      zone.addEventListener("mouseleave", function () {
        zone.classList.remove("is-active");
      });
    });
  }

  /* ---------- 3. Tilt cards ---------- */
  function initTilt() {
    var cards = document.querySelectorAll(".tilt");
    if (!cards.length) return;

    var maxTilt = 7; // degrees
    var resetTransition = "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)";

    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width; // 0 → 1
        var py = (e.clientY - rect.top) / rect.height;
        var rotateY = (px - 0.5) * (maxTilt * 2);
        var rotateX = (0.5 - py) * (maxTilt * 2);

        card.style.transition = "transform 0.1s ease";
        card.style.transform =
          "perspective(800px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.015)";
      });

      card.addEventListener("mouseleave", function () {
        card.style.transition = resetTransition;
        card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
      });
    });
  }

  /* ---------- 4. Scroll reveal ---------- */
  function initScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  initNavToggle();
  initStickyNav();
  initScrollReveal();

  // Pointer-driven effects only make sense with a mouse, and are skipped
  // entirely when the person has asked for reduced motion.
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    initMagnetic();
    initSpotlight();
    initTilt();
  }
})();
