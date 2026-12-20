/* Декоративные лепестки не должны мешать заполнению заявки. */
(() => {
  const field = document.querySelector('.application-petals');
  const panel = document.querySelector('#application');
  const form = document.querySelector('#application-form');
  if (!field || !panel || !form) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let onScreen = !('IntersectionObserver' in window);

  function sync() {
    const running = onScreen && !document.hidden && !motion.matches
      && !form.contains(document.activeElement) && form.getAttribute('aria-busy') !== 'true';
    field.classList.toggle('is-drifting', running);
    panel.classList.toggle('application-motion-running', running);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    }).observe(panel);
  }
  form.addEventListener('focusin', sync);
  form.addEventListener('focusout', () => requestAnimationFrame(sync));
  new MutationObserver(sync).observe(form, {attributes:true, attributeFilter:['aria-busy']});
  document.addEventListener('visibilitychange', sync);
  if (motion.addEventListener) motion.addEventListener('change', sync);
  else motion.addListener(sync);
  sync();
})();
