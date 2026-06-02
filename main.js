// Mark JS active (enables reveal animations; content stays visible without JS)
document.documentElement.classList.add('js');

// Header background on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Lead form (front-end only — wire to your CRM / Google Form / API endpoint)
const form = document.getElementById('leadForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = Object.fromEntries(new FormData(form).entries());

  // TODO: replace with a real endpoint, e.g.:
  // fetch('https://YOUR_ENDPOINT', { method:'POST', body: JSON.stringify(data) })
  console.log('Lead submitted:', data);

  document.getElementById('formSuccess').hidden = false;
  form.querySelector('button[type=submit]').disabled = true;
  form.querySelectorAll('input,select,textarea').forEach(el => el.disabled = true);
});
