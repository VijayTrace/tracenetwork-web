/* Zoho page: "+N more" lists and the category slider (tabs, arrows, swipe, keys, search, links). */
(function () {
  'use strict';
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function expand(b, open) {
    if (!b.dataset.label) b.dataset.label = b.textContent;
    all('[data-extra]', document.getElementById(b.getAttribute('aria-controls'))).forEach(function (x) { x.hidden = !open; });
    b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Show less' : b.dataset.label;
  }
  all('[data-zmore]').forEach(function (b) { b.addEventListener('click', function () { expand(b, b.getAttribute('aria-expanded') !== 'true'); }); });

  var box = document.querySelector('[data-zslider]'); if (!box) return;
  var GLIDE = 500, EVERY = 6000, RM = matchMedia('(prefers-reduced-motion: reduce)');
  var track = box.querySelector('[data-ztrack]'), slides = all('.zsl-s', track), row = box.querySelector('.dpt-row'), tabs = all('[role=tab]', row);
  var play = box.querySelector('[data-pause]'), hl = row.querySelector('.dpt-hl'), at = 0, frame = 0, timer = 0, stopped = false, why = { away: true };

  /* ---------- moving ---------- */
  var max = function () { return track.scrollWidth - track.clientWidth; };
  var left = function (i) { return Math.min(max(), slides[i].offsetLeft - slides[0].offsetLeft); };
  function mark(i, now) {
    if (i !== at) {
      tabs[at].setAttribute('aria-selected', 'false'); tabs[at].tabIndex = -1;
      tabs[i].setAttribute('aria-selected', 'true'); tabs[i].tabIndex = 0; at = i; place();
    }
    var t = tabs[i];
    row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: now || RM.matches ? 'auto' : 'smooth' });
  }
  function place() { hl.style.width = tabs[at].offsetWidth + 'px'; hl.style.transform = 'translateX(' + tabs[at].offsetLeft + 'px)'; }
  row.classList.add('js'); requestAnimationFrame(function () { requestAnimationFrame(function () { row.classList.add('go'); }); });
  if ('ResizeObserver' in window) new ResizeObserver(place).observe(row); else place();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  function halt() { if (frame) { cancelAnimationFrame(frame); frame = 0; track.style.scrollSnapType = ''; } }
  function go(i, now) {
    i = (i + slides.length) % slides.length; halt(); mark(i, now); schedule();
    var from = track.scrollLeft, by = left(i) - from, t0;
    if (Math.abs(by) < 1) return;
    track.style.scrollSnapType = 'none'; // snapping would fight the glide
    if (now || RM.matches) { track.scrollLeft = from + by; track.style.scrollSnapType = ''; return; }
    frame = requestAnimationFrame(function step(t) {
      t0 = t0 || t; var p = Math.min(1, (t - t0) / GLIDE), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(2 - 2 * p, 3) / 2;
      track.scrollLeft = from + by * e;
      if (p < 1) frame = requestAnimationFrame(step); else { frame = 0; track.style.scrollSnapType = ''; }
    });
  }
  // Swipes and focus move the track by themselves: the tab follows
  track.addEventListener('scroll', function () {
    if (frame) return;
    var x = track.scrollLeft, best = 0;
    slides.forEach(function (s, i) { if (Math.abs(left(i) - x) < Math.abs(left(best) - x)) best = i; });
    if (best !== at) { mark(best); schedule(); }
  }, { passive: true });
  if ('ResizeObserver' in window) { var wide = 0; new ResizeObserver(function () { if (track.clientWidth !== wide) { wide = track.clientWidth; go(at, true); } }).observe(track); }

  /* ---------- sliding by itself ---------- */
  function schedule() {
    clearTimeout(timer);
    if (stopped || RM.matches || Object.keys(why).some(function (k) { return why[k]; })) return;
    timer = setTimeout(function () { go(at + 1); }, EVERY);
  }
  function hold(key, on) { if (!!why[key] !== on) { why[key] = on; schedule(); } }
  function stop(on) {
    stopped = on; play.classList.toggle('held', on);
    play.setAttribute('aria-label', on ? 'Start automatic sliding' : 'Pause automatic sliding'); schedule();
  }
  play.addEventListener('click', function () { stop(!stopped); });
  var motion = function () { play.hidden = RM.matches; schedule(); }; motion(); RM.addEventListener('change', motion);
  track.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold('mouse', true); });
  track.addEventListener('pointerleave', function () { hold('mouse', false); });
  box.addEventListener('focusin', function (e) { hold('focus', e.target !== play && e.target.matches(':focus-visible')); });
  box.addEventListener('focusout', function () { hold('focus', false); });
  document.addEventListener('visibilitychange', function () { hold('hidden', document.hidden); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    var on = es[es.length - 1].isIntersecting; hold('away', !on);
    if (on) all('img', track).forEach(function (m) { m.loading = 'eager'; }); // logos are ready before their slide arrives
  }, { threshold: .3 }).observe(track);

  /* ---------- controls ---------- */
  var use = function (i, now) { stop(true); go(i, now); };
  box.querySelector('[data-prev]').addEventListener('click', function () { use(at - 1); });
  box.querySelector('[data-next]').addEventListener('click', function () { use(at + 1); });
  tabs.forEach(function (t, i) { t.addEventListener('click', function () { use(i); }); });
  row.addEventListener('keydown', function (e) {
    var n = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return;
    e.preventDefault(); use(n); tabs[at].focus({ preventScroll: true });
  });
  track.addEventListener('keydown', function (e) {
    var by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); use(at + by); if (e.target !== track) track.focus({ preventScroll: true });
  });
  track.addEventListener('click', function () { if (!stopped) stop(true); });
  track.addEventListener('touchstart', function () { halt(); hold('touch', true); }, { passive: true });
  track.addEventListener('touchmove', function () { if (!stopped) stop(true); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (n) { track.addEventListener(n, function () { hold('touch', false); }, { passive: true }); });
  track.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) { halt(); if (!stopped) stop(true); } }, { passive: true });

  /* ---------- search ---------- */
  var input = box.querySelector('.zsearch input'), none = box.querySelector('[data-zempty]'), status = box.querySelector('[data-zstatus]'), wait = 0, hit = null;
  var plain = function (s) { return s.trim().toLowerCase().replace(/\s+/g, ' '); }, short = function (s) { return s.replace(/^zoho /, ''); };
  var items = []; // cards first, then the names in the "Included apps" lists
  slides.forEach(function (s, i) { all('.zbun h2,.zbun h3,.zapp h3', s).forEach(function (h) { var el = h.closest('.zbun,.zapp'); items.push({ el: el, name: h.textContent.trim(), kw: (el.dataset.keywords || '').toLowerCase(), i: i }); }); });
  slides.forEach(function (s, i) { all('.zbun .zinc li:not(.zmore)', s).forEach(function (li) { items.push({ el: li, name: li.lastChild.textContent.trim(), kw: '', i: i }); }); });
  function find() {
    clearTimeout(wait);
    var q = plain(input.value), k = short(q), rank = 9, m = null;
    if (hit) { hit.classList.remove('zhit'); hit = null; }
    if (q) items.forEach(function (x) {
      var n = plain(x.name), ks = x.kw ? x.kw.split(/\s+/) : [], r = n === q || short(n) === k || ks.indexOf(q) >= 0 ? 0 : short(n).indexOf(k) === 0 ? 1 : n.indexOf(q) >= 0 ? 2 : 9;
      if (r < rank) { rank = r; m = x; }
    });
    none.hidden = !q || !!m; status.textContent = m ? m.name + ', in ' + tabs[m.i].textContent : '';
    if (!m) return;
    if (m.el.hidden) expand(m.el.parentNode.parentNode.querySelector('[data-zmore]'), true);
    hit = m.el; hit.classList.add('zhit'); use(m.i);
  }
  input.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(find, 250); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') {
      e.preventDefault(); find(); if (!hit) return;
      var r = hit.getBoundingClientRect(); // on phones the match can be further down the slide
      if (r.bottom > window.innerHeight || r.top < 84) window.scrollBy({ top: r.top - 110, behavior: RM.matches ? 'instant' : 'smooth' });
    } else if (e.key === 'Escape' && input.value) { input.value = ''; find(); } });

  /* ---------- links: #zoho-sales, #sales or #crm-plus open their slide ---------- */
  function slideOf(hash) {
    var id; try { id = decodeURIComponent(hash.slice(1)).toLowerCase().replace(/^zoho-/, ''); } catch (e) { return -1; }
    if (!id) return -1;
    var el = document.getElementById('zoho-' + id), b = document.getElementById('zinc-' + id);
    return slides.indexOf(el) >= 0 ? slides.indexOf(el) : b ? slides.indexOf(b.closest('.zsl-s')) : -1;
  }
  function open(hash, now) {
    var i = slideOf(hash); if (i < 0) return false;
    use(i, now); box.scrollIntoView({ block: 'start', behavior: now || RM.matches ? 'instant' : 'smooth' }); return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target === '_blank' || a.origin !== location.origin || a.pathname !== location.pathname) return;
    if (open(a.hash)) { e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash); }
  });
  window.addEventListener('hashchange', function () { open(location.hash); });
  if (slideOf(location.hash) >= 0) { open(location.hash, true); window.addEventListener('load', function () { open(location.hash, true); }); }
})();
