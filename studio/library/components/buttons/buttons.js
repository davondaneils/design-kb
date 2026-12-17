/* Buttons: behaviour only, no effects. Every look lives in buttons.css; this file makes the press honest.
   - A press shows for at least 90 ms, so a quick tap on a phone still reads (NN/g button states: within 100 to 150 ms).
   - Sliding a finger off cancels and shows the button up; sliding back presses it again (WCAG 2.2 SC 2.5.2;
     React Aria, Building a Button part 1: touch keeps the pointer captured, so hit-test every move).
   - Buttons answer Space and Enter, links only Enter; a held key repeats and is ignored (WAI-ARIA APG).
   - Unavailable and busy buttons stay focusable but a click does nothing (USWDS disabled-states research 2023).
   - A form's [data-btn-send] button locks on the first submit (GOV.UK and NHS preventDoubleClick). */
(() => {
  const SEL = '.btn';
  const MIN_HOLD = 90;
  const blocked = b => b.disabled || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('aria-busy') === 'true' || b.classList.contains('is-sent');
  const live = new Set();

  const down = b => { if (blocked(b)) return; b._t = performance.now(); b._out = false; live.add(b); b.classList.add('down'); };
  const up = () => live.forEach(b => {
    live.delete(b);
    setTimeout(() => b.classList.remove('down', 'off'), Math.max(0, MIN_HOLD - (performance.now() - b._t)));
  });

  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest(SEL); if (b && e.button <= 0) down(b); });
  document.addEventListener('pointermove', e => live.forEach(b => {
    const r = b.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (inside === !b._out) return;
    b._out = !inside; b.classList.toggle('down', inside); b.classList.toggle('off', !inside);
  }), { passive: true });
  document.addEventListener('pointerup', up);
  document.addEventListener('pointercancel', up);

  const keys = b => b.matches('a:not([role="button"])') ? ['Enter'] : [' ', 'Enter'];
  document.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest(SEL); if (b && !e.repeat && keys(b).includes(e.key)) down(b); });
  document.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(); });

  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest(SEL); if (b && blocked(b)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  /* Sending and sent: width held so nothing jumps; each step also goes to a polite status region,
     because a label change alone is not announced by screen readers. */
  const SPIN = '<svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const say = (b, text) => {
    let r = (b.form || b.parentElement).querySelector('[role="status"]');
    if (!r) { r = document.createElement('span'); r.setAttribute('role', 'status'); r.className = 'btn-sr'; b.after(r); }
    r.textContent = text;
  };
  window.btnBusy = (b, text = 'Sending…') => {
    b._orig = b._orig || { html: b.innerHTML, w: b.style.minWidth };
    b.style.minWidth = b.getBoundingClientRect().width + 'px';
    b.setAttribute('aria-busy', 'true'); b.classList.remove('is-sent');
    b.innerHTML = `<span>${text}</span>${SPIN}`; say(b, text);
  };
  window.btnSent = (b, text = 'Sent') => { b.removeAttribute('aria-busy'); b.classList.add('is-sent'); b.innerHTML = `<span>${text}</span>${CHECK}`; say(b, text); };
  window.btnReset = b => { if (!b._orig) return; b.innerHTML = b._orig.html; b.style.minWidth = b._orig.w; b.removeAttribute('aria-busy'); b.classList.remove('is-sent'); b._orig = null; };
  document.addEventListener('submit', e => {
    const b = e.submitter && e.submitter.matches('[data-btn-send]') ? e.submitter : e.target.querySelector('[data-btn-send]');
    if (!b) return;
    if (blocked(b)) { e.preventDefault(); return; }
    window.btnBusy(b);
  }, true);
})();
