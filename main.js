/* ==========================================================================
   Shagun Dry Fruits — Main Page Controller (Vanilla JS)
   Renders the vertically stacked 8 products, wires filters, FAQ accordion,
   and Contact Enquiry form across index.html and /pages/*.html.
   ========================================================================== */

(function () {
  'use strict';

  function getBasePath() {
    return document.body.getAttribute('data-base-path') || './';
  }

  /* --- 1. Render Vertically Stacked Products (One Product at a Time) --- */
  function renderProducts(category) {
    var stack = document.getElementById('products-stack');
    if (!stack || !window.SHAGUN_PRODUCTS) return;

    var basePath = getBasePath();
    var filtered = window.SHAGUN_PRODUCTS.filter(function (product) {
      if (!category || category === 'All') return true;
      return product.category === category;
    });

    var html = '';
    filtered.forEach(function (product, idx) {
      var reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
      var options = product.packOptions || ['250 g'];
      var defaultWeight = options[0];
      var defaultPackLabel = defaultWeight + ' ' + (product.packUnit || 'pack');

      var highlightsHtml = product.highlights
        .map(function (point) {
          return '<li>' + point + '</li>';
        })
        .join('');

      var sizeSelectorHtml = '';
      if (options.length > 1) {
        var buttonsHtml = options
          .map(function (size, sIdx) {
            var activeCls = sIdx === 0 ? ' is-selected' : '';
            var pressed = sIdx === 0 ? 'true' : 'false';
            return (
              '<button type="button" class="pack-size-btn tabular-nums' + activeCls + '" ' +
                'data-select-size="' + size + '" ' +
                'aria-pressed="' + pressed + '">' +
                size +
              '</button>'
            );
          })
          .join('');

        sizeSelectorHtml =
          '<div class="pack-size-selector">' +
            '<span class="pack-size-label">Choose Pack Weight</span>' +
            '<div class="pack-size-options" role="group" aria-label="Pack weight options for ' + product.name + '">' +
              buttonsHtml +
            '</div>' +
          '</div>';
      }

      html +=
        '<article class="product-card' + reversedClass + '" data-reveal data-product-id="' + product.id + '" data-selected-size="' + defaultWeight + '">' +
          '<div class="product-media">' +
            '<img ' +
              'class="product-pack-img" ' +
              'src="' + basePath + product.imageFile + '" ' +
              'alt="' + product.alt + '" ' +
              'loading="lazy" ' +
            '/>' +
          '</div>' +
          '<div class="product-info">' +
            '<div class="product-meta">' +
              '<span class="product-index tabular-nums">' + product.index + '</span>' +
              '<span aria-hidden="true">&middot;</span>' +
              '<span>' + product.category + '</span>' +
              '<span aria-hidden="true">&middot;</span>' +
              '<span>' + product.packFormat + '</span>' +
            '</div>' +
            '<h3 class="product-name">' + product.name + '</h3>' +
            '<p class="product-pack-size">Pack size: <span data-pack-size-display>' + defaultPackLabel + '</span></p>' +
            sizeSelectorHtml +
            '<p class="product-desc">' + product.description + '</p>' +
            '<ul class="product-highlights">' + highlightsHtml + '</ul>' +
            '<div class="product-footer">' +
              '<div class="product-price-block">' +
                '<span class="price-label">Trade &amp; Retail Pricing</span>' +
                '<span class="price-value">' + product.priceLabel + '</span>' +
              '</div>' +
              '<button type="button" class="btn btn--primary add-to-cart-btn" data-add-to-cart="' + product.id + '">' +
                'Add to Cart' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    });

    stack.innerHTML = html;

    // Trigger scroll reveals for freshly rendered cards
    if (window.ShagunAnimations && window.ShagunAnimations.refreshReveals) {
      window.ShagunAnimations.refreshReveals();
    }
  }

  function initProductCatalog() {
    var stack = document.getElementById('products-stack');
    if (!stack) return;

    renderProducts('All');

    // Category filter tabs
    var filterButtons = document.querySelectorAll('[data-filter-category]');
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter-category');
        filterButtons.forEach(function (other) {
          var isActive = other === btn;
          other.classList.toggle('is-active', isActive);
          other.setAttribute('aria-pressed', String(isActive));
        });
        renderProducts(selected);
      });
    });

    // Event delegation for pack weight selector and "Add to Cart" buttons
    stack.addEventListener('click', function (event) {
      var sizeBtn = event.target.closest('[data-select-size]');
      if (sizeBtn) {
        var card = sizeBtn.closest('.product-card');
        if (!card) return;
        var chosenSize = sizeBtn.getAttribute('data-select-size');
        var prodId = card.getAttribute('data-product-id');
        card.setAttribute('data-selected-size', chosenSize);

        // Update active button state
        card.querySelectorAll('[data-select-size]').forEach(function (btn) {
          var active = btn === sizeBtn;
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        // Update displayed pack size text
        var product = (window.SHAGUN_PRODUCTS || []).find(function (p) {
          return p.id === prodId;
        });
        var displayEl = card.querySelector('[data-pack-size-display]');
        if (displayEl && product) {
          displayEl.textContent = chosenSize + ' ' + (product.packUnit || 'pack');
        }
        return;
      }

      var addBtn = event.target.closest('[data-add-to-cart]');
      if (!addBtn) return;

      var productId = addBtn.getAttribute('data-add-to-cart');
      var parentCard = addBtn.closest('.product-card');
      var selectedSize = parentCard ? parentCard.getAttribute('data-selected-size') : null;

      if (window.ShagunCart && window.ShagunCart.addItem) {
        window.ShagunCart.addItem(productId, selectedSize);
      }

      // Brief tactile confirmation state on button
      var originalLabel = addBtn.textContent;
      addBtn.textContent = 'Added to Cart';
      addBtn.classList.add('is-added');
      setTimeout(function () {
        addBtn.textContent = originalLabel;
        addBtn.classList.remove('is-added');
      }, 1100);
    });
  }

  /* --- 2. FAQ Accordion --- */
  function initFaqAccordion() {
    var faqButtons = document.querySelectorAll('.faq-question');
    if (!faqButtons.length) return;

    faqButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        var isCurrentlyOpen = item.classList.contains('is-open');

        // Close sibling items for clean single-open rhythm
        var list = item.parentElement;
        if (list) {
          list.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
            openItem.classList.remove('is-open');
            var openBtn = openItem.querySelector('.faq-question');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
          });
        }

        if (!isCurrentlyOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --- 3. Contact & Trade Enquiry Form --- */
  function initContactForm() {
    var form = document.getElementById('contact-enquiry-form');
    if (!form) return;

    var feedback = document.getElementById('contact-form-feedback');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = (document.getElementById('enquiry-name').value || '').trim();
      var phone = (document.getElementById('enquiry-phone').value || '').trim();
      var message = (document.getElementById('enquiry-message').value || '').trim();

      if (!name || !phone || !message) {
        if (feedback) {
          feedback.textContent =
            'Please fill in your name, phone number, and enquiry details before submitting.';
          feedback.className = 'form-feedback is-error';
        }
        return;
      }

      if (feedback) {
        feedback.textContent =
          'Thank you, ' +
          name +
          '. Your trade enquiry has been recorded (Demo Mode). Our Jaipur desk responds Monday to Saturday, 11 am to 7 pm.';
        feedback.className = 'form-feedback is-success';
      }

      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initProductCatalog();
    initFaqAccordion();
    initContactForm();
  });
})();
