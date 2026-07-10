// ============================================================
// Footer year
// ============================================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================================
// Mobile nav toggle
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================================
// Smooth scroll accounting for the sticky header height
// ============================================================
const headerHeight = () => document.querySelector('.site-header').offsetHeight;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight() + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ============================================================
// Active nav link highlighting via IntersectionObserver
// ============================================================
const sections = document.querySelectorAll('.section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(section => sectionObserver.observe(section));

// ============================================================
// Develop-on-scroll for prints, facts, marks and frames — a
// quiet fade-and-rise as each element enters view, like a print
// coming up in the developer tray.
// ============================================================
const developTargets = document.querySelectorAll(
  '.print, .facts, .marks, .about-copy, .frame, .docket'
);
developTargets.forEach(el => el.classList.add('develop'));

const developObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      developObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

developTargets.forEach(el => developObserver.observe(el));