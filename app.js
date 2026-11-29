(function () {
  var root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark default, persisted in localStorage)
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('ks_theme');
  } catch (err) {
    savedTheme = null;
  }
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('ks_theme', next);
      } catch (err) {
        /* Storage unavailable in private contexts */
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Full-Height Drawer
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Build Social Grids with Descriptive Alt Text & Graceful Fallback
     ------------------------------------------------------------------------ */
  function attachImageFallback(img, fallbackLabel) {
    img.addEventListener('error', function () {
      var fallback = document.createElement('div');
      fallback.className = 'img-fallback caption-2';
      fallback.textContent = fallbackLabel || img.alt || 'Visual unavailable';
      if (img.parentNode) {
        img.parentNode.replaceChild(fallback, img);
      }
    });
  }

  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    attachImageFallback(img, img.dataset.fallback);
  });

  document.querySelectorAll('.social-grid[data-prefix]').forEach(function (grid) {
    var prefix = grid.dataset.prefix;
    var brand = grid.dataset.brand || 'Brand';
    var count = parseInt(grid.dataset.count, 10);
    for (var i = 1; i <= count; i++) {
      var src = prefix + i + '.jpg';
      var alt = brand + ' social post ' + i;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'social-tile';
      btn.dataset.zoomSrc = src;
      btn.dataset.zoomAlt = alt;

      var img = document.createElement('img');
      img.src = src;
      img.alt = alt;
      img.loading = 'lazy';
      attachImageFallback(img, alt);

      btn.appendChild(img);
      grid.appendChild(btn);
    }
  });

  /* ------------------------------------------------------------------------
     Bento Work Filter
     ------------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var bentoCards = document.querySelectorAll('.bento-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selected = btn.dataset.filter;
      filterButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      bentoCards.forEach(function (card) {
        var categories = (card.dataset.category || '').split(/\s+/);
        var match = selected === 'all' || categories.indexOf(selected) !== -1;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Social Systems Tabs + Direct Jumps from Bento Cards
     ------------------------------------------------------------------------ */
  var tabButtons = document.querySelectorAll('[data-tab]');
  var tabPanels = document.querySelectorAll('[role="tabpanel"]');

  function activateTab(tabId) {
    tabButtons.forEach(function (btn) {
      var isSelected = btn.dataset.tab === tabId;
      btn.setAttribute('aria-selected', String(isSelected));
    });
    tabPanels.forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + tabId;
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach(function (link) {
    link.addEventListener('click', function () {
      activateTab(link.dataset.tabJump);
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveals (IntersectionObserver, runs once)
     ------------------------------------------------------------------------ */
  var revealIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealIo.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealIo.observe(el);
  });

  /* ------------------------------------------------------------------------
     Tagline Word-by-Word Scroll Reveal (rAF throttled, respects reduced motion)
     ------------------------------------------------------------------------ */
  var taglineEl = document.querySelector('[data-tagline]');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (taglineEl) {
    var htmlParts = taglineEl.innerHTML.split(/<br\s*\/?>/i);
    taglineEl.innerHTML = htmlParts
      .map(function (line) {
        return line
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map(function (word) {
            return '<span class="tagline-word">' + word + '</span>';
          })
          .join(' ');
      })
      .join('<br>');

    var wordSpans = taglineEl.querySelectorAll('.tagline-word');
    if (prefersReduced) {
      wordSpans.forEach(function (span) {
        span.classList.add('active');
      });
    } else {
      var ticking = false;
      var updateTagline = function () {
        var rect = taglineEl.getBoundingClientRect();
        var start = window.innerHeight * 0.88;
        var end = window.innerHeight * 0.38;
        var progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
        wordSpans.forEach(function (span, index) {
          span.classList.toggle('active', progress >= (index + 1) / wordSpans.length);
        });
        ticking = false;
      };

      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateTagline);
          }
        },
        { passive: true }
      );
      updateTagline();
    }
  }

  /* ------------------------------------------------------------------------
     Active Navigation Tracking
     ------------------------------------------------------------------------ */
  var navLinks = document.querySelectorAll('.nav-link');
  var sectionIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var targetHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.setAttribute('aria-current', link.getAttribute('href') === targetHref ? 'true' : 'false');
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  ['work', 'cases', 'about', 'contact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) sectionIo.observe(el);
  });

  /* ------------------------------------------------------------------------
     Lightbox Modal
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lastFocused = null;

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.addEventListener('click', function (e) {
    var zoomTrigger = e.target.closest('[data-zoom-src]');
    if (zoomTrigger) {
      openLightbox(zoomTrigger.dataset.zoomSrc, zoomTrigger.dataset.zoomAlt || 'Portfolio visual');
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Copy Contact Details + Brief Form Validation
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.copy;
      var label = btn.dataset.copyLabel || 'Value';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          var previous = btn.textContent;
          btn.textContent = label + ' copied';
          setTimeout(function () {
            btn.textContent = previous;
          }, 2000);
        });
      }
    });
  });

  var briefForm = document.getElementById('brief-form');
  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('sender-name');
      var emailInput = document.getElementById('sender-email');
      var briefInput = document.getElementById('sender-brief');
      var errName = document.getElementById('error-name');
      var errEmail = document.getElementById('error-email');
      var errBrief = document.getElementById('error-brief');
      var statusEl = document.getElementById('form-status');

      var valid = true;
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim()) {
        errName.textContent = 'Enter your name so I know who is writing.';
        nameInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errName.textContent = '';
        nameInput.removeAttribute('aria-invalid');
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = 'Enter a valid email address.';
        emailInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errEmail.textContent = '';
        emailInput.removeAttribute('aria-invalid');
      }

      if (!briefInput.value.trim()) {
        errBrief.textContent = 'Share a short note on what we are making.';
        briefInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errBrief.textContent = '';
        briefInput.removeAttribute('aria-invalid');
      }

      if (!valid) return;

      var subject = encodeURIComponent('Project brief from ' + nameInput.value.trim());
      var body = encodeURIComponent(
        'Name: ' +
          nameInput.value.trim() +
          '\nEmail: ' +
          emailInput.value.trim() +
          '\n\nBrief:\n' +
          briefInput.value.trim()
      );
      window.location.href = 'mailto:aryak42@gmail.com?subject=' + subject + '&body=' + body;

      statusEl.textContent = 'Email draft prepared for ' + nameInput.value.trim() + '.';
      statusEl.hidden = false;
      briefForm.reset();
    });
  }
})();
