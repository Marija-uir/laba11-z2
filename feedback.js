'use strict';

// ЛР №8: работа с DOM и обработчики интерактивных элементов.
// ЛР №9: асинхронная передача обратной связи через fetch.
// ЛР №10: jQuery для селекторов, событий, формы, текста и классов.
$(document).ready(() => {
  const $form = $('#feedback-form');
  if (!$form.length) return;
  const form = $form[0];

  const $stars = $form.find('input[name="rating"]');
  const $starsArea = $('.feedback-stars');
  const $ratingCaption = $('#feedback-rating-caption');
  const $message = $('#feedback-message');
  const message = $message[0];
  const $name = $('#feedback-name');
  const $count = $('#feedback-count');
  const $status = $('#feedback-status');
  const $submit = $('#feedback-submit');
  const $submitLabel = $('#feedback-submit-label');
  const endpoint = String(window.MARIA_FEEDBACK_ENDPOINT || '').trim();
  const descriptions = ['Совсем не понравилось', 'Есть что улучшить', 'Неплохо', 'Хорошо', 'Отлично'];
  let sending = false;

  function selectedRating() {
    return Number($stars.filter(':checked').val() || 0);
  }

  // Оценка: выбираем элементы через jQuery, меняем CSS-класс и текст.
  function paintStars(value) {
    $stars.each(function () {
      $(this).next('label').toggleClass('is-filled', Number($(this).val()) <= value);
    });
    $ratingCaption.text(value ? value + ' / 5 · ' + descriptions[value - 1] : 'Выберите оценку');
  }

  $stars.on('change', () => paintStars(selectedRating()));
  $stars.next('label').on('mouseenter', function () {
    if (matchMedia('(hover:hover)').matches) paintStars(Number($(this).prev('input').val()));
  });
  $starsArea.on('mouseleave', () => paintStars(selectedRating()));

  // Счётчик символов и проверка полей при вводе и потере фокуса (blur).
  $message.on('input', function () {
    $count.text($(this).val().length + ' / 600');
    this.setCustomValidity('');
    $(this).removeClass('feedback-invalid');
  });
  $name.on('blur', function () {
    const empty = !$(this).val().trim();
    $(this).toggleClass('feedback-invalid', empty);
    this.setCustomValidity(empty ? 'Введите имя или псевдоним.' : '');
  });
  $name.on('input', function () {
    this.setCustomValidity('');
    $(this).removeClass('feedback-invalid');
  });
  $message.on('blur', function () {
    const short = $(this).val().trim().length < 10;
    $(this).toggleClass('feedback-invalid', short);
    this.setCustomValidity(short ? 'Напишите не менее 10 знаков.' : '');
  });

  function setStatus(kind, text) {
    $status.attr('data-state', kind).text(text);
  }

  if (endpoint) $form.attr('action', endpoint);

  // Асинхронный запрос к серверу. Отправка без секретного ключа.
  async function sendFeedback(data) {
    const url = new URL(endpoint);
    if (url.protocol !== 'https:' ||
      !['forminit.com', 'getform.io'].includes(url.hostname)) {
      throw new Error('Укажите публичный HTTPS-адрес Getform или Forminit.');
    }
    const modern = url.hostname === 'forminit.com';
    const body = new FormData();
    if (modern) {
      body.append('fi-text-name', data.name);
      body.append('fi-text-topic', data.topic);
      body.append('fi-rating-rating', String(data.rating));
      body.append('fi-text-message', data.message);
      body.append('_gotcha', data.honeypot);
    } else {
      body.append('name', data.name);
      body.append('topic', data.topic);
      body.append('rating', String(data.rating));
      body.append('message', data.message);
      body.append('_gotcha', data.honeypot);
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Accept': 'application/json'},
        body,
        signal: controller.signal
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result || result?.success === false || result?.error ||
          (modern && result?.success !== true)) {
        if (response.status === 401) throw new Error('Для отправки отзывов включите режим Public в настройках формы Forminit.');
        if (response.status === 403) throw new Error('Сервис отклонил отправку. Проверьте настройки доступа формы.');
        if (response.status === 404) throw new Error('Форма не найдена. Проверьте её адрес.');
        throw new Error(response.status === 429 ? 'Слишком частые отправки. Повторите немного позже.' : 'Сервер не подтвердил отправку. Проверьте подключение формы.');
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  // Обработчик submit: проверка полей, ожидание результата, сообщение пользователю.
  $form.on('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const name = $name[0];
    name.setCustomValidity($name.val().trim() ? '' : 'Введите имя или псевдоним.');
    message.setCustomValidity($message.val().trim().length >= 10 ? '' : 'Напишите не менее 10 знаков.');
    if (!form.reportValidity()) return;

    const data = {
      name: $name.val().trim(),
      rating: selectedRating(),
      topic: $('#feedback-topic').val(),
      message: $message.val().trim(),
      honeypot: $('#feedback-trap').val()
    };
    if (data.honeypot) {
      setStatus('error', 'Не удалось подтвердить отправку.');
      return;
    }

    if (!endpoint) {
      setStatus('error', 'Форма ещё не подключена к сервису обратной связи.');
      return;
    }

    sending = true;
    $submit.prop('disabled', true);
    $form.attr('aria-busy', 'true');
    $submitLabel.text('Отправляем…');
    setStatus('pending', 'Отправляем отзыв…');
    try {
      await sendFeedback(data);
      setStatus('success', '✓  Ваш отзыв отправлен. Спасибо за обратную связь!');
      form.reset();
      $form.find('.feedback-invalid').removeClass('feedback-invalid');
      name.setCustomValidity('');
      message.setCustomValidity('');
      paintStars(0);
      $count.text('0 / 600');
    } catch (error) {
      setStatus('error', error.name === 'AbortError' ? 'Время ожидания истекло. Отправка не подтверждена.' : (error instanceof TypeError ? 'Не удалось связаться с сервером. Проверьте интернет и повторите попытку.' : error.message));
    } finally {
      sending = false;
      $submit.prop('disabled', false);
      $form.removeAttr('aria-busy');
      $submitLabel.text('Отправить отзыв');
    }
  });

  paintStars(0);
});
