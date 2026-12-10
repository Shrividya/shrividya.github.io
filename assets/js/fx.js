/* Pointer polish: card tilt + glare and scroll reveals.
   Pure client-side, no network calls. Skipped for prefers-reduced-motion. */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var CARDS = '.n-pcard, .n-acard, .n-scard, .n-cert-card, .wr-card, .n-tcard, .n-exp-body, .n-testi-card, .n-comm-card, .n-skill-group, .n-proj-card';
  var REVEAL = CARDS + ', .n-section-hd, .page-hero-title, .n-sh';

  // ── Card tilt + glare ───────────────────────────────────
  function setupTilt() {
    var MAX = 5;
    document.querySelectorAll(CARDS).forEach(function (card) {
      card.classList.add('fx-card');
      var raf = 0, ev = null;
      function apply() {
        raf = 0;
        var r = card.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--fx-mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--fx-my', (py * 100).toFixed(1) + '%');
        card.style.transform = 'perspective(700px) rotateX(' + ((0.5 - py) * MAX * 2).toFixed(2) +
          'deg) rotateY(' + ((px - 0.5) * MAX * 2).toFixed(2) + 'deg) translateY(-3px)';
      }
      card.addEventListener('mousemove', function (e) { ev = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
      card.addEventListener('mouseleave', function () {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.transform = '';
      }, { passive: true });
    });
  }

  // ── Scroll reveal ───────────────────────────────────────
  function setupReveal() {
    if (!('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('fx-in');
        obs.unobserve(el);
        setTimeout(function () { el.classList.remove('fx-reveal', 'fx-in'); el.style.transitionDelay = ''; }, 900);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    var groups = new Map();
    document.querySelectorAll(REVEAL).forEach(function (el) {
      if (el.closest('#view-airflow')) return;
      var parent = el.parentElement, i = groups.get(parent) || 0;
      groups.set(parent, i + 1);
      el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
      el.classList.add('fx-reveal');
      obs.observe(el);
    });
  }

  function init() {
    document.documentElement.classList.add('fx-on');
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setupTilt();
    setupReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
