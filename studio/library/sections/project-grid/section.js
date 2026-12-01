/* project-grid */
(() => {
  const one = 'Showing 1 project', many = n => 'Showing ' + n + ' projects';
  const per = s => +s.dataset.first || (matchMedia('(min-width: 1024px)').matches ? 12 : matchMedia('(min-width: 768px)').matches ? 9 : 6);
  document.querySelectorAll('[data-wk]').forEach(s => {
    const st = { type: '', area: '', shown: per(s) };
    const items = [...s.querySelectorAll('[data-grid] > li')];
    const count = s.querySelector('[data-count]'), more = s.querySelector('[data-more]'), empty = s.querySelector('[data-empty]');
    const hits = () => items.filter(li => (!st.type || li.dataset.type === st.type) && (!st.area || li.dataset.area === st.area));
    const render = () => {
      const hit = hits();
      items.forEach(li => { li.hidden = true; });
      hit.forEach((li, i) => { li.hidden = i >= st.shown; });
      count.textContent = hit.length === 1 ? one : many(hit.length);
      more.parentElement.hidden = hit.length <= st.shown;
      empty.hidden = hit.length > 0;
      s.querySelectorAll('select[data-f]').forEach(x => { x.value = st[x.dataset.f]; });
      s.querySelectorAll('button[data-f]').forEach(b => b.setAttribute('aria-pressed', st[b.dataset.f] === b.dataset.v));
    };
    const set = (k, v) => { st[k] = v; st.shown = per(s); render(); };
    s.querySelectorAll('select[data-f]').forEach(x => x.addEventListener('change', () => set(x.dataset.f, x.value)));
    s.querySelectorAll('button[data-f]').forEach(b => b.addEventListener('click', () => {
      set(b.dataset.f, b.dataset.v);
      const row = b.parentElement;
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: b.offsetLeft - 20, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    more.addEventListener('click', () => {
      const next = hits()[st.shown];
      st.shown += per(s); render(); next?.querySelector('a')?.focus({ preventScroll: true });
    });
    s.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => { st.type = ''; st.area = ''; st.shown = per(s); render(); }));
    render();
  });
})();
