(function () {
  var f = document.getElementById('login'), err = document.getElementById('err'), go = document.getElementById('go');
  var t = document.querySelector('.pw-t'), pw = f.elements.password;
  t.addEventListener('click', function () { var show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; t.textContent = show ? 'Hide' : 'Show'; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    err.hidden = true;
    if (!f.elements.email.value || !pw.value) { err.textContent = 'Enter your email and password.'; err.hidden = false; return; }
    go.disabled = true; go.textContent = 'Signing in…';
    fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'TraceAdmin' }, body: JSON.stringify({ email: f.elements.email.value, password: pw.value }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.j.error || 'Sign-in failed.');
        location.href = res.j.mustChange ? '/admin#/account?first=1' : '/admin';
      })
      .catch(function (e) { err.textContent = e.message || 'Sign-in failed.'; err.hidden = false; go.disabled = false; go.textContent = 'Sign in'; });
  });
})();
