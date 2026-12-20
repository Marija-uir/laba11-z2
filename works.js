'use strict';

// Дополнительное задание ЛР №11: компоненты Bootstrap Carousel и Collapse.
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('#workCarousel');
  const slides = Array.from(carousel.querySelectorAll('.carousel-item'));
  const indicators = Array.from(carousel.querySelectorAll('[data-bs-slide-to]'));
  const position = document.querySelector('#workPosition');
  const labLinks = document.querySelector('#labLinks');
  const listToggle = document.querySelector('#listToggle');
  const listToggleText = document.querySelector('#listToggleText');
  const nav = document.querySelector('#worksNav');
  const burger = document.querySelector('.navbar-toggler');
  const chooseLab = document.querySelector('#chooseLab');
  const labSection = document.querySelector('#lab-list');
  const worksSection = document.querySelector('#works');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 991.98px)');
  const hasBootstrap = Boolean(window.bootstrap?.Carousel && window.bootstrap?.Collapse);
  let current = 0;

  function updatePosition(index) {
    current = index;
    position.textContent = (index + 1) + ' / ' + slides.length;
  }

  function setListLabel(open) {
    listToggle.setAttribute('aria-expanded', String(open));
    listToggleText.textContent = open ? 'Скрыть список' : 'Открыть список';
  }

  function openCatalog() {
    if (hasBootstrap) {
      bootstrap.Collapse.getOrCreateInstance(labLinks, {toggle:false}).show();
    } else {
      labLinks.classList.add('show');
      setListLabel(true);
    }
  }

  function closeNav() {
    if (!compact.matches) return;
    if (hasBootstrap) bootstrap.Collapse.getOrCreateInstance(nav,{toggle:false}).hide();
    else {
      nav.classList.remove('show');
      burger.setAttribute('aria-expanded','false');
    }
  }

  function activateNav(hash) {
    document.querySelectorAll('#worksNav .nav-link').forEach(link => {
      const active = link.getAttribute('href') === hash;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  chooseLab.addEventListener('click', event => {
    event.preventDefault();
    closeNav();
    openCatalog();
    activateNav('#lab-list');
    labSection.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});
    history.replaceState(null,'','#lab-list');
  });

  document.querySelector('#worksNav a[href="#works"]').addEventListener('click', () => {
    closeNav();
    activateNav('#works');
  });

  // Подключенная библиотека самостоятельно переключает слайды, индикаторы,
  // адаптивное меню и раскрывающийся список через атрибуты data-bs-*.
  if (hasBootstrap) {
    bootstrap.Carousel.getOrCreateInstance(carousel,{interval:false,touch:true,keyboard:true});
    carousel.addEventListener('slid.bs.carousel', event => updatePosition(event.to));
    labLinks.addEventListener('show.bs.collapse', () => setListLabel(true));
    labLinks.addEventListener('hide.bs.collapse', () => setListLabel(false));
  } else {
    // Резерв для просмотра локального архива без CDN.
    // Не заменяет Bootstrap на опубликованном сайте, где библиотека загружается.
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
      indicators.forEach((button, i) => {
        const active = i === current;
        button.classList.toggle('active', active);
        if (active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
      updatePosition(current);
    }
    carousel.querySelector('[data-bs-slide="prev"]').addEventListener('click', () => showSlide(current - 1));
    carousel.querySelector('[data-bs-slide="next"]').addEventListener('click', () => showSlide(current + 1));
    indicators.forEach((button,i) => button.addEventListener('click', () => showSlide(i)));
    carousel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    let startX = null;
    carousel.addEventListener('touchstart', event => startX = event.changedTouches[0].clientX, {passive:true});
    carousel.addEventListener('touchend', event => {
      if (startX === null) return;
      const distance = event.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 45) showSlide(current + (distance < 0 ? 1 : -1));
      startX = null;
    }, {passive:true});
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('show');
      burger.setAttribute('aria-expanded', String(open));
    });
    listToggle.addEventListener('click', () => setListLabel(labLinks.classList.toggle('show')));
  }

  // Подсветка активного раздела и открытие каталога при переходе по его адресу.
  let frame = 0;
  window.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const threshold = document.querySelector('.works-header').offsetHeight + 120;
      activateNav(labSection.getBoundingClientRect().top <= threshold ? '#lab-list' : '#works');
    });
  }, {passive:true});
  if (location.hash === '#lab-list') {
    openCatalog();
    activateNav('#lab-list');
  }
  carousel.setAttribute('tabindex','0');
  updatePosition(0);
});

// Просмотр оригинального снимка без обрезки.
document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('#previewDialog');
  if (!dialog) return;
  const large = dialog.querySelector('#previewLarge');
  const title = dialog.querySelector('#previewTitle');
  document.querySelectorAll('.preview-image').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      const source = image.currentSrc || image.src;
      if (typeof dialog.showModal !== 'function') {
        window.open(source, '_blank', 'noopener');
        return;
      }
      large.src = source;
      large.alt = image.alt;
      title.textContent = image.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('.preview-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
