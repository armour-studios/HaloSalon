(function () {
  'use strict';

  var PRODUCTS = [
    {"id":"shampoo-color","name":"Color-Safe Shampoo","price":24,"category":"Shampoos & Conditioners","desc":"Gentle sulfate-free formula that preserves color vibrancy and adds shine.","img":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80"},
    {"id":"conditioner-moisture","name":"Moisturizing Conditioner","price":22,"category":"Shampoos & Conditioners","desc":"Rich conditioner that detangles and softens all hair types.","img":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80"},
    {"id":"shampoo-clarify","name":"Clarifying Shampoo","price":20,"category":"Shampoos & Conditioners","desc":"Deep-clean shampoo that removes buildup and resets your scalp.","img":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80"},
    {"id":"conditioner-bond","name":"Bond-Repair Conditioner","price":28,"category":"Shampoos & Conditioners","desc":"Strengthening conditioner that rebuilds broken bonds after color or heat damage.","img":"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80"},
    {"id":"mask-hydration","name":"Deep Hydration Mask","price":32,"category":"Treatments","desc":"Weekly moisture treatment that restores softness and elasticity.","img":"https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80"},
    {"id":"serum-bond","name":"Bond Builder Serum","price":45,"category":"Treatments","desc":"Leave-in serum that repairs and protects against breakage.","img":"https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80"},
    {"id":"scrub-scalp","name":"Scalp Detox Scrub","price":28,"category":"Treatments","desc":"Exfoliating scrub that removes buildup and promotes a healthy scalp.","img":"https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80"},
    {"id":"spray-heat","name":"Heat Protectant Spray","price":22,"category":"Treatments","desc":"Lightweight spray that shields hair from heat up to 450°F.","img":"https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80"},
    {"id":"cream-style","name":"Lightweight Styling Cream","price":26,"category":"Styling","desc":"Defines texture and controls frizz without weighing hair down.","img":"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"},
    {"id":"spray-volume","name":"Root Volumizer","price":24,"category":"Styling","desc":"Spray mousse that lifts roots and adds lasting body.","img":"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"},
    {"id":"spray-hold","name":"Flexible Hold Hairspray","price":22,"category":"Styling","desc":"All-day hold that brushes out easily without stiffness.","img":"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"},
    {"id":"serum-shine","name":"Shine Serum","price":20,"category":"Styling","desc":"A few drops smooth flyaways and add glass-like shine.","img":"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"},
    {"id":"kit-1","name":"Color Guard Kit","price":68,"category":"Kits & Bundles","desc":"Color-safe cleanser, toning mask, and UV shield spray.","img":"https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=600&q=80","editable":true},
    {"id":"kit-2","name":"Volume + Bounce Kit","price":57,"category":"Kits & Bundles","desc":"Lightweight wash pair, root lifter, and humidity spray.","img":"https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80","editable":true},
    {"id":"kit-3","name":"Scalp Comfort Kit","price":61,"category":"Kits & Bundles","desc":"Balancing shampoo, calming serum, and weekly exfoliant.","img":"https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=600&q=80","editable":true}
  ];

  var haloCart = {
    PRODUCTS: PRODUCTS,
    items: [],

    load: function () {
      try {
        var raw = localStorage.getItem('haloCart');
        this.items = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(this.items)) this.items = [];
      } catch (e) {
        this.items = [];
      }
    },

    save: function () {
      try {
        localStorage.setItem('haloCart', JSON.stringify(this.items));
      } catch (e) {
        // localStorage unavailable; silently fail
      }
    },

    add: function (id, qty) {
      qty = (typeof qty === 'number' && qty > 0) ? qty : 1;
      var existing = this._find(id);
      if (existing) {
        existing.quantity += qty;
      } else {
        var product = this._lookup(id);
        if (!product) return;
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: qty,
          img: product.img
        });
      }
      this.save();
      this.updateBadge();
      var name = existing ? existing.name : (this._find(id) ? this._find(id).name : id);
      this.showToast(name);
    },

    remove: function (id) {
      this.items = this.items.filter(function (item) {
        return item.id !== id;
      });
      this.save();
      this.updateBadge();
    },

    updateQty: function (id, qty) {
      qty = parseInt(qty, 10);
      if (isNaN(qty) || qty <= 0) {
        this.remove(id);
        return;
      }
      var item = this._find(id);
      if (item) {
        item.quantity = qty;
        this.save();
        this.updateBadge();
      }
    },

    total: function () {
      return this.items.reduce(function (sum, item) {
        return sum + (item.price * item.quantity);
      }, 0);
    },

    count: function () {
      return this.items.reduce(function (sum, item) {
        return sum + item.quantity;
      }, 0);
    },

    clear: function () {
      this.items = [];
      this.save();
      this.updateBadge();
    },

    updateBadge: function () {
      var n = this.count();
      var badges = document.querySelectorAll('[data-cart-count]');
      for (var i = 0; i < badges.length; i++) {
        badges[i].textContent = n;
        if (n > 0) {
          badges[i].removeAttribute('hidden');
          badges[i].style.display = 'flex';
        } else {
          badges[i].setAttribute('hidden', '');
          badges[i].style.display = 'none';
        }
      }
    },

    showToast: function (name) {
      var toast = document.createElement('div');
      toast.className = 'cart-toast';
      toast.innerHTML =
        '<span class="cart-toast-check" aria-hidden="true">✓</span>' +
        '<span class="cart-toast-msg"><strong>' + _escapeHtml(name) + '</strong> added to bag</span>' +
        '<a href="cart.html" class="cart-toast-link">View Bag</a>';

      document.body.appendChild(toast);

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          toast.classList.add('is-visible');
        });
      });

      setTimeout(function () {
        toast.classList.remove('is-visible');
        toast.addEventListener('transitionend', function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, { once: true });
        // Fallback removal
        setTimeout(function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 600);
      }, 2500);
    },

    // Private helpers
    _find: function (id) {
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].id === id) return this.items[i];
      }
      return null;
    },

    _lookup: function (id) {
      for (var i = 0; i < PRODUCTS.length; i++) {
        if (PRODUCTS[i].id === id) return PRODUCTS[i];
      }
      return null;
    }
  };

  function _escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Inject toast styles once
  function _injectToastStyles() {
    if (document.getElementById('halo-cart-toast-styles')) return;
    var style = document.createElement('style');
    style.id = 'halo-cart-toast-styles';
    style.textContent = [
      '.cart-toast {',
      '  position: fixed;',
      '  bottom: 1.5rem;',
      '  right: 1.5rem;',
      '  z-index: 9999;',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 0.6rem;',
      '  background: var(--ink, #1e1912);',
      '  color: #fff;',
      '  padding: 0.75rem 1.1rem;',
      '  border-radius: var(--radius, 14px);',
      '  box-shadow: var(--shadow-lg, 0 8px 32px rgba(0,0,0,0.18));',
      '  font-family: Manrope, sans-serif;',
      '  font-size: 0.9rem;',
      '  opacity: 0;',
      '  transform: translateY(0.75rem);',
      '  transition: opacity 0.3s ease, transform 0.3s ease;',
      '  pointer-events: none;',
      '  max-width: 320px;',
      '}',
      '.cart-toast.is-visible {',
      '  opacity: 1;',
      '  transform: translateY(0);',
      '  pointer-events: auto;',
      '}',
      '.cart-toast-check {',
      '  flex-shrink: 0;',
      '  width: 1.25rem;',
      '  height: 1.25rem;',
      '  background: var(--accent, #c4944a);',
      '  border-radius: 50%;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  font-size: 0.75rem;',
      '  line-height: 1;',
      '}',
      '.cart-toast-msg {',
      '  flex: 1;',
      '  line-height: 1.3;',
      '}',
      '.cart-toast-link {',
      '  flex-shrink: 0;',
      '  color: var(--accent, #c4944a);',
      '  text-decoration: underline;',
      '  font-weight: 600;',
      '  white-space: nowrap;',
      '  margin-left: 0.25rem;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  window.haloCart = haloCart;

  document.addEventListener('DOMContentLoaded', function () {
    _injectToastStyles();
    haloCart.load();
    haloCart.updateBadge();
  });

}());
