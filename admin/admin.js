/* Admin panel – single page app (vanilla JS). Forms and lists are generated from /api/admin/schema. */
(function () {
  'use strict';
  var S = null, ME = null, DIRTY = false, NEWCOUNT = 0;
  var view = document.getElementById('view');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (d) { if (!d) return ''; var x = new Date(d); return isNaN(x) ? '' : x.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };

  /* ---------- api ---------- */
  function api(method, url, body) {
    var o = { method: method, headers: { 'X-Requested-With': 'TraceAdmin', Accept: 'application/json' }, credentials: 'same-origin' };
    if (body !== undefined) { o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
    return fetch('/api/admin' + url, o).then(function (r) {
      if (r.status === 401) { location.href = '/admin/login'; throw new Error('Signed out'); }
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || 'Request failed'); e.data = j; throw e; } return j; });
    });
  }
  function upload(file) {
    var fd = new FormData(); fd.append('file', file);
    return fetch('/api/admin/upload', { method: 'POST', body: fd, headers: { 'X-Requested-With': 'TraceAdmin' }, credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Upload failed'); return j.url; }); });
  }

  /* ---------- ui helpers ---------- */
  var tT;
  function toast(msg, err) { var t = $('#toast'); t.textContent = msg; t.className = 'toast' + (err ? ' err' : ''); t.hidden = false; clearTimeout(tT); tT = setTimeout(function () { t.hidden = true; }, 3200); }
  function confirmDlg(msg, okLabel, danger) {
    return new Promise(function (res) {
      var bg = document.createElement('div'); bg.className = 'dlg-bg';
      bg.innerHTML = '<div class="dlg" role="alertdialog" aria-modal="true"><p style="margin:0">' + esc(msg) + '</p><div class="acts"><button class="btn" data-n>Cancel</button><button class="btn ' + (danger ? 'danger' : 'pri') + '" data-y>' + esc(okLabel || 'OK') + '</button></div></div>';
      document.body.appendChild(bg);
      var done = function (v) { bg.remove(); res(v); };
      $('[data-n]', bg).onclick = function () { done(false); }; $('[data-y]', bg).onclick = function () { done(true); };
      bg.onmousedown = function (e) { if (e.target === bg) done(false); };
      $('[data-y]', bg).focus();
    });
  }
  function promptDlg(title, label, type) {
    return new Promise(function (res) {
      var bg = document.createElement('div'); bg.className = 'dlg-bg';
      bg.innerHTML = '<form class="dlg"><h3>' + esc(title) + '</h3><div class="fld"><label>' + esc(label) + '</label><input type="' + (type || 'text') + '" required></div><div class="acts"><button type="button" class="btn" data-n>Cancel</button><button class="btn pri">Save</button></div></form>';
      document.body.appendChild(bg);
      var f = $('form', bg), i = $('input', f);
      $('[data-n]', bg).onclick = function () { bg.remove(); res(null); };
      f.onsubmit = function (e) { e.preventDefault(); bg.remove(); res(i.value); };
      i.focus();
    });
  }
  function setCrumbs(parts) { $('#crumbs').innerHTML = parts.map(function (p) { return p[1] ? '<a href="' + p[1] + '">' + esc(p[0]) + '</a>' : esc(p[0]); }).join(' <span class="muted">/</span> '); }
  function iconSvg(n, sz) { return '<svg width="' + (sz || 18) + '" height="' + (sz || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (S.icons[n] || '') + '</svg>'; }
  window.addEventListener('beforeunload', function (e) { if (DIRTY) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- menu ---------- */
  function buildMenu() {
    var groups = {};
    S.collections.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
    var h = '<h4>Overview</h4><a href="#/">Dashboard</a><a href="#/enquiries">Enquiries <span class="cnt' + (NEWCOUNT ? ' hot' : '') + '" id="newcnt">' + NEWCOUNT + '</span></a><a href="#/settings">Site settings</a>';
    Object.keys(groups).forEach(function (g) {
      h += '<h4>' + esc(g) + '</h4>' + groups[g].map(function (c) { return '<a href="#/c/' + c.key + '">' + esc(c.label) + '</a>'; }).join('');
    });
    h += '<h4>Administration</h4>' + (ME.role === 'admin' ? '<a href="#/users">Users</a>' : '') + '<a href="#/account">My account</a>' + (ME.role === 'admin' ? '<a href="/api/admin/backup">Download backup</a>' : '');
    $('#menu').innerHTML = h;
  }
  function markMenu() {
    var hsh = location.hash || '#/';
    $$('#menu a').forEach(function (a) { var ah = a.getAttribute('href'); a.classList.toggle('on', ah === hsh || (ah !== '#/' && ah.charAt(0) === '#' && hsh.indexOf(ah + '/') === 0) || (ah === '#/settings' && hsh.indexOf('#/settings') === 0)); });
    $('#side').classList.remove('open');
  }
  function refreshNew() { api('GET', '/stats').then(function (s) { NEWCOUNT = s.enquiries.new; var c = $('#newcnt'); if (c) { c.textContent = NEWCOUNT; c.classList.toggle('hot', !!NEWCOUNT); } }).catch(function () {}); }

  /* ---------- router ---------- */
  var lastHash = location.hash;
  function route() {
    if (DIRTY && location.hash !== lastHash) {
      if (!window.confirm('You have unsaved changes. Leave this page?')) { history.replaceState(null, '', lastHash || '#/'); return; }
    }
    DIRTY = false; lastHash = location.hash;
    var full = (location.hash || '#/').slice(1), q = {}, path = full;
    if (full.indexOf('?') >= 0) { path = full.slice(0, full.indexOf('?')); full.slice(full.indexOf('?') + 1).split('&').forEach(function (kv) { var p = kv.split('='); q[p[0]] = decodeURIComponent(p[1] || ''); }); }
    var p = path.split('/').filter(Boolean);
    markMenu(); view.innerHTML = '<div class="loading">Loading…</div>'; window.scrollTo(0, 0);
    var r;
    if (ME.mustChange) r = account(true);
    else if (!p.length) r = dashboard();
    else if (p[0] === 'settings') r = settings(q.g);
    else if (p[0] === 'enquiries') r = p[1] ? enquiry(p[1]) : enquiries();
    else if (p[0] === 'users') r = users();
    else if (p[0] === 'account') r = account(q.first);
    else if (p[0] === 'c' && p[1]) r = p[2] ? itemForm(p[1], p[2]) : list(p[1]);
    else r = dashboard();
    Promise.resolve(r).catch(function (e) { view.innerHTML = '<div class="card pad">Could not load this page: ' + esc(e.message) + '</div>'; });
  }

  /* ---------- dashboard ---------- */
  function dashboard() {
    setCrumbs([['Dashboard']]);
    return api('GET', '/stats').then(function (st) {
      NEWCOUNT = st.enquiries.new;
      var c = st.counts, col = function (k) { return (S.collections.find(function (x) { return x.key === k; }) || {}).label || k; };
      var cards = [['enquiries', 'New enquiries', st.enquiries.new, '#/enquiries?status=new', st.enquiries.new > 0], ['enquiries', 'Enquiries (7 days)', st.enquiries.last7, '#/enquiries'], ['solutions', col('solutions'), c.solutions, '#/c/solutions'], ['services', col('services'), c.services, '#/c/services'], ['aiSolutions', col('aiSolutions'), c.aiSolutions, '#/c/aiSolutions'], ['insights', col('insights'), c.insights, '#/c/insights'], ['partners', col('partners'), c.partners, '#/c/partners'], ['careers', col('careers'), c.careers, '#/c/careers']];
      view.innerHTML = '<div class="ph"><div><h1>Welcome, ' + esc(ME.name.split(' ')[0]) + '</h1><p>Here is what is happening on your website.</p></div><div class="acts"><a class="btn" href="/" target="_blank" rel="noopener">Open website ↗</a><a class="btn pri" href="#/settings">Edit site settings</a></div></div>' +
        (ME.mustChange ? '<div class="banner">You are using a temporary password. <a href="#/account">Set your own password now</a>.</div>' : '') +
        '<div class="grid4">' + cards.map(function (k) { return '<a class="card stat' + (k[4] ? ' hot' : '') + '" href="' + k[3] + '"><span>' + esc(k[1]) + '</span><b>' + (k[2] || 0) + '</b></a>'; }).join('') + '</div>' +
        '<div class="cols2"><div class="card"><div class="toolbar"><b>Latest enquiries</b><a class="btn sm" style="margin-left:auto" href="#/enquiries">View all</a></div>' +
        (st.recent.length ? '<div class="tbl-wrap"><table><tbody>' + st.recent.map(function (e) { return '<tr><td class="t"><a href="#/enquiries/' + e.id + '">' + esc(e.name) + '</a><div class="small muted">' + esc(e.company) + '</div></td><td class="small muted">' + esc(e.service || e.app || e.type) + '</td><td><span class="pill ' + e.status + '">' + esc(e.status) + '</span></td><td class="small muted">' + fmt(e.createdAt) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty">No enquiries yet. They will appear here when visitors submit the contact form.</div>') +
        '</div><div class="card pad"><h3 style="margin-bottom:12px;font-size:17px">Quick links</h3><div class="qlinks"><a href="#/c/heroSlides">Hero slides</a><a href="#/c/insights/new">New blog / event</a><a href="#/c/careers/new">New job opening</a><a href="#/c/partners/new">Add partner</a><a href="#/settings?g=Contact">Contact details</a><a href="#/settings?g=General">Logo & name</a><a href="#/c/caseStudies/new">Add case study</a><a href="#/c/certifications">Training tracks</a></div></div></div>';
    });
  }

  /* ---------- field rendering ---------- */
  function fieldHTML(f, v, idp) {
    var id = idp + f.name, req = f.required ? '<span class="req">*</span>' : '', input = '';
    var val = v == null ? (f.default != null ? f.default : '') : v;
    switch (f.type) {
      case 'textarea': input = '<textarea id="' + id + '" name="' + f.name + '"' + (f.max ? ' maxlength="' + f.max + '"' : '') + '>' + esc(val) + '</textarea>'; break;
      case 'longtext': input = '<textarea class="long" id="' + id + '" name="' + f.name + '">' + esc(val) + '</textarea>'; break;
      case 'list': input = '<textarea id="' + id + '" name="' + f.name + '" rows="5">' + esc(Array.isArray(val) ? val.join('\n') : val) + '</textarea>'; break;
      case 'number': input = '<input type="number" id="' + id + '" name="' + f.name + '" value="' + esc(val) + '">'; break;
      case 'date': input = '<input type="date" id="' + id + '" name="' + f.name + '" value="' + esc(val) + '">'; break;
      case 'url': input = '<input type="url" id="' + id + '" name="' + f.name + '" value="' + esc(val) + '" placeholder="https://">'; break;
      case 'color': input = '<div class="icon-sel"><input type="color" id="' + id + '" name="' + f.name + '" value="' + esc(val || '#226DB4') + '"><span class="muted small">' + esc(val) + '</span></div>'; break;
      case 'checkbox': return '<div class="fld"><label class="chk"><input type="checkbox" name="' + f.name + '"' + (val === true ? ' checked' : '') + '>' + esc(f.label) + '</label>' + (f.help ? '<span class="help">' + esc(f.help) + '</span>' : '') + '</div>';
      case 'multiselect': {
        var cur = Array.isArray(val) ? val : [];
        input = '<div style="display:flex;flex-wrap:wrap;gap:8px 16px;padding:8px 0">' + f.options.map(function (o) {
          return '<label class="chk" style="font-weight:500"><input type="checkbox" name="' + f.name + '" value="' + esc(o) + '"' + (cur.indexOf(o) >= 0 ? ' checked' : '') + '>' + esc(o) + '</label>';
        }).join('') + '</div>';
        break;
      }
      case 'select': input = '<select id="' + id + '" name="' + f.name + '">' + f.options.map(function (o) { return '<option value="' + esc(o) + '"' + (o === val ? ' selected' : '') + '>' + esc(o || '— none —') + '</option>'; }).join('') + '</select>'; break;
      case 'icon': input = '<div class="icon-sel"><span class="icon-prev" data-ip>' + iconSvg(val) + '</span><select id="' + id + '" name="' + f.name + '" data-icon>' + f.options.map(function (o) { return '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>'; break;
      case 'image': input = '<div class="img-f"><div class="pv" data-pv>' + (val ? '<img src="' + esc(val) + '" alt="">' : 'No image') + '</div><div class="ctl"><input type="text" id="' + id + '" name="' + f.name + '" value="' + esc(val) + '" placeholder="Upload or paste an image URL"><label class="btn sm">Upload<input type="file" accept="image/*" data-up hidden></label><button type="button" class="btn sm ghost" data-clear>Remove</button></div></div>'; break;
      default: input = '<input type="text" id="' + id + '" name="' + f.name + '" value="' + esc(val) + '"' + (f.max ? ' maxlength="' + f.max + '"' : '') + '>';
    }
    var full = ['textarea', 'longtext', 'list', 'image', 'multiselect'].indexOf(f.type) >= 0 || f.full;
    return '<div class="fld' + (full ? ' full' : '') + '"><label for="' + id + '">' + esc(f.label) + req + '</label>' + input + (f.help ? '<span class="help">' + esc(f.help) + '</span>' : '') + '<span class="ferr" data-err="' + f.name + '"></span></div>';
  }
  function wireFields(root) {
    $$('[data-icon]', root).forEach(function (s) { s.addEventListener('change', function () { s.parentNode.querySelector('[data-ip]').innerHTML = iconSvg(s.value); }); });
    $$('input[type=color]', root).forEach(function (c) { c.addEventListener('input', function () { c.nextElementSibling.textContent = c.value; }); });
    $$('.img-f', root).forEach(function (box) {
      var txt = $('input[type=text]', box), pv = $('[data-pv]', box);
      var setV = function (u) { txt.value = u; pv.innerHTML = u ? '<img src="' + esc(u) + '" alt="">' : 'No image'; DIRTY = true; box.dispatchEvent(new CustomEvent('imgset', { bubbles: true })); };
      $('[data-up]', box).addEventListener('change', function (e) {
        var f = e.target.files[0]; if (!f) return; pv.textContent = 'Uploading…';
        upload(f).then(setV).catch(function (er) { toast(er.message, true); setV(txt.value); });
        e.target.value = '';
      });
      $('[data-clear]', box).addEventListener('click', function () { setV(''); });
      txt.addEventListener('change', function () { setV(txt.value.trim()); });
    });
    root.addEventListener('input', function () { DIRTY = true; });
    root.addEventListener('change', function () { DIRTY = true; });
  }
  function readFields(fields, root) {
    var out = {};
    fields.forEach(function (f) {
      if (f.type === 'multiselect') { out[f.name] = $$('input[name="' + f.name + '"]:checked', root).map(function (c) { return c.value; }); return; }
      var el = root.querySelector('[name="' + f.name + '"]'); if (!el) return;
      if (f.type === 'checkbox') out[f.name] = el.checked;
      else if (f.type === 'list') out[f.name] = el.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      else out[f.name] = el.value;
    });
    return out;
  }
  function showErrors(root, errors) {
    $$('[data-err]', root).forEach(function (e) { e.textContent = ''; });
    $$('[aria-invalid]', root).forEach(function (e) { e.removeAttribute('aria-invalid'); });
    var first = null;
    Object.keys(errors || {}).forEach(function (k) {
      var e = root.querySelector('[data-err="' + k + '"]'); if (e) e.textContent = errors[k];
      var i = root.querySelector('[name="' + k + '"]'); if (i) { i.setAttribute('aria-invalid', 'true'); if (!first) first = i; }
    });
    return first;
  }
  function clientRequired(fields, data) {
    var e = {};
    fields.forEach(function (f) { var v = data[f.name]; if (f.required && (v === '' || v == null || (Array.isArray(v) && !v.length))) e[f.name] = f.label + ' is required.'; });
    return e;
  }

  /* ---------- settings ---------- */
  function settings(group) {
    setCrumbs([['Site settings']]);
    return api('GET', '/settings').then(function (data) {
      var g = S.settings.find(function (x) { return x.group === group; }) || S.settings[0];
      view.innerHTML = '<div class="ph"><div><h1>Site settings</h1><p>Company details, contact information, homepage text, SEO and more. Fields marked <span style="color:var(--bad)">*</span> are mandatory.</p></div></div>' +
        '<div class="tabs" role="tablist">' + S.settings.map(function (x) { return '<button type="button" role="tab" data-g="' + esc(x.group) + '" aria-selected="' + (x === g) + '">' + esc(x.group) + '</button>'; }).join('') + '</div>' +
        '<form class="form" id="sf" novalidate>' + S.settings.map(function (x) { return '<div class="card fs" data-group="' + esc(x.group) + '"' + (x === g ? '' : ' hidden') + '><h3>' + esc(x.group) + '</h3>' + x.fields.map(function (f) { return fieldHTML(f, data[f.name], 's-'); }).join('') + '</div>'; }).join('') +
        '<div class="savebar"><span class="msg" id="smsg">All groups are saved together.</span><button class="btn pri" id="ssave">Save settings</button></div></form>';
      var form = $('#sf'); wireFields(form);
      var tabs = $$('.tabs button', view);
      var showG = function (name) { tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.g === name)); }); $$('[data-group]', form).forEach(function (c) { c.hidden = c.dataset.group !== name; }); history.replaceState(null, '', '#/settings?g=' + encodeURIComponent(name)); lastHash = location.hash; };
      tabs.forEach(function (t) { t.addEventListener('click', function () { showG(t.dataset.g); }); });
      var all = S.settings.reduce(function (a, x) { return a.concat(x.fields); }, []);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var d = readFields(all, form), errs = clientRequired(all, d);
        tabs.forEach(function (t) { var dot = $('.dot', t); if (dot) dot.remove(); });
        if (Object.keys(errs).length) { return failed(errs); }
        var b = $('#ssave'); b.disabled = true;
        api('PUT', '/settings', d).then(function () { DIRTY = false; b.disabled = false; showErrors(form, {}); $('#smsg').className = 'msg'; $('#smsg').textContent = 'Saved ' + new Date().toLocaleTimeString(); toast('Settings saved'); })
          .catch(function (er) { b.disabled = false; failed(er.data && er.data.errors || {}, er.message); });
      });
      function failed(errs, msg) {
        var first = showErrors(form, errs);
        S.settings.forEach(function (x) { if (x.fields.some(function (f) { return errs[f.name]; })) { var t = tabs.find(function (t) { return t.dataset.g === x.group; }); t.insertAdjacentHTML('beforeend', '<span class="dot"></span>'); } });
        if (first) { showG(first.closest('[data-group]').dataset.group); first.focus(); }
        $('#smsg').className = 'msg err'; $('#smsg').textContent = msg || 'Please fill in the required fields (marked in red).';
      }
    });
  }

  /* ---------- collection list ---------- */
  function colDef(key) { var c = S.collections.find(function (x) { return x.key === key; }); if (!c) throw new Error('Unknown section'); return c; }
  function cell(c, f, v) {
    if (v == null || v === '') return '<span class="muted">—</span>';
    if (Array.isArray(v)) return '<div class="clip">' + esc(v.join(', ')) + '</div>';
    if (f && f.type === 'color') return '<span class="swatch" style="background:' + esc(v) + '"></span>';
    return '<div class="clip">' + esc(v) + '</div>';
  }
  // Live / Hidden: a switch where the section has `toggle` in the schema, otherwise a plain tag
  function statusTag(c, it) {
    var off = it.published === false;
    if (!c.toggle) return '<span class="pill ' + (off ? 'off">Hidden' : 'on">Live') + '</span>';
    return '<button type="button" class="sw" role="switch" data-pub aria-checked="' + !off + '" aria-label="Show ' + esc(it[c.title]) + ' on the website"><i></i><span>' + (off ? 'Hidden' : 'Live') + '</span></button>';
  }
  function bindSwitch(c, it, root) {
    var sw = $('[data-pub]', root); if (!sw) return;
    var paint = function (v) { sw.setAttribute('aria-checked', v); $('span', sw).textContent = v ? 'Live' : 'Hidden'; if (root.classList.contains('cp-card')) root.classList.toggle('off', !v); };
    sw.onclick = function () {
      var on = it.published === false;
      sw.disabled = true; paint(on);
      api('POST', '/c/' + c.key + '/' + it.id + '/published', { published: on }).then(function () { it.published = on; toast(it[c.title] + (on ? ' is now shown on the website' : ' is now hidden from the website')); })
        .catch(function (e) { paint(!on); toast(e.message, true); }).then(function () { sw.disabled = false; sw.focus(); });
    };
  }
  function list(key) {
    var c = colDef(key);
    setCrumbs([[c.group], [c.label]]);
    if (key === 'certifications') return certBoard(c);
    return api('GET', '/c/' + key).then(function (items) {
      var fmap = {}; c.fields.forEach(function (f) { fmap[f.name] = f; });
      var hasIcon = !!fmap.icon, imgF = c.fields.find(function (f) { return f.type === 'image'; }), colorF = c.fields.find(function (f) { return f.type === 'color'; });
      var row = function (it, i) {
        var lead = hasIcon ? '<span class="icon-prev">' + iconSvg(it.icon) + '</span>' : imgF && it[imgF.name] ? '<img class="thumb" src="' + esc(it[imgF.name]) + '" alt="">' : colorF ? '<span class="swatch" style="background:' + esc(it[colorF.name]) + '"></span>' : '';
        return '<tr data-id="' + it.id + '"><td style="width:74px;white-space:nowrap"><button class="icon-btn" data-up title="Move up"' + (i === 0 ? ' disabled' : '') + '>↑</button> <button class="icon-btn" data-down title="Move down"' + (i === items.length - 1 ? ' disabled' : '') + '>↓</button></td>' +
          (hasIcon || imgF || colorF ? '<td style="width:44px">' + lead + '</td>' : '') +
          '<td class="t"><a href="#/c/' + key + '/' + it.id + '">' + esc(it[c.title] || '(untitled)') + '</a></td>' +
          (c.list || []).map(function (k) { return '<td>' + cell(c, fmap[k], it[k]) + '</td>'; }).join('') +
          '<td>' + statusTag(c, it) + '</td>' +
          '<td class="acts"><a class="btn sm" href="#/c/' + key + '/' + it.id + '">Edit</a><button class="btn sm danger" data-del>Delete</button></td></tr>';
      };
      var head = '<tr><th>Order</th>' + (hasIcon || imgF || colorF ? '<th></th>' : '') + '<th>' + esc((fmap[c.title] || {}).label || 'Title') + '</th>' + (c.list || []).map(function (k) { return '<th>' + esc((fmap[k] || { label: k }).label) + '</th>'; }).join('') + '<th>Status</th><th></th></tr>';
      var listUrls = { awards: '/awards', careers: '/careers', caseStudies: '/case-studies', insights: '/insights', zohoServices: '/zoho', zohoApps: '/zoho', zohoWhy: '/zoho', zohoSteps: '/zoho' };
      var viewUrl = listUrls[key] || '';
      view.innerHTML = '<div class="ph"><div><h1>' + esc(c.label) + '</h1><p>' + items.length + ' item' + (items.length === 1 ? '' : 's') + '. Use the arrows to change the order shown on the website.' + (c.toggle ? ' Use the switch to show or hide an item.' : '') + '</p></div><div class="acts">' + (viewUrl ? '<a class="btn" target="_blank" rel="noopener" href="' + viewUrl + '">View on site ↗</a>' : '') + '<a class="btn pri" href="#/c/' + key + '/new">+ Add ' + esc(c.singular.toLowerCase()) + '</a></div></div>' +
        '<div class="card"><div class="toolbar"><input type="search" placeholder="Search ' + esc(c.label.toLowerCase()) + '…" id="flt"></div>' +
        (items.length ? '<div class="tbl-wrap"><table><thead>' + head + '</thead><tbody>' + items.map(row).join('') + '</tbody></table></div>' : '<div class="empty">Nothing here yet. <a href="#/c/' + key + '/new">Add the first ' + esc(c.singular.toLowerCase()) + '</a>.</div>') + '</div>';
      var flt = $('#flt');
      flt.addEventListener('input', function () { var q = flt.value.toLowerCase(); $$('tbody tr', view).forEach(function (tr) { tr.hidden = q && tr.textContent.toLowerCase().indexOf(q) < 0; }); });
      $$('tbody tr', view).forEach(function (tr) {
        var id = tr.dataset.id;
        var move = function (d) { var ids = items.map(function (x) { return x.id; }), i = ids.indexOf(id), j = i + d; if (j < 0 || j >= ids.length) return; ids.splice(j, 0, ids.splice(i, 1)[0]); api('POST', '/c/' + key + '/reorder', { ids: ids }).then(function () { list(key); }).catch(function (e) { toast(e.message, true); }); };
        $('[data-up]', tr).onclick = function () { move(-1); };
        $('[data-down]', tr).onclick = function () { move(1); };
        bindSwitch(c, items.find(function (x) { return x.id === id; }), tr);
        $('[data-del]', tr).onclick = function () {
          var it = items.find(function (x) { return x.id === id; });
          confirmDlg('Delete "' + (it[c.title] || 'this item') + '"? This cannot be undone.', 'Delete', true).then(function (ok) { if (ok) api('DELETE', '/c/' + key + '/' + id).then(function () { toast('Deleted'); list(key); }).catch(function (e) { toast(e.message, true); }); });
        };
      });
    });
  }

  /* ---------- certifications: shown the way the website shows them ---------- */
  function certLogo(it, partners) {
    if (it.logo) return it.logo;
    var b = String(it.brand || '').trim().toLowerCase(), p = partners.find(function (x) { return x.published !== false && x.logo && String(x.name).toLowerCase() === b; });
    return p ? p.logo : '';
  }
  function certPic(it, partners) {
    var lg = certLogo(it, partners);
    return '<div class="cp-pic' + (it.certImage ? '' : ' none') + '">' + (it.certImage ? '<img src="' + esc(it.certImage) + '" alt="Certificate photo">' : lg ? '<img src="' + esc(lg) + '" alt="' + esc(it.brand) + '">' : '<b>' + esc(it.brand || 'Vendor') + '</b>') + '</div>';
  }
  function certBody(it) {
    return '<span class="cp-tag">' + (it.logo ? '<img src="' + esc(it.logo) + '" alt="' + esc(it.brand) + '">' : esc(it.brand || 'Vendor')) + '</span><h3>' + esc(it.title || 'Certification title') + '</h3><p>' + esc(it.description || 'Description') + '</p>';
  }
  function certBoard(c) {
    var key = c.key;
    return Promise.all([api('GET', '/c/' + key), api('GET', '/c/partners')]).then(function (r) {
      var items = r[0], partners = r[1], sg = S.settings.find(function (g) { return g.fields.some(function (f) { return f.name === 'trainingHeading'; }); });
      var noPhoto = items.filter(function (x) { return !x.certImage; }).length;
      view.innerHTML = '<div class="ph"><div><h1>' + esc(c.label) + '</h1><p>These are the cards on the website, in the same order. Use the switch to show or hide a card.' + (noPhoto ? ' ' + noPhoto + ' of ' + items.length + ' still need a certificate photo.' : '') + '</p></div><div class="acts">' + (sg ? '<a class="btn" href="#/settings?g=' + encodeURIComponent(sg.group) + '">Edit section heading</a>' : '') + '<a class="btn" target="_blank" rel="noopener" href="/#training">View on site ↗</a><a class="btn pri" href="#/c/' + key + '/new">+ Add ' + esc(c.singular.toLowerCase()) + '</a></div></div>' +
        (items.length ? '<div class="cp-grid">' + items.map(function (it, i) {
          return '<article class="cp-card' + (it.published === false ? ' off' : '') + '" data-id="' + esc(it.id) + '">' + certPic(it, partners) +
            '<label class="btn sm cp-up">' + (it.certImage ? 'Replace photo' : 'Upload certificate photo') + '<input type="file" accept="image/*" data-photo hidden></label>' + certBody(it) +
            '<div class="cp-foot">' + statusTag(c, it) + '<button class="icon-btn" data-up aria-label="Move earlier" title="Move earlier"' + (i ? '' : ' disabled') + '>←</button><button class="icon-btn" data-down aria-label="Move later" title="Move later"' + (i === items.length - 1 ? ' disabled' : '') + '>→</button><a class="btn sm" href="#/c/' + key + '/' + esc(it.id) + '">Edit</a><button class="btn sm danger" data-del>Delete</button></div></article>';
        }).join('') + '</div>' : '<div class="card"><div class="empty">Nothing here yet. <a href="#/c/' + key + '/new">Add the first ' + esc(c.singular.toLowerCase()) + '</a>.</div></div>');
      var fail = function (e) { toast(e.message, true); };
      $$('.cp-card', view).forEach(function (el, i) {
        var it = items[i];
        var move = function (d) { var ids = items.map(function (x) { return x.id; }); ids.splice(i + d, 0, ids.splice(i, 1)[0]); api('POST', '/c/' + key + '/reorder', { ids: ids }).then(function () { return list(key); }).catch(fail); };
        bindSwitch(c, it, el);
        $('[data-up]', el).onclick = function () { move(-1); };
        $('[data-down]', el).onclick = function () { move(1); };
        $('[data-photo]', el).onchange = function (e) {
          var f = e.target.files[0], lb = $('.cp-up', el); if (!f) return;
          lb.firstChild.nodeValue = 'Uploading…';
          // read the entry again first, so an edit made in another tab is not overwritten
          upload(f).then(function (url) { return api('GET', '/c/' + key + '/' + it.id).then(function (cur) { cur.certImage = url; return api('PUT', '/c/' + key + '/' + it.id, cur); }); })
            .then(function () { toast('Photo saved. It is on the website now.'); return list(key); })
            .catch(function (er) { lb.firstChild.nodeValue = it.certImage ? 'Replace photo' : 'Upload certificate photo'; e.target.value = ''; fail(er); });
        };
        $('[data-del]', el).onclick = function () {
          confirmDlg('Delete "' + it.title + '"? This cannot be undone.', 'Delete', true).then(function (ok) { if (ok) api('DELETE', '/c/' + key + '/' + it.id).then(function () { toast('Deleted'); return list(key); }).catch(fail); });
        };
      });
    });
  }
  // Live preview beside the certification form: the card, then the pop-up
  function certPreview(c, form) {
    var box = document.createElement('aside'), partners = [];
    box.className = 'cp-side'; form.parentNode.insertBefore(box, form);
    var wrap = document.createElement('div'); wrap.className = 'cp-edit'; form.parentNode.insertBefore(wrap, box); wrap.appendChild(form); wrap.appendChild(box);
    var draw = function () {
      var d = readFields(c.fields, form), facts = [['Duration', d.duration], ['Mode', d.mode], ['Fee', d.fee]].filter(function (x) { return x[1]; });
      box.innerHTML = '<h4>Card on the website</h4><div class="cp-card">' + certPic(d, partners) + certBody(d) + '<span class="cp-btn">View Certification Details</span><span class="cp-btn pri">Enquire Now</span></div>' +
        '<h4>Pop-up</h4><div class="cp-card cp-pop"><small>' + esc(d.brand || 'Vendor') + ' certification track</small><h3>' + esc(d.title || 'Certification title') + '</h3>' + (d.certImage ? certPic(d, partners) : '') + '<p>' + esc(d.description || 'Description') + '</p>' +
        (facts.length ? '<dl>' + facts.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' : '') + '<b>Course outline</b><ul>' + (d.topics.length ? d.topics : ['First topic']).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    };
    form.addEventListener('input', draw); form.addEventListener('imgset', draw); draw();
    api('GET', '/c/partners').then(function (p) { partners = p; draw(); }).catch(function () {});
  }

  /* ---------- collection item form ---------- */
  function itemForm(key, id) {
    var c = colDef(key), isNew = id === 'new';
    setCrumbs([[c.group], [c.label, '#/c/' + key], [isNew ? 'New ' + c.singular.toLowerCase() : 'Edit']]);
    return (isNew ? Promise.resolve({ published: true }) : api('GET', '/c/' + key + '/' + id)).then(function (it) {
      var itemUrl = !isNew && it.customUrl ? esc(it.customUrl) : (!isNew && it.slug && ['solutions', 'services', 'aiSolutions', 'insights'].indexOf(key) >= 0)
        ? ({ solutions: '/solutions/', services: '/services/', aiSolutions: '/ai-solutions/', insights: '/insights/' })[key] + esc(it.slug)
        : (key === 'careers' ? '/careers' : key === 'awards' ? '/awards' : key === 'certifications' ? '/#training' : (!isNew && key === 'caseStudies' ? '/case-studies#cs-' + esc(it.id) : ''));
      view.innerHTML = '<div class="ph"><div><h1>' + (isNew ? 'New ' + esc(c.singular.toLowerCase()) : esc(it[c.title] || c.singular)) + '</h1><p>Fields marked <span style="color:var(--bad)">*</span> are mandatory.</p></div><div class="acts">' + (itemUrl ? '<a class="btn" target="_blank" rel="noopener" href="' + itemUrl + '">View on site ↗</a>' : '') + '</div></div>' +
        '<form class="form" id="if" novalidate><div class="card fs">' + (c.fields[0].section ? '' : '<h3>' + esc(c.singular) + ' details</h3>') +
        '<div class="fld full"><label class="chk"><input type="checkbox" name="published"' + (it.published !== false ? ' checked' : '') + '>Published (visible on the website)</label></div>' +
        c.fields.map(function (f) { return (f.section ? '<h3>' + esc(f.section) + '</h3>' : '') + fieldHTML(f, it[f.name], 'i-'); }).join('') + '</div>' +
        '<div class="savebar"><span class="msg" id="imsg">' + (isNew ? '' : 'Last updated ' + fmt(it.updatedAt)) + '</span><a class="btn" href="#/c/' + key + '">Cancel</a>' + (isNew ? '<button class="btn" type="submit" data-again>Save &amp; add another</button>' : '') + '<button class="btn pri" type="submit">Save</button></div></form>';
      var form = $('#if'); wireFields(form);
      if (key === 'certifications') certPreview(c, form);
      var again = false;
      $$('button[type=submit]', form).forEach(function (b) { b.addEventListener('click', function () { again = b.hasAttribute('data-again'); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var d = readFields(c.fields, form); d.published = $('[name=published]', form).checked;
        var errs = clientRequired(c.fields, d);
        if (Object.keys(errs).length) { var f1 = showErrors(form, errs); if (f1) f1.focus(); $('#imsg').className = 'msg err'; $('#imsg').textContent = 'Please fill in the required fields.'; return; }
        $$('button', form).forEach(function (b) { b.disabled = true; });
        api(isNew ? 'POST' : 'PUT', '/c/' + key + (isNew ? '' : '/' + id), d).then(function (saved) {
          DIRTY = false; toast('Saved');
          if (again) { itemForm(key, 'new'); }
          else if (isNew) location.hash = '#/c/' + key + '/' + saved.id;
          else { $$('button', form).forEach(function (b) { b.disabled = false; }); showErrors(form, {}); $('#imsg').className = 'msg'; $('#imsg').textContent = 'Saved ' + new Date().toLocaleTimeString(); var sl = $('[name=slug]', form); if (sl) sl.value = saved.slug; }
        }).catch(function (er) {
          $$('button', form).forEach(function (b) { b.disabled = false; });
          var f1 = showErrors(form, er.data && er.data.errors); if (f1) f1.focus();
          $('#imsg').className = 'msg err'; $('#imsg').textContent = er.message;
        });
      });
    });
  }

  /* ---------- enquiries ---------- */
  function enquiries() {
    setCrumbs([['Enquiries']]);
    var q = {}; (location.hash.split('?')[1] || '').split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) q[p[0]] = decodeURIComponent(p[1] || ''); });
    var qs = '?status=' + encodeURIComponent(q.status || '') + '&q=' + encodeURIComponent(q.q || '');
    return api('GET', '/enquiries' + qs).then(function (list) {
      view.innerHTML = '<div class="ph"><div><h1>Enquiries</h1><p>Messages sent from the contact, Zoho and training forms.</p></div><div class="acts"><a class="btn" href="/api/admin/enquiries.csv">Export CSV</a></div></div>' +
        '<div class="card"><form class="toolbar" id="ef"><input type="search" name="q" placeholder="Search name, company, email…" value="' + esc(q.q || '') + '"><select name="status"><option value="">All statuses</option>' + S.statuses.map(function (s) { return '<option' + (s === q.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select><button class="btn sm">Filter</button><span class="muted small" style="margin-left:auto">' + list.length + ' shown</span></form>' +
        (list.length ? '<div class="tbl-wrap"><table><thead><tr><th>Received</th><th>Name</th><th>Contact</th><th>Interest</th><th>Status</th><th></th></tr></thead><tbody>' + list.map(function (e) {
          return '<tr data-id="' + e.id + '"><td class="small muted" style="white-space:nowrap">' + fmt(e.createdAt) + '</td><td class="t"><a href="#/enquiries/' + e.id + '">' + esc(e.name) + '</a><div class="small muted">' + esc(e.company) + '</div></td><td class="small">' + esc(e.email) + '<div class="muted">' + esc(e.phone) + '</div></td><td class="small"><span class="pill">' + esc(e.type) + '</span> ' + esc(e.service || e.app || '') + '</td><td><span class="pill ' + e.status + '">' + esc(e.status) + '</span></td><td class="acts"><a class="btn sm" href="#/enquiries/' + e.id + '">Open</a><button class="btn sm danger" data-del>Delete</button></td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty">No enquiries match.</div>') + '</div>';
      $('#ef').addEventListener('submit', function (ev) { ev.preventDefault(); var f = ev.target; location.hash = '#/enquiries?status=' + encodeURIComponent(f.status.value) + '&q=' + encodeURIComponent(f.q.value); });
      $$('[data-del]', view).forEach(function (b) { b.onclick = function () { var id = b.closest('tr').dataset.id; confirmDlg('Delete this enquiry permanently?', 'Delete', true).then(function (ok) { if (ok) api('DELETE', '/enquiries/' + id).then(function () { toast('Deleted'); refreshNew(); enquiries(); }); }); }; });
    });
  }
  function enquiry(id) {
    setCrumbs([['Enquiries', '#/enquiries'], ['Enquiry']]);
    return api('GET', '/enquiries').then(function (all) {
      var e = all.find(function (x) { return x.id === id; }); if (!e) throw new Error('Enquiry not found');
      var wa = String(e.phone || '').replace(/\D/g, ''); if (wa.length === 10) wa = '91' + wa;
      var rows = [['Received', fmt(e.createdAt)], ['Form', e.type], ['Company', e.company], ['Email', '<a href="mailto:' + esc(e.email) + '">' + esc(e.email) + '</a>'], ['Phone', '<a href="tel:' + esc(e.phone) + '">' + esc(e.phone) + '</a>'], ['Service', e.service], ['Zoho application', e.app], ['Zoho service', e.zsvc], ['Sent from page', e.page]].filter(function (r) { return r[1]; });
      view.innerHTML = '<div class="ph"><div><h1>' + esc(e.name) + '</h1><p>' + esc(e.company) + '</p></div><div class="acts"><a class="btn pri" href="mailto:' + esc(e.email) + '?subject=' + encodeURIComponent('Re: your enquiry') + '">Reply by email</a>' + (wa ? '<a class="btn" target="_blank" rel="noopener" href="https://wa.me/' + wa + '">WhatsApp</a>' : '') + '</div></div>' +
        '<div class="cols2" style="margin-top:0"><div class="card pad"><dl class="kv">' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + (r[0] === 'Email' || r[0] === 'Phone' ? r[1] : esc(r[1])) + '</dd>'; }).join('') + '</dl><h3 style="margin-top:18px;font-size:16px">Message</h3><div class="msgbox">' + esc(e.message) + '</div></div>' +
        '<form class="card pad form" id="ens"><div class="fld"><label>Status</label><select name="status">' + S.statuses.map(function (s) { return '<option' + (s === e.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></div><div class="fld"><label>Internal notes</label><textarea name="notes" placeholder="Visible only to admins">' + esc(e.notes || '') + '</textarea></div><button class="btn pri">Save</button><button type="button" class="btn danger" data-del>Delete enquiry</button></form></div>';
      var f = $('#ens');
      f.addEventListener('submit', function (ev) { ev.preventDefault(); api('PUT', '/enquiries/' + id, { status: f.status.value, notes: f.notes.value }).then(function () { DIRTY = false; toast('Saved'); refreshNew(); }).catch(function (er) { toast(er.message, true); }); });
      f.addEventListener('input', function () { DIRTY = true; });
      $('[data-del]', f).onclick = function () { confirmDlg('Delete this enquiry permanently?', 'Delete', true).then(function (ok) { if (ok) api('DELETE', '/enquiries/' + id).then(function () { DIRTY = false; toast('Deleted'); refreshNew(); location.hash = '#/enquiries'; }); }); };
    });
  }

  /* ---------- users ---------- */
  function users() {
    setCrumbs([['Administration'], ['Users']]);
    return api('GET', '/users').then(function (list) {
      view.innerHTML = '<div class="ph"><div><h1>Users</h1><p>People who can sign in to this admin panel. Editors can manage content and enquiries; admins can also manage users and backups.</p></div></div>' +
        '<div class="card" style="margin-bottom:16px"><div class="tbl-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Last sign-in</th><th></th></tr></thead><tbody>' + list.map(function (u) {
          return '<tr data-id="' + u.id + '"><td class="t"><b>' + esc(u.name) + '</b>' + (u.id === ME.id ? ' <span class="pill">you</span>' : '') + '</td><td>' + esc(u.email) + '</td><td><select data-role style="width:auto"' + (u.id === ME.id ? ' disabled' : '') + '><option value="admin"' + (u.role === 'admin' ? ' selected' : '') + '>Admin</option><option value="editor"' + (u.role === 'editor' ? ' selected' : '') + '>Editor</option></select></td><td><span class="pill ' + (u.disabled ? 'off">Disabled' : 'on">Active') + '</span></td><td class="small muted">' + (fmt(u.lastLogin) || 'never') + '</td><td class="acts">' + (u.id === ME.id ? '' : '<button class="btn sm" data-pw>Reset password</button><button class="btn sm" data-dis>' + (u.disabled ? 'Enable' : 'Disable') + '</button><button class="btn sm danger" data-del>Delete</button>') + '</td></tr>';
        }).join('') + '</tbody></table></div></div>' +
        '<form class="card fs" id="nu" novalidate><h3>Add a user</h3><div class="fld"><label>Name<span class="req">*</span></label><input type="text" name="name" required></div><div class="fld"><label>Email<span class="req">*</span></label><input type="email" name="email" required></div><div class="fld"><label>Temporary password<span class="req">*</span></label><input type="text" name="password" required placeholder="At least 8 characters, letters and numbers"><span class="help">They will be asked to change it after signing in.</span></div><div class="fld"><label>Role</label><select name="role"><option value="editor">Editor</option><option value="admin">Admin</option></select></div><div class="fld full"><p class="form-err" id="nuerr"></p><button class="btn pri" style="justify-self:start">Add user</button></div></form>';
      $$('tbody tr', view).forEach(function (tr) {
        var id = tr.dataset.id, u = list.find(function (x) { return x.id === id; });
        var r = $('[data-role]', tr); if (r) r.onchange = function () { api('PUT', '/users/' + id, { role: r.value }).then(function () { toast('Role updated'); }).catch(function (e) { toast(e.message, true); users(); }); };
        var pw = $('[data-pw]', tr); if (pw) pw.onclick = function () { promptDlg('Reset password for ' + u.name, 'New temporary password', 'text').then(function (v) { if (v) api('PUT', '/users/' + id, { password: v }).then(function () { toast('Password reset'); }).catch(function (e) { toast(e.message, true); }); }); };
        var dis = $('[data-dis]', tr); if (dis) dis.onclick = function () { api('PUT', '/users/' + id, { disabled: !u.disabled }).then(users).catch(function (e) { toast(e.message, true); }); };
        var del = $('[data-del]', tr); if (del) del.onclick = function () { confirmDlg('Delete user ' + u.email + '?', 'Delete', true).then(function (ok) { if (ok) api('DELETE', '/users/' + id).then(users).catch(function (e) { toast(e.message, true); }); }); };
      });
      $('#nu').addEventListener('submit', function (e) {
        e.preventDefault(); var f = e.target;
        api('POST', '/users', { name: f.name.value, email: f.email.value, password: f.password.value, role: f.role.value }).then(function () { toast('User added'); users(); }).catch(function (er) { $('#nuerr').textContent = er.message; });
      });
    });
  }

  /* ---------- account ---------- */
  function account(first) {
    setCrumbs([['My account']]);
    view.innerHTML = '<div class="ph"><div><h1>My account</h1><p>' + esc(ME.name) + ' · ' + esc(ME.email) + ' · ' + esc(ME.role) + '</p></div></div>' +
      (first || ME.mustChange ? '<div class="banner">Please replace your temporary password with one only you know.</div>' : '') +
      '<form class="card fs" id="pwf" novalidate style="max-width:640px;grid-template-columns:1fr"><h3>Change password</h3><div class="fld"><label>Current password</label><input type="password" name="current" autocomplete="current-password" required></div><div class="fld"><label>New password</label><input type="password" name="next" autocomplete="new-password" required><span class="help">At least 8 characters, with letters and numbers.</span></div><div class="fld"><label>Confirm new password</label><input type="password" name="confirm" autocomplete="new-password" required></div><p class="form-err" id="pwerr"></p><button class="btn pri" style="justify-self:start">Update password</button></form>';
    $('#pwf').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, er = $('#pwerr'); er.textContent = '';
      if (f.next.value !== f.confirm.value) { er.textContent = 'The new passwords do not match.'; return; }
      api('POST', '/password', { current: f.current.value, next: f.next.value }).then(function () { var forced = ME.mustChange; ME.mustChange = false; toast('Password updated'); f.reset(); if (forced) { if (location.hash === '#/' || !location.hash) route(); else location.hash = '#/'; } }).catch(function (x) { er.textContent = x.message; });
    });
  }

  /* ---------- boot ---------- */
  $('#logout').onclick = function () { api('POST', '/logout', {}).finally(function () { location.href = '/admin/login'; }); };
  $('#menuT').onclick = function () { $('#side').classList.toggle('open'); };
  Promise.all([api('GET', '/me'), api('GET', '/schema'), api('GET', '/stats'), api('GET', '/settings')]).then(function (r) {
    ME = r[0].user; ME.mustChange = r[0].mustChange; S = r[1]; NEWCOUNT = r[2].enquiries.new;
    if (r[3].logo) $('#brandlogo').src = r[3].logo;
    $('#who').textContent = ME.name;
    buildMenu();
    window.addEventListener('hashchange', route);
    route();
  }).catch(function (e) { view.innerHTML = '<div class="card pad">Could not start the admin panel: ' + esc(e.message) + '</div>'; });
})();
