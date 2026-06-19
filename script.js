// Staggered scroll-in for flavor cards
const cards = document.querySelectorAll('.fc');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const idx = Array.from(cards).indexOf(entry.target);
    const col = idx % 4;
    setTimeout(() => entry.target.classList.add('show'), col * 70);
    obs.unobserve(entry.target);
  });
}, { threshold: 0.06 });
cards.forEach(c => obs.observe(c));

// Hi-score increments as you scroll
const scoreEl = document.getElementById('hi-score');
let score = 12500;
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    score += Math.floor(Math.random() * 10 + 1);
    scoreEl.textContent = score.toLocaleString();
  }
});

// Nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) cur = s.id; });
  navLinks.forEach(a => {
    const active = a.getAttribute('href') === `#${cur}`;
    a.style.color      = active ? 'var(--y)' : '';
    a.style.textShadow = active ? '0 0 8px var(--y)' : '';
  });
});

// Pellet eating: hide pellets when pac-man would pass them
const pellets = document.querySelectorAll('.p, .pp');
let eaten = 0;
const eatInterval = setInterval(() => {
  if (eaten < pellets.length) {
    pellets[eaten].style.transition = 'opacity .15s, transform .15s';
    pellets[eaten].style.opacity = '0';
    pellets[eaten].style.transform = 'scale(0)';
    eaten++;
  } else {
    eaten = 0;
    pellets.forEach(p => { p.style.opacity = ''; p.style.transform = ''; });
  }
}, 420);
