/* Fields: checking answers, at the moment the form's data-f-validate asks for.
   - "submit": nothing is checked until Send (GOV.UK: errors only after the person asks to continue).
   - "leave":  a field is checked when the person leaves it, and only if they typed something or it was required
               and they have tried to send; once wrong, it is re-checked on every key so the error goes the moment
               it is fixed (Baymard 2017: avoid premature validation, remove errors as soon as corrected;
               Wroblewski 2009: "after" beat "before and while").
   - "live":   as "leave", plus a check after a 700 ms pause in typing, for answers with a strict shape.
   On Send, every field is checked; a summary at the top lists each problem as a link to its field, and gets focus
   (GOV.UK error summary). Error text is tied to the field with aria-describedby and aria-invalid.
   Rules are plain: required, email, phone (10+ digits), postal code (Canadian A1A 1A1 or US 12345). Messages say
   what to do, not what went wrong (GOV.UK error message pattern). */
(() => {
  const RULES = {
    name:   v => v.trim().length >= 2 || 'Enter your full name',
    email:  v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter an email address like name@example.com',
    phone:  v => v.replace(/\D/g, '').length >= 10 || 'Enter a phone number with the area code, like 416 555 0123',
    postal: v => /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$|^\d{5}(-\d{4})?$/.test(v.trim()) || 'Enter a postal code like M5V 2T6, or a ZIP code like 98101',
    choice: v => !!v || 'Choose the type of project',
    text:   v => v.trim().length >= 10 || 'Tell us a little more, at least 10 characters'
  };
  const ALERT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/></svg>';
  const fieldOf = el => el.closest('.f');
  const check = (f, show) => {
    const inp = f.querySelector('.f-in'), err = f.querySelector('.f-err'), v = inp.value;
    const req = inp.required || inp.getAttribute('aria-required') === 'true';
    let msg = true;
    if (!v.trim()) msg = req ? (inp.dataset.empty || RULES[inp.dataset.rule || 'text'](v)) : true;
    else if (inp.dataset.rule) msg = RULES[inp.dataset.rule](v);
    const bad = msg !== true;
    if (show) {
      f.classList.toggle('is-bad', bad); f.classList.toggle('is-good', !bad && !!v.trim());
      inp.setAttribute('aria-invalid', bad);
      if (bad) { err.innerHTML = ALERT + `<span><span class="f-sr">Error: </span>${msg}</span>`; err.hidden = false; }
      else { err.hidden = true; err.textContent = ''; }
    }
    return bad ? msg : null;
  };
  const mode = el => (el.closest('.f-form') || {}).dataset?.fValidate || 'leave';
  const timers = new WeakMap();
  document.addEventListener('focusout', e => {
    const inp = e.target.closest && e.target.closest('.f-form .f-in'); if (!inp) return;
    const f = fieldOf(inp); const m = mode(inp);
    if (m === 'submit' && !f.classList.contains('is-bad')) return;
    if (!inp.value.trim() && !inp.form?.dataset.tried) { f.classList.remove('is-good'); return; }   /* leaving a blank field alone is not a mistake yet */
    check(f, true);
  });
  document.addEventListener('input', e => {
    const inp = e.target.closest && e.target.closest('.f-form .f-in'); if (!inp) return;
    const f = fieldOf(inp), m = mode(inp);
    if (f.classList.contains('is-bad')) { if (!check(f, false)) check(f, true); return; }   /* clear the error the moment it is fixed */
    if (m === 'live') { clearTimeout(timers.get(inp)); timers.set(inp, setTimeout(() => { if (inp.value.trim()) check(f, true); }, 700)); }
    if (f.classList.contains('is-good') && check(f, false)) f.classList.remove('is-good');
  });
  document.addEventListener('change', e => { const inp = e.target.closest && e.target.closest('.f-form select.f-in'); if (inp && mode(inp) !== 'submit') check(fieldOf(inp), true); });
  document.addEventListener('submit', e => {
    const form = e.target.closest('.f-form'); if (!form) return;
    e.preventDefault(); form.dataset.tried = '1';
    const probs = [...form.querySelectorAll('.f')].filter(f => f.querySelector('.f-in')).map(f => [f, check(f, true)]).filter(([, m]) => m);
    const sum = form.querySelector('.f-sum');
    if (probs.length) {
      if (sum) {
        sum.querySelector('ul').innerHTML = probs.map(([f, m]) => `<li><a href="#${f.querySelector('.f-in').id}">${m}</a></li>`).join('');
        sum.hidden = false; sum.focus();
      } else probs[0][0].querySelector('.f-in').focus();
      return;
    }
    if (sum) sum.hidden = true;
    const b = e.submitter || form.querySelector('[type="submit"]');
    if (b && window.btnBusy) { window.btnBusy(b, 'Sending…'); setTimeout(() => window.btnSent(b, 'Sent. We’ll reply within a day'), 900); }
  });
  document.addEventListener('click', e => { const a = e.target.closest('.f-sum a'); if (!a) return; e.preventDefault();
    const el = document.getElementById(a.getAttribute('href').slice(1)); el.focus(); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  /* a reset clears every state too */
  document.addEventListener('reset', e => { const form = e.target.closest('.f-form'); if (!form) return; delete form.dataset.tried;
    setTimeout(() => form.querySelectorAll('.f').forEach(f => { f.classList.remove('is-bad', 'is-good'); const er = f.querySelector('.f-err'); if (er) { er.hidden = true; er.textContent = ''; } f.querySelector('.f-in')?.removeAttribute('aria-invalid'); }), 0);
    const sum = form.querySelector('.f-sum'); if (sum) sum.hidden = true;
    form.querySelectorAll('.btn').forEach(b => window.btnReset && window.btnReset(b)); });
  window.fieldCheck = check;
})();
