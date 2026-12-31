/* Page motion: Reveal, GlowCard and CountUp, applied to the existing sections.
   All timings and distances are the --mo-* settings at the top of site.css.
   Nothing is hidden until this file runs, so the page is complete without it. */
(function () {
  'use strict';
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var css = getComputedStyle(document.documentElement);
  var num = function (name) { return parseFloat(css.getPropertyValue('--mo-' + name)) || 0; };
  var EASE = css.getPropertyValue('--mo-ease').trim() || 'ease', SLOW = num('slow'), STEP = num('stagger');
  var mouse = matchMedia('(hover: hover) and (pointer: fine)').matches, small = !mouse || matchMedia('(max-width: 700px)').matches;
  var RISE = small ? 0 : num('rise');
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Single blocks, and groups whose children follow one another
  var BLOCKS = '.sh,.spec>div,.ct-i,.ctf,.fq-l,.trv,.zsl,.zct,.zpt,.aw-top,.pm-x>*,.cbs>h3';
  var GROUPS = '.sg8,.ovg,.cbw,.indg,.zag,.phg,.aw-g,.insg,.jobs,.diag,.callx,.fq-r,.pg';
  var GLOW = '.sg8>.tick,.ovc,.trc,.cbw>div,.indg>*,.zac,.zbun,.inc,.ph,.job,.case,.pl,.call';

  /* ---------- Reveal: fade in and rise, once. Only for what is still below the screen ---------- */
  function Reveal() {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    var fold = window.innerHeight * .94, list = all(BLOCKS);
    all(GROUPS).forEach(function (g) { list = list.concat(Array.prototype.slice.call(g.children)); });
    list = list.filter(function (el) { return !el.hidden && !el.closest('svg') && !el.parentNode.closest('.zsl,.trv') && el.offsetParent && el.getBoundingClientRect().top > fold; });
    var show = function (el, delay) {
      io.unobserve(el); el.classList.remove('mo-wait');
      var form = el.classList.contains('ctf');
      el.animate([{ opacity: 0, transform: RISE && !form ? 'translateY(' + RISE + 'px)' : 'none' }, { opacity: 1, transform: 'none' }], { duration: SLOW, delay: delay, easing: EASE, fill: 'backwards' });
      if (el.classList.contains('zpt')) el.classList.add('mo-draw');
    };
    var io = new IntersectionObserver(function (es) {
      var seen = new Map();
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var g = e.target.parentNode, k = seen.get(g) || 0; seen.set(g, k + 1);
        var wave = e.target.classList.contains('pl');
        show(e.target, wave ? Math.min(k, 16) * STEP * .4 : e.target.matches(BLOCKS) ? 0 : Math.min(k, 7) * STEP);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .01 });
    list.forEach(function (el) { el.classList.add('mo-wait'); if (el.classList.contains('ctf')) el.classList.add('mo-flat'); io.observe(el); });
    window.addEventListener('beforeprint', function () { all('.mo-wait').forEach(function (el) { io.unobserve(el); el.classList.remove('mo-wait'); }); });
  }

  /* ---------- CountUp: the real number is in the page; it counts once when it scrolls into view ---------- */
  function CountUp() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    function run(el) {
      var end = el.textContent, to = +el.dataset.count, from = +(el.dataset.from || 0), suf = el.dataset.suffix || '', t0;
      if (!to) return;
      el.style.display = 'inline-block'; el.style.textAlign = 'right'; el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px';
      requestAnimationFrame(function tick(t) {
        t0 = t0 || t; var p = Math.min(1, (t - t0) / num('count'));
        el.textContent = p < 1 ? Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))) + suf : end;
        if (p < 1) requestAnimationFrame(tick);
      });
    }
    all('[data-count]').forEach(function (el) { io.observe(el); });
  }

  /* ---------- GlowCard: tells the card under the mouse where the pointer is ---------- */
  function GlowCard() {
    if (small) return;
    var x, y, card, queued = false;
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || !e.target.closest) return;
      card = e.target.closest(GLOW); x = e.clientX; y = e.clientY;
      if (!card || queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false; if (!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', Math.round(x - r.left) + 'px'); card.style.setProperty('--my', Math.round(y - r.top) + 'px');
      });
    }, { passive: true });
  }

  Reveal(); CountUp(); GlowCard();
})();
