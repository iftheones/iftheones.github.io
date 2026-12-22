(function() {
  'use strict';

  /* 1. Default-Dark Theme Switch Controller */
  var toggles = document.querySelectorAll('.switch__input[name="dark"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    toggles.forEach(function(t) { t.checked = (theme === 'dark'); });
  }

  var initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(initial);

  toggles.forEach(function(t) {
    t.addEventListener('change', function() {
      var theme = t.checked ? 'dark' : 'light';
      applyTheme(theme);
      try { localStorage.setItem('tf_color_mode', theme); } catch (e) {}
    });
  });

  /* 2. Living Timeline IntersectionObserver & Scroll Progress */
  var timeline = document.querySelector('.timeline');
  var timelineProgress = document.getElementById('timeline-progress');

  if (timeline) {
    var items = timeline.querySelectorAll('.timeline-item');
    if ('IntersectionObserver' in window) {
      var tObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      }, { rootMargin: '0px 0px -12% 0px' });

      items.forEach(function(item, idx) {
        if (idx < 3) item.classList.add('in-view');
        else tObserver.observe(item);
      });
    } else {
      items.forEach(function(item) { item.classList.add('in-view'); });
    }

    if (timelineProgress) {
      var updateBar = function() {
        var rect = timeline.getBoundingClientRect();
        var totalHeight = timeline.offsetHeight;
        var winH = window.innerHeight;
        var pad = 28;
        var lineHeight = Math.max(0, totalHeight - pad * 2);
        if (rect.top < winH && rect.bottom > 0) {
          var scrolled = Math.min(1, Math.max(0, (winH - rect.top - pad) / (totalHeight - pad + winH * 0.4)));
          timelineProgress.style.height = Math.min(scrolled * lineHeight, lineHeight) + 'px';
        }
      };
      window.addEventListener('scroll', updateBar, { passive: true });
      updateBar();
    }
  }

  /* 3. Scroll-Reveal Cards */
  var cards = document.querySelectorAll('.project-card, .publication-card, .news-card');
  if ('IntersectionObserver' in window) {
    var cObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          cObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    cards.forEach(function(c) { cObserver.observe(c); });
  } else {
    cards.forEach(function(c) { c.classList.add('animate-in'); });
  }

  /* 4. High-Resolution Diagram & UI Lightbox */
  var lbBackdrop = document.getElementById('lightboxBackdrop');
  var lbImg = document.getElementById('lightboxImg');
  var lbCaption = document.getElementById('lightboxCaption');
  var lbClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption) {
    if (!lbBackdrop || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption || '';
    if (lbCaption) lbCaption.textContent = caption || '';
    lbBackdrop.classList.add('is-open');
    lbBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lbBackdrop) return;
    lbBackdrop.classList.remove('is-open');
    lbBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.js-lightbox').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      var src = el.getAttribute('data-full') || (el.querySelector('img') && el.querySelector('img').src);
      var cap = el.getAttribute('data-caption') || (el.querySelector('img') && el.querySelector('img').alt) || '';
      if (src) openLightbox(src, cap);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) {
    lbBackdrop.addEventListener('click', function(e) {
      if (e.target === lbBackdrop) closeLightbox();
    });
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();
