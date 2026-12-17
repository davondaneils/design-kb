/* Skin for buttons. Buttons keep their own nine layers (buttons.css); this passes the skin down to any button
   marked data-role="primary" or "secondary", so one setting on the wrapper themes them with everything else.
   A layer the button sets itself (listed in data-own="shape fill ...") is left alone.

   Skin → main button (primary)                 → second button (secondary)
   shape   same                                   same
   fill    same (solid tone radial duo grain ink) ghost, or tint when stroke is none
   stroke  none→none hair→edge line→edge          none→none hair→hair line→line
           bevel→bevel double→double              bevel→line double→double
   depth   same (block, hard as on buttons)       flat, except block and hard (a flat one would look unfinished next to it)
   type    same                                   same
   density compact→compact regular→regular large→large
   motion  none: press state; spring: hover pop with hard depth, lift otherwise; else hover state, press scale */
(() => {
  const P_STROKE = { none:'none', hair:'edge', line:'edge', bevel:'bevel', double:'double' };
  const S_STROKE = { none:'none', hair:'hair', line:'line', bevel:'line', double:'double' };
  const map = (skin, role) => {
    const s = k => skin.getAttribute('data-' + k);
    const sec = role === 'secondary', stroke = s('stroke') || 'hair', depth = s('depth') || 'soft', motion = s('motion') || 'smooth';
    return {
      shape: s('shape') || 'round',
      fill: sec ? (stroke === 'none' ? 'tint' : 'ghost') : (s('fill') || 'solid'),
      stroke: (sec ? S_STROKE : P_STROKE)[stroke] || 'none',
      depth: sec ? (['block', 'hard'].includes(depth) ? depth : 'flat') : depth,
      type: s('type') || 'semibold',
      size: s('density') || 'regular',
      hover: motion === 'none' ? 'state' : motion === 'spring' ? (depth === 'hard' ? 'pop' : 'lift') : 'state',
      press: motion === 'none' ? 'state' : depth === 'hard' ? 'ledge' : 'scale'
    };
  };
  const skinButtons = (root = document) => {
    root.querySelectorAll('.btn[data-role]').forEach(b => {
      const skin = b.closest('[data-skin]'); if (!skin) return;
      const own = (b.dataset.own || '').split(/\s+/);
      Object.entries(map(skin, b.dataset.role)).forEach(([k, v]) => { if (!own.includes(k) && b.getAttribute('data-' + k) !== v) b.setAttribute('data-' + k, v); });
    });
  };
  window.skinButtons = skinButtons;
  /* re-run when a skin attribute changes anywhere */
  new MutationObserver(rs => { if (rs.some(r => r.target.hasAttribute('data-skin'))) skinButtons(); }).observe(document.documentElement, { subtree: true, attributes: true,
    attributeFilter: ['data-shape', 'data-fill', 'data-stroke', 'data-depth', 'data-type', 'data-density', 'data-motion'] });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => skinButtons()) : skinButtons();
})();
