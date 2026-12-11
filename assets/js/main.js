/**
 * Academic Portfolio Scripts
 * - GreedyNav responsive overflow menu
 * - Mobile "Follow" social popover toggle
 * - Smooth animated typing hero
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. GreedyNav (Responsive Top Navigation)
     ------------------------------------------------------------------------ */
  function initGreedyNav() {
    const nav = document.getElementById("site-nav");
    if (!nav) return;

    const btn = nav.querySelector(".greedy-nav__toggle");
    const vlinks = nav.querySelector(".visible-links");
    const hlinks = nav.querySelector(".hidden-links");
    if (!btn || !vlinks || !hlinks) return;

    let breaks = [];

    function updateNav() {
      const availableSpace = btn.classList.contains("hidden")
        ? nav.clientWidth
        : nav.clientWidth - btn.offsetWidth - 16;

      // Move overflowing items (never the brand item at index 0) into hidden-links
      while (vlinks.scrollWidth > availableSpace && vlinks.children.length > 1) {
        breaks.push(vlinks.scrollWidth);
        hlinks.prepend(vlinks.lastElementChild);
        if (btn.classList.contains("hidden")) {
          btn.classList.remove("hidden");
        }
      }

      // Restore items when space opens up
      while (
        breaks.length > 0 &&
        availableSpace > breaks[breaks.length - 1] &&
        hlinks.children.length > 0
      ) {
        vlinks.append(hlinks.firstElementChild);
        breaks.pop();
      }

      if (hlinks.children.length === 0) {
        btn.classList.add("hidden");
        btn.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        hlinks.classList.add("hidden");
      }
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = !hlinks.classList.contains("hidden");
      hlinks.classList.toggle("hidden", isOpen);
      btn.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });

    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) {
        hlinks.classList.add("hidden");
        btn.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    window.addEventListener("resize", updateNav);
    window.addEventListener("load", updateNav);
    updateNav();
  }

  /* ------------------------------------------------------------------------
     2. Mobile "Follow" Popover Button
     ------------------------------------------------------------------------ */
  function initFollowToggle() {
    const toggleBtn = document.querySelector(".author__urls-wrapper .btn--inverse");
    const urlsList = document.querySelector(".author__urls");
    if (!toggleBtn || !urlsList) return;

    toggleBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = urlsList.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".author__urls-wrapper")) {
        urlsList.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Animated Typing Hero
     ------------------------------------------------------------------------ */
  function initTypingHero() {
    const elements = document.querySelectorAll("[data-typing-lines]");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    elements.forEach(function (el) {
      const raw = el.getAttribute("data-typing-lines") || "";
      const lines = raw
        .split("|")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);

      if (!lines.length) return;

      const textNode = el.querySelector(".typing-text");
      if (!textNode) return;

      if (prefersReducedMotion) {
        textNode.textContent = lines[0];
        return;
      }

      const loop = el.getAttribute("data-typing-loop") !== "false";
      const typeSpeed = Number(el.getAttribute("data-type-speed")) || 65;
      const deleteSpeed = Number(el.getAttribute("data-delete-speed")) || 35;
      const pauseMs = Number(el.getAttribute("data-pause-ms")) || 1800;

      let lineIdx = 0;
      let charIdx = 0;
      let deleting = false;

      function tick() {
        const current = lines[lineIdx];

        if (!deleting) {
          charIdx += 1;
          textNode.textContent = current.slice(0, charIdx);

          if (charIdx >= current.length) {
            if (!loop && lines.length === 1) {
              return;
            }
            deleting = true;
            setTimeout(tick, pauseMs);
            return;
          }
          setTimeout(tick, typeSpeed);
        } else {
          charIdx -= 1;
          textNode.textContent = current.slice(0, charIdx);

          if (charIdx <= 0) {
            deleting = false;
            lineIdx = (lineIdx + 1) % lines.length;
            setTimeout(tick, 350);
            return;
          }
          setTimeout(tick, deleteSpeed);
        }
      }

      tick();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initGreedyNav();
    initFollowToggle();
    initTypingHero();
  });
})();

