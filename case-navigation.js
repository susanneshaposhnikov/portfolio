/* Progressive enhancement: anchor links work without JavaScript on narrower screens. */
(() => {
  const desktop = document.querySelector('.case-toc-desktop');
  const mobile = document.querySelector('.case-toc-mobile');
  if (!desktop || !mobile) return;
  const links = [...desktop.querySelectorAll('a')];
  const allLinks = [...links, ...mobile.querySelectorAll('a')];
  const targets = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (!targets.length) return;
  const end = document.querySelector('.next-project');
  const wide = matchMedia('(min-width: 1640px)');
  document.body.classList.add('case-toc-enhanced');
  let pending = false;
  function update() {
    const line = Math.min(140, window.innerHeight * .25);
    let active = targets[0];
    for (const target of targets) if (target.getBoundingClientRect().top <= line + 2) active = target;
    for (const link of allLinks) {
      if (link.hash === '#' + active.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    const start = targets[0].getBoundingClientRect().top;
    const bottom = end ? end.getBoundingClientRect().top : Infinity;
    desktop.hidden = !(wide.matches && ((start <= line && bottom > desktop.offsetHeight + 110) || desktop.contains(document.activeElement)));
    // When initially hidden offsetHeight is zero; use scrollHeight on next frame if required.
    if (!desktop.hidden && bottom <= desktop.getBoundingClientRect().bottom + 8 && !desktop.contains(document.activeElement)) desktop.hidden = true;
    pending = false;
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(update); } }
  allLinks.forEach(link => link.addEventListener('click', () => {
    const target = document.getElementById(link.hash.slice(1));
    if (mobile.contains(link)) mobile.open = false;
    if (target) { target.focus({preventScroll:true}); }
    schedule();
  }));
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
  update();
})();
