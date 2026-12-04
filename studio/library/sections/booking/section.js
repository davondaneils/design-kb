/* booking */
(() => {
  const all = () => document.querySelectorAll('.select');
  const closeAll = except => all().forEach(s => { if (s !== except && s._close) s._close(); });
  all().forEach(sel => {
    const btn = sel.querySelector('.select-btn'), list = sel.querySelector('.list'), val = btn.querySelector('.val'), hidden = sel.querySelector('input[type=hidden]');
    const opts = () => [...list.querySelectorAll('[role=option]')];
    let active = -1, typed = '', at = 0;
    const setActive = i => { const o = opts(); active = (i + o.length) % o.length; o.forEach((el, k) => el.classList.toggle('active', k === active)); list.setAttribute('aria-activedescendant', o[active].id); o[active].scrollIntoView({ block:'nearest' }); };
    const choose = o => { opts().forEach(x => x.setAttribute('aria-selected', String(x === o))); val.textContent = o.dataset.v; val.classList.remove('ph'); if (hidden) { hidden.value = o.dataset.v; hidden.dispatchEvent(new Event('change', { bubbles:true })); } };
    const open = () => { closeAll(sel); list.hidden = false; btn.setAttribute('aria-expanded', 'true'); const c = opts().findIndex(o => o.getAttribute('aria-selected') === 'true'); setActive(c >= 0 ? c : 0); list.focus(); };
    const close = (refocus = true) => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (refocus) btn.focus(); };
    sel._close = () => close(false);
    btn.addEventListener('click', () => list.hidden ? open() : close());
    btn.addEventListener('keydown', e => { if (['ArrowDown','ArrowUp','Enter',' '].includes(e.key)) { e.preventDefault(); open(); } });
    list.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) { choose(o); close(); } });
    list.addEventListener('mousemove', e => { const o = e.target.closest('[role=option]'); if (o) setActive(opts().indexOf(o)); });
    list.addEventListener('keydown', e => {
      const o = opts();
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
      else if (e.key === 'End') { e.preventDefault(); setActive(o.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(o[active]); close(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') close(false);
      else if (e.key.length === 1) { const now = Date.now(); typed = (now - at > 600 ? '' : typed) + e.key.toLowerCase(); at = now; const k = o.findIndex(x => x.dataset.v.toLowerCase().startsWith(typed)); if (k >= 0) setActive(k); }
    });
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.select')) closeAll(); });
})();
(() => {
  const ICON = { spin: '<svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.2-8.56"/></svg>', check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' };
  document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const b = f.querySelector('.btn'), lbl = b.querySelector('.lbl'), st = f.querySelector('.form-status');
    if (b.getAttribute('aria-busy') === 'true' || b.classList.contains('is-sent')) return;
    b.style.minWidth = b.offsetWidth + 'px';
    b.setAttribute('aria-busy', 'true'); lbl.textContent = 'Sending…'; b.querySelector('svg').outerHTML = ICON.spin;
    setTimeout(() => {
      b.removeAttribute('aria-busy'); b.classList.add('is-sent'); lbl.textContent = 'Sent'; b.querySelector('svg').outerHTML = ICON.check;
      st.textContent = 'Thanks, we have your details. One moment…';
    }, 1200);
  }));
})();
