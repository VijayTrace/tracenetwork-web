/* Front-end behaviour for the public site (no framework). */
(function () {
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.remove('no-js');

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.querySelector('span').textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3800);
  }

  /* ---------- header: mega menu + mobile ---------- */
  var hd = $('#hd');
  if (hd) {
    var items = $$('.ni[data-mega]', hd);
    var closeAll = function (except) { items.forEach(function (n) { if (n !== except) { n.classList.remove('op'); var m = $('.mega', n); if (m) m.hidden = true; var b = $('.nb', n); if (b) b.setAttribute('aria-expanded', 'false'); } }); };
    var open = function (n) { closeAll(n); n.classList.add('op'); $('.mega', n).hidden = false; $('.nb', n).setAttribute('aria-expanded', 'true'); };
    // Mouse: opens on hover, survives short trips outside the menu, and a click pins it open.
    // Touch / keyboard: click toggles. A pinned menu closes on a second click, an outside click or Escape.
    var pinned = null, navT, isOpen = function (n) { return n.classList.contains('op'); };
    var later = function (fn, ms) { clearTimeout(navT); navT = setTimeout(fn, ms); };
    items.forEach(function (n) {
      n.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(navT);
        if (isOpen(n)) return;
        // Wait a moment before switching, so moving diagonally into a panel does not swap it.
        later(function () { pinned = null; open(n); }, items.some(isOpen) ? 180 : 60);
      });
      $('.nb', n).addEventListener('click', function () {
        clearTimeout(navT);
        if (isOpen(n) && pinned === n) { pinned = null; closeAll(); } else { pinned = n; open(n); }
      });
    });
    // The menu row, plus any dropdown that sits with the header buttons
    [$('.nl', hd)].concat($$('.hd-cta .ni[data-mega]', hd)).forEach(function (nl) {
      if (!nl) return;
      nl.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(navT); if (!pinned) later(function () { closeAll(); }, 500); });
      $$('.mega', nl).forEach(function (m) { m.addEventListener('pointerenter', function () { clearTimeout(navT); }); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); closeMob(); } });
    document.addEventListener('click', function (e) { if (!hd.contains(e.target)) closeAll(); });

    var burger = $('.burger', hd), mnav = $('.mnav', hd);
    var closeMob = function () { if (!mnav) return; mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.innerHTML = burger.dataset.menu; };
    if (burger && mnav) {
      burger.dataset.menu = burger.innerHTML;
      burger.addEventListener('click', function () {
        var show = mnav.hidden; mnav.hidden = !show; burger.setAttribute('aria-expanded', String(show));
        burger.innerHTML = show ? $('#ic-x').innerHTML : burger.dataset.menu;
      });
      $$('.mg>button', mnav).forEach(function (b) {
        b.addEventListener('click', function () { var sub = b.nextElementSibling; var o = sub.hidden; sub.hidden = !o; b.setAttribute('aria-expanded', String(o)); });
      });
      $$('a', mnav).forEach(function (a) { a.addEventListener('click', closeMob); });
    }
  }

  /* ---------- 4-floor sticky scroll isometric architecture ---------- */
  var fWrap = $('[data-floors]');
  if (fWrap && !RM) {
    var floors = $$('.flr', fWrap);
    var fBtns = $$('[data-fbtn]', fWrap);
    var fTitle = $('[data-fl-title]', fWrap);
    var fSub = $('[data-fl-sub]', fWrap);
    var fCount = floors.length;
    var fTarget = 0, fSmooth = 0, fActive = -1, fRaf = 0;
    var fPx = 0, fPy = 0, fSx = 0, fSy = 0;

    var fMeasure = function () {
      var rect = fWrap.getBoundingClientRect();
      var total = Math.max(1, fWrap.offsetHeight - window.innerHeight * 0.92);
      var raw = Math.max(0, Math.min(1, (-rect.top) / total));
      fTarget = raw * (fCount - 1);
      fStart();
    };

    var fRender = function () {
      fRaf = 0;
      fSmooth += (fTarget - fSmooth) * 0.16;
      if (Math.abs(fTarget - fSmooth) < 0.001) fSmooth = fTarget;
      fWrap.dispatchEvent(new CustomEvent('floors:move', { detail: fSmooth })); // the 3D building follows this
      fSx += (fPx - fSx) * 0.12;
      fSy += (fPy - fSy) * 0.12;

      var seg = Math.min(fCount - 1, Math.max(0, Math.round(fSmooth)));
      if (seg !== fActive) {
        fActive = seg;
        var el = floors[seg];
        if (fTitle) fTitle.textContent = el.getAttribute('data-title') || '';
        if (fSub) fSub.textContent = el.getAttribute('data-sub') || '';
        fBtns.forEach(function (b) { b.setAttribute('aria-current', String(+b.dataset.fbtn === seg)); });
      }

      floors.forEach(function (el, i) {
        // Hold still for most of each floor's range; transition in the outer 30%
        var d = i - fSmooth;
        var ad = Math.abs(d);
        var t = 0;
        if (ad <= 0.35) t = 0;
        else if (ad >= 0.72) t = 1;
        else t = (ad - 0.35) / 0.37;
        var op = Math.max(0, 1 - t);
        var ty = (d < 0 ? -1 : 1) * t * 14;
        var sc = 1 - t * 0.05;
        el.style.opacity = op.toFixed(3);
        el.style.transform = 'translate3d(0,' + ty.toFixed(2) + '%,0) scale(' + sc.toFixed(3) + ')';
        el.style.zIndex = i === fActive ? '3' : '1';
        el.setAttribute('data-state', i === fActive && op > 0.2 ? 'active' : (d > 0 ? 'below' : 'above'));
        var inner = $('.flr-in', el);
        if (inner && i === fActive) {
          inner.style.transform = 'translate3d(' + fSx.toFixed(2) + 'px,' + fSy.toFixed(2) + 'px,0)';
        } else if (inner) {
          inner.style.transform = '';
        }
      });

      if (Math.abs(fTarget - fSmooth) > 0.001 || Math.abs(fPx - fSx) > 0.05 || Math.abs(fPy - fSy) > 0.05) {
        fRaf = requestAnimationFrame(fRender);
      }
    };

    var fStart = function () { if (!fRaf) fRaf = requestAnimationFrame(fRender); };

    var fJump = function (idx) {
      idx = Math.max(0, Math.min(fCount - 1, idx));
      var top = fWrap.getBoundingClientRect().top + window.scrollY;
      var total = Math.max(1, fWrap.offsetHeight - window.innerHeight * 0.92);
      var dest = top + (idx / Math.max(1, fCount - 1)) * total - 68;
      window.scrollTo({ top: Math.max(0, dest), behavior: 'smooth' });
    };

    fBtns.forEach(function (b) {
      b.addEventListener('click', function () { fJump(+b.dataset.fbtn); });
      b.addEventListener('keydown', function (e) {
        var cur = +b.dataset.fbtn;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); fJump(cur + 1); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); fJump(cur - 1); }
        else if (e.key === 'Home') { e.preventDefault(); fJump(0); }
        else if (e.key === 'End') { e.preventDefault(); fJump(fCount - 1); }
      });
    });

    fWrap.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = fWrap.getBoundingClientRect();
      fPx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 12;
      fPy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 10;
      fStart();
    });
    fWrap.addEventListener('pointerleave', function () { fPx = 0; fPy = 0; fStart(); });

    window.addEventListener('scroll', fMeasure, { passive: true });
    window.addEventListener('resize', fMeasure, { passive: true });
    fMeasure();
  }

  /* ---------- hero slider ---------- */
  var hero = $('[data-slider]');
  if (hero) {
    var slides = $$('[data-slide]', hero), dots = $$('.dots .d', hero), dotsWrap = $('.dots', hero), i = 0, paused = false, timer;
    var show = function (n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.hidden = k !== i; if (k === i) { s.classList.remove('sl'); void s.offsetWidth; s.classList.add('sl'); } });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === i)); var c = d.cloneNode(true); d.parentNode.replaceChild(c, d); dots[k] = c; c.addEventListener('click', function () { show(k); }); });
      schedule();
    };
    var schedule = function () { clearTimeout(timer); if (!paused && !RM && slides.length > 1) timer = setTimeout(function () { show(i + 1); }, 6500); };
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
    var pv = $('[data-prev]', hero), nx = $('[data-next]', hero);
    if (pv) pv.addEventListener('click', function () { show(i - 1); });
    if (nx) nx.addEventListener('click', function () { show(i + 1); });
    var pz = $('[data-pause-zone]', hero) || hero;
    pz.addEventListener('mouseenter', function () { paused = true; if (dotsWrap) dotsWrap.classList.add('paused'); clearTimeout(timer); });
    pz.addEventListener('mouseleave', function () { paused = false; if (dotsWrap) dotsWrap.classList.remove('paused'); schedule(); });
    schedule();
  }

  /* ---------- certification cards: move on every 5 seconds, in an endless loop ---------- */
  var row = $('.trg.on');
  if (row) {
    var cards = $$('.trc', row), at = 0, moving = null, why = {}, trTimer = null;
    var isPaused = function () { return RM || Object.keys(why).some(function (k) { return why[k]; }); };
    var scheduleCert = function () { clearTimeout(trTimer); if (!isPaused()) trTimer = setTimeout(function () { slideTo(at + 1); }, 5000); };
    var hold = function (key, on) { why[key] = on; scheduleCert(); };
    var step = function () { return cards[0].offsetWidth + 18; };
    var front = function (n) { for (var k = 0; k < cards.length; k++) row.appendChild(cards[(n + k) % cards.length]); };
    var reach = function () { // cards outside the visible row cannot be focused or read out
      var seen = Math.max(1, Math.round((row.clientWidth + 18) / step()));
      hold('fit', cards.length <= seen);
      cards.forEach(function (c, k) { c.inert = cards.length > seen && (k - at + cards.length) % cards.length >= seen; });
    };
    var slideTo = function (n, back) {
      if (moving) moving.finish();
      var len = cards.length; n = (n + len) % len; if (n === at) return;
      at = n;
      var x = 'translateX(-' + step() + 'px)', end = function () { moving = null; front(n); reach(); };
      if (RM || !row.animate) return end();
      front(back ? n : n - 1 + len);
      moving = row.animate(back ? [{ transform: x }, { transform: 'none' }] : [{ transform: 'none' }, { transform: x }], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' });
      moving.onfinish = end;
    };
    // Wait while someone is reading, using the keyboard, or has the details open
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold('mouse', true); });
    row.addEventListener('pointerleave', function () { hold('mouse', false); });
    row.addEventListener('focusin', function (e) { hold('focus', e.target.matches(':focus-visible')); });
    row.addEventListener('focusout', function () { hold('focus', false); });
    new MutationObserver(function () { hold('details', !!$('#mdl-open')); }).observe(document.body, { childList: true });
    if ('IntersectionObserver' in window) {
      hold('away', true);
      new IntersectionObserver(function (es) {
        var on = es[es.length - 1].isIntersecting; hold('away', !on);
        if (on) cards.forEach(function (c) { c.classList.add('in'); $$('img', c).forEach(function (m) { m.loading = 'eager'; }); });
      }, { threshold: .15 }).observe(row);
    }
    // Swipe on touch screens
    var sx = 0, sy = 0;
    row.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; hold('touch', true); }, { passive: true });
    row.addEventListener('touchend', function (e) { hold('touch', false); var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) slideTo(at + (dx < 0 ? 1 : -1), dx > 0); }, { passive: true });
    row.addEventListener('touchcancel', function () { hold('touch', false); }, { passive: true });
    requestAnimationFrame(reach); window.addEventListener('resize', reach);
  }

  /* ---------- industries cards: single-line endless loop every 2.5 seconds ---------- */
  var indRow = $('.indg.on');
  if (indRow) {
    var indCards = $$(':scope > button, :scope > div', indRow);
    var indAt = 0, indMoving = null, indWhy = {}, indTimer = null;
    var indPaused = function () { return RM || Object.keys(indWhy).some(function (k) { return indWhy[k]; }); };
    var indSchedule = function () { clearTimeout(indTimer); if (!indPaused()) indTimer = setTimeout(function () { indSlideTo(indAt + 1); }, 2500); };
    var indHold = function (key, on) { indWhy[key] = on; indSchedule(); };
    var indGap = function () { return parseFloat(getComputedStyle(indRow).columnGap || getComputedStyle(indRow).gap) || 14; };
    var indStep = function () { return indCards[0].offsetWidth + indGap(); };
    var indFront = function (n) { for (var k = 0; k < indCards.length; k++) indRow.appendChild(indCards[(n + k) % indCards.length]); };
    var indReach = function () {
      var g = indGap(), s = indCards[0].offsetWidth + g;
      var seen = Math.max(1, Math.round((indRow.clientWidth + g) / s));
      var scrollable = indCards.length > seen;
      indHold('fit', !scrollable);
      indCards.forEach(function (c, k) { c.inert = scrollable && (k - indAt + indCards.length) % indCards.length >= seen; });
    };
    var indSlideTo = function (n, back) {
      if (indMoving) indMoving.finish();
      var len = indCards.length; n = (n + len) % len; if (n === indAt) return;
      indAt = n;
      var x = 'translateX(-' + indStep() + 'px)', end = function () { indMoving = null; indFront(n); indReach(); };
      if (RM || !indRow.animate) return end();
      indFront(back ? n : n - 1 + len);
      indMoving = indRow.animate(back ? [{ transform: x }, { transform: 'none' }] : [{ transform: 'none' }, { transform: x }], { duration: 600, easing: 'cubic-bezier(.4,0,.2,1)' });
      indMoving.onfinish = end;
    };
    indRow.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') indHold('mouse', true); });
    indRow.addEventListener('pointerleave', function () { indHold('mouse', false); });
    indRow.addEventListener('focusin', function (e) { indHold('focus', e.target.matches(':focus-visible')); });
    indRow.addEventListener('focusout', function () { indHold('focus', false); });
    new MutationObserver(function () { indHold('details', !!$('#mdl-open')); }).observe(document.body, { childList: true });
    if ('IntersectionObserver' in window) {
      indHold('away', true);
      new IntersectionObserver(function (es) { indHold('away', !es[es.length - 1].isIntersecting); }, { threshold: .15 }).observe(indRow);
    }
    var isx = 0, isy = 0;
    indRow.addEventListener('touchstart', function (e) { isx = e.touches[0].clientX; isy = e.touches[0].clientY; indHold('touch', true); }, { passive: true });
    indRow.addEventListener('touchend', function (e) { indHold('touch', false); var dx = e.changedTouches[0].clientX - isx, dy = e.changedTouches[0].clientY - isy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) indSlideTo(indAt + (dx < 0 ? 1 : -1), dx > 0); }, { passive: true });
    indRow.addEventListener('touchcancel', function () { indHold('touch', false); }, { passive: true });
    requestAnimationFrame(indReach); window.addEventListener('resize', indReach);
  }

  /* ---------- solutions & services cards: single-line endless loop every 2.5 seconds, pause on hover ---------- */
  $$('.svcv .sg8.on').forEach(function (svcRow) {
    var svcCards = $$(':scope > .tick', svcRow);
    var svcAt = 0, svcMoving = null, svcWhy = {}, svcTimer = null;
    var svcPaused = function () { return RM || Object.keys(svcWhy).some(function (k) { return svcWhy[k]; }); };
    var svcSchedule = function () { clearTimeout(svcTimer); if (!svcPaused()) svcTimer = setTimeout(function () { svcSlideTo(svcAt + 1); }, 2500); };
    var svcHold = function (key, on) { svcWhy[key] = on; svcSchedule(); };
    var svcGap = function () { return parseFloat(getComputedStyle(svcRow).columnGap || getComputedStyle(svcRow).gap) || 16; };
    var svcStep = function () { return svcCards[0].offsetWidth + svcGap(); };
    var svcFront = function (n) { for (var k = 0; k < svcCards.length; k++) svcRow.appendChild(svcCards[(n + k) % svcCards.length]); };
    var svcReach = function () {
      var g = svcGap(), s = svcCards[0].offsetWidth + g;
      var seen = Math.max(1, Math.round((svcRow.clientWidth + g) / s));
      var scrollable = svcCards.length > seen;
      svcHold('fit', !scrollable);
      svcCards.forEach(function (c, k) { c.inert = scrollable && (k - svcAt + svcCards.length) % svcCards.length >= seen; });
    };
    var svcSlideTo = function (n, back) {
      if (svcMoving) svcMoving.finish();
      var len = svcCards.length; n = (n + len) % len; if (n === svcAt) return;
      svcAt = n;
      var x = 'translateX(-' + svcStep() + 'px)', end = function () { svcMoving = null; svcFront(n); svcReach(); };
      if (RM || !svcRow.animate) return end();
      svcFront(back ? n : n - 1 + len);
      svcMoving = svcRow.animate(back ? [{ transform: x }, { transform: 'none' }] : [{ transform: 'none' }, { transform: x }], { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)' });
      svcMoving.onfinish = end;
    };
    svcRow.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') svcHold('mouse', true); });
    svcRow.addEventListener('pointerleave', function () { svcHold('mouse', false); });
    svcRow.addEventListener('focusin', function (e) { svcHold('focus', e.target.matches(':focus-visible')); });
    svcRow.addEventListener('focusout', function () { svcHold('focus', false); });
    if ('IntersectionObserver' in window) {
      svcHold('away', true);
      new IntersectionObserver(function (es) { svcHold('away', !es[es.length - 1].isIntersecting); }, { threshold: .15 }).observe(svcRow);
    }
    var ssx = 0, ssy = 0;
    svcRow.addEventListener('touchstart', function (e) { ssx = e.touches[0].clientX; ssy = e.touches[0].clientY; svcHold('touch', true); }, { passive: true });
    svcRow.addEventListener('touchend', function (e) { svcHold('touch', false); var dx = e.changedTouches[0].clientX - ssx, dy = e.changedTouches[0].clientY - ssy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) svcSlideTo(svcAt + (dx < 0 ? 1 : -1), dx > 0); }, { passive: true });
    svcRow.addEventListener('touchcancel', function () { svcHold('touch', false); }, { passive: true });
    requestAnimationFrame(svcReach); window.addEventListener('resize', svcReach);
  });

  /* ---------- generic tabs: [data-tabs] > [role=tab][data-tab] + [data-panel] ---------- */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[data-tab]', box), panels = $$('[data-panel]', box);
    var sel = function (k) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.tab === k)); });
      panels.forEach(function (p) { p.hidden = p.dataset.panel !== k; });
    };
    tabs.forEach(function (t) { t.addEventListener('click', function (e) { e.preventDefault(); sel(t.dataset.tab); if (box.hasAttribute('data-tabs-url')) history.replaceState(null, '', '?tab=' + t.dataset.tab); }); });
  });

  /* ---------- modals from <div hidden id="..."> ---------- */
  var lastFocus = null;
  function openModal(id) {
    var tpl = document.getElementById(id); if (!tpl) return;
    closeModal();
    lastFocus = document.activeElement;
    var root = document.createElement('div');
    root.className = 'mdl-bg t8'; root.id = 'mdl-open';
    root.appendChild(tpl.firstElementChild.cloneNode(true));
    document.body.appendChild(root);
    root.addEventListener('mousedown', function (e) { if (e.target === root) closeModal(); });
    $$('[data-close]', root).forEach(function (b) { b.addEventListener('click', closeModal); });
    // certificate photo: enlarges in place, inside the same pop-up
    $$('[data-zoom]', root).forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.closest('.mdl').classList.toggle('zoom'))); }); });
    $$('[data-art]', root).forEach(function (el) { window.TraceArt && TraceArt.render(el); });
    var x = $('.x', root); if (x) x.focus();
  }
  function closeModal() { var m = $('#mdl-open'); if (m) { m.remove(); if (lastFocus) lastFocus.focus(); } }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-modal]'); if (b) { e.preventDefault(); openModal(b.dataset.modal); return; }
    var p = e.target.closest('[data-preset]');
    if (p) {
      // links like "Enquire" pre-select the service and scroll to the form on the same page
      var form = $('form.ctf[data-kind="general"]') || $('form.ctf');
      if (form) {
        e.preventDefault(); closeModal();
        presetForm(form, p.dataset.preset, p.dataset.app, p.dataset.zsvc);
        form.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
        var f = $('input', form); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 500);
      }
    }
    var tz = e.target.closest('[data-toast]'); if (tz) { e.preventDefault(); toast(tz.dataset.toast); }
  });

  /* ---------- FAQ: one answer open at a time ---------- */
  $$('[data-faq]').forEach(function (box) {
    var qs = $$('button[aria-expanded]', box);
    qs.forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') !== 'true';
        qs.forEach(function (x) { x.setAttribute('aria-expanded', String(open && x === b)); });
      });
    });
  });

  /* ---------- enquiry forms ---------- */
  var V = {
    name: function (v) { return v.trim().length < 2 && 'Please enter your full name.'; },
    company: function (v) { return v.trim().length < 2 && 'Please enter your company name.'; },
    email: function (v) { return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Enter a valid business email address.'; },
    phone: function (v) { return !/^\+?[\d\s-]{8,16}$/.test(v.trim()) && 'Enter a valid phone number, e.g. +91 90003 14411.'; },
    service: function (v) { return !v && 'Choose the service you are interested in.'; },
    app: function (v) { return !v && 'Choose the Zoho application you are interested in.'; },
    zsvc: function (v) { return !v && 'Choose the Zoho service you need.'; },
    message: function (v) { return v.trim().length < 10 && 'Tell us a little more (at least 10 characters).'; }
  };
  function setErr(form, name, msg) {
    var el = form.elements[name]; if (!el) return;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var box = el.closest('.fld'), old = $('.err', box); if (old) old.remove();
    if (msg) { var s = document.createElement('span'); s.className = 'err'; s.id = el.id + '-e'; s.textContent = msg; box.appendChild(s); el.setAttribute('aria-describedby', s.id); }
    else el.removeAttribute('aria-describedby');
  }
  function presetForm(form, service, app, zsvc) {
    var set = function (n, v) { var el = form.elements[n]; if (!el || !v) return; var opt = $$('option', el).find(function (o) { return o.value === v; }); if (opt) el.value = v; };
    if (service) { set('service', service); if (form.elements.service && form.elements.service.value !== service && form.elements.service.querySelector('option[value="Other"]')) form.elements.service.value = 'Other'; var m = form.elements.message; if (m && !m.value) m.value = 'I would like more information about ' + service + '.'; }
    set('app', app); set('zsvc', zsvc);
  }
  $$('form.ctf').forEach(function (form) {
    var keys = $$('[data-v]', form).map(function (el) { return el.name; });
    keys.forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener('blur', function () { setErr(form, n, V[n](el.value)); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') setErr(form, n, V[n](el.value)); });
    });
    if (form.dataset.preset) presetForm(form, form.dataset.preset);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      keys.forEach(function (n) { var m = V[n](form.elements[n].value); setErr(form, n, m); if (m && !bad) bad = form.elements[n]; });
      if (bad) { bad.focus(); return; }
      var btn = $('button[type=submit]', form), label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = $('#ic-loader').innerHTML + ' Sending…';
      var data = {}; $$('input,select,textarea', form).forEach(function (el) { if (el.name) data[el.name] = el.value; });
      data.page = location.pathname;
      fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          btn.disabled = false; btn.innerHTML = label;
          var fe = $('.ferr', form); if (fe) fe.remove();
          if (!res.ok) {
            if (res.j.errors) Object.keys(res.j.errors).forEach(function (k) { setErr(form, k, res.j.errors[k]); });
            var p = document.createElement('p'); p.className = 'err ferr'; p.textContent = res.j.error || 'Could not send. Please try again.'; btn.before(p); return;
          }
          var first = (data.name || '').split(' ')[0];
          var done = $('#tpl-done').content.cloneNode(true);
          $('[data-name]', done).textContent = first;
          form.innerHTML = ''; form.appendChild(done);
          $('[data-again]', form).addEventListener('click', function () { location.reload(); });
        })
        .catch(function () { btn.disabled = false; btn.innerHTML = label; toast('Network error. Please check your connection and try again.'); });
    });
  });

  /* ---------- floating: back to top, chat ---------- */
  var tt = $('#totop');
  if (tt) {
    var onS = function () { tt.hidden = window.scrollY < 700; if (hd) hd.classList.toggle('is-sc', window.scrollY > 40); };
    window.addEventListener('scroll', onS, { passive: true }); requestAnimationFrame(onS); // after the first layout, so loading is not held up
    tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });
  }
  var cbtn = $('#chatbtn'), chat = $('#chat');
  if (cbtn && chat) {
    var data = {}; try { data = JSON.parse($('#chat-data').textContent); } catch (e) { /* ignore */ }
    var body = $('.chat-b', chat), inp = $('.chat-f input', chat), started = false;
    var add = function (t, bot) { var d = document.createElement('div'); d.className = 'msg ' + (bot ? 'bot' : 'me'); d.textContent = t; body.appendChild(d); body.scrollTop = 1e6; };
    var toggle = function (o) { chat.hidden = !o; cbtn.setAttribute('aria-expanded', String(o)); cbtn.innerHTML = o ? $('#ic-x').innerHTML : $('#ic-chat').innerHTML; if (o) { if (!started) { add(data.greeting || 'Hi! How can we help?', true); started = true; } inp.focus(); } };
    cbtn.addEventListener('click', function () { toggle(chat.hidden); });
    $('.chat-h button', chat).addEventListener('click', function () { toggle(false); });
    var send = function (t) {
      t = (t || '').trim(); if (!t) return; add(t); inp.value = '';
      var typing = document.createElement('div'); typing.className = 'msg bot typing'; typing.innerHTML = '<i></i><i></i><i></i>'; body.appendChild(typing); body.scrollTop = 1e6;
      var lt = ' ' + t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ') + ' ';
      var hit = (data.rules || []).find(function (r) { return r.k.some(function (k) { return k.length <= 3 ? lt.indexOf(' ' + k + ' ') >= 0 : lt.indexOf(k) >= 0; }); });
      setTimeout(function () { typing.remove(); add(hit ? hit.r : 'Thanks! Our team can help with that. Use the contact form or WhatsApp and a specialist will get back to you.', true); }, 650);
    };
    $('.chat-f', chat).addEventListener('submit', function (e) { e.preventDefault(); send(inp.value); });
    $$('.qr [data-q]', chat).forEach(function (b) { b.addEventListener('click', function () { send(b.dataset.q); }); });
  }

  /* ---------- Company profile: decorative dot canvas + 4 enterprise stats + years timeline ---------- */
  var cpPanel = $('[data-cp-panel]');
  if (cpPanel) {
    var cpCanvas = $('[data-cp-canvas]', cpPanel);
    var cpStatEls = $$('[data-cp-stat]', cpPanel).map(function (el) {
      var raw = (el.dataset.cpStat || el.textContent || '').trim();
      var m = raw.match(/^([\d,]+)(\+?)$/);
      return m ? { el: el, raw: raw, target: parseInt(m[1].replace(/,/g, ''), 10), suffix: m[2] || '', animate: !/x/i.test(raw) } : { el: el, raw: raw, animate: false };
    });
    var cpTime = $('[data-cp-time]');
    var cpTotal = 660;
    var cpCtx = cpCanvas && cpCanvas.getContext ? cpCanvas.getContext('2d') : null;
    var cpTouch = window.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches;
    var cpCols = 60, cpRows = 11, cpW = 0, cpH = 0, cpDpr = 1;
    var cpHeat = new Float32Array(cpTotal);
    var cpPtr = null, cpVisible = false, cpStarted = false, cpDoneFill = RM;
    var cpFillStart = 0, cpFillProg = RM ? 1 : 0, cpRaf = 0, cpLastTs = 0, cpDriftT = 0;

    if (cpTime) cpTime.classList.add(RM ? 'is-in' : 'is-wait');

    var cpResize = function () {
      if (!cpCanvas || !cpCtx) return;
      var rect = cpCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      cpCols = window.innerWidth < 768 ? 30 : 60;
      cpRows = 11;
      cpTotal = cpCols * cpRows;
      if (cpHeat.length !== cpTotal) cpHeat = new Float32Array(cpTotal);
      cpW = rect.width; cpH = rect.height;
      cpDpr = Math.min(window.devicePixelRatio || 1, 2);
      cpCanvas.width = Math.round(cpW * cpDpr);
      cpCanvas.height = Math.round(cpH * cpDpr);
      cpCtx.setTransform(cpDpr, 0, 0, cpDpr, 0, 0);
      cpDraw();
    };

    var cpFmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
    var cpBaseRGB = [79, 134, 214], cpHotRGB = [245, 130, 32];

    var cpDraw = function () {
      if (!cpCtx || !cpW || !cpH) return;
      cpCtx.clearRect(0, 0, cpW, cpH);
      var stepX = cpW / cpCols, stepY = cpH / cpRows;
      var baseR = Math.max(1.6, Math.min(stepX, stepY) * 0.28);
      var maxR = Math.min(stepX, stepY) * 0.46;
      var revealCol = cpFillProg * (cpCols + 2);
      for (var i = 0; i < cpTotal; i++) {
        var c = i % cpCols, r = (i - c) / cpCols;
        var a = cpDoneFill ? 1 : Math.max(0, Math.min(1, (revealCol - c) / 2.2));
        if (a <= 0.01) continue;
        var x = (c + 0.5) * stepX, y = (r + 0.5) * stepY;
        var h = cpHeat[i];
        var rad = baseR + (maxR - baseR) * h;
        var rr = Math.round(cpBaseRGB[0] + (cpHotRGB[0] - cpBaseRGB[0]) * h);
        var gg = Math.round(cpBaseRGB[1] + (cpHotRGB[1] - cpBaseRGB[1]) * h);
        var bb = Math.round(cpBaseRGB[2] + (cpHotRGB[2] - cpBaseRGB[2]) * h);
        var alpha = (0.38 + 0.62 * h) * a;
        cpCtx.beginPath();
        cpCtx.arc(x, y, rad, 0, 6.2831853);
        cpCtx.fillStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + alpha.toFixed(3) + ')';
        cpCtx.fill();
      }
    };

    var cpNeedsLoop = function () {
      if (RM || !cpVisible) return false;
      if (!cpDoneFill) return true;
      if (cpTouch) return true;
      if (cpPtr) return true;
      for (var i = 0; i < cpTotal; i++) if (cpHeat[i] > 0.01) return true;
      return false;
    };

    var cpTick = function (ts) {
      cpRaf = 0;
      if (!cpVisible) return;
      var dt = cpLastTs ? Math.min(0.05, (ts - cpLastTs) / 1000) : 0.016;
      cpLastTs = ts;

      if (!cpDoneFill) {
        if (!cpFillStart) cpFillStart = ts;
        var elapsed = ts - cpFillStart;
        cpFillProg = Math.min(1, elapsed / 1200);
        var eased = 1 - Math.pow(1 - cpFillProg, 3);
        cpStatEls.forEach(function (st) {
          if (st.animate) st.el.textContent = cpFmt(st.target * eased) + st.suffix;
        });
        if (cpFillProg >= 1) {
          cpDoneFill = true;
          cpStatEls.forEach(function (st) { if (st.animate) st.el.textContent = st.raw; });
        }
      }

      var gx = -999, gy = -999, radius = Math.max(46, Math.min(cpW, cpH) * 0.34);
      if (cpTouch && cpDoneFill) {
        cpDriftT += dt;
        gx = cpW * (0.5 + 0.42 * Math.sin(cpDriftT * 0.42));
        gy = cpH * (0.5 + 0.3 * Math.sin(cpDriftT * 0.71 + 0.9));
        radius = Math.max(54, Math.min(cpW, cpH) * 0.42);
      } else if (cpPtr) {
        gx = cpPtr.x; gy = cpPtr.y;
      }

      var stepX = cpW / cpCols, stepY = cpH / cpRows, r2 = radius * radius;
      var decay = Math.min(1, dt * 4.5), rise = Math.min(1, dt * 12);
      for (var i = 0; i < cpTotal; i++) {
        var c = i % cpCols, r = (i - c) / cpCols;
        var dx = (c + 0.5) * stepX - gx, dy = (r + 0.5) * stepY - gy;
        var d2 = dx * dx + dy * dy;
        var target = 0;
        if (d2 < r2) {
          var t = 1 - Math.sqrt(d2) / radius;
          target = t * t * (cpTouch ? 0.9 : 1);
        }
        var cur = cpHeat[i];
        if (target > cur) cpHeat[i] = cur + (target - cur) * rise;
        else if (cur > 0.005) cpHeat[i] = cur * (1 - decay);
        else cpHeat[i] = 0;
      }

      cpDraw();
      if (cpNeedsLoop()) cpRaf = requestAnimationFrame(cpTick);
      else cpLastTs = 0;
    };

    var cpStartLoop = function () {
      if (!cpRaf && cpNeedsLoop()) { cpLastTs = 0; cpRaf = requestAnimationFrame(cpTick); }
    };

    if (cpCanvas && !RM && !cpTouch) {
      cpCanvas.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var rect = cpCanvas.getBoundingClientRect();
        cpPtr = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        cpStartLoop();
      });
      cpCanvas.addEventListener('pointerleave', function () { cpPtr = null; cpStartLoop(); });
    }

    if ('ResizeObserver' in window && cpCanvas) {
      new ResizeObserver(cpResize).observe(cpCanvas);
    } else {
      window.addEventListener('resize', cpResize);
    }
    requestAnimationFrame(cpResize);

    var cpActivate = function () {
      cpVisible = true;
      if (!cpStarted) {
        cpStarted = true;
        if (cpTime) { cpTime.classList.remove('is-wait'); cpTime.classList.add('is-in'); }
        if (RM) { cpDoneFill = true; cpFillProg = 1; cpDraw(); return; }
        cpStatEls.forEach(function (st) { if (st.animate) st.el.textContent = '0' + st.suffix; });
      }
      cpStartLoop();
    };

    if ('IntersectionObserver' in window) {
      var cpObs = new IntersectionObserver(function (es) {
        var on = es[es.length - 1].isIntersecting;
        if (on) cpActivate();
        else { cpVisible = false; if (cpRaf) { cancelAnimationFrame(cpRaf); cpRaf = 0; } cpLastTs = 0; }
      }, { threshold: 0.15 });
      cpObs.observe(cpPanel);
    } else {
      cpActivate();
    }
  }

  /* ---------- Zoho: process stepper ---------- */
  var zp = $('[data-zproc]');
  if (zp) {
    var steps = $$('.zpt button', zp), panels = $$('.zpd', zp), fill = $('.zpt .fill', zp), n = steps.length;
    var go = function (k) {
      steps.forEach(function (b, j) { b.setAttribute('aria-selected', String(j === k)); b.classList.toggle('done', j < k); });
      panels.forEach(function (p, j) { p.hidden = j !== k; });
      if (fill && n > 1) fill.style.width = 'calc((100% - 100% / ' + n + ') * ' + (k / (n - 1)) + ')';
    };
    steps.forEach(function (b, k) { b.addEventListener('click', function () { go(k); }); });
    go(0);
  }

  /* ---------- About page (/about): award toggle + gentle scroll fade ---------- */
  var abMore = $('[data-ab-more]');
  if (abMore) {
    abMore.addEventListener('click', function () {
      var open = abMore.getAttribute('aria-expanded') !== 'true';
      $$('[data-ab-old]').forEach(function (el) { el.hidden = !open; });
      abMore.setAttribute('aria-expanded', String(open));
      abMore.textContent = open ? 'Show fewer awards' : 'Show all awards';
    });
  }
  var abRvs = $$('.ab-rv');
  if (abRvs.length && !RM && 'IntersectionObserver' in window) {
    var abObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.remove('is-wait'); abObs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    abRvs.forEach(function (el) { el.classList.add('is-wait'); abObs.observe(el); });
  }

  /* ---------- Industry picker & Four reasons line draw ---------- */
  var ipSec = $('[data-ip]');
  if (ipSec) {
    var ipTabs = $$('.ip-tab', ipSec), ipPanels = $$('.ip-panel', ipSec);
    var ipSelect = function (idx, focusTab) {
      idx = (idx + ipTabs.length) % ipTabs.length;
      ipTabs.forEach(function (t, j) {
        var on = j === idx;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focusTab) t.focus({ preventScroll: true });
        if (on && window.innerWidth <= 900) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      });
      ipPanels.forEach(function (p, j) { p.classList.toggle('is-on', j === idx); });
    };
    ipTabs.forEach(function (t, j) {
      t.addEventListener('click', function () { ipSelect(j, false); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); ipSelect(j + 1, true); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); ipSelect(j - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); ipSelect(0, true); }
        else if (e.key === 'End') { e.preventDefault(); ipSelect(ipTabs.length - 1, true); }
      });
    });
    var ipReasons = $('[data-ip-reasons]', ipSec);
    if (ipReasons && !RM && 'IntersectionObserver' in window) {
      ipReasons.classList.add('is-wait');
      new IntersectionObserver(function (es, obs) {
        if (es[es.length - 1].isIntersecting) { ipReasons.classList.remove('is-wait'); obs.disconnect(); }
      }, { threshold: 0.2 }).observe(ipReasons);
    }
  }

  /* ---------- Case studies service filter ---------- */
  var csf = $('[data-csf]');
  if (csf) {
    var csfBtns = $$('[data-csf-btn]', csf);
    var csfRes = $('[data-csf-res]', csf);
    var csfCards = $$('[data-csf-grid] > .case');
    var csfValid = csfBtns.map(function (b) { return b.dataset.csfBtn; });
    var csfLabel = function (slug) {
      var b = csfBtns.find(function (x) { return x.dataset.csfBtn === slug; });
      return b ? b.textContent.trim() : 'All';
    };
    var csfApply = function (slug, push) {
      if (csfValid.indexOf(slug) < 0) slug = 'all';
      csfBtns.forEach(function (b) {
        var on = b.dataset.csfBtn === slug;
        b.setAttribute('aria-pressed', String(on));
        if (on && window.innerWidth <= 767) b.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      });
      var shown = 0;
      csfCards.forEach(function (c) {
        var list = (c.dataset.services || '').split(/\s+/).filter(Boolean);
        var match = slug === 'all' || list.indexOf(slug) >= 0;
        c.hidden = !match;
        if (match) {
          shown++;
          if (!RM) { c.classList.remove('cs-in'); void c.offsetWidth; c.classList.add('cs-in'); }
        }
      });
      if (csfRes) {
        csfRes.textContent = slug === 'all'
          ? 'Showing all ' + shown + ' case studies'
          : 'Showing ' + csfLabel(slug) + ' case studies';
      }
      if (push) {
        var url = slug === 'all' ? location.pathname : location.pathname + '?service=' + encodeURIComponent(slug);
        if (location.pathname + location.search !== url) history.pushState({ service: slug }, '', url);
      }
    };
    csfBtns.forEach(function (b) {
      b.addEventListener('click', function () { csfApply(b.dataset.csfBtn, true); });
    });
    $$('[data-csf-tag]').forEach(function (t) {
      t.addEventListener('click', function () { csfApply(t.dataset.csfTag, true); });
    });
    window.addEventListener('popstate', function () {
      var q = new URLSearchParams(location.search).get('service') || 'all';
      csfApply(q.toLowerCase(), false);
    });
  }

  /* ---------- Blogs service filter on /insights ---------- */
  var bf = $('[data-bf]');
  if (bf) {
    var bfBtns = $$('[data-bf-btn]', bf);
    var bfRes = $('[data-bf-res]', bf);
    var bfCards = $$('[data-bf-grid] > .bf-card');
    var bfValid = bfBtns.map(function (b) { return b.dataset.bfBtn; });
    var bfLabel = function (slug) {
      var b = bfBtns.find(function (x) { return x.dataset.bfBtn === slug; });
      return b ? b.textContent.trim() : 'All';
    };
    var bfApply = function (slug, push) {
      if (bfValid.indexOf(slug) < 0) slug = 'all';
      bfBtns.forEach(function (b) {
        var on = b.dataset.bfBtn === slug;
        b.setAttribute('aria-pressed', String(on));
        if (on && window.innerWidth <= 767) b.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      });
      var shown = 0;
      bfCards.forEach(function (c) {
        var list = (c.dataset.services || '').split(/\s+/).filter(Boolean);
        var match = slug === 'all' || list.indexOf(slug) >= 0;
        c.hidden = !match;
        if (match) {
          shown++;
          if (!RM) { c.classList.remove('cs-in'); void c.offsetWidth; c.classList.add('cs-in'); }
        }
      });
      if (bfRes) {
        bfRes.textContent = slug === 'all'
          ? 'Showing all ' + shown + ' blog posts'
          : 'Showing ' + bfLabel(slug) + ' blog posts';
      }
      if (push) {
        var url = slug === 'all' ? location.pathname + '?tab=blogs' : location.pathname + '?tab=blogs&service=' + encodeURIComponent(slug);
        if (location.pathname + location.search !== url) history.pushState({ tab: 'blogs', service: slug }, '', url);
      }
    };
    bfBtns.forEach(function (b) {
      b.addEventListener('click', function () { bfApply(b.dataset.bfBtn, true); });
    });
    $$('[data-bf-tag]').forEach(function (t) {
      t.addEventListener('click', function () { bfApply(t.dataset.bfTag, true); });
    });
    window.addEventListener('popstate', function () {
      var q = new URLSearchParams(location.search).get('service') || 'all';
      bfApply(q.toLowerCase(), false);
    });
  }

  /* ---------- cybersecurity defense-in-depth stack ---------- */
  $$('[data-cy-stack]').forEach(function (root) {
    var btns = $$('[data-cy-btn]', root);
    var panels = $$('[data-cy-panel]', root);
    var segs = $$('[data-cy-seg]', root);
    var prev = $('[data-cy-prev]', root);
    var next = $('[data-cy-next]', root);
    if (!btns.length || btns.length !== panels.length) return;
    var cur = 0;
    var show = function (idx, focusBtn) {
      idx = (idx + btns.length) % btns.length;
      cur = idx;
      btns.forEach(function (b, i) {
        var on = i === idx;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focusBtn) b.focus();
      });
      segs.forEach(function (s, i) { s.classList.toggle('on', i === idx); });
      panels.forEach(function (p, i) {
        var on = i === idx;
        p.hidden = !on;
        p.classList.remove('on');
        if (on) {
          if (!RM) void p.offsetWidth;
          p.classList.add('on');
        }
      });
    };
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { show(i, false); });
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && window.innerWidth > 960) show(i, false); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show(i + 1, true); }
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        else if (e.key === 'End') { e.preventDefault(); show(btns.length - 1, true); }
      });
    });
    segs.forEach(function (s, i) { s.addEventListener('click', function () { show(i, false); }); });
    if (prev) prev.addEventListener('click', function () { show(cur - 1, false); });
    if (next) next.addEventListener('click', function () { show(cur + 1, false); });
  });
})();
