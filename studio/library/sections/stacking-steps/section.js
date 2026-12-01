/* stacking-steps */
document.querySelectorAll('[data-stack]').forEach(function (stack) {
  var cards = [].slice.call(stack.children), reduce = matchMedia('(prefers-reduced-motion: reduce)'), tops = [], travel = [], z = 1, ticking = false;
  function measure() {
    if (!stack.offsetWidth) return;
    z = stack.getBoundingClientRect().width / stack.offsetWidth || 1;
    cards.forEach(function (c) { c.style.minHeight = ''; });
    var cs = getComputedStyle(stack), gap = parseFloat(cs.rowGap) || 0, even = cs.getPropertyValue('--pk-even').trim() === '1', clear = parseFloat(cs.scrollMarginTop) || 0, offs = [0], h = [];
    cards.forEach(function (c, i) { if (i) offs[i] = offs[i - 1] + cards[i - 1].querySelector('.pk-top').offsetHeight; });
    var nat = cards.map(function (c) { return c.offsetHeight; });
    var tallest = Math.max.apply(null, nat), pile = even ? offs[cards.length - 1] + tallest : Math.max.apply(null, nat.map(function (n, i) { return n + offs[i]; }));
    var shift = Math.min(0, window.innerHeight / z - clear - gap * 2 - pile);
    cards.forEach(function (c, i) {
      h[i] = even ? tallest : pile - offs[i];
      c.style.minHeight = h[i] + 'px';
      tops[i] = clear + gap + offs[i] + shift; c.style.top = tops[i] + 'px';
      travel[i] = i ? h[i - 1] + gap - (offs[i] - offs[i - 1]) : 1;
    });
    paint();
  }
  function paint() {
    ticking = false;
    if (!stack.hasAttribute('data-depth') || !stack.offsetWidth) return;
    var y = cards.map(function (c) { return c.getBoundingClientRect().top / z; });
    cards.forEach(function (c, i) {
      var cover = 0;
      for (var j = i + 1; j < cards.length; j++) cover += Math.max(0, Math.min(1, 1 - (y[j] - tops[j]) / travel[j]));
      c.style.transform = reduce.matches || !cover ? '' : 'scale(' + (1 - 0.04 * cover).toFixed(4) + ')';
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('vp:fit', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  [].forEach.call(stack.querySelectorAll('img'), function (im) { if (!im.complete) im.addEventListener('load', measure); });
  measure();
});
document.querySelectorAll('[data-terms]').forEach(function (t) {
  var b = t.querySelector('.pr-terms-btn');
  b.addEventListener('click', function () { var open = t.classList.toggle('open'); b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
});
document.querySelectorAll('[data-revs]').forEach(function (r) {
  var row = r.querySelector('.pr-revs-row'), dots = [].slice.call(r.querySelectorAll('.pr-revs-dots span')), ticking = false;
  function paint() {
    ticking = false;
    var max = row.scrollWidth - row.clientWidth, i = max > 1 ? Math.round(row.scrollLeft / max * (dots.length - 1)) : 0;
    dots.forEach(function (d, k) { d.classList.toggle('on', k === i); });
  }
  function fit() {
    if (row.scrollWidth - row.clientWidth > 1) row.setAttribute('tabindex', '0'); else row.removeAttribute('tabindex');
    paint();
  }
  row.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  window.addEventListener('resize', fit);
  window.addEventListener('vp:fit', fit);
  fit();
});
