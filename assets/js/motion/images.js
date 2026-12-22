/* ==========================================================================
   The Falcon Tour — Images Motion (Stage 2: Global Components)
   - .img-slot (hero/card images): fade+scale-in on scroll enter, once:true.
   - #heroParallax (home hero, ported from legacy Motion One parallax):
     subtle scroll parallax, gated to allowFx + desktop only.
   ========================================================================== */

(function (window, document) {
  "use strict";

  if (!(window.TFT && window.TFT.Motion)) return;

  window.TFT.Motion.register("images", function (state, tokens, gsap, ScrollTrigger) {
    if (!gsap) return;

    /* 0. Smooth fade-in for lazy-loaded images + debounced ScrollTrigger refresh */
    var refreshTimer = null;
    function scheduleRefresh() {
      if (!ScrollTrigger) return;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(function () {
        ScrollTrigger.refresh();
      }, 180);
    }

    var lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    if (lazyImgs.length) {
      lazyImgs.forEach(function (img) {
        if (img.complete && img.naturalWidth > 0) {
          img.classList.add("is-loaded");
          return;
        }
        if (state.allowReveal) {
          img.classList.add("lazy-fade-pending");
        }
        function markLoaded() {
          img.classList.add("is-loaded");
          scheduleRefresh();
        }
        img.addEventListener("load", markLoaded, { once: true });
        img.addEventListener("error", markLoaded, { once: true });
      });
    }

    /* 1. Generic fade+scale-in for below-the-fold img-slot elements
       (exclude #heroParallax so LCP hero is immediately visible) */
    var slots = document.querySelectorAll(".img-slot:not(#heroParallax)");
    if (slots.length && state.allowReveal) {
      slots.forEach(function (slot) {
        gsap.set(slot, { autoAlpha: 0, scale: 1.04 });
        gsap.to(slot, {
          autoAlpha: 1,
          scale: 1,
          duration: tokens.duration.base,
          ease: tokens.ease.out,
          scrollTrigger: {
            trigger: slot,
            start: "top 88%",
            once: true,
          },
        });
      });
    } else if (slots.length) {
      // reduced motion: ensure final visible state, no animation
      slots.forEach(function (slot) {
        gsap.set(slot, { autoAlpha: 1, scale: 1 });
      });
    }

    /* 2. Hero parallax — desktop-only decorative fx */
    var heroParallax = document.getElementById("heroParallax");
    if (heroParallax && ScrollTrigger) {
      heroParallax.setAttribute("data-motion-fx", "");
      if (state.allowFx) {
        gsap.to(heroParallax, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroParallax,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }
  });
})(window, document);
