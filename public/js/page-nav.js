/* Tab bars with a sliding highlight ([data-tabs]) and the side menu dropdown on small screens ([data-side]). */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion:reduce)');
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (box) {
    var row = box.querySelector('.dpt-row'), hl = box.querySelector('.dpt-hl');
    var tabs = Array.prototype.slice.call(row.querySelectorAll('[role=tab]')), cur = tabs[0];
    var panel = function (t) { return document.getElementById(t.getAttribute('aria-controls')); };

    function place() { hl.style.width = cur.offsetWidth + 'px'; hl.style.transform = 'translateX(' + cur.offsetLeft + 'px)'; }
    function select(t, focus) {
      if (t !== cur) {
        cur.setAttribute('aria-selected', 'false'); cur.tabIndex = -1; panel(cur).classList.remove('on');
        cur = t; t.setAttribute('aria-selected', 'true'); t.tabIndex = 0; panel(t).classList.add('on');
        place();
      }
      if (focus) t.focus({ preventScroll: true });
      // Phones: bring the tab into the row's view, without moving the page
      row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: RM.matches ? 'auto' : 'smooth' });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); select(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    row.classList.add('js'); // ResizeObserver below places the highlight before the first paint
    requestAnimationFrame(function () { requestAnimationFrame(function () { row.classList.add('go'); }); });
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(row); else { place(); window.addEventListener('resize', place); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  });

  var side = document.querySelector('[data-side]'); if (!side) return;
  var btn = side.querySelector('.sm-b');
  function toggle(open) { side.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); }
  btn.addEventListener('click', function () { toggle(!side.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!side.contains(e.target)) toggle(false); });
  side.addEventListener('focusout', function (e) { if (e.relatedTarget && !side.contains(e.relatedTarget)) toggle(false); });
  side.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side.classList.contains('open')) { toggle(false); btn.focus(); } });
})();
