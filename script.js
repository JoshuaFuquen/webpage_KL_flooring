/* ============================================================
   HOME SERVICES WEBSITE TEMPLATE — script.js
   ============================================================

   Features:
   1. Navbar  — transparent → solid on scroll
   2. Mobile menu toggle (hamburger)
   3. Hero background slow-zoom animation on load
   4. Hero parallax (subtle, desktop only)
   5. Scroll reveal for all .reveal elements
   6. Animated counters (trust stats in hero)
   7. Active nav link highlight on scroll
   8. Back-to-top button visibility
   9. Smooth scroll (handled by CSS scroll-behavior, enhanced here)

   ============================================================ */


/* ============================================================
   1. NAVBAR — Scroll state
   ============================================================ */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll(); // run on load in case page is already scrolled


/* ============================================================
   2. MOBILE MENU
   ============================================================ */
const hamburger  = document.getElementById('navHamburger');
const navLinks   = document.getElementById('navLinks');
const navLinkEls = navLinks ? navLinks.querySelectorAll('a') : [];

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    // Prevent background scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close when any nav link is clicked
  navLinkEls.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}


/* ============================================================
   3. HERO BACKGROUND — Slow zoom-out on page load
   ============================================================ */
const heroBg = document.querySelector('.hero-bg');

if (heroBg) {
  // A short delay ensures the CSS transition actually plays
  requestAnimationFrame(() => {
    setTimeout(() => heroBg.classList.add('loaded'), 100);
  });
}


/* ============================================================
   4. HERO PARALLAX — subtle vertical shift on scroll (desktop)
   ============================================================ */
const heroBgParallax = document.querySelector('.hero-bg');
const heroSection    = document.getElementById('hero');

function handleParallax() {
  if (!heroBgParallax || !heroSection) return;
  // Skip on mobile for performance
  if (window.innerWidth < 768) return;

  const scrolled = window.scrollY;
  const heroH    = heroSection.offsetHeight;

  if (scrolled <= heroH) {
    // Subtle 20% parallax shift — keeps image anchored while scrolling
    heroBgParallax.style.transform = `scale(1) translateY(${scrolled * 0.2}px)`;
  }
}

window.addEventListener('scroll', handleParallax, { passive: true });


/* ============================================================
   5. SCROLL REVEAL — IntersectionObserver
   Elements with class .reveal animate in when they enter the viewport
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // animate once only
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px', // trigger slightly before element reaches edge
  }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ============================================================
   6. ANIMATED COUNTERS — hero trust stats
   ============================================================ */
/**
 * Animates a number from 0 to target over `duration` ms.
 * Uses ease-out cubic for natural deceleration.
 */
function animateCounter(el, target, duration = 1800) {
  const startTime = performance.now();

  function tick(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = Math.round(target * eased);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString(); // ensure exact final value
    }
  }

  requestAnimationFrame(tick);
}

// Observe the hero section — start counters when hero is first in view
const counterEls        = document.querySelectorAll('[data-count]');
let   countersStarted   = false;

if (heroSection && counterEls.length) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          counterEls.forEach(el => {
            animateCounter(el, parseInt(el.dataset.count, 10));
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  counterObserver.observe(heroSection);
}


/* ============================================================
   7. ACTIVE NAV LINK — highlight as sections scroll into view
   ============================================================ */
const sections    = document.querySelectorAll('section[id], footer[id]');
const navAnchors  = document.querySelectorAll('.nav-links a');

if (sections.length && navAnchors.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => sectionObserver.observe(s));
}


/* ============================================================
   8. BACK TO TOP — show/hide + scroll action
   ============================================================ */
const backToTop = document.getElementById('backToTop');

if (backToTop) {
  // Show after scrolling 500px
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================================
   9. SERVICE CARD — staggered reveal helper
   The CSS already handles delays via nth-child; this ensures
   cards in view on load are revealed after a brief pause.
   ============================================================ */
window.addEventListener('load', () => {
  // Force a scroll event so everything recalculates on load
  window.dispatchEvent(new Event('scroll'));
});
