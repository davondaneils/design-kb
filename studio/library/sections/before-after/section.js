/* before-after */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  document.querySelectorAll('[data-cmp]').forEach(function (root) {
    var frame = root.querySelector('.cmp-frame'), range = root.querySelector('.cmp-range'), touched = false, dragged = false;
    function set(p, glide) {
      p = clamp(p);
      root.classList.toggle('cmp-anim', !!glide && !reduce.matches);
      if (!glide && root.getAnimations) root.getAnimations().forEach(function (an) { an.cancel(); });
      root.style.setProperty('--pos', p.toFixed(2));
      range.value = Math.round(p);
      range.setAttribute('aria-valuetext', Math.round(p) + '% before, ' + (100 - Math.round(p)) + '% after');
    }
    function at(e) { var r = frame.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    var id = null, x0 = 0, y0 = 0, on = false;
    frame.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dragged = false;
      on = e.pointerType === 'mouse';                                                    // a mouse starts at once; a finger waits to see if it is a scroll
      if (on) { touched = true; dragged = true; set(at(e)); }
      try { frame.setPointerCapture(id); } catch (err) {}
    });
    frame.addEventListener('pointermove', function (e) {
      if (e.pointerId !== id) return;
      if (!on) { var dx = Math.abs(e.clientX - x0), dy = Math.abs(e.clientY - y0); if (dx > 6 && dx > dy) { on = true; dragged = true; touched = true; } }
      if (on) set(at(e));                                                                // tracks the pointer one to one, no easing
    });
    function end(e) { if (e.pointerId === id) { id = null; on = false; } }
    frame.addEventListener('pointerup', end); frame.addEventListener('pointercancel', end);
    frame.addEventListener('click', function (e) { if (dragged) { dragged = false; return; } touched = true; set(at(e), true); });
    range.addEventListener('input', function () { touched = true; set(Number(range.value)); });
    set(50);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        if (reduce.matches || touched) return;
        setTimeout(function () { if (!touched) set(38, true); }, 400);
        setTimeout(function () { if (!touched) set(50, true); }, 850);
      }, { threshold: 0.7 });
      io.observe(frame);
    }
  });
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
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
})();
