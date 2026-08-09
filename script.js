const navButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav nav');
const loader = document.querySelector('.page-loader');

// Trigger transition almost instantly
window.setTimeout(() => {
  loader?.classList.add('is-hidden');
  document.body.classList.add('is-ready');
}, 100);

navButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  navButton.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.nav nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
