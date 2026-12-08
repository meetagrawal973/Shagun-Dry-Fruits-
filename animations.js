/* ==========================================================================
   Shagun Dry Fruits — Animations & Scroll Interactions (Vanilla JS)
   Inspired by henrietta.wearetattoodigital.com:
   1. Sticky Header scroll state & animated mobile menu
   2. Hero mouse-parallax + subtle ambient floating field
   3. Curved SVG scroll-velocity ribbon
   4. IntersectionObserver scroll reveals
   5. Magnetic circular seal button
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 1. Sticky Header Scroll State & Mobile Burger Menu --- */
  function initHeader() {
    var header = document.getElementById('site-header');
    var burgerBtn = document.getElementById('burger-btn');
    var mobileNav = document.getElementById('mobile-nav');

    if (header) {
      function updateScrollState() {
        if (window.scrollY > 30) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      }
      updateScrollState();
      window.addEventListener('scroll', updateScrollState, { passive: true });
    }

    if (burgerBtn && mobileNav) {
      burgerBtn.addEventListener('click', function () {
        var expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
        burgerBtn.setAttribute('aria-expanded', String(!expanded));
        mobileNav.classList.toggle('is-open', !expanded);
      });

      // Close mobile menu when a link is clicked
      var mobileLinks = mobileNav.querySelectorAll('a');
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          burgerBtn.setAttribute('aria-expanded', 'false');
          mobileNav.classList.remove('is-open');
        });
      });

      // Close mobile menu on Escape key
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
          burgerBtn.setAttribute('aria-expanded', 'false');
          mobileNav.classList.remove('is-open');
        }
      });
    }
  }

  /* --- 2. Hero Mouse-Parallax & Gentle Floating Field --- */
  function initHeroParallax() {
    if (prefersReducedMotion) return;
    var scene = document.querySelector('[data-parallax="scene"]');
    if (!scene) return;

    var nodes = Array.prototype.slice.call(
      scene.querySelectorAll('[data-parallax-layer]')
    );
    if (!nodes.length) return;

    var items = nodes.map(function (el, idx) {
      return {
        el: el,
        depth: parseFloat(el.getAttribute('data-parallax-layer')) || 0.5,
        phase: idx * 1.15,
        speed: 0.6 + (idx % 3) * 0.25
      };
    });

    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;

    document.addEventListener(
      'mousemove',
      function (event) {
        targetX = event.clientX / window.innerWidth - 0.5;
        targetY = event.clientY / window.innerHeight - 0.5;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
    });

    function animate(now) {
      var t = now * 0.001;
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      items.forEach(function (item) {
        var floatX = Math.sin(t * item.speed + item.phase) * 7;
        var floatY = Math.cos(t * item.speed * 0.85 + item.phase) * 9;
        var moveX = currentX * 48 * item.depth + floatX;
        var moveY = currentY * 38 * item.depth + floatY;
        var rot = Math.sin(t * 0.5 + item.phase) * 5;
        item.el.style.transform =
          'translate3d(' +
          moveX.toFixed(2) +
          'px, ' +
          moveY.toFixed(2) +
          'px, 0) rotate(' +
          rot.toFixed(2) +
          'deg)';
      });

      window.requestAnimationFrame(animate);
    }

    window.requestAnimationFrame(animate);
  }

  /* --- 3. Curved SVG Scroll-Velocity Ribbon (Henrietta Signature) --- */
  function initCurvedRibbon() {
    var textPath = document.getElementById('shagun-curve-text');
    if (!textPath) return;

    var offset = 0;
    var velocity = 0.25;
    var lastScrollY = window.scrollY;
    var loopSpan = 620;

    if (prefersReducedMotion) {
      textPath.setAttribute('startOffset', '0px');
      return;
    }

    window.addEventListener(
      'scroll',
      function () {
        var delta = window.scrollY - lastScrollY;
        lastScrollY = window.scrollY;
        velocity += delta * 0.14;
        if (velocity > 18) velocity = 18;
        if (velocity < -18) velocity = -18;
      },
      { passive: true }
    );

    function tick() {
      // Maintain gentle ambient drift plus scroll momentum with smooth friction
      velocity = velocity * 0.93 + 0.025;
      offset = (offset + velocity + loopSpan) % loopSpan;
      textPath.setAttribute('startOffset', (-offset).toFixed(1) + 'px');
      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  /* --- 4. IntersectionObserver Scroll Reveals --- */
  function initScrollReveals() {
    var elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- 5. Magnetic Circular Seal Button --- */
  function initMagneticButtons() {
    if (prefersReducedMotion) return;
    var buttons = document.querySelectorAll('[data-magnetic]');
    buttons.forEach(function (btn) {
      btn.addEventListener('mousemove', function (event) {
        var rect = btn.getBoundingClientRect();
        var relX = event.clientX - rect.left - rect.width / 2;
        var relY = event.clientY - rect.top - rect.height / 2;
        var tx = Math.max(-10, Math.min(10, relX * 0.22));
        var ty = Math.max(-10, Math.min(10, relY * 0.22));
        btn.style.transform =
          'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) rotate(0deg) scale(1.04)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  // Expose helper so dynamically rendered product cards can be observed
  window.ShagunAnimations = {
    refreshReveals: initScrollReveals
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.remove('no-js');
    initHeader();
    initHeroParallax();
    initCurvedRibbon();
    initScrollReveals();
    initMagneticButtons();
  });
})();
