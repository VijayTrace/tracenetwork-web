/* Departments section: chart tooltips and first animation. The tabs work through page-nav.js. */
(function () {
  'use strict';
  var box = document.querySelector('[data-dpt]'); if (!box) return;
  var row = box.querySelector('.dpt-row'), tip = box.querySelector('.dpt-tip');
  // Changing the department (page-nav.js) also closes an open tooltip
  ['click', 'keydown'].forEach(function (n) { row.addEventListener(n, function () { tip.hidden = true; }); });

  // The first tab's charts wait until the section is on screen
  if ('IntersectionObserver' in window) {
    box.classList.add('wait');
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { box.classList.remove('wait'); io.disconnect(); } }, { threshold: .25 });
    io.observe(box.querySelector('.dpt-panels'));
  }

  function show(e) {
    var m = e.target.closest && e.target.closest('[data-t]');
    if (!m) { tip.hidden = true; return; }
    tip.textContent = m.dataset.t; tip.hidden = false;
    var w = tip.offsetWidth, x = Math.min(Math.max(8, e.clientX - w / 2), document.documentElement.clientWidth - w - 8);
    tip.style.left = x + 'px'; tip.style.top = (e.clientY - tip.offsetHeight - 12) + 'px';
  }
  box.addEventListener('pointermove', show); box.addEventListener('pointerdown', show);
  box.addEventListener('pointerleave', function () { tip.hidden = true; });
  window.addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });
})();
