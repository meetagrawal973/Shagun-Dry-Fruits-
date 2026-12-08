/* ==========================================================================
   Shagun Dry Fruits — Simple Demo Support Chat Widget (Vanilla JS)
   Preset answers for pack sizes, enquiries, pricing, and business hours.
   ========================================================================== */

(function () {
  'use strict';

  var PRESET_REPLIES = {
    packs:
      'Cashew (pouch), Cashew Roasted & Salted Crispy (box), Almond Diamond (box), Almond Gold (box), and California Pistachio Roasted & Salted (box) are available in 250 g, 500 g, and 1 kg options. Walnuts Natural In Shell comes in a 1 kg box, and all other varieties (flavoured cashews, California Almonds Regular, Mamra Giri, Natural Pistachios pouch, Walnuts 20-20 & Broken, and Anjeer) come in 250 g packs.',
    enquiries:
      'We supply retailers and distributors from Jaipur. Add desired packs and weights to the Demo Cart to prepare an enquiry list, call us at +91 99292 22266, or email vinodblj82@gmail.com.',
    pricing:
      'Wholesale and retail rates vary by order volume and seasonal harvest grade, so all featured varieties are listed as "Price on request". Call +91 99292 22266 or email vinodblj82@gmail.com for our latest rate sheet.',
    hours:
      'Vinod Trading Company is open Monday to Saturday, 11 am to 7 pm (Sunday closed). Visit us at 26 Shanti Sadan, Dinanath Ji Ki Gali, Choti Chopad, Jaipur, Rajasthan.'
  };

  function getAutoReply(text) {
    var lower = text.toLowerCase();
    if (lower.indexOf('pack') !== -1 || lower.indexOf('size') !== -1 || lower.indexOf('250') !== -1 || lower.indexOf('500') !== -1 || lower.indexOf('1 kg') !== -1 || lower.indexOf('1kg') !== -1 || lower.indexOf('weight') !== -1) {
      return PRESET_REPLIES.packs;
    }
    if (lower.indexOf('hour') !== -1 || lower.indexOf('time') !== -1 || lower.indexOf('open') !== -1 || lower.indexOf('address') !== -1 || lower.indexOf('jaipur') !== -1 || lower.indexOf('where') !== -1) {
      return PRESET_REPLIES.hours;
    }
    if (lower.indexOf('price') !== -1 || lower.indexOf('rate') !== -1 || lower.indexOf('cost') !== -1) {
      return PRESET_REPLIES.pricing;
    }
    if (lower.indexOf('order') !== -1 || lower.indexOf('enquir') !== -1 || lower.indexOf('bulk') !== -1 || lower.indexOf('wholesale') !== -1 || lower.indexOf('retail') !== -1 || lower.indexOf('email') !== -1 || lower.indexOf('phone') !== -1) {
      return PRESET_REPLIES.enquiries;
    }
    return 'Thank you for messaging Shagun Dry Fruits (Demo Chat). Choose a quick topic below, call +91 99292 22266, or email vinodblj82@gmail.com (Mon–Sat, 11 am to 7 pm).';
  }

  function appendMessage(container, text, role) {
    var bubble = document.createElement('div');
    bubble.className = 'chat-bubble ' + (role === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot');
    bubble.textContent = text;
    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
  }

  function initChatWidget() {
    var toggleBtn = document.getElementById('chat-toggle-btn');
    var closeBtn = document.getElementById('chat-close-btn');
    var panel = document.getElementById('chat-panel');
    var messagesEl = document.getElementById('chat-messages');
    var presetBtns = document.querySelectorAll('[data-chat-preset]');
    var form = document.getElementById('chat-input-form');
    var input = document.getElementById('chat-input');

    if (!toggleBtn || !panel || !messagesEl) return;

    function setOpen(open) {
      panel.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (open && input) {
        input.focus();
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = panel.classList.contains('is-open');
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
      });
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-chat-preset');
        var label = btn.textContent.trim();
        appendMessage(messagesEl, label, 'user');
        setTimeout(function () {
          appendMessage(messagesEl, PRESET_REPLIES[key] || PRESET_REPLIES.enquiries, 'bot');
        }, 180);
      });
    });

    if (form && input) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var userText = input.value.trim();
        if (!userText) return;
        appendMessage(messagesEl, userText, 'user');
        input.value = '';
        setTimeout(function () {
          appendMessage(messagesEl, getAutoReply(userText), 'bot');
        }, 200);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initChatWidget);
})();
