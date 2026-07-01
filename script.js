// about me — interactions (vanilla JS)
(function () {
  "use strict";

  var root = document.documentElement;
  var STORE_KEY = "aboutme.theme";

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var isDark = theme === "dark";
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isDark));
      var icon = toggle.querySelector(".theme-toggle__icon");
      if (icon) icon.textContent = isDark ? "☀️" : "🌙";
    }
  }

  // Initial theme: stored choice first, otherwise follow OS preference.
  var stored = null;
  try {
    stored = localStorage.getItem(STORE_KEY);
  } catch (e) {
    stored = null;
  }
  var prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(stored || (prefersDark ? "dark" : "light"));

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORE_KEY, next);
      } catch (e) {
        /* storage may be unavailable; ignore */
      }
    });
  }

  /* ---------- Back to top ---------- */
  var backBtn = document.getElementById("back-to-top");

  if (backBtn) {
    var ticking = false;

    var updateBackBtn = function () {
      // Show once the user has scrolled past roughly one viewport.
      var shouldShow = window.scrollY > window.innerHeight * 0.9;
      if (shouldShow) {
        backBtn.hidden = false;
        backBtn.classList.add("is-shown");
      } else {
        backBtn.classList.remove("is-shown");
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateBackBtn);
          ticking = true;
        }
      },
      { passive: true }
    );

    backBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    updateBackBtn();
  }

  /* ---------- Scroll reveal ---------- */
  var animated = document.querySelectorAll("[data-animate]");

  if ("IntersectionObserver" in window && animated.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          // Small staggered delay per batch for a softer entrance.
          el.style.transitionDelay = Math.min(i * 70, 280) + "ms";
          el.classList.add("in-view");
          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    animated.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: reveal everything if IO is unsupported.
    animated.forEach(function (el) {
      el.classList.add("in-view");
    });
  }
})();
