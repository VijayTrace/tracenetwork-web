/* Animated SVG illustrations (generated in the browser). Any element with data-art="name" is filled in.
   data-o holds JSON options, e.g. {"dark":false}. */
(function () {
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var f1 = function (n) { return n.toFixed(1); };
  var rng = function (s) { return function () { return (s = (s * 16807) % 2147483647) / 2147483647; }; };
  var UID = 0; var uid = function () { return 'g' + (++UID) + '_'; };
  var escT = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var G = {};

  G.shield = function (u) {
    var P = 'M200 58 L312 98 V188 C312 262 262 314 200 344 C138 314 88 262 88 188 V98 Z';
    var ext = ''; for (var k = 12; k > 0; k--) ext += '<path d="' + P + '" transform="translate(' + f1(k * .7) + ' ' + f1(k * 1.1) + ')" fill="' + (k === 12 ? '#020710' : '#0a1a30') + '"/>';
    var orb = 'M15 205 a185 58 0 1 0 370 0 a185 58 0 1 0 -370 0';
    var r = rng(21), dots = '';
    for (var i = 0; i < 26; i++) { var a = r() * 6.28, d = 150 + r() * 45; dots += '<circle cx="' + f1(200 + Math.cos(a) * d) + '" cy="' + f1(205 + Math.sin(a) * d) + '" r="' + f1(1 + r() * 1.8) + '" fill="' + (r() < .3 ? '#F58220' : '#6ea2e8') + '" opacity="' + f1(.3 + r() * .6) + '" class="' + (r() < .4 ? 'blip' : '') + '" style="animation-delay:-' + f1(r() * 3) + 's"/>'; }
    return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a5288"/><stop offset=".5" stop-color="#12294a"/><stop offset="1" stop-color="#07162E"/></linearGradient>' +
      '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="' + u + 'c"><stop offset="0" stop-color="#F58220" stop-opacity=".4"/><stop offset=".6" stop-color="#2a5288" stop-opacity=".18"/><stop offset="1" stop-color="#07162E" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="200" cy="205" r="198" fill="url(#' + u + 'c)"/>' + dots +
      '<g transform="rotate(-14 200 205)"><ellipse cx="200" cy="205" rx="185" ry="58" fill="none" stroke="#6ea2e8" stroke-opacity=".3" stroke-dasharray="3 7"/></g>' +
      '<g transform="rotate(12 200 205)"><ellipse cx="200" cy="205" rx="160" ry="40" fill="none" stroke="#F58220" stroke-opacity=".25"/></g>' +
      '<g class="bob">' + ext + '<path d="' + P + '" fill="url(#' + u + 'a)" stroke="#F58220" stroke-width="3"/>' +
      '<path d="M200 82 L290 114 V188 C290 248 250 290 200 316 C150 290 110 248 110 188 V114 Z" fill="none" stroke="#6ea2e8" stroke-opacity=".4"/>' +
      '<path d="M200 58 L88 98 V188 C88 262 138 314 200 344 Z" fill="url(#' + u + 'b)"/>' +
      '<path d="M178 190 v-16 a22 22 0 0 1 44 0 v16" fill="none" stroke="#F58220" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="166" y="188" width="68" height="54" rx="10" fill="#F58220"/><circle cx="200" cy="210" r="7" fill="#07162E"/><rect x="197" y="212" width="6" height="16" rx="3" fill="#07162E"/></g>' +
      '<g transform="rotate(-14 200 205)"><path d="M15 205 a185 58 0 0 0 370 0" fill="none" stroke="#6ea2e8" stroke-opacity=".6" stroke-width="1.5"/>' +
      '<circle r="6" fill="#F58220"><animateMotion dur="9s" repeatCount="indefinite" path="' + orb + '"/></circle>' +
      '<circle r="4" fill="#8fc0ff"><animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path="' + orb + '"/></circle></g></svg>';
  };

  G.neural = function (u, o) {
    var L = o.layers || [4, 6, 6, 4], W = o.w || 600, H = o.h || 380, dark = o.dark !== false, r = rng(o.seed || 5);
    var xs = L.map(function (_, i) { return 60 + i * (W - 120) / (L.length - 1); });
    var gap = function (n) { return Math.min(62, (H - 70) / Math.max(1, n - 1)); };
    var N = L.map(function (n, i) { var a = []; for (var j = 0; j < n; j++) a.push([xs[i], H / 2 + (j - (n - 1) / 2) * gap(n)]); return a; });
    var e = '', p = '', c = '';
    for (var i = 0; i < L.length - 1; i++) N[i].forEach(function (a) { N[i + 1].forEach(function (b) { var d = 'x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '"'; e += '<line ' + d + '/>'; if (r() < .18) p += '<line class="np" ' + d + ' style="animation-delay:-' + f1(r() * 3) + 's;animation-duration:' + f1(2 + r() * 2) + 's"/>'; }); });
    [].concat.apply([], N).forEach(function (q) { var hot = r() < .25; c += '<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="' + (hot ? 9 : 7) + '" fill="' + (dark ? '#0d2340' : '#fff') + '" stroke="' + (hot ? '#F58220' : (dark ? '#6ea2e8' : '#0b1220')) + '" stroke-width="2"/>' + (hot ? '<circle class="pr" cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="9" fill="none" stroke="#F58220" style="animation-delay:-' + f1(r() * 2) + 's"/>' : ''); });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><g stroke="' + (dark ? 'rgba(110,162,232,.2)' : 'rgba(11,18,32,.12)') + '" stroke-width="1">' + e + '</g><g stroke="#F58220" stroke-width="2.4" stroke-linecap="round">' + p + '</g>' + c + '</svg>';
  };

  G.chip = function (u) {
    var tr = '', pins = '', dep = '', g = '';
    for (var i = -4; i <= 4; i++) {
      var q = i * 20, cl = Math.abs(i) % 2 ? '' : ' class="fl"', ai = Math.abs(i);
      tr += '<path' + cl + ' d="M' + q + ' -84 V' + (-112 - ai * 6) + ' L' + (q + (i < 0 ? -12 : 12)) + ' ' + (-124 - ai * 6) + ' V-160"/><path' + cl + ' d="M' + q + ' 84 V150"/><path' + cl + ' d="M-84 ' + q + ' H-150"/><path' + cl + ' d="M84 ' + q + ' H' + (112 + ai * 6) + ' L' + (124 + ai * 6) + ' ' + (q + (i < 0 ? -12 : 12)) + ' H160"/>';
      pins += '<rect x="' + (q - 3) + '" y="-94" width="6" height="12" rx="1"/><rect x="' + (q - 3) + '" y="82" width="6" height="12" rx="1"/><rect x="-94" y="' + (q - 3) + '" width="12" height="6" rx="1"/><rect x="82" y="' + (q - 3) + '" width="12" height="6" rx="1"/>';
    }
    for (var k = 10; k > 0; k--) dep += '<rect x="-80" y="-80" width="160" height="160" rx="12" transform="translate(' + f1(k * 1.25) + ' ' + f1(k * 1.25) + ')" fill="' + (k > 8 ? '#02060c' : '#0d1d33') + '"/>';
    for (var j = -36; j <= 36; j += 12) g += '<path d="M' + j + ' -42 V42 M-42 ' + j + ' H42"/>';
    return '<svg viewBox="0 0 500 316" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#28507f"/><stop offset="1" stop-color="#0d1d33"/></linearGradient>' +
      '<radialGradient id="' + u + 'g"><stop offset="0" stop-color="#ffb066" stop-opacity=".95"/><stop offset=".5" stop-color="#F58220" stop-opacity=".45"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs>' +
      '<g transform="translate(250 158) scale(1 .58) rotate(45)">' +
      '<rect x="-170" y="-170" width="340" height="340" rx="24" fill="#0a1a2f" stroke="rgba(110,162,232,.3)" stroke-width="2"/>' +
      '<g stroke="rgba(110,162,232,.45)" stroke-width="2.4" fill="none" stroke-linecap="round">' + tr + '</g>' +
      dep + '<g fill="#d9b27a">' + pins + '</g>' +
      '<rect x="-80" y="-80" width="160" height="160" rx="12" fill="url(#' + u + 'a)" stroke="#F58220" stroke-width="2.4"/>' +
      '<rect x="-50" y="-50" width="100" height="100" rx="6" fill="#07162E" stroke="rgba(245,130,32,.75)" stroke-width="2"/>' +
      '<g stroke="rgba(110,162,232,.25)" stroke-width="1">' + g + '</g><circle r="40" fill="url(#' + u + 'g)"/><rect x="-14" y="-14" width="28" height="28" rx="4" fill="#F58220"/></g></svg>';
  };

  G.cloud = function (u) {
    var sv = function (x) { var s = '<g transform="translate(' + x + ' 256)"><rect width="96" height="74" rx="8" fill="#0d1f38" stroke="rgba(110,162,232,.45)" stroke-width="1.5"/>'; for (var i = 0; i < 3; i++) s += '<rect x="10" y="' + (10 + i * 20) + '" width="76" height="14" rx="3" fill="#122a4a"/><circle class="led" cx="20" cy="' + (17 + i * 20) + '" r="2.6" fill="' + (i === 1 ? '#F58220' : '#3ddc97') + '" style="animation-delay:-' + (i * .7 + x / 100) + 's"/><path d="M34 ' + (17 + i * 20) + 'h40" stroke="rgba(110,162,232,.35)" stroke-width="2"/>'; return s + '</g>'; };
    var nodes = [[160, 150], [220, 120], [290, 140], [340, 118], [250, 170]].map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (i === 4 ? 7 : 5) + '" fill="' + (i === 4 ? '#F58220' : '#8fc0ff') + '"/>'; }).join('');
    return '<svg viewBox="0 0 500 360" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f477a"/><stop offset="1" stop-color="#0c1f38"/></linearGradient><radialGradient id="' + u + 'g"><stop offset="0" stop-color="#F58220" stop-opacity=".35"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="250" cy="130" rx="230" ry="130" fill="url(#' + u + 'g)"/>' +
      '<path d="M130 196 C88 196 72 150 102 126 C96 86 142 62 174 82 C190 40 258 30 288 66 C316 44 370 56 374 100 C418 102 432 158 404 182 C396 192 386 196 374 196 Z" fill="url(#' + u + 'a)" stroke="#6ea2e8" stroke-opacity=".7" stroke-width="2"/>' +
      '<g stroke="rgba(143,185,240,.5)" stroke-width="1.5" fill="none"><path d="M160 150 L220 120 L290 140 L340 118 M220 120 L250 170 L290 140 M160 150 L250 170"/></g>' + nodes +
      '<g stroke="#F58220" stroke-width="2.4" fill="none" stroke-linecap="round"><path class="fl" d="M150 198 V256"/><path class="fl" d="M250 198 V256" style="animation-delay:-.6s"/><path class="fl" d="M350 198 V256" style="animation-delay:-1.1s"/></g>' +
      sv(102) + sv(202) + sv(302) + '</svg>';
  };

  G.topo = function (u, o) {
    var dark = o.dark !== false, r = rng(o.seed || 9), cx = 250, cy = 180, i;
    var ring = []; for (i = 0; i < 6; i++) { var a = i / 6 * 6.283 + .3; ring.push([cx + Math.cos(a) * 140, cy + Math.sin(a) * 100]); }
    var out = []; for (i = 0; i < 10; i++) { var b = i / 10 * 6.283 + .1 + r() * .2; out.push([cx + Math.cos(b) * (205 + r() * 25), cy + Math.sin(b) * (140 + r() * 20)]); }
    var e = '', p = '', n = '';
    var ln = function (a, b) { return 'x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '"'; };
    ring.forEach(function (a, i) { e += '<line ' + ln([cx, cy], a) + '/>'; e += '<line ' + ln(a, ring[(i + 1) % 6]) + '/>'; p += '<line class="np" ' + ln([cx, cy], a) + ' style="animation-delay:-' + f1(r() * 3) + 's"/>'; });
    out.forEach(function (a) { var b = ring[0], bd = 1e9; ring.forEach(function (q) { var d = Math.pow(q[0] - a[0], 2) + Math.pow(q[1] - a[1], 2); if (d < bd) { bd = d; b = q; } }); e += '<line ' + ln(a, b) + '/>'; if (r() < .4) p += '<line class="np" ' + ln(b, a) + ' style="animation-delay:-' + f1(r() * 3) + 's"/>'; n += '<circle cx="' + f1(a[0]) + '" cy="' + f1(a[1]) + '" r="5" fill="' + (dark ? '#1a3a66' : '#fff') + '" stroke="' + (dark ? '#6ea2e8' : '#0b1220') + '" stroke-width="1.5"/>'; });
    ring.forEach(function (a, i) { n += '<g transform="translate(' + f1(a[0] - 14) + ' ' + f1(a[1] - 10) + ')"><rect width="28" height="20" rx="4" fill="' + (dark ? '#10294a' : '#fff') + '" stroke="' + (i % 2 ? '#F58220' : (dark ? '#6ea2e8' : '#0b1220')) + '" stroke-width="1.6"/><circle class="led" cx="7" cy="10" r="2" fill="#3ddc97" style="animation-delay:-' + (i * .4) + 's"/><path d="M12 10h10" stroke="' + (dark ? '#6ea2e8' : '#0b1220') + '" stroke-width="1.5"/></g>'; });
    return '<svg viewBox="0 0 500 360" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="' + u + 'g"><stop offset="0" stop-color="#F58220" stop-opacity=".4"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="90" fill="url(#' + u + 'g)"/><g stroke="' + (dark ? 'rgba(110,162,232,.3)' : 'rgba(11,18,32,.18)') + '" stroke-width="1.4">' + e + '</g><g stroke="#F58220" stroke-width="2.6" stroke-linecap="round">' + p + '</g>' + n +
      '<circle class="pr" cx="' + cx + '" cy="' + cy + '" r="22" fill="none" stroke="#F58220"/><rect x="' + (cx - 24) + '" y="' + (cy - 24) + '" width="48" height="48" rx="12" fill="#F58220"/><g stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M' + (cx - 10) + ' ' + (cy - 6) + 'h20M' + (cx - 10) + ' ' + (cy + 6) + 'h20M' + cx + ' ' + (cy - 12) + 'v24"/></g></svg>';
  };

  G.radar = function (u, o) {
    var dark = o.dark !== false, r = rng(4), st = dark ? 'rgba(110,162,232,.3)' : 'rgba(11,18,32,.15)', b = '';
    for (var i = 0; i < 7; i++) { var a = r() * 6.28, d = 25 + r() * 95; b += '<circle class="blip" cx="' + f1(150 + Math.cos(a) * d) + '" cy="' + f1(150 + Math.sin(a) * d) + '" r="' + (i < 2 ? 5 : 3.4) + '" fill="' + (i < 2 ? '#F58220' : '#8fc0ff') + '" style="animation-delay:-' + f1(r() * 2.5) + 's"/>'; }
    return '<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="' + u + 'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F58220" stop-opacity=".55"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></linearGradient></defs>' +
      '<g fill="none" stroke="' + st + '">' + [40, 80, 120].map(function (q) { return '<circle cx="150" cy="150" r="' + q + '"/>'; }).join('') + '<path d="M30 150h240M150 30v240"/></g>' +
      '<g class="sweep"><path d="M150 150 L150 30 A120 120 0 0 1 254 90 Z" fill="url(#' + u + 'w)"/><path d="M150 150 L150 30" stroke="#F58220" stroke-width="2"/></g>' + b + '<circle cx="150" cy="150" r="5" fill="#F58220"/></svg>';
  };

  G.rack = function (u) {
    var a = 130, b = 96, h = 30, c = .866, s = '';
    var pt = function (x) { return x.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' '); };
    for (var k = 0; k < 4; k++) {
      var F = [200, 262 - k * (h + 8)], R = [F[0] + a * c, F[1] - a * .5], L = [F[0] - b * c, F[1] - b * .5], B = [R[0] + L[0] - F[0], R[1] + L[1] - F[1]];
      var up = function (p) { return [p[0], p[1] - h]; };
      s += '<polygon points="' + pt([up(F), up(R), up(B), up(L)]) + '" fill="#22446f"/><polygon points="' + pt([L, F, up(F), up(L)]) + '" fill="#10243A" stroke="rgba(110,162,232,.35)"/><polygon points="' + pt([F, R, up(R), up(F)]) + '" fill="#0b1a2e" stroke="rgba(110,162,232,.25)"/>';
      for (var j = 0; j < 5; j++) { var t = .15 + j * .16, x = L[0] + (F[0] - L[0]) * t, y = L[1] + (F[1] - L[1]) * t - h / 2; s += '<circle class="led" cx="' + f1(x) + '" cy="' + f1(y) + '" r="2.6" fill="' + ((j + k) % 4 === 0 ? '#F58220' : '#3ddc97') + '" style="animation-delay:-' + f1((j * .37 + k * .6) % 3) + 's"/>'; }
      for (var m = 0; m < 6; m++) { var t2 = .1 + m * .14, x2 = F[0] + (R[0] - F[0]) * t2, y2 = F[1] + (R[1] - F[1]) * t2; s += '<path d="M' + f1(x2) + ' ' + f1(y2 - 6) + 'v' + (-h + 12) + '" stroke="rgba(110,162,232,.35)" stroke-width="2"/>'; }
    }
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="' + u + 'g" cx=".5" cy=".55"><stop offset="0" stop-color="#F58220" stop-opacity=".28"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs><ellipse cx="210" cy="200" rx="190" ry="110" fill="url(#' + u + 'g)"/><ellipse cx="205" cy="268" rx="140" ry="22" fill="#000" opacity=".35"/>' + s + '</svg>';
  };

  G.collab = function () {
    var t = function (x, y, c, sp) { var w = ''; if (sp) { w = '<g fill="#F58220">'; for (var i = 0; i < 4; i++) w += '<rect class="wv" x="' + (128 + i * 6) + '" y="72" width="3.5" height="14" rx="1.5" style="animation-delay:-' + (i * .2) + 's"/>'; w += '</g>'; } return '<g transform="translate(' + x + ' ' + y + ')"><rect width="160" height="96" rx="10" fill="' + c + '" stroke="' + (sp ? '#F58220' : 'rgba(110,162,232,.25)') + '" stroke-width="' + (sp ? 3 : 1.2) + '"/><circle cx="80" cy="40" r="15" fill="#2c4f7e"/><path d="M50 96 a30 26 0 0 1 60 0z" fill="#2c4f7e"/>' + w + '</g>'; };
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="360" height="250" rx="16" fill="#0a1a2f" stroke="rgba(110,162,232,.3)"/><circle cx="40" cy="38" r="4" fill="#F58220"/><circle cx="54" cy="38" r="4" fill="#3a5a86"/><circle cx="68" cy="38" r="4" fill="#3a5a86"/>' +
      t(32, 54, '#13294a', true) + t(208, 54, '#10243f') + t(32, 158, '#10243f') + t(208, 158, '#13294a') +
      '<g transform="translate(150 248)"><rect width="100" height="34" rx="17" fill="#07162E" stroke="rgba(110,162,232,.35)"/><circle cx="26" cy="17" r="9" fill="#2c4f7e"/><circle cx="50" cy="17" r="9" fill="#F58220"/><circle cx="74" cy="17" r="9" fill="#e5484d"/></g></svg>';
  };

  G.globe = function (u, o) {
    var dark = o.dark !== false, ln = dark ? 'rgba(110,162,232,.28)' : 'rgba(11,18,32,.16)', W = 1200, H = o.h || 380, cx = 600, cy = H + 300, R = 620, r = rng(3), s = '';
    [.12, .34, .56, .78, .96].forEach(function (k) { s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f1(R * k) + '" ry="' + R + '" fill="none"/>'; });
    for (var lat = .1; lat < 1.2; lat += .16) { var y = cy - R * Math.sin(lat), w = R * Math.cos(lat); s += '<line x1="' + f1(cx - w) + '" y1="' + f1(y) + '" x2="' + f1(cx + w) + '" y2="' + f1(y) + '"/>'; }
    var pts = []; for (var i = 0; i < 12; i++) { var la = .35 + r() * .75, lo = (r() - .5) * 2.2; pts.push([cx + R * Math.cos(la) * Math.sin(lo), cy - R * Math.sin(la)]); }
    pts = pts.filter(function (p) { return p[1] > 14; });
    var a = '', p = '', n = '';
    for (var j = 0; j < pts.length - 1; j++) { var A = pts[j], B = pts[(j + 3) % pts.length], mx = (A[0] + B[0]) / 2, my = Math.min(A[1], B[1]) - 60 - r() * 50, d = 'M' + f1(A[0]) + ' ' + f1(A[1]) + ' Q' + f1(mx) + ' ' + f1(my) + ' ' + f1(B[0]) + ' ' + f1(B[1]); a += '<path d="' + d + '"/>'; p += '<path class="np" d="' + d + '" style="animation-delay:-' + f1(r() * 3) + 's;animation-duration:' + f1(2.5 + r() * 2) + 's"/>'; }
    pts.forEach(function (q, i) { n += '<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="' + (i % 4 ? 4 : 6) + '" fill="' + (i % 4 ? (dark ? '#8fc0ff' : '#0b1220') : '#F58220') + '"/>' + (i % 4 ? '' : '<circle class="pr" cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="6" fill="none" stroke="#F58220"/>'); });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><g stroke="' + ln + '" stroke-width="1">' + s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none"/></g><g fill="none" stroke="' + (dark ? 'rgba(143,185,240,.35)' : 'rgba(11,18,32,.25)') + '" stroke-width="1.2" stroke-dasharray="3 5">' + a + '</g><g fill="none" stroke="#F58220" stroke-width="2.4" stroke-linecap="round">' + p + '</g>' + n + '</svg>';
  };

  G.map = function (u, o) {
    var lbl = o.label || 'Madhapur, Hyderabad';
    var lw = Math.max(150, 34 + lbl.length * 7.2);
    return '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<filter id="' + u + 'ms" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#07162E" flood-opacity=".2"/></filter>' +
        '<linearGradient id="' + u + 'mw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8e1f7"/><stop offset="1" stop-color="#d8ecfb"/></linearGradient>' +
      '</defs>' +
      // Base terrain
      '<rect width="640" height="360" fill="#eef1f4"/>' +
      // Parks & green areas
      '<path d="M-10 38 L108 18 L128 84 L22 108 Z" fill="#d8ead3"/>' +
      '<path d="M466 226 L568 202 L608 286 L502 316 Z" fill="#d8ead3"/>' +
      '<path d="M236 286 L316 266 L334 328 L248 344 Z" fill="#dfeed9"/>' +
      '<g fill="#c2dec0" opacity=".8"><circle cx="44" cy="54" r="9"/><circle cx="62" cy="48" r="11"/><circle cx="80" cy="60" r="8"/><circle cx="52" cy="74" r="10"/><circle cx="522" cy="248" r="11"/><circle cx="544" cy="240" r="13"/><circle cx="560" cy="264" r="9"/><circle cx="528" cy="276" r="10"/></g>' +
      // Water body (Durgam Cheruvu style corner accent)
      '<path d="M530 -10 C510 38 522 76 558 102 C588 124 612 114 650 132 L650 -10 Z" fill="url(#' + u + 'mw)"/>' +
      '<path d="M530 -10 C510 38 522 76 558 102 C588 124 612 114 650 132" fill="none" stroke="#b3d4f0" stroke-width="2"/>' +
      // City blocks & building footprints
      '<g fill="#e2e7ed" stroke="#d7dee7" stroke-width=".8">' +
        '<polygon points="146,16 218,0 234,58 162,76"/>' +
        '<polygon points="242,4 322,-8 338,44 256,62"/>' +
        '<polygon points="354,8 424,-6 440,56 368,72"/>' +
        '<polygon points="452,18 504,8 518,74 468,86"/>' +
        '<polygon points="28,128 118,108 136,174 44,196"/>' +
        '<polygon points="154,102 232,84 248,144 170,162"/>' +
        '<polygon points="262,82 344,64 360,126 278,144"/>' +
        '<polygon points="376,94 452,78 468,140 390,158"/>' +
        '<polygon points="484,110 562,92 586,154 504,174"/>' +
        '<polygon points="48,216 140,196 158,262 66,284"/>' +
        '<polygon points="172,186 254,168 272,232 190,252"/>' +
        '<polygon points="286,170 364,152 384,216 304,234"/>' +
        '<polygon points="396,180 472,162 490,214 414,232"/>' +
        '<polygon points="10,308 116,284 134,352 24,370"/>' +
        '<polygon points="154,276 226,258 242,320 170,338"/>' +
        '<polygon points="348,256 448,234 466,308 366,332"/>' +
      '</g>' +
      // Detailed building roofs near center pin
      '<g fill="#d7dfe8" stroke="#c8d2de" stroke-width=".8">' +
        '<polygon points="288,176 318,169 324,192 294,199"/>' +
        '<polygon points="326,168 354,161 360,188 332,195"/>' +
        '<polygon points="296,204 336,195 342,218 302,227"/>' +
        '<polygon points="222,179 250,172 256,198 228,205"/>' +
        '<polygon points="194,186 218,180 226,216 202,222"/>' +
        '<polygon points="324,104 350,98 356,120 330,126"/>' +
        '<polygon points="278,108 314,100 320,128 284,136"/>' +
      '</g>' +
      // Minor streets
      '<g fill="none" stroke="#d5dce5" stroke-width="9" stroke-linecap="round">' +
        '<path d="M-10 112 L650 -28"/><path d="M-10 202 L650 56"/><path d="M-10 294 L650 148"/>' +
        '<path d="M128 -10 L198 370"/><path d="M242 -10 L318 370"/><path d="M446 -10 L516 370"/>' +
      '</g>' +
      '<g fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round">' +
        '<path d="M-10 112 L650 -28"/><path d="M-10 202 L650 56"/><path d="M-10 294 L650 148"/>' +
        '<path d="M128 -10 L198 370"/><path d="M242 -10 L318 370"/><path d="M446 -10 L516 370"/>' +
      '</g>' +
      // Major road (Madhapur / 100 Ft Road style)
      '<path d="M-20 258 C160 218 380 176 660 108" fill="none" stroke="#e4b756" stroke-width="17"/>' +
      '<path d="M-20 258 C160 218 380 176 660 108" fill="none" stroke="#ffe49c" stroke-width="13"/>' +
      '<path d="M342 -20 C358 124 392 224 414 380" fill="none" stroke="#d0d8e2" stroke-width="14"/>' +
      '<path d="M342 -20 C358 124 392 224 414 380" fill="none" stroke="#ffffff" stroke-width="10"/>' +
      // Subtle road labels
      '<g font-family="Inter,sans-serif" font-weight="600" font-size="9.5" fill="#6b7a90" letter-spacing=".02em">' +
        '<text transform="translate(96 226) rotate(-12)">100 FT ROAD</text>' +
        '<text transform="translate(365 72) rotate(78)">AYYAPPA SOCIETY</text>' +
        '<text transform="translate(54 68)">PARK</text>' +
      '</g>' +
      // Subtle dashed metro/transit line
      '<path d="M-10 342 L650 198" fill="none" stroke="#7da3d9" stroke-width="2" stroke-dasharray="6 6" opacity=".65"/>' +
      // Location pin with soft ground shadow + pulse
      '<ellipse cx="300" cy="186" rx="14" ry="5" fill="#07162E" opacity=".18"/>' +
      '<circle class="pr" cx="300" cy="184" r="14" fill="none" stroke="#F58220" stroke-width="2"/>' +
      '<g filter="url(#' + u + 'ms)">' +
        '<path d="M300 184 c-15-17-22-25-22-36 a22 22 0 0 1 44 0 c0 11-7 19-22 36z" fill="#F58220"/>' +
        '<circle cx="300" cy="148" r="8" fill="#ffffff"/>' +
        '<circle cx="300" cy="148" r="3" fill="#07162E" opacity=".2"/>' +
      '</g>' +
      // Floating place label card
      '<g filter="url(#' + u + 'ms)">' +
        '<rect x="330" y="130" width="' + f1(lw) + '" height="34" rx="10" fill="#0b1f3a"/>' +
        '<circle cx="346" cy="147" r="4" fill="#F58220"/>' +
        '<text x="357" y="151" font-family="Inter,sans-serif" font-weight="600" font-size="12.5" fill="#ffffff">' + escT(lbl) + '</text>' +
      '</g>' +
    '</svg>';
  };

  /* ---------- Template 8 isometric hero scene ---------- */
  var ISO = function (U, V, Z) { Z = Z || 0; return [500 + U * .866 - V * .866, 542 - U * .5 - V * .5 - Z]; };
  G.iso = function (u) {
    var P = function (a) { return a.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' '); };
    var dn = function (p, h) { return [p[0], p[1] + h]; }, up = function (p, h) { return [p[0], p[1] - h]; };
    var N = ['#2a4f80', '#16304f', '#0d2038', '#0b1f3a'], O = ['#ffb27a', '#F58220', '#c9640f', '#a85410'], W = ['#ffffff', '#e6ecf4', '#cfd9e6', '#9fb3cc'];
    var box = function (u0, v0, w, d, h, z, c, front) {
      var F = ISO(u0, v0, z), R = ISO(u0 + w, v0, z), L = ISO(u0, v0 + d, z), B = ISO(u0 + w, v0 + d, z);
      return '<polygon points="' + P([L, F, up(F, h), up(L, h)]) + '" fill="' + c[1] + '" stroke="' + c[3] + '" stroke-width=".8"/><polygon points="' + P([F, R, up(R, h), up(F, h)]) + '" fill="' + (front || c[2]) + '" stroke="' + c[3] + '" stroke-width=".8"/><polygon points="' + P([up(F, h), up(R, h), up(B, h), up(L, h)]) + '" fill="' + c[0] + '" stroke="' + c[3] + '" stroke-width=".8"/>';
    };
    var face = function (u0, v0, w, h, z) { var F = ISO(u0, v0, z), R = ISO(u0 + w, v0, z), T = up(F, h); return 'matrix(' + f1((R[0] - F[0]) / 100) + ' ' + f1((R[1] - F[1]) / 100) + ' 0 ' + f1(h / 100) + ' ' + f1(T[0]) + ' ' + f1(T[1]) + ')'; };
    var s = '<svg viewBox="0 0 1000 620" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="' + u + 'g"><stop offset="0" stop-color="#F58220" stop-opacity=".25"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs>';
    var c0 = ISO(0, 0), c1 = ISO(520, 0), c2 = ISO(520, 520), c3 = ISO(0, 520);
    s += '<ellipse cx="500" cy="330" rx="500" ry="270" fill="url(#' + u + 'g)"/>';
    s += '<polygon points="' + P([c3, c0, dn(c0, 18), dn(c3, 18)]) + '" fill="#d3deeb"/><polygon points="' + P([c0, c1, dn(c1, 18), dn(c0, 18)]) + '" fill="#bccbdf"/><polygon points="' + P([c0, c1, c2, c3]) + '" fill="#f9fbfe" stroke="#9fb3cc"/>';
    var g = ''; for (var k = 52; k < 520; k += 52) { var a = ISO(k, 0), b = ISO(k, 520), c = ISO(0, k), d = ISO(520, k); g += '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '"/><line x1="' + f1(c[0]) + '" y1="' + f1(c[1]) + '" x2="' + f1(d[0]) + '" y2="' + f1(d[1]) + '"/>'; }
    s += '<g stroke="#dfe7f1" stroke-width="1">' + g + '</g>';
    var path = function (pts) { return 'M' + pts.map(function (q) { var p = ISO(q[0], q[1]); return f1(p[0]) + ' ' + f1(p[1]); }).join(' L'); };
    s += '<g fill="none" stroke="#F58220" stroke-width="2.6" stroke-linecap="round">' + [[[110, 110], [260, 110], [260, 260]], [[260, 260], [400, 260], [400, 400]], [[260, 260], [140, 260], [140, 380]], [[260, 260], [260, 140], [380, 140]]].map(function (p, i) { return '<path class="fl" d="' + path(p) + '" style="animation-delay:-' + (i * .4) + 's"/>'; }).join('') + '</g>';
    // cybersecurity (back)
    s += box(360, 360, 80, 80, 16, 0, W); var sc = ISO(400, 400, 16);
    s += '<ellipse class="pr" cx="' + f1(sc[0]) + '" cy="' + f1(sc[1]) + '" rx="46" ry="26" fill="none" stroke="#F58220"/><g transform="translate(' + f1(sc[0] - 30) + ' ' + f1(sc[1] - 84) + ')"><path d="M30 0 L60 11 V34 C60 56 45 67 30 76 C15 67 0 56 0 34 V11Z" fill="#c9640f" transform="translate(4 4)"/><path d="M30 0 L60 11 V34 C60 56 45 67 30 76 C15 67 0 56 0 34 V11Z" fill="#F58220"/><path d="M30 0 L0 11 V34 C0 56 15 67 30 76Z" fill="#fff" opacity=".18"/><rect x="20" y="32" width="20" height="16" rx="3" fill="#fff"/><path d="M24 32v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#fff" stroke-width="3"/></g>';
    // infrastructure racks
    s += box(378, 112, 38, 48, 112, 0, N); s += box(336, 112, 38, 48, 124, 0, N);
    [[378, 112], [336, 124]].forEach(function (q) { var u0 = q[0], h = q[1]; for (var k = 0; k < 7; k++) { var p = ISO(u0 + 8, 112, 12 + k * (h - 20) / 7); s += '<circle class="led" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="2.2" fill="' + (k % 3 ? '#3ddc97' : '#F58220') + '" style="animation-delay:-' + f1((k * .37 + u0 / 100) % 3) + 's"/>'; var qq = ISO(u0 + 30, 112, 12 + k * (h - 20) / 7); s += '<line x1="' + f1(p[0] + 5) + '" y1="' + f1(p[1] - 3) + '" x2="' + f1(qq[0]) + '" y2="' + f1(qq[1]) + '" stroke="#2a4f80" stroke-width="2"/>'; } });
    // collaboration desk + screens
    s += box(215, 225, 90, 70, 12, 0, O); s += box(232, 282, 26, 4, 40, 12, W, '#16304f'); s += box(266, 282, 26, 4, 40, 12, W, '#16304f');
    s += '<g transform="' + face(232, 282, 26, 40, 12) + '"><circle cx="50" cy="40" r="16" fill="#2c4f7e"/><rect x="25" y="62" width="50" height="30" rx="14" fill="#2c4f7e"/></g><g transform="' + face(266, 282, 26, 40, 12) + '"><circle cx="50" cy="40" r="16" fill="#F58220"/><rect x="25" y="62" width="50" height="30" rx="14" fill="#F58220"/></g>';
    // networking switch + nodes
    s += box(60, 330, 26, 26, 16, 0, W); s += box(190, 320, 26, 26, 16, 0, W); s += box(105, 350, 72, 56, 22, 0, N);
    for (var m = 0; m < 6; m++) { var pp = ISO(112 + m * 11, 350, 11); s += '<rect x="' + f1(pp[0] - 3) + '" y="' + f1(pp[1] - 3) + '" width="6" height="5" fill="#0b1f3a" stroke="#6ea2e8" stroke-width=".6"/><circle class="led" cx="' + f1(pp[0]) + '" cy="' + f1(pp[1] - 7) + '" r="1.6" fill="#3ddc97" style="animation-delay:-' + (m * .3) + 's"/>'; }
    [[120, 400], [165, 400]].forEach(function (q) { var p = ISO(q[0], q[1], 22); s += '<line x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(p[0]) + '" y2="' + f1(p[1] - 30) + '" stroke="#0b1f3a" stroke-width="2.4"/><circle cx="' + f1(p[0]) + '" cy="' + f1(p[1] - 32) + '" r="4" fill="#F58220"/>'; });
    // visibility monitor
    s += box(102, 112, 20, 16, 26, 0, W); s += box(72, 118, 80, 6, 62, 26, W, '#0d2038');
    s += '<g transform="' + face(72, 118, 80, 62, 26) + '"><g fill="none" stroke="#6ea2e8" stroke-width="1.4" opacity=".6"><circle cx="30" cy="50" r="22"/><circle cx="30" cy="50" r="12"/></g><path d="M30 50 L30 28" stroke="#F58220" stroke-width="2"/><polyline points="58,70 66,52 74,60 82,34 92,44" fill="none" stroke="#F58220" stroke-width="2.4"/><circle class="blip" cx="40" cy="40" r="3" fill="#F58220"/></g>';
    return s + '</svg>';
  };

  /* ---------- Floors 2 & 3: exact same platform, projection, grid, lines & palette as Floor 1 ---------- */
  function isoShell(u, bodyFn) {
    var P = function (a) { return a.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' '); };
    var dn = function (p, h) { return [p[0], p[1] + h]; }, up = function (p, h) { return [p[0], p[1] - h]; };
    var N = ['#2A4F80', '#16304F', '#0D2038', '#0B1F3A'], O = ['#FDB07A', '#F58220', '#C9620F', '#A85410'], W = ['#FFFFFF', '#E6EDF6', '#CFDAE7', '#9DB6D3'];
    var box = function (u0, v0, w, d, h, z, c, front, op) {
      var F = ISO(u0, v0, z), R = ISO(u0 + w, v0, z), L = ISO(u0, v0 + d, z), B = ISO(u0 + w, v0 + d, z);
      var oAttr = op != null ? ' fill-opacity="' + op + '"' : '';
      return '<polygon points="' + P([L, F, up(F, h), up(L, h)]) + '" fill="' + c[1] + '"' + oAttr + ' stroke="' + c[3] + '" stroke-width=".8"/>' +
        '<polygon points="' + P([F, R, up(R, h), up(F, h)]) + '" fill="' + (front || c[2]) + '"' + oAttr + ' stroke="' + c[3] + '" stroke-width=".8"/>' +
        '<polygon points="' + P([up(F, h), up(R, h), up(B, h), up(L, h)]) + '" fill="' + c[0] + '"' + oAttr + ' stroke="' + c[3] + '" stroke-width=".8"/>';
    };
    var face = function (u0, v0, w, h, z) { var F = ISO(u0, v0, z), R = ISO(u0 + w, v0, z), T = up(F, h); return 'matrix(' + f1((R[0] - F[0]) / 100) + ' ' + f1((R[1] - F[1]) / 100) + ' 0 ' + f1(h / 100) + ' ' + f1(T[0]) + ' ' + f1(T[1]) + ')'; };
    var topFace = function (u0, v0, w, d, z) { var F = ISO(u0, v0, z), R = ISO(u0 + w, v0, z), L = ISO(u0, v0 + d, z); return 'matrix(' + f1((R[0] - F[0]) / 100) + ' ' + f1((R[1] - F[1]) / 100) + ' ' + f1((L[0] - F[0]) / 100) + ' ' + f1((L[1] - F[1]) / 100) + ' ' + f1(F[0]) + ' ' + f1(F[1]) + ')'; };
    var s = '<svg viewBox="0 0 1000 620" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="' + u + 'g"><stop offset="0" stop-color="#F58220" stop-opacity=".25"/><stop offset="1" stop-color="#F58220" stop-opacity="0"/></radialGradient></defs>';
    var c0 = ISO(0, 0), c1 = ISO(520, 0), c2 = ISO(520, 520), c3 = ISO(0, 520);
    s += '<ellipse cx="500" cy="330" rx="500" ry="270" fill="url(#' + u + 'g)"/>';
    s += '<polygon class="flr-hit" points="' + P([c3, c0, dn(c0, 18), dn(c3, 18)]) + '" fill="#d3deeb"/><polygon class="flr-hit" points="' + P([c0, c1, dn(c1, 18), dn(c0, 18)]) + '" fill="#bccbdf"/><polygon class="flr-hit" points="' + P([c0, c1, c2, c3]) + '" fill="#f9fbfe" stroke="#9fb3cc"/>';
    var g = ''; for (var k = 52; k < 520; k += 52) { var a = ISO(k, 0), b = ISO(k, 520), c = ISO(0, k), d = ISO(520, k); g += '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '"/><line x1="' + f1(c[0]) + '" y1="' + f1(c[1]) + '" x2="' + f1(d[0]) + '" y2="' + f1(d[1]) + '"/>'; }
    s += '<g stroke="#dfe7f1" stroke-width="1">' + g + '</g>';
    var path = function (pts) { return 'M' + pts.map(function (q) { var p = ISO(q[0], q[1]); return f1(p[0]) + ' ' + f1(p[1]); }).join(' L'); };
    s += '<g fill="none" stroke="#F58220" stroke-width="2.6" stroke-linecap="round">' + [[[110, 110], [260, 110], [260, 260]], [[260, 260], [400, 260], [400, 400]], [[260, 260], [140, 260], [140, 380]], [[260, 260], [260, 140], [380, 140]]].map(function (p, i) { return '<path class="fl" d="' + path(p) + '" style="animation-delay:-' + (i * .4) + 's"/>'; }).join('') + '</g>';
    // small white accent cubes matching Floor 1 rhythm
    s += box(58, 332, 22, 22, 13, 0, W) + box(194, 322, 20, 20, 12, 0, W) + box(412, 198, 18, 18, 11, 0, W) + box(192, 130, 18, 18, 11, 0, W);
    s += bodyFn({ P: P, dn: dn, up: up, N: N, O: O, W: W, box: box, face: face, topFace: topFace });
    return s + '</svg>';
  }

  // Floor 2: Cloud & Data (draw order: back, right, left, centre, front)
  G.iso2 = function () {
    return isoShell('f2-', function (H) {
      var s = '', B = ['#A9C6EE', '#5F8FD6', '#3A6AB3', '#2A4F80'];
      // BACK: Security Audits — white platform + magnifying glass over shield inside thin orange ring
      s += H.box(360, 360, 80, 80, 14, 0, H.W);
      var vc = ISO(400, 400, 14);
      s += '<ellipse class="pr" cx="' + f1(vc[0]) + '" cy="' + f1(vc[1]) + '" rx="46" ry="26" fill="none" stroke="#F58220"/>';
      s += '<g transform="translate(' + f1(vc[0] - 26) + ' ' + f1(vc[1] - 72) + ')">' +
        '<path d="M26 0 L52 10 V29 C52 48 39 58 26 65 C13 58 0 48 0 29 V10 Z" fill="#16304F" stroke="#0D2038" stroke-width="1.5"/>' +
        '<circle cx="23" cy="28" r="11" fill="#0D2038" stroke="#F58220" stroke-width="3"/>' +
        '<line x1="31" y1="36" x2="40" y2="45" stroke="#F58220" stroke-width="3.6" stroke-linecap="round"/></g>';

      // RIGHT: Compliance & Risk — navy checklist board with green check marks & orange seal
      s += H.box(322, 106, 70, 58, 12, 0, H.W);
      s += H.box(330, 134, 56, 6, 74, 12, H.W, '#16304F');
      s += '<g transform="' + H.face(330, 134, 56, 74, 12) + '">' +
        '<rect x="6" y="6" width="88" height="88" rx="6" fill="#0D2038"/>' +
        '<rect x="30" y="10" width="40" height="8" rx="3" fill="#F58220"/>' +
        '<polyline points="16,35 22,42 32,29" fill="none" stroke="#4FD1A0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="32" width="42" height="7" rx="3" fill="#A9C6EE"/>' +
        '<polyline points="16,56 22,63 32,50" fill="none" stroke="#4FD1A0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="53" width="36" height="7" rx="3" fill="#A9C6EE"/>' +
        '<polyline points="16,77 22,84 32,71" fill="none" stroke="#4FD1A0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="74" width="44" height="7" rx="3" fill="#5F8FD6"/></g>';

      // LEFT: Microsoft 365 — open white laptop with keyboard + 6 plain rounded app tiles (2 rows) on navy screen
      s += H.box(106, 352, 74, 52, 8, 0, H.W);
      s += '<g transform="' + H.topFace(116, 360, 52, 34, 8) + '" fill="#CFDAE7">' +
        '<rect x="4" y="8" width="16" height="16" rx="2"/><rect x="26" y="8" width="16" height="16" rx="2"/><rect x="48" y="8" width="16" height="16" rx="2"/><rect x="70" y="8" width="22" height="16" rx="2"/>' +
        '<rect x="4" y="34" width="20" height="16" rx="2"/><rect x="30" y="34" width="16" height="16" rx="2"/><rect x="52" y="34" width="16" height="16" rx="2"/><rect x="74" y="34" width="18" height="16" rx="2"/>' +
        '<rect x="20" y="64" width="60" height="20" rx="3" fill="#9DB6D3"/></g>';
      s += H.box(106, 400, 74, 5, 52, 8, H.W, '#0D2038');
      s += '<g transform="' + H.face(106, 400, 74, 52, 8) + '">' +
        '<rect x="11" y="16" width="21" height="28" rx="4" fill="#F58220"/>' +
        '<rect x="39" y="16" width="21" height="28" rx="4" fill="#5F8FD6"/>' +
        '<rect x="67" y="16" width="21" height="28" rx="4" fill="#FFFFFF"/>' +
        '<rect x="11" y="54" width="21" height="28" rx="4" fill="#A9C6EE"/>' +
        '<rect x="39" y="54" width="21" height="28" rx="4" fill="#FDB07A"/>' +
        '<rect x="67" y="54" width="21" height="28" rx="4" fill="#5F8FD6"/></g>';

      // CENTRE: Managed Services — orange platform + floating navy pulse monitor
      s += H.box(215, 225, 90, 70, 12, 0, H.O);
      s += H.box(228, 260, 66, 6, 54, 12, H.W, '#0D2038');
      s += '<g transform="' + H.face(228, 260, 66, 54, 12) + '">' +
        '<rect x="6" y="6" width="88" height="88" rx="6" fill="#0D2038"/>' +
        '<polyline points="12,56 28,56 38,28 50,74 62,42 72,56 88,56" fill="none" stroke="#F58220" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle class="led" cx="20" cy="22" r="5" fill="#4FD1A0"/><rect x="32" y="18" width="44" height="8" rx="4" fill="#2A4F80"/></g>';

      // FRONT: VAPT — white-framed navy target/radar screen
      s += H.box(102, 112, 20, 16, 20, 0, H.W);
      s += H.box(72, 118, 80, 6, 56, 20, H.W, '#0D2038');
      s += '<g transform="' + H.face(72, 118, 80, 56, 20) + '">' +
        '<circle cx="50" cy="50" r="34" fill="none" stroke="#5F8FD6" stroke-width="4" opacity=".6"/>' +
        '<circle cx="50" cy="50" r="20" fill="none" stroke="#F58220" stroke-width="4"/>' +
        '<circle cx="50" cy="50" r="7" fill="#F58220"/>' +
        '<line x1="50" y1="8" x2="50" y2="92" stroke="#A9C6EE" stroke-width="2" opacity=".5"/>' +
        '<line x1="8" y1="50" x2="92" y2="50" stroke="#A9C6EE" stroke-width="2" opacity=".5"/></g>';
      return s;
    });
  };

  // Floor 4: Business Apps (draw order: back, right, left, centre, front)
  G.iso3 = function () {
    return isoShell('f3-', function (H) {
      var s = '';
      var gear = function (cx, cy, ro, ri, fill, stroke) {
        var d = '', teeth = 8;
        for (var i = 0; i < teeth; i++) {
          var a1 = i * Math.PI * 2 / teeth - 0.16, a2 = a1 + 0.32, a3 = a2 + 0.14, a4 = (i + 1) * Math.PI * 2 / teeth - 0.16;
          d += (i ? 'L' : 'M') + f1(cx + Math.cos(a1) * ro) + ' ' + f1(cy + Math.sin(a1) * ro) +
            'L' + f1(cx + Math.cos(a2) * ro) + ' ' + f1(cy + Math.sin(a2) * ro) +
            'L' + f1(cx + Math.cos(a3) * ri) + ' ' + f1(cy + Math.sin(a3) * ri) +
            'L' + f1(cx + Math.cos(a4) * ri) + ' ' + f1(cy + Math.sin(a4) * ri);
        }
        return '<path d="' + d + 'Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/><circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(ri * 0.42) + '" fill="#FFFFFF" stroke="' + stroke + '" stroke-width="1"/>';
      };

      // BACK: Analytics & Automation — white platform, 3 bars (tall orange, medium navy, short navy), gears standing BESIDE bars on platform
      s += H.box(360, 360, 80, 80, 14, 0, H.W);
      var ac = ISO(400, 400, 14);
      s += '<ellipse class="pr" cx="' + f1(ac[0]) + '" cy="' + f1(ac[1]) + '" rx="46" ry="26" fill="none" stroke="#F58220"/>';
      s += H.box(378, 378, 14, 14, 24, 14, H.N);
      s += H.box(396, 378, 14, 14, 42, 14, H.N);
      s += H.box(414, 378, 14, 14, 58, 14, H.O);
      var gp = ISO(372, 418, 14);
      s += gear(gp[0], gp[1] - 13, 13, 9.5, '#F58220', '#C9620F');
      s += gear(gp[0] + 15, gp[1] - 24, 9, 6.4, '#16304F', '#0D2038');

      // RIGHT: HR & Payroll — white platform + large upright navy ID card (2 people: orange, light blue + 2 text lines)
      s += H.box(322, 106, 70, 58, 12, 0, H.W);
      s += H.box(330, 134, 56, 6, 74, 12, H.W, '#16304F');
      s += '<g transform="' + H.face(330, 134, 56, 74, 12) + '">' +
        '<rect x="6" y="6" width="88" height="88" rx="6" fill="#0D2038"/>' +
        '<rect x="36" y="12" width="28" height="6" rx="3" fill="#2A4F80"/>' +
        '<circle cx="34" cy="36" r="11" fill="#F58220"/><path d="M16 62 A18 14 0 0 1 52 62 Z" fill="#F58220"/>' +
        '<circle cx="66" cy="36" r="11" fill="#A9C6EE"/><path d="M48 62 A18 14 0 0 1 84 62 Z" fill="#A9C6EE"/>' +
        '<rect x="18" y="72" width="64" height="5" rx="2.5" fill="#A9C6EE"/><rect x="18" y="83" width="44" height="5" rx="2.5" fill="#5F8FD6"/></g>';

      // LEFT: Finance — upright white invoice (orange heading, grey-blue lines) + 3 stacks of orange coins of different heights
      s += H.box(106, 356, 56, 6, 74, 0, H.W, '#FFFFFF');
      s += '<g transform="' + H.face(106, 356, 56, 74, 0) + '">' +
        '<rect x="10" y="12" width="80" height="16" rx="3" fill="#F58220"/>' +
        '<rect x="10" y="40" width="62" height="7" rx="3" fill="#9DB6D3"/>' +
        '<rect x="10" y="54" width="76" height="7" rx="3" fill="#CFDAE7"/>' +
        '<rect x="10" y="68" width="54" height="7" rx="3" fill="#9DB6D3"/>' +
        '<rect x="10" y="82" width="68" height="7" rx="3" fill="#CFDAE7"/></g>';
      // 3 coin stacks (heights: 2, 4, 6 coins)
      [[170, 366, 2], [186, 378, 4], [198, 362, 6]].forEach(function (st) {
        var cp = ISO(st[0], st[1], 0);
        for (var j = 0; j < st[2]; j++) {
          var cy = cp[1] - j * 6;
          s += '<path d="M' + f1(cp[0] - 11) + ' ' + f1(cy) + ' V' + f1(cy + 5) + ' A11 5.5 0 0 0 ' + f1(cp[0] + 11) + ' ' + f1(cy + 5) + ' V' + f1(cy) + ' Z" fill="#C9620F" stroke="#A85410" stroke-width=".6"/>';
          s += '<ellipse cx="' + f1(cp[0]) + '" cy="' + f1(cy) + '" rx="11" ry="5.5" fill="#FDB07A" stroke="#F58220" stroke-width=".8"/>';
        }
      });

      // CENTRE: CRM & Sales — orange platform + white-framed navy screen showing 4-level sales funnel
      s += H.box(215, 225, 90, 70, 12, 0, H.O);
      s += H.box(228, 260, 66, 6, 56, 12, H.W, '#0D2038');
      s += '<g transform="' + H.face(228, 260, 66, 56, 12) + '">' +
        '<polygon points="10,12 90,12 80,29 20,29" fill="#F58220"/>' +
        '<polygon points="22,33 78,33 70,50 30,50" fill="#FDB07A"/>' +
        '<polygon points="32,54 68,54 62,71 38,71" fill="#5F8FD6"/>' +
        '<polygon points="40,75 60,75 56,90 44,90" fill="#A9C6EE"/></g>';

      // FRONT: Customer Support — white platform + navy headset (orange cushions & mic) + navy chat bubble (3 white dots)
      s += H.box(74, 86, 78, 68, 12, 0, H.W);
      var hs = ISO(100, 120, 12);
      s += '<g transform="translate(' + f1(hs[0]) + ' ' + f1(hs[1] - 26) + ')">' +
        '<path d="M-22 6 A22 22 0 0 1 22 6" fill="none" stroke="#16304F" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="-28" y="2" width="10" height="20" rx="5" fill="#F58220" stroke="#C9620F" stroke-width="1"/>' +
        '<rect x="18" y="2" width="10" height="20" rx="5" fill="#F58220" stroke="#C9620F" stroke-width="1"/>' +
        '<path d="M22 20 C22 31 9 31 2 28" fill="none" stroke="#16304F" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="1" cy="28" r="3.8" fill="#F58220"/></g>';
      var cb = ISO(130, 108, 12);
      s += '<g transform="translate(' + f1(cb[0] + 6) + ' ' + f1(cb[1] - 42) + ')">' +
        '<rect x="0" y="0" width="42" height="26" rx="9" fill="#16304F" stroke="#0D2038" stroke-width="1"/>' +
        '<polygon points="10,25 19,25 8,34" fill="#16304F"/>' +
        '<circle cx="12" cy="13" r="2.8" fill="#FFFFFF"/><circle cx="21" cy="13" r="2.8" fill="#FFFFFF"/><circle cx="30" cy="13" r="2.8" fill="#FFFFFF"/></g>';
      return s;
    });
  };

  // Floor 3: AI (draw order: back, right, left, centre, front)
  G.iso4 = function () {
    return isoShell('f4-', function (H) {
      var s = '';
      // dashed orange connector for AI Labs -> AI Agents -> AI Infrastructure
      var path = function (pts) { return 'M' + pts.map(function (q) { var p = ISO(q[0], q[1]); return f1(p[0]) + ' ' + f1(p[1]); }).join(' L'); };
      var labPath = path([[460, 60], [360, 60], [360, 140]]);
      s += '<path class="fl" fill="none" stroke="#F58220" stroke-width="2.6" stroke-linecap="round" d="' + labPath + '" style="animation-delay:-.8s"/>';

      // travelling orange pulses along the dashed lines toward the centre AI Infrastructure
      var tracks = [
        [[110, 110], [260, 110], [260, 260]],
        [[400, 400], [400, 260], [260, 260]],
        [[140, 380], [140, 260], [260, 260]],
        [[460, 60], [360, 60], [360, 140], [260, 140], [260, 260]]
      ];
      s += '<g fill="none" stroke="#F58220" stroke-width="3.2" stroke-linecap="round">' +
        tracks.map(function (pts, i) { return '<path class="ai-pulse" d="' + path(pts) + '" style="animation-delay:-' + f1(i * 0.65) + 's"/>'; }).join('') +
        '</g>';

      // BACK: AI Security — navy shield with orange scanning eye inside thin orange ring
      s += H.box(360, 360, 80, 80, 14, 0, H.W);
      var sc = ISO(400, 400, 14);
      s += '<ellipse class="pr" cx="' + f1(sc[0]) + '" cy="' + f1(sc[1]) + '" rx="46" ry="26" fill="none" stroke="#F58220"/>';
      s += '<g transform="translate(' + f1(sc[0] - 28) + ' ' + f1(sc[1] - 74) + ')">' +
        '<path d="M28 0 L56 10 V31 C56 51 42 62 28 70 C14 62 0 51 0 31 V10 Z" fill="#0D2038" transform="translate(3 4)"/>' +
        '<path d="M28 0 L56 10 V31 C56 51 42 62 28 70 C14 62 0 51 0 31 V10 Z" fill="#16304F" stroke="#F58220" stroke-width="2.2"/>' +
        '<path d="M28 0 L0 10 V31 C0 51 14 62 28 70 Z" fill="#FFFFFF" opacity=".1"/>' +
        '<path d="M11 33 Q28 19 45 33 Q28 47 11 33 Z" fill="#0D2038" stroke="#F58220" stroke-width="2"/>' +
        '<circle cx="28" cy="33" r="6" fill="#F58220"/><circle cx="28" cy="33" r="2.4" fill="#FFFFFF"/></g>';

      // RIGHT: AI Agents — white platform + navy AI chip with glowing orange core + small chat bubble
      s += H.box(326, 108, 68, 60, 10, 0, H.W);
      s += H.box(336, 118, 48, 40, 16, 10, H.N);
      for (var pn = 0; pn < 3; pn++) {
        var pu = 344 + pn * 14, pv = 126 + pn * 12;
        var a1 = ISO(pu, 118, 14), a2 = ISO(pu, 110, 14);
        var b1 = ISO(336, pv, 14), b2 = ISO(328, pv, 14);
        s += '<line x1="' + f1(a1[0]) + '" y1="' + f1(a1[1]) + '" x2="' + f1(a2[0]) + '" y2="' + f1(a2[1]) + '" stroke="#FDB07A" stroke-width="2.2"/>';
        s += '<line x1="' + f1(b1[0]) + '" y1="' + f1(b1[1]) + '" x2="' + f1(b2[0]) + '" y2="' + f1(b2[1]) + '" stroke="#FDB07A" stroke-width="2.2"/>';
      }
      var acore = ISO(360, 138, 26);
      s += '<ellipse cx="' + f1(acore[0]) + '" cy="' + f1(acore[1]) + '" rx="22" ry="12" fill="#F58220" opacity=".32"/>';
      s += H.box(350, 128, 20, 20, 10, 26, H.O);
      // static chat bubble positioned cleanly above the AI Agents chip
      s += '<g transform="translate(' + f1(acore[0] + 18) + ' ' + f1(acore[1] - 54) + ')">' +
        '<rect x="0" y="0" width="38" height="26" rx="9" fill="#0D2038" stroke="#F58220" stroke-width="2"/>' +
        '<polygon points="8,25 16,25 5,34" fill="#0D2038" stroke="#F58220" stroke-width="1.6"/>' +
        '<circle cx="11" cy="13" r="2.6" fill="#F58220"/><circle cx="19" cy="13" r="2.6" fill="#FFFFFF"/><circle cx="27" cy="13" r="2.6" fill="#F58220"/></g>';

      // FAR RIGHT: AI Labs — white platform + navy flask with orange liquid
      s += H.box(430, 32, 60, 56, 12, 0, H.W);
      var lab = ISO(460, 60, 12);
      s += '<g transform="translate(' + f1(lab[0]) + ' ' + f1(lab[1] - 50) + ')">' +
        '<path d="M-7 2 V20 L-24 46 Q-28 54 -18 54 H18 Q28 54 24 46 L7 20 V2 Z" fill="#0D2038" transform="translate(3 3)"/>' +
        '<path d="M-7 2 V20 L-24 46 Q-28 54 -18 54 H18 Q28 54 24 46 L7 20 V2 Z" fill="#16304F" stroke="#5F8FD6" stroke-width="2"/>' +
        '<path d="M-14.5 34 H14.5 L22 46 Q24 51.5 18 51.5 H-18 Q-24 51.5 -22 46 Z" fill="#F58220"/>' +
        '<rect x="-11" y="-2" width="22" height="6" rx="3" fill="#FFFFFF" stroke="#5F8FD6" stroke-width="1.6"/>' +
        '<circle cx="-6" cy="43" r="3" fill="#FFFFFF"/><circle cx="7" cy="40" r="2.2" fill="#FFFFFF"/><circle cx="1" cy="26" r="2.4" fill="#FDB07A"/></g>';

      // LEFT: AI Automations — upright white document with highlighted orange lines & scanning beam
      s += H.box(106, 356, 58, 6, 72, 0, H.W, '#FFFFFF');
      s += '<g transform="' + H.face(106, 356, 58, 72, 0) + '">' +
        '<rect x="12" y="12" width="52" height="9" rx="3" fill="#16304F"/>' +
        '<rect x="12" y="29" width="76" height="7" rx="3" fill="#F58220"/>' +
        '<rect x="12" y="43" width="66" height="7" rx="3" fill="#CFDAE7"/>' +
        '<rect x="12" y="57" width="74" height="7" rx="3" fill="#FDB07A"/>' +
        '<rect x="12" y="71" width="56" height="7" rx="3" fill="#CFDAE7"/>' +
        '<rect class="doc-scan" x="4" y="20" width="92" height="6" rx="3" fill="#F58220" opacity=".55"/></g>';

      // CENTRE: AI Infrastructure — orange platform + tall navy server rack with orange light strips & green LEDs (MAIN OBJECT)
      s += H.box(212, 222, 96, 76, 12, 0, H.O);
      s += H.box(236, 236, 48, 50, 82, 12, H.N);
      for (var k = 0; k < 4; k++) {
        var z0 = 24 + k * 17;
        var p1 = ISO(242, 236, z0), p2 = ISO(278, 236, z0);
        s += '<line x1="' + f1(p1[0]) + '" y1="' + f1(p1[1]) + '" x2="' + f1(p2[0]) + '" y2="' + f1(p2[1]) + '" stroke="#F58220" stroke-width="2.8" stroke-linecap="round" class="led" style="animation-delay:-' + f1(k * .35) + 's"/>';
        var gl = ISO(242, 236, z0 + 7);
        s += '<circle class="led" cx="' + f1(gl[0]) + '" cy="' + f1(gl[1]) + '" r="2.4" fill="#4FD1A0" style="animation-delay:-' + f1(k * .4 + .2) + 's"/>';
        var gl2 = ISO(251, 236, z0 + 7);
        s += '<circle class="led" cx="' + f1(gl2[0]) + '" cy="' + f1(gl2[1]) + '" r="2.4" fill="#4FD1A0" style="animation-delay:-' + f1(k * .4 + .5) + 's"/>';
      }

      // FRONT: AI Cloud — white platform + static navy cloud with orange nodes
      s += H.box(74, 86, 78, 68, 12, 0, H.W);
      var acl = ISO(113, 120, 12);
      s += '<ellipse cx="' + f1(acl[0]) + '" cy="' + f1(acl[1] + 2) + '" rx="30" ry="12" fill="#0b1f3a" opacity=".16"/>';
      s += '<g transform="translate(' + f1(acl[0]) + ' ' + f1(acl[1] - 28) + ')">' +
        '<path d="M-34 14 C-50 14 -52 -10 -36 -14 C-34 -32 -10 -36 0 -24 C10 -42 36 -38 38 -14 C54 -12 52 14 34 14 Z" fill="#0D2038" transform="translate(3 4)"/>' +
        '<path d="M-34 14 C-50 14 -52 -10 -36 -14 C-34 -32 -10 -36 0 -24 C10 -42 36 -38 38 -14 C54 -12 52 14 34 14 Z" fill="#16304F" stroke="#5F8FD6" stroke-width="2"/>' +
        '<line x1="-14" y1="-4" x2="0" y2="-14" stroke="#A9C6EE" stroke-width="2"/><line x1="0" y1="-14" x2="16" y2="-2" stroke="#A9C6EE" stroke-width="2"/>' +
        '<circle cx="-14" cy="-4" r="4" fill="#F58220"/><circle cx="0" cy="-14" r="4.5" fill="#FFFFFF"/><circle cx="16" cy="-2" r="4" fill="#F58220"/></g>';
      return s;
    });
  };

  function render(el) {
    var o = {}; try { o = JSON.parse(el.getAttribute('data-o') || '{}'); } catch (e) { /* ignore */ }
    var k = el.getAttribute('data-art');
    el.innerHTML = (G[k] || G.topo)(uid(), o);
    if (RM) el.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  }
  window.TraceArt = { render: render, G: G };
  document.querySelectorAll('[data-art]').forEach(render);
})();
