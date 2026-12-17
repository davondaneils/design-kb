/* terms-block */
document.querySelectorAll('[data-terms]').forEach(function (t) {
  var b = t.querySelector('.pr-terms-btn');
  b.addEventListener('click', function () { var open = t.classList.toggle('open'); b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
});
