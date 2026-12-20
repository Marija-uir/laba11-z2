'use strict';

// Иллюстративные отзывы для оформления карусели.
// Это вымышленные примеры, а не сообщения людей, отправленные через форму.
(() => {
  const examples = [
    {
      name:'Валерия', rating:5, topic:'Дизайн и оформление',
      message:'Сайт очень приятный визуально: тёплые оттенки, фотографии и шрифты отлично сочетаются. Особенно запомнился главный экран с парящим домом. Сразу понятно, чем занимается дизайнер, и хочется рассмотреть всё остальное.'
    },
    {
      name:'Алина', rating:5, topic:'Навигация и удобство',
      message:'Мне понравилось, что всё разделено на понятные блоки. До нужного раздела можно добраться через меню, а переходы между страницей и карточками плавные. Даже при первом посещении легко разобраться, где проекты, студия и контакты.'
    },
    {
      name:'Анастасия', rating:5, topic:'Проекты',
      message:'Больше всего впечатлили примеры работ с возможностью сравнить интерьер до и после. Это гораздо интереснее обычной галереи, потому что можно самостоятельно рассмотреть изменения и заметить разные детали. Выглядит очень продуманно.'
    },
    {
      name:'Глеб', rating:4, topic:'Дизайн-студия',
      message:'Мне понравилась идея интерактивной студии. Можно экспериментировать с мебелью, материалами и освещением, а не просто смотреть готовые изображения. Было бы здорово ещё добавить возможность сравнить несколько сохранённых вариантов.'
    },
    {
      name:'Иван', rating:5, topic:'Технологии',
      message:'Раздел с программами хорошо объясняет, зачем дизайнеру нужны разные инструменты. Понравилось, что есть не только названия, но и визуальные примеры. После просмотра становится понятнее, как идея превращается в полноценный интерьер.'
    },
    {
      name:'Егор', rating:4, topic:'Интерактивность',
      message:'На сайте много необычных интерактивных деталей, но они не отвлекают от основного содержания. Особенно понравилось управление домиком и возможность перейти к созданию интерьера. Хотелось бы, чтобы на маленьком экране все элементы управления были ещё компактнее.'
    },
    {
      name:'Дмитрий', rating:5, topic:'Структура сайта',
      message:'Хорошо организованная структура: сначала знакомство с дизайнером, затем достижения, проекты и технологии. В конце есть удобная форма для связи. Благодаря такому порядку легко получить целостное представление о работе дизайнера.'
    },
    {
      name:'Матвей', rating:5, topic:'Дизайн-студия',
      message:'Возможность менять предметы интерьера и сразу видеть результат действительно выделяет этот сайт. Можно попробовать разные сочетания без специальных программ. Такая функция делает знакомство с услугами гораздо более наглядным.'
    },
    {
      name:'Екатерина', rating:5, topic:'Визуальный стиль',
      message:'Очень понравилась атмосфера сайта: спокойная цветовая гамма, натуральные фактуры и аккуратные анимации. Всё выдержано в одном стиле, поэтому создаётся впечатление цельного дизайнерского проекта, а не набора отдельных страниц.'
    },
    {
      name:'Виктория', rating:4, topic:'Мобильная версия',
      message:'На небольшом экране особенно важны крупные кнопки и понятное меню. Удобно, что разделы можно выбирать отдельно, а форму обратной связи заполнить прямо на сайте. Я бы только добавила больше коротких подписей к интерактивным элементам.'
    },
    {
      name:'Мария', rating:5, topic:'Сайт в целом',
      message:'Сайт получился живым и индивидуальным. Видно внимание к визуальным деталям, а интерактивная студия помогает не только познакомиться с дизайнером, но и представить собственный интерьер. Особенно приятно, что заявку и обратную связь можно оставить отдельно.'
    }
  ];

  const track = document.querySelector('#reviews-track');
  const prev = document.querySelector('#reviews-prev');
  const next = document.querySelector('#reviews-next');
  const position = document.querySelector('#reviews-position');
  const pagination = document.querySelector('#reviews-pagination');
  if (!track || !prev || !next || !position || !pagination) return;

  // Создание карточек через DOM.
  examples.forEach(({name, rating, topic, message}, index) => {
    const card = document.createElement('article');
    card.className = 'review-card house-style-' + (index % 3 + 1);
    const roof = document.createElement('div');
    roof.className = 'review-roof';
    roof.setAttribute('aria-hidden','true');
    const chimney = document.createElement('span');
    chimney.className = 'review-chimney';
    const gable = document.createElement('span');
    gable.className = 'review-gable';
    const attic = document.createElement('span');
    attic.className = 'review-attic';
    roof.append(chimney,gable,attic);
    const body = document.createElement('div');
    body.className = 'review-body';
    const header = document.createElement('div');
    header.className = 'review-author';
    const initials = document.createElement('span');
    initials.className = 'review-avatar';
    initials.textContent = name[0];
    initials.setAttribute('aria-hidden','true');
    const identity = document.createElement('div');
    const author = document.createElement('h3');
    author.textContent = name;
    const detail = document.createElement('p');
    detail.className = 'review-topic';
    detail.textContent = topic;
    identity.append(author,detail);
    header.append(initials,identity);
    const score = document.createElement('div');
    score.className = 'review-stars';
    score.setAttribute('aria-label','Оценка ' + rating + ' из 5');
    const filled = document.createElement('span');
    filled.textContent = '★'.repeat(rating);
    filled.setAttribute('aria-hidden','true');
    const empty = document.createElement('span');
    empty.className = 'review-star-empty';
    empty.textContent = '★'.repeat(5-rating);
    empty.setAttribute('aria-hidden','true');
    score.append(filled,empty);
    const quote = document.createElement('p');
    quote.className = 'review-text';
    quote.textContent = message;
    body.append(header,score,quote);
    card.append(roof,body);
    track.append(card);
  });

  const cards = Array.from(track.children);
  const pageButtons = examples.map(({name},i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'reviews-window';
    button.setAttribute('aria-label', 'Показать отзыв: ' + name);
    button.title = name;
    button.addEventListener('click', () => goTo(i));
    pagination.append(button);
    return button;
  });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const getMax = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const getStep = () => cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;

  function updateCarousel() {
    const step = getStep();
    const left = track.scrollLeft;
    const max = getMax();
    const start = step ? Math.max(0, Math.round(left / step)) : 0;
    const gap = step - cards[0].offsetWidth;
    const visible = step > 0 ? Math.max(1, Math.floor((track.clientWidth + gap + 3) / step)) : 1;
    const end = Math.min(cards.length, start + visible);
    const label = (start + 1 === end ? String(end) : (start+1) + '-' + end) + ' / ' + cards.length;
    if (position.textContent !== label) position.textContent = label;
    prev.disabled = left <= 3;
    next.disabled = left >= max - 3;
    pageButtons.forEach((button,i) => {
      const active = i >= start && i < end;
      button.classList.toggle('is-visible',active);
      cards[i].classList.toggle('is-visible',active);
      if (i === start) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
  }

  function goTo(index) {
    const step = getStep();
    if (step <= 0) return;
    track.scrollTo({left:Math.max(0,Math.min(getMax(),index*step)),behavior:reducedMotion.matches?'auto':'smooth'});
  }

  // Кнопками, клавиатурой и жестами можно пролистать все одиннадцать карточек.
  function move(direction) {
    const step = getStep();
    if (step <= 0) return;
    const target = Math.max(0, Math.min(getMax(), Math.round(track.scrollLeft / step) * step + direction * step));
    track.scrollTo({left:target, behavior:reducedMotion.matches ? 'auto' : 'smooth'});
  }

  prev.addEventListener('click',() => move(-1));
  next.addEventListener('click',() => move(1));
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      track.scrollTo({left:event.key === 'Home' ? 0 : getMax(),behavior:'auto'});
    }
  });
  let drag = null;
  track.addEventListener('pointerdown',event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {id:event.pointerId,x:event.clientX,left:track.scrollLeft};
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-dragging');
  });
  track.addEventListener('pointermove',event => {
    if (!drag || drag.id !== event.pointerId) return;
    track.scrollLeft = drag.left - (event.clientX - drag.x);
  });
  function endDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    drag = null;
    track.classList.remove('is-dragging');
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    const step = getStep();
    if (step > 0) goTo(Math.round(track.scrollLeft / step));
  }
  track.addEventListener('pointerup',endDrag);
  track.addEventListener('pointercancel',endDrag);
  track.addEventListener('lostpointercapture',endDrag);
  track.addEventListener('scroll',updateCarousel,{passive:true});
  window.addEventListener('resize',updateCarousel,{passive:true});
  requestAnimationFrame(updateCarousel);
})();
