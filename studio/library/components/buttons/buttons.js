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

  /* Hover light: plays once per hover or keyboard focus and always finishes. */
  const play = b => { if (!still() && opt(b, 'hover', 'light') === 'light' && !b.classList.contains('play')) b.classList.add('play'); };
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
    if (b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    b._fx = still() ? 'sink' : opt(b, 'press', 'sink');
    b._t = performance.now(); b._active = true; b.classList.add('down');
    if (b._fx === 'sweep') lightIn(b);
    if (b._fx === 'finger') ripple(b, x, y);
  };
  const up = cancel => document.querySelectorAll('.btn.down, .btn2.down').forEach(b => {
    if (!b._active) return; b._active = false;
    setTimeout(() => {
      b.classList.remove('down');
      if (b._fx === 'sweep') lightOut(b, cancel);
      if (b._fx === 'finger') rippleOut(b, cancel);
      if (!cancel && !still()) release(b);
      b.dispatchEvent(new CustomEvent('btn:pressed', { bubbles: true, detail: { cancel } }));
    }, Math.max(0, ms(MIN_HOLD) - (performance.now() - b._t)));
  });
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest(SEL); if (b && e.button <= 0) down(b, e.clientX, e.clientY); });
  document.addEventListener('pointerup', () => up(false));
  document.addEventListener('pointercancel', () => up(true));
  document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn.down, .btn2.down'); if (b && !b.contains(e.relatedTarget) && e.pointerType !== 'touch') up(true); });
  document.addEventListener('keydown', e => {
    const b = e.target.closest && e.target.closest(SEL);
    if (b && (e.key === ' ' || e.key === 'Enter') && !e.repeat) { const r = b.getBoundingClientRect(); down(b, r.left + r.width / 2, r.top + r.height / 2); }
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(false); });
})();
