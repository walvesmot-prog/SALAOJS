const WA_NUMBER = '5527992435508';
const defaultMessage = 'Olá, Jéssica! Vi o site e quero uma avaliação personalizada para o meu cabelo.';

document.querySelectorAll('.js-whatsapp').forEach((link) => {
  const service = link.dataset.service;
  const message = service ? `Olá, Jéssica! Vi o site e quero saber mais sobre ${service}. Posso enviar uma foto do meu cabelo?` : defaultMessage;
  link.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = '_blank';
  link.rel = 'noopener';
  link.addEventListener('click', () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event:'whatsapp_click',location:link.dataset.location || 'site',service:service || 'avaliacao'});
  });
});

const header = document.querySelector('.topbar');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 90), {passive:true});
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open'); document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Abrir menu');
}));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if(entry.isIntersecting){entry.target.classList.add('visible'); observer.unobserve(entry.target);}
}), {threshold:.12,rootMargin:'0px 0px -35px'});
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const items = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
let current = 0;
function showPhoto(index){
  current = (index + items.length) % items.length;
  const source = items[current].querySelector('img');
  lightboxImage.src = source.src; lightboxImage.alt = source.alt;
  lightboxCaption.textContent = items[current].querySelector('span').textContent;
}
items.forEach((item,index) => item.addEventListener('click', () => {showPhoto(index); lightbox.showModal();}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(current - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(current + 1));
lightbox.addEventListener('click', (event) => {if(event.target === lightbox) lightbox.close();});
document.addEventListener('keydown', (event) => {
  if(!lightbox.open) return;
  if(event.key === 'ArrowLeft') showPhoto(current - 1);
  if(event.key === 'ArrowRight') showPhoto(current + 1);
});
document.querySelectorAll('details').forEach((detail) => detail.addEventListener('toggle', () => {
  if(detail.open) document.querySelectorAll('details').forEach((other) => {if(other !== detail) other.open = false;});
}));
document.querySelector('#year').textContent = new Date().getFullYear();
