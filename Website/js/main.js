(function () {
  'use strict';

  // 1. Highlight Active Navigation Link
  function highlightActiveNavLink() {
    const navLinks = document.querySelectorAll('.hiu-navbar .nav-link');
    const currentPath = window.location.pathname;
    let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

    // Normalize empty or root to index.html
    if (pageName === '') pageName = 'index.html';

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === pageName || (pageName === 'index.html' && (href === './' || href === 'index.html'))) {
        link.classList.add('active');
        
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  // 2. Sticky Navbar Blur & Shadow on Scroll
  function initNavbarScrollEffect() {
    const navbar = document.querySelector('.hiu-navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // 3. Scroll to Top Floating Button
  function initScrollToTop() {
    let scrollBtn = document.querySelector('.scroll-top-btn');
    if (!scrollBtn) {
      scrollBtn = document.createElement('button');
      scrollBtn.className = 'scroll-top-btn';
      scrollBtn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
      document.body.appendChild(scrollBtn);
    }

    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Intersection Observer Scroll Reveal Animations
  function initScrollReveal() {
    // If user prefers reduced motion, reveal everything immediately
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // 5. Close Mobile Menu on Nav Item Click
  function initMobileMenuAutoClose() {
    const navLinks = document.querySelectorAll('.hiu-navbar .navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.hiu-navbar .navbar-collapse');

    if (!navbarCollapse) return;

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }


  document.addEventListener('DOMContentLoaded', () => {
    highlightActiveNavLink();
    initNavbarScrollEffect();
    initScrollToTop();
    initScrollReveal();
    initMobileMenuAutoClose();
  });
})();

