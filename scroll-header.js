/* V33 — reveal navigation on upward scroll; no translucent text-only overlay on content. */
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let previousY = Math.max(0, window.scrollY);
  let distance = 0;
  let lastDirection = 0;
  let scheduled = false;
  const update = () => {
    const y = Math.max(0, window.scrollY);
    const delta = y - previousY;
    const direction = Math.sign(delta);
    const focused = header.contains(document.activeElement);
    header.classList.toggle('is-scrolled', y > 72);
    if (direction && direction !== lastDirection) distance = 0;
    if (direction) { distance += Math.abs(delta); lastDirection = direction; }
    if (y <= 72 || focused) {
      header.classList.remove('is-hidden');
      distance = 0;
    } else if (direction < 0 && distance >= 18) {
      header.classList.remove('is-hidden');
      distance = 0;
    } else if (direction > 0 && y >= 150 && distance >= 24) {
      header.classList.add('is-hidden');
      distance = 0;
    }
    previousY = y;
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, { passive: true });
  header.addEventListener('focusin', () => {
    header.classList.remove('is-hidden');
    header.classList.toggle('is-scrolled', window.scrollY > 72);
  });
  header.addEventListener('focusout', () => requestAnimationFrame(update));
  update();
})();
