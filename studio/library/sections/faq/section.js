/* faq */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.fq [data-fq-tabs]').forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]')), panels = [].slice.call(box.querySelectorAll('[role="tabpanel"]')), row = box.querySelector('[role="tablist"]');
    function pick(i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
      if (row.scrollWidth > row.clientWidth + 1) {
        var pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0, l = tabs[i].offsetLeft - row.offsetLeft, r = l + tabs[i].offsetWidth;
        var to = l - pad < row.scrollLeft ? l - pad : r + pad > row.scrollLeft + row.clientWidth ? r + pad - row.clientWidth : null;
        if (to !== null) row.scrollTo({ left: to, behavior: reduce.matches ? 'auto' : 'smooth' });
      }
      if (focus) tabs[i].focus({ preventScroll: true });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (e.key === 'Home') { e.preventDefault(); pick(0, true); } else if (e.key === 'End') { e.preventDefault(); pick(tabs.length - 1, true); }
        else if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); }
      });
    });
  });
  document.querySelectorAll('.fq .fq-item').forEach(function (it) {
    var btn = it.querySelector('.fq-btn');
    btn.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      it.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
