// Shared interactions for Halo Salon pages.
(function () {
  var body = document.body;
  var menuButton = document.querySelector('[data-menu-button]');
  var navLinks = document.querySelector('[data-nav-links]');
  var yearNode = document.querySelector('[data-year]');

  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }

  // Mobile nav slide-in with overlay
  var overlay = null;

  function openMenu() {
    navLinks.classList.add('is-open');
    menuButton.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.classList.add('is-visible');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.classList.remove('is-visible');
    body.style.overflow = '';
  }

  if (menuButton && navLinks) {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    body.appendChild(overlay);

    menuButton.addEventListener('click', function () {
      if (navLinks.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    overlay.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  // Scroll reveal
  var revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealNodes.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  }

  // Stagger timing for card groups
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    group.querySelectorAll('[data-reveal]').forEach(function (item, index) {
      item.style.setProperty('--stagger-delay', String(index * 80) + 'ms');
    });
  });

  // Notice dismiss
  var noticeButton = document.querySelector('[data-notice-close]');
  var notice = document.querySelector('[data-notice]');
  if (noticeButton && notice) {
    noticeButton.addEventListener('click', function () {
      notice.classList.add('is-hidden');
    });
  }

  // Lightweight faux submit handling for static demo forms
  document.querySelectorAll('form[data-static-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var statusNode = form.querySelector('[data-form-status]');
      if (statusNode) {
        statusNode.textContent = 'Thanks! We got your message and will reply soon.';
      }
      form.reset();
    });
  });

  // Smooth page fade-in
  window.requestAnimationFrame(function () {
    body.classList.add('page-loaded');
  });

  // Apply staff-saved price and content overrides from localStorage.
  // Elements use data-editable="key" and data-editable-type="price-from|price|text".
  (function () {
    try {
      var stored = localStorage.getItem('haloAdminData');
      if (!stored) return;
      var data = JSON.parse(stored);
      document.querySelectorAll('[data-editable]').forEach(function (el) {
        var key = el.getAttribute('data-editable');
        if (data[key] === undefined || data[key] === '') return;
        var type = el.getAttribute('data-editable-type') || 'text';
        if (type === 'price-from') {
          el.textContent = 'From $' + data[key];
        } else if (type === 'price') {
          el.textContent = '$' + data[key];
        } else {
          el.textContent = data[key];
        }
      });
    } catch (e) {}
  })();
})();
