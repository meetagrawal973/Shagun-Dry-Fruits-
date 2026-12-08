/* ==========================================================================
   Shagun Dry Fruits — Demo Shopping Cart & Demo Checkout (Vanilla JS)
   Persists cart items in localStorage across all pages.
   Clearly labeled as a demo; strictly collects NO payment details.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'shagun_demo_cart_v1';

  function getBasePath() {
    return document.body.getAttribute('data-base-path') || './';
  }

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota errors in private browsing
    }
  }

  function findProductById(productId) {
    var list = window.SHAGUN_PRODUCTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === productId) return list[i];
    }
    return null;
  }

  function getTotalCount(items) {
    return items.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById('site-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-shown');
    }, 2600);
  }

  function updateCartBadges(items) {
    var total = getTotalCount(items);
    var badges = document.querySelectorAll('[data-cart-count]');
    badges.forEach(function (el) {
      el.textContent = String(total);
    });
  }

  function renderCartDrawer() {
    var items = loadCart();
    updateCartBadges(items);

    var container = document.getElementById('cart-items-body');
    var totalPacksEl = document.getElementById('cart-total-packs');
    var checkoutBtn = document.getElementById('open-demo-checkout-btn');
    var clearBtn = document.getElementById('clear-cart-btn');

    if (!container) return;

    var totalPacks = getTotalCount(items);
    if (totalPacksEl) {
      totalPacksEl.textContent = totalPacks + (totalPacks === 1 ? ' pack' : ' packs');
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = items.length === 0;
      checkoutBtn.style.opacity = items.length === 0 ? '0.5' : '1';
      checkoutBtn.style.cursor = items.length === 0 ? 'not-allowed' : 'pointer';
    }

    if (clearBtn) {
      clearBtn.style.display = items.length === 0 ? 'none' : 'inline-block';
    }

    if (items.length === 0) {
      container.innerHTML =
        '<div class="cart-empty">' +
        '<h3>Your enquiry cart is empty</h3>' +
        '<p>Add any of our 250 g Shagun cashew or almond packs to build a demo enquiry list.</p>' +
        '</div>';
      return;
    }

    var basePath = getBasePath();
    var html = '';
    items.forEach(function (item) {
      var product = findProductById(item.id);
      if (!product) return;
      var sizeText = item.size
        ? item.size + ' ' + (product.packUnit || 'pack')
        : product.packSize;
      var lineKey = item.key || (product.id + '::' + (item.size || '250 g'));

      html +=
        '<div class="cart-item-row" data-cart-row="' + lineKey + '">' +
          '<div class="cart-item-thumb">' +
            '<img src="' + basePath + product.imageFile + '" alt="' + product.alt + '" loading="lazy" />' +
          '</div>' +
          '<div>' +
            '<div class="cart-item-title">' + product.name + '</div>' +
            '<div class="cart-item-meta">' + sizeText + ' &middot; ' + product.priceLabel + '</div>' +
            '<div class="cart-item-controls">' +
              '<div class="qty-stepper" aria-label="Quantity for ' + product.name + ' ' + sizeText + '">' +
                '<button type="button" class="qty-btn" data-qty-action="dec" data-line-key="' + lineKey + '" aria-label="Decrease quantity">&minus;</button>' +
                '<span class="qty-count tabular-nums">' + item.qty + '</span>' +
                '<button type="button" class="qty-btn" data-qty-action="inc" data-line-key="' + lineKey + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button type="button" class="remove-item-btn" data-remove-key="' + lineKey + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    });

    container.innerHTML = html;
  }

  function addItem(productId, selectedSize) {
    var product = findProductById(productId);
    if (!product) return;

    var size = selectedSize || (product.packOptions ? product.packOptions[0] : '250 g');
    var lineKey = productId + '::' + size;
    var items = loadCart();
    var found = false;
    for (var i = 0; i < items.length; i++) {
      var existingKey = items[i].key || (items[i].id + '::' + (items[i].size || '250 g'));
      if (existingKey === lineKey) {
        items[i].key = lineKey;
        items[i].size = size;
        items[i].qty += 1;
        found = true;
        break;
      }
    }
    if (!found) {
      items.push({ key: lineKey, id: productId, size: size, qty: 1 });
    }
    saveCart(items);
    renderCartDrawer();
    showToast('Added ' + product.name + ' (' + size + ' ' + (product.packUnit || 'pack') + ') to cart');
  }

  function updateQty(lineKey, delta) {
    var items = loadCart();
    var next = [];
    for (var i = 0; i < items.length; i++) {
      var existingKey = items[i].key || (items[i].id + '::' + (items[i].size || '250 g'));
      if (existingKey === lineKey) {
        var updatedQty = items[i].qty + delta;
        if (updatedQty > 0) {
          next.push({ key: existingKey, id: items[i].id, size: items[i].size || '250 g', qty: updatedQty });
        }
      } else {
        next.push(items[i]);
      }
    }
    saveCart(next);
    renderCartDrawer();
  }

  function removeItem(lineKey) {
    var items = loadCart().filter(function (item) {
      var existingKey = item.key || (item.id + '::' + (item.size || '250 g'));
      return existingKey !== lineKey;
    });
    saveCart(items);
    renderCartDrawer();
  }

  function clearCart() {
    saveCart([]);
    renderCartDrawer();
  }

  function openCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function openCheckoutModal() {
    var items = loadCart();
    if (!items.length) return;

    closeCartDrawer();
    var modal = document.getElementById('checkout-modal');
    var form = document.getElementById('demo-checkout-form');
    var confirmBox = document.getElementById('checkout-confirmation');
    var summaryList = document.getElementById('checkout-summary-list');

    if (form) form.style.display = 'block';
    if (confirmBox) confirmBox.classList.remove('is-shown');

    if (summaryList) {
      var listHtml = '';
      items.forEach(function (item) {
        var product = findProductById(item.id);
        if (!product) return;
        var sizeText = item.size
          ? item.size + ' ' + (product.packUnit || 'pack')
          : product.packSize;
        listHtml +=
          '<li>' +
            '<span>' + product.name + ' (' + sizeText + ') &times; ' + item.qty + '</span>' +
            '<span>Price on request</span>' +
          '</li>';
      });
      summaryList.innerHTML = listHtml;
    }

    if (modal) {
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCheckoutModal() {
    var modal = document.getElementById('checkout-modal');
    if (modal) {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  function initCart() {
    renderCartDrawer();

    // Open cart triggers
    document.querySelectorAll('[data-open-cart]').forEach(function (btn) {
      btn.addEventListener('click', openCartDrawer);
    });

    // Close cart triggers
    var closeBtn = document.getElementById('close-cart-btn');
    var backdrop = document.getElementById('drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    // Clear cart button
    var clearBtn = document.getElementById('clear-cart-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        clearCart();
        showToast('Enquiry cart cleared');
      });
    }

    // Event delegation inside cart drawer for +/- and remove
    var cartBody = document.getElementById('cart-items-body');
    if (cartBody) {
      cartBody.addEventListener('click', function (event) {
        var qtyBtn = event.target.closest('[data-qty-action]');
        if (qtyBtn) {
          var action = qtyBtn.getAttribute('data-qty-action');
          var lineKey = qtyBtn.getAttribute('data-line-key');
          updateQty(lineKey, action === 'inc' ? 1 : -1);
          return;
        }
        var removeBtn = event.target.closest('[data-remove-key]');
        if (removeBtn) {
          removeItem(removeBtn.getAttribute('data-remove-key'));
        }
      });
    }

    // Open demo checkout modal
    var checkoutBtn = document.getElementById('open-demo-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', openCheckoutModal);
    }

    // Close demo checkout modal
    var closeCheckoutBtn = document.getElementById('close-checkout-btn');
    var doneCheckoutBtn = document.getElementById('checkout-done-btn');
    var checkoutModal = document.getElementById('checkout-modal');

    if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    if (doneCheckoutBtn) doneCheckoutBtn.addEventListener('click', closeCheckoutModal);
    if (checkoutModal) {
      checkoutModal.addEventListener('click', function (event) {
        if (event.target === checkoutModal) closeCheckoutModal();
      });
    }

    // Demo checkout form submission (no payment details collected)
    var checkoutForm = document.getElementById('demo-checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var nameInput = document.getElementById('checkout-name');
        var phoneInput = document.getElementById('checkout-phone');
        var errorBox = document.getElementById('checkout-error');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var phoneVal = phoneInput ? phoneInput.value.trim() : '';

        if (!nameVal || !phoneVal) {
          if (errorBox) {
            errorBox.textContent = 'Please enter your name and phone number to complete the demo enquiry.';
            errorBox.className = 'form-feedback is-error';
          }
          return;
        }

        if (errorBox) {
          errorBox.className = 'form-feedback';
          errorBox.textContent = '';
        }

        var refCode = 'SHG-DEMO-' + Math.floor(1000 + Math.random() * 9000);
        var refEl = document.getElementById('checkout-ref-code');
        var confirmNameEl = document.getElementById('checkout-confirm-name');
        var confirmBox = document.getElementById('checkout-confirmation');

        if (refEl) refEl.textContent = refCode;
        if (confirmNameEl) confirmNameEl.textContent = nameVal;

        checkoutForm.style.display = 'none';
        if (confirmBox) confirmBox.classList.add('is-shown');
        checkoutForm.reset();
        clearCart();
      });
    }

    // Escape key closes drawer or modal
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeCartDrawer();
        closeCheckoutModal();
      }
    });
  }

  window.ShagunCart = {
    addItem: addItem,
    openDrawer: openCartDrawer
  };

  document.addEventListener('DOMContentLoaded', initCart);
})();
