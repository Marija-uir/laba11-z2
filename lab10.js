'use strict';

// ЛР №10. Управление декоративной анимацией через jQuery.
$(document).ready(() => {
  const $panel = $('#feedback .feedback-layout');
  const $form = $('#feedback-form');
  if (!$panel.length || !$form.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = !('IntersectionObserver' in window);

  function updateAnimation() {
    const running = visible && !document.hidden && !reduced.matches
      && !$form[0].contains(document.activeElement) && $form.attr('aria-busy') !== 'true';
    $panel.toggleClass('feedback-motion-running', running);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    }).observe($panel[0]);
  }

  $form.on('focusin', updateAnimation);
  $form.on('focusout', () => requestAnimationFrame(updateAnimation));
  $(document).on('visibilitychange', updateAnimation);
  new MutationObserver(updateAnimation).observe($form[0], {
    attributes: true,
    attributeFilter: ['aria-busy']
  });
  if (reduced.addEventListener) reduced.addEventListener('change', updateAnimation);
  else reduced.addListener(updateAnimation);

  updateAnimation();
});
