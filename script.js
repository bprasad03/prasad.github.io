// script.js

// ========== Smooth ScrollReveal Animations ==========

// Initialize ScrollReveal
ScrollReveal({
  reset: false, // Animations trigger only once (change to true for repeating)
  distance: '50px',
  duration: 1000,
  delay: 100,
});

// Apply animations to sections
ScrollReveal().reveal('#profile img', { origin: 'left' });
ScrollReveal().reveal('#profile div', { origin: 'right', delay: 200 });
ScrollReveal().reveal('#about', { origin: 'bottom', delay: 150 });
ScrollReveal().reveal('#experience .bg-[#1b1f2f]', { interval: 150, origin: 'bottom' });
ScrollReveal().reveal('#skills .bg-[#1b1f2f]', { interval: 100, origin: 'bottom' });
ScrollReveal().reveal('#projects .bg-[#1b1f2f]', { interval: 100, origin: 'bottom' });
ScrollReveal().reveal('#education .bg-[#1b1f2f]', { interval: 100, origin: 'bottom' });
ScrollReveal().reveal('#contact a', { origin: 'bottom', delay: 200 });

// ========== Fade-Up Animations for Cards ==========
ScrollReveal().reveal('.glow-card', { 
  origin: 'bottom', 
  distance: '40px', 
  duration: 1000, 
  delay: 150, 
  interval: 120, 
  opacity: 0 
});


// ========== Mobile Menu Toggle ==========
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// ========== Smooth Scroll for Anchor Links ==========
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    }
  });
});

// ========== Navbar Shadow on Scroll ==========
const nav = document.getElementById('main-nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('shadow-lg', 'shadow-violet-600/10');
    } else {
      nav.classList.remove('shadow-lg', 'shadow-violet-600/10');
    }
  });
}
