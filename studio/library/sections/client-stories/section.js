/* client-stories */
document.documentElement.classList.add('js');
(() => {
  document.querySelectorAll('[data-stories]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role=tab]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const list = root.querySelector('[role=tablist]');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const show = (k, focus, user) => {
    tabs.forEach((t, j) => { const on = j === k; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; panels[j].hidden = !on; });
    if (focus) tabs[k].focus({ preventScroll: true });
    if (user && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tabs[k].offsetLeft - (list.clientWidth - tabs[k].offsetWidth) / 2, behavior: still.matches ? 'auto' : 'smooth' });
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => show(k, false, true));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { show((k + d + tabs.length) % tabs.length, true, true); e.preventDefault(); }
    });
  });
  show(0);
  });
})();
(() => {
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const marquee = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--duration-marquee')) || 48;
  const strips = [...document.querySelectorAll('.st-strip')].map((el) => {
    const run = el.querySelector('.st-run');
    const n = parseFloat(run.style.getPropertyValue('--n')) || 4;
    el.classList.add('st-drag');
    const s = { el, run, n, x: 0, v: 0, held: false, hover: false, focus: false, last: 0, lastX: 0 };
    const set = () => run.firstElementChild.getBoundingClientRect().width;
    s.set = set;
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') s.hover = true; });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') s.hover = false; });
    el.addEventListener('focus', () => { s.focus = el.matches(':focus-visible'); });
    el.addEventListener('blur', () => { s.focus = false; });
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      s.held = true; s.v = 0; s.startX = s.lastX = e.clientX; s.startY = e.clientY; s.last = performance.now();
      el.setPointerCapture(e.pointerId); el.classList.add('st-dragging');
    });
    el.addEventListener('pointermove', (e) => {
      if (!s.held) return;
      const now = performance.now(), dx = e.clientX - s.lastX, dt = Math.max(now - s.last, 1);
      s.x += dx; s.v = 0.8 * (dx / dt * 1000) + 0.2 * s.v; s.lastX = e.clientX; s.last = now;
    });
    const end = () => { if (!s.held) return; s.held = false; el.classList.remove('st-dragging'); if (performance.now() - s.last > 80) s.v = 0; };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
    el.addEventListener('keydown', (e) => {
      const d = { ArrowRight: -1, ArrowLeft: 1 }[e.key];
      if (!d) return;
      const li = run.querySelector('li'); s.nudge = (s.nudge || 0) + d * (li.getBoundingClientRect().width + parseFloat(getComputedStyle(run.firstElementChild).gap || 0));
      e.preventDefault(); e.stopPropagation();
    });
    return s;
  });
  let prev = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - prev) / 1000, 0.05); prev = now;
    for (const s of strips) {
      if (!s.el.offsetParent) continue;
      const w = s.set(); if (!w) continue;
      const pace = -w / (marquee / 4 * s.n);
      if (!s.held) {
        if (s.nudge) { const step = s.nudge * Math.min(1, dt * 10); s.x += step; s.nudge -= step; if (Math.abs(s.nudge) < 0.5) { s.x += s.nudge; s.nudge = 0; } }
        else {
          s.v *= Math.exp(-dt * 4);
          const target = s.hover || s.focus ? 0 : pace;
          s.x += (s.v + target) * dt;
          if (Math.abs(s.v) < 1) s.v = 0;
        }
      }
      s.x = ((s.x % w) - w) % w;
      s.run.style.transform = `translate3d(${s.x}px,0,0)`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
