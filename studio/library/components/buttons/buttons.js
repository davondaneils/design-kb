/* Buttons: hover light and press feel for .btn and .btn2 (see buttons.css for the options).
   The press option is read from the nearest [data-btn-press] ancestor at press time, so one page can mix areas.
   Each press shows for at least 90 ms, so a quick tap on a phone still reads as a press. Holding keeps it down;
   sliding off cancels. Reduced motion: a plain press, no light, unless the page sets data-btn-demo-motion on <html>. */
(() => {
  const SEL = '.btn, .btn2';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduce.matches && !root.hasAttribute('data-btn-demo-motion');
  const slow = () => Number(getComputedStyle(root).getPropertyValue('--slow')) || 1;
  const ms = n => n * slow();
  const opt = (b, name, dflt) => (b.closest(`[data-btn-${name}]`) || root).getAttribute(`data-btn-${name}`) || dflt;
  const MIN_HOLD = 90;
  const blocked = b => b.disabled || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('aria-busy') === 'true' || b.classList.contains('is-sent');

  /* Hover light: plays once per hover or keyboard focus and always finishes. */
  const play = b => { if (!blocked(b) && !still() && opt(b, 'hover', 'light') === 'light' && !b.classList.contains('play')) b.classList.add('play'); };
  document.addEventListener('pointerover', e => {
    const b = e.target.closest && e.target.closest(SEL);
    if (b && e.pointerType !== 'touch' && !b.contains(e.relatedTarget)) play(b);
  });
  document.addEventListener('focusin', e => { const b = e.target.closest && e.target.closest(SEL); if (b && b.matches(':focus-visible')) play(b); });
  document.addEventListener('animationend', e => { if (e.animationName === 'lib-wall-light') e.target.classList.remove('play'); });

  /* Light from the finger */
  const ripple = (b, x, y) => {
    const r = b.getBoundingClientRect(), px = x - r.left, py = y - r.top;
    const size = 2 * Math.hypot(Math.max(px, r.width - px), Math.max(py, r.height - py));
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `left:${px}px;top:${py}px;width:${size}px;height:${size}px`;
    b.appendChild(s); b._rip = s;
    b._ripIn = s.animate([{ transform: 'translate(-50%,-50%) scale(.05)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'translate(-50%,-50%) scale(.32)', opacity: 1 }],
      { duration: ms(260), easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' });
  };
  const rippleOut = (b, cancel) => {
    const s = b._rip; if (!s) return; b._rip = null;
    const cs = getComputedStyle(s), from = { transform: cs.transform, opacity: cs.opacity };
    const midway = b._ripIn && b._ripIn.playState === 'running';
    s.getAnimations().forEach(a => a.cancel());
    const a = cancel ? s.animate([from, { opacity: 0 }], { duration: ms(150), fill: 'forwards' })
      : s.animate([from, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-50%) scale(1.1)', opacity: 0 }],
          midway ? { duration: ms(420), easing: 'cubic-bezier(0,0.55,0.45,1)', fill: 'forwards' } : { duration: ms(340), easing: 'cubic-bezier(0.4,0,0.9,0.6)', fill: 'forwards' });
    a.onfinish = () => s.remove();
  };

  /* Wall light on tap: glides in and rests in the middle while held, carries on out the right on release. */
  const MID = 205, END = 410, SK = 'skewX(-24deg) ';
  const lightEl = b => b.querySelector(':scope > .light') || b.insertAdjacentElement('afterbegin', Object.assign(document.createElement('span'), { className: 'light' }));
  const lightIn = b => {
    const l = lightEl(b); l.getAnimations().forEach(a => a.cancel());
    b._in = l.animate([{ transform: SK + 'translateX(0)', opacity: 0 }, { opacity: 1, offset: .35 }, { transform: SK + `translateX(${MID}%)`, opacity: 1 }],
      { duration: ms(260), easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' });
  };
  const lightOut = (b, cancel) => {
    const l = lightEl(b), cs = getComputedStyle(l), from = { transform: cs.transform, opacity: cs.opacity };
    const midway = b._in && b._in.playState === 'running';
    l.getAnimations().forEach(a => a.cancel());
    if (cancel) { l.animate([from, { opacity: 0 }], { duration: ms(150), fill: 'forwards' }); return; }
    l.animate([from, { transform: SK + `translateX(${END}%)`, opacity: 1 }],
      midway ? { duration: ms(420), easing: 'cubic-bezier(0,0.55,0.45,1)', fill: 'forwards' } : { duration: ms(340), easing: 'cubic-bezier(0.4,0,0.9,0.6)', fill: 'forwards' });
  };

  const release = b => {
    const fx = b._fx;
    if (fx === 'pop') b.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1.04)', offset: .45 }, { transform: 'scale(.99)', offset: .75 }, { transform: 'scale(1)' }],
      { duration: ms(450), easing: 'cubic-bezier(0.22,1,0.36,1)' });
    if (fx === 'halo') {
      const cs = getComputedStyle(b), c = b.classList.contains('btn') ? cs.getPropertyValue('--color-primary').trim() : cs.color;
      const ring = (w, a) => `0 0 0 ${w}px color-mix(in srgb, ${c} ${a}%, transparent)`;
      const base = getComputedStyle(b).boxShadow; const pre = base && base !== 'none' ? base + ', ' : '';
      b.animate([{ boxShadow: pre + ring(0, 90) }, { boxShadow: pre + ring(10, 45), offset: .4 }, { boxShadow: pre + ring(22, 0) }],
        { duration: ms(650), easing: 'cubic-bezier(0,0.55,0.45,1)' });
    }
    if (fx === 'arrow') { const s = b.querySelector('svg'); if (s) s.animate([{ transform: 'translateX(-2px)', opacity: 1 }, { transform: 'translateX(36px)', opacity: 0, offset: .4, easing: 'steps(1,end)' },
      { transform: 'translateX(-28px)', opacity: 0, offset: .42 }, { transform: 'translateX(0)', opacity: 1 }], { duration: ms(560), easing: 'cubic-bezier(0.4,0,1,1)' }); }
  };

  const down = (b, x, y) => {
    if (blocked(b)) return;
    b._fx = still() ? 'sink' : opt(b, 'press', 'sink');
    b._t = performance.now(); b._active = true; b._out = false; b.classList.add('down');
    if (b._fx === 'sweep') lightIn(b);
    if (b._fx === 'finger') ripple(b, x, y);
  };
  const up = cancel => document.querySelectorAll('.btn, .btn2').forEach(b => {
    if (!b._active) return; b._active = false;
    const off = cancel || b._out;
    setTimeout(() => {
      b.classList.remove('down');
      if (b._fx === 'sweep') lightOut(b, off);
      if (b._fx === 'finger') rippleOut(b, off);
      if (!off && !still()) release(b);
    }, Math.max(0, ms(MIN_HOLD) - (performance.now() - b._t)));
  });
  /* Slide-off: touch keeps the pointer captured, so :active and pointerout cannot tell when a finger leaves.
     Hit-test on every move instead; leaving shows the button up (the click is cancelled by the browser),
     coming back shows it pressed again (React Aria, Building a Button part 1; WCAG 2.5.2 Pointer Cancellation). */
  document.addEventListener('pointermove', e => {
    document.querySelectorAll('.btn.down, .btn2.down, .btn.off, .btn2.off').forEach(b => {
      if (!b._active) return;
      const r = b.getBoundingClientRect(), inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside === !b._out) return;
      b._out = !inside; b.classList.toggle('down', inside); b.classList.toggle('off', !inside);
      if (b._fx === 'sweep') inside ? lightIn(b) : lightOut(b, true);
      if (b._fx === 'finger' && !inside) rippleOut(b, true);
    });
  }, { passive: true });
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest(SEL); if (b && e.button <= 0) down(b, e.clientX, e.clientY); });
  document.addEventListener('pointerup', () => { up(false); document.querySelectorAll('.btn.off, .btn2.off').forEach(b => b.classList.remove('off')); });
  document.addEventListener('pointercancel', () => up(true));
  /* Keyboard: buttons answer Space and Enter, links only Enter (WAI-ARIA APG). A held key repeats: ignore it. */
  const keys = b => b.matches('a:not([role="button"])') ? ['Enter'] : [' ', 'Enter'];
  document.addEventListener('keydown', e => {
    const b = e.target.closest && e.target.closest(SEL);
    if (b && keys(b).includes(e.key) && !e.repeat) { const r = b.getBoundingClientRect(); down(b, r.left + r.width / 2, r.top + r.height / 2); }
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(false); });

  /* Unavailable (aria-disabled) and busy buttons stay focusable so screen readers can find them and say why,
     but a click does nothing (USWDS disabled-states research 2023; Smashing Magazine 2021). */
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest(SEL); if (b && blocked(b)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  /* Sending and sent. Add data-btn-send to a form's submit button: the first submit locks it (no double sends,
     GOV.UK and NHS preventDoubleClick), shows "Sending..." with a spinner, then the page calls
     btnSent(button) or btnReset(button). The width is held so nothing jumps. */
  const SPIN = '<svg class="spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  /* Screen readers do not announce a button's label changing, so each step is also said in a polite status
     region: the form's own [role="status"] if it has one, else a visually hidden one made beside the button. */
  const say = (b, text) => {
    let r = (b.form || b.parentElement).querySelector('[role="status"]');
    if (!r) { r = document.createElement('span'); r.setAttribute('role', 'status'); r.className = 'btn-sr'; b.after(r); }
    r.textContent = text;
  };
  window.btnBusy = (b, text = 'Sending\u2026') => {
    b._orig = b._orig || { html: b.innerHTML, w: b.style.minWidth };
    b.style.minWidth = b.getBoundingClientRect().width + 'px';
    b.setAttribute('aria-busy', 'true'); b.classList.remove('is-sent');
    b.innerHTML = `<span class="lbl">${text}</span>${SPIN}`; say(b, text);
  };
  window.btnSent = (b, text = 'Sent') => { b.removeAttribute('aria-busy'); b.classList.add('is-sent'); b.innerHTML = `<span class="lbl">${text}</span>${CHECK}`; say(b, text); };
  window.btnReset = b => { if (!b._orig) return; b.innerHTML = b._orig.html; b.style.minWidth = b._orig.w; b.removeAttribute('aria-busy'); b.classList.remove('is-sent'); b._orig = null; };
  document.addEventListener('submit', e => {
    const b = e.submitter && e.submitter.matches('[data-btn-send]') ? e.submitter : e.target.querySelector('[data-btn-send]');
    if (!b) return;
    if (blocked(b)) { e.preventDefault(); return; }
    window.btnBusy(b);
  }, true);
})();
