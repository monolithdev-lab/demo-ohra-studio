'use strict';

const $ = selector => document.querySelector(selector);
const icon = name => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';

document.querySelectorAll('[data-book]').forEach(a => a.href = catalog.booking);
$('.tg').href = catalog.admin;
$('.note').textContent = catalog.note;

function displayClasses(format) {
  const items = catalog.classes.filter(item => format === 'all' || item.format === format);
  $('.cards').replaceChildren(...items.map(item => {
    const card = document.createElement('article');
    card.innerHTML = `
      <div class="photo">
        <img src="./assets/images/${item.image}" width="760" height="504" alt="${item.alt}">
        <span>${icon(item.format)}${item.label}</span>
      </div>
      <div class="title-row">
        <h3>${item.title}</h3>
        <span>${icon('clock')}${item.duration}</span>
      </div>
      <p>${item.description}</p>
      <div class="price-row">
        <div><strong>${item.price}${item.estimate ? '*' : ''}</strong><small>${item.unit}</small></div>
        <a class="btn" target="_blank" rel="noopener noreferrer" href="${item.url || catalog.booking}" aria-label="Записаться в YCLIENTS — ${item.title}">Записаться ${icon('out')}</a>
      </div>`;
    return card;
  }));
  document.querySelectorAll('.filters button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.value === format));
  });
  $('.note').hidden = !items.some(item => item.estimate);
  $('#result').textContent = 'Показано занятий: ' + items.length;
}
for (const [key, name] of Object.entries(catalog.filters)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = key;
  button.textContent = name;
  button.addEventListener('click', () => displayClasses(key));
  $('.filters').append(button);
}
displayClasses('all');

const gallery = $('.gallery');
const slides = Array.from(gallery.querySelectorAll('picture'));
let current = 0;
const dots = slides.map((slide, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Фото ' + (i + 1));
  dot.addEventListener('click', () => showSlide(i));
  $('.dots').append(dot);
  return dot;
});
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== current;
    dots[i].setAttribute('aria-pressed', String(i === current));
  });
  $('#gallery-state').textContent = (current + 1) + ' из ' + slides.length + '. ' + slides[current].querySelector('img').alt;
}
$('.gallery-bar').hidden = false;
showSlide(0);
$('.prev').addEventListener('click', () => showSlide(current - 1));
$('.next').addEventListener('click', () => showSlide(current + 1));
gallery.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showSlide(current - 1);
  if (e.key === 'ArrowRight') showSlide(current + 1);
});
let start;
gallery.addEventListener('touchstart', e => { start = e.touches[0]; }, {passive: true});
gallery.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy))) showSlide(current - Math.sign(dx));
}, {passive: true});
