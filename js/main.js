/* ========================================
   DataEconomy.cloud — Main JavaScript
   ======================================== */

(function () {
  'use strict';

  // --- Navigation scroll behavior ---
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  function handleScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- Mobile nav toggle ---
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile nav when clicking a link
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Scroll-triggered fade-in animations ---
  function initFadeIn() {
    var elements = document.querySelectorAll('.fade-in');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // --- Animated number counter ---
  function animateCounters() {
    var statValues = document.querySelectorAll('.stat-value');
    if (!statValues.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statValues.forEach(function (el) {
      observer.observe(el);
    });
  }

  function animateValue(element) {
    var text = element.textContent.trim();
    var match = text.match(/([\$]?)([\d.]+)([A-Za-z%+]*)/);
    if (!match) return;

    var prefix = match[1];
    var targetNum = parseFloat(match[2]);
    var suffix = match[3];
    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = targetNum * eased;

      if (targetNum >= 100) {
        element.textContent = prefix + Math.round(current) + suffix;
      } else if (targetNum >= 10) {
        element.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        element.textContent = prefix + current.toFixed(1) + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = text; // Restore exact original text
      }
    }

    requestAnimationFrame(step);
  }

  // --- Chart bars animation ---
  function initChartAnimation() {
    var chartBars = document.querySelectorAll('.chart-bar');
    if (!chartBars.length) return;

    chartBars.forEach(function (bar) {
      var targetHeight = bar.style.height;
      bar.style.height = '4px';
      bar.dataset.targetHeight = targetHeight;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var bars = entry.target.querySelectorAll('.chart-bar');
            bars.forEach(function (bar, index) {
              setTimeout(function () {
                bar.style.height = bar.dataset.targetHeight;
              }, index * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    var chartContainer = document.querySelector('.chart-bars');
    if (chartContainer) {
      observer.observe(chartContainer);
    }
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Initialize ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initFadeIn();
      animateCounters();
      initChartAnimation();
    });
  } else {
    initFadeIn();
    animateCounters();
    initChartAnimation();
  }
})();
