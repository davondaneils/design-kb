/* Library core: current year, button light, nav. */
document.querySelectorAll('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });
(() => {
  const play = b => { if (!b.classList.contains('play')) b.classList.add('play'); };
  document.addEventListener('pointerover', e => {
    const b = e.target.closest && e.target.closest('.btn:not(.line):not(.ghost), [data-wall-light]');
    if (b && e.pointerType !== 'touch' && !b.contains(e.relatedTarget)) play(b);
  });
  document.addEventListener('focusin', e => {
    const b = e.target.closest && e.target.closest('.btn:not(.line):not(.ghost), [data-wall-light]');
    if (b && b.matches(':focus-visible')) play(b);
  });
  document.addEventListener('animationend', e => {
    if (e.animationName === 'the client-wall-light') e.target.classList.remove('play');
  });
})();
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll('.vnav').forEach(nav => {
    const isStatic = nav.classList.contains('is-static');
    if (!isStatic) {
      const after = nav.dataset.capsuleAfter ? document.querySelector(nav.dataset.capsuleAfter) : null;
      const at = nav.dataset.capsuleAt ? document.querySelector(nav.dataset.capsuleAt) : null;
      const limit = () => at ? Math.max(80, at.getBoundingClientRect().top + scrollY - innerHeight) : after ? Math.max(80, after.offsetTop + after.offsetHeight - 96) : 80;
      const onScroll = () => {
        nav.classList.toggle('is-capsule', scrollY >= limit());
        if (!calm) {
          const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
          nav.style.setProperty('--vnav-sheen-x', (100 - p * 100).toFixed(1) + '%');
        }
      };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      onScroll();
    }
    const btn = nav.querySelector('[data-vnav-mega]');
    const mega = btn && document.getElementById(btn.getAttribute('aria-controls'));
    if (btn && mega) {
      const set = open => { mega.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
      let t = 0, hoverAt = 0;
      btn.addEventListener('click', e => { e.stopPropagation(); set(!mega.hidden && Date.now() - hoverAt < 800 ? true : mega.hidden); });
      if (fine && !isStatic) {
        [btn.parentNode, mega].forEach(el => {
          el.addEventListener('mouseenter', () => { clearTimeout(t); if (mega.hidden) hoverAt = Date.now(); set(true); });
          el.addEventListener('mouseleave', () => { t = setTimeout(() => set(false), 180); });
        });
      }
      if (!isStatic) {
        document.addEventListener('click', e => { if (!mega.contains(e.target) && e.target !== btn) set(false); });
        nav.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) set(false); });
      }
      nav.addEventListener('keydown', e => { if (e.key === 'Escape' && !mega.hidden) { set(false); btn.focus(); } });
      const inMenu = () => [...mega.querySelectorAll('a')];
      const nextLink = () => btn.closest('li').nextElementSibling?.querySelector('a, button');
      btn.addEventListener('keydown', e => {
        if (e.key === 'Tab' && !e.shiftKey && !mega.hidden) { e.preventDefault(); inMenu()[0].focus(); }
      });
      mega.addEventListener('keydown', e => {
        if (e.key !== 'Tab') return;
        const f = inMenu();
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); btn.focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1] && nextLink()) { e.preventDefault(); set(false); nextLink().focus(); }
      });
      const links = [...mega.querySelectorAll('.vnav-mega-list a')];
      const pics = [...mega.querySelectorAll('.vnav-mega-pic img')];
      const cap = mega.querySelector('.vnav-mega-cap');
      const q = cap.querySelector('q'), who = cap.querySelector('b'), what = cap.querySelector('figcaption span');
      let cur = -1, ct = 0;
      const put = d => { q.textContent = d.q; who.textContent = d.n; what.textContent = d.p; cap.classList.toggle('is-todo', d.todo === 'true'); };
      const show = i => {
        links.forEach((a, k) => a.classList.toggle('on', k === i));
        pics.forEach((p, k) => p.classList.toggle('on', k === i));
        if (i === cur) return; cur = i;
        const d = links[i].dataset;
        if (calm) return put(d);
        cap.classList.add('swap'); clearTimeout(ct);
        ct = setTimeout(() => { put(d); cap.classList.remove('swap'); }, 140);
      };
      links.forEach((a, i) => { a.addEventListener('mouseenter', () => show(i)); a.addEventListener('focus', () => show(i)); });
      show(Number(mega.dataset.start || 0));
    }
  });
  document.querySelectorAll('[data-vnav-open]').forEach(opener => {
    const sheet = document.getElementById(opener.getAttribute('aria-controls'));
    if (!sheet) return;
    const nav = opener.closest('.vnav');
    sheet.querySelectorAll('.vnav-big li').forEach((li, i) => li.style.setProperty('--i', i));
    const isOpen = () => !sheet.hidden;
    const set = open => {
      sheet.hidden = !open; document.documentElement.style.overflow = open ? 'hidden' : '';
      if (nav) nav.classList.toggle('is-menu-open', open);
      opener.setAttribute('aria-expanded', String(open)); opener.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    };
    opener.addEventListener('click', () => set(!isOpen()));
    sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => {
      if (!isOpen()) return;
      if (e.key === 'Escape') { set(false); opener.focus(); return; }
      if (e.key !== 'Tab') return;
      const f = [nav && nav.querySelector('.vnav-logo'), opener, ...sheet.querySelectorAll('a, button')].filter(el => el && el.getClientRects().length);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
    });
  });
})();
(() => {
  const film = document.querySelector('video.film');
  if (!film) return;
  const play = () => { film.muted = true; const p = film.play(); if (p) p.catch(() => {}); };
  play();
  ['pointerdown', 'keydown', 'scroll'].forEach(t => addEventListener(t, play, { once: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  const sec = document.querySelector('.hero'), track = sec.querySelector('.track'), pin = sec.querySelector('.pin'), slot = sec.querySelector('.slot'), stage = sec.querySelector('.stage'), head = sec.querySelector('.head'), sub = sec.querySelector('.sub');
  const wide = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
  let p = 0, on = false;
  const clear = () => { [stage, head, sub].forEach(e => e.removeAttribute('style')); on = false; };
  const loop = () => {
    requestAnimationFrame(loop);
    if (!wide.matches) { if (on) clear(); p = 0; return; }
    const span = track.offsetHeight - innerHeight;
    const target = span > 0 ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / span)) : 0;
    const next = Math.abs(target - p) < .0004 ? target : p + (target - p) * .1;
    if (next === p && on === (p > 0)) return;
    p = next;
    if (p <= 0) { clear(); return; }
    on = true;
    const g = pin.getBoundingClientRect(), r = slot.getBoundingClientRect(), nav = innerWidth >= 1024 ? 88 : 64, m = (a, b) => (a + (b - a) * p).toFixed(1) + 'px';
    stage.style.cssText = 'animation:none;position:absolute;z-index:2;left:' + m(r.left - g.left, 0) + ';top:' + m(r.top - g.top, nav) + ';width:' + m(r.width, g.width) + ';height:' + m(r.height, g.height - nav) + ';border-radius:' + m(12, 0);
    head.style.cssText = 'transform:translateY(' + (-30 * p).toFixed(2) + '%);opacity:' + (1 - p).toFixed(3);
    const f = Math.min(1, p / .3);
    sub.style.cssText = 'transform:translateY(' + (40 * f).toFixed(1) + 'px);opacity:' + (1 - f).toFixed(3) + (f >= 1 ? ';visibility:hidden' : '');
  };
  requestAnimationFrame(loop);
})();
