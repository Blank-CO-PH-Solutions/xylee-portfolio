import './styles/main.css';
import { site } from './data/site.js';

// Read a value like "links.github" out of the site object.
const get = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj);

// 1. Fill simple text and links from data attributes in index.html.
document.querySelectorAll('[data-text]').forEach((el) => (el.textContent = get(site, el.dataset.text)));
document.querySelectorAll('[data-href]').forEach((el) => (el.href = get(site, el.dataset.href)));
document.querySelector('#photo').src = site.photo;
document.querySelector('#year').textContent = new Date().getFullYear();

// 2. Build repeated pieces (stats, skills, project cards) from arrays.
document.querySelector('#stats').innerHTML = site.stats
  .map((s) => `<div><h3>${s.value}</h3><p>${s.label}</p></div>`).join('');

document.querySelector('#skills').innerHTML = site.skills.map((s) => `<li>${s}</li>`).join('');

const link = (url, text) => (url ? `<a href="${url}" target="_blank" rel="noopener">${text} ↗</a>` : '');
document.querySelector('#projects').innerHTML = site.projects.map((p) => `
  <article class="card">
    <div class="thumb">${p.image
      ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">`
      : `<span aria-hidden="true">${p.title[0]}</span>`}</div>
    <div class="card-head"><h3>${p.title}</h3><span>${p.type} · ${p.year}</span></div>
    <p>${p.description}</p>
    <div class="card-links">${link(p.live, 'Live site')}${link(p.repo, 'Source')}</div>
  </article>`).join('');

// 3. Mobile menu.
const btn = document.querySelector('.menu-btn');
const header = document.querySelector('.site-header');
btn.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach((a) =>
  a.addEventListener('click', () => { header.classList.remove('open'); btn.setAttribute('aria-expanded', false); }));
