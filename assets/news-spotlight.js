/* STOOM — Nouveautés. Isolated carousel; content remains in the existing JSON. */
(function () {
  'use strict';

  const CYCLE_MS = 7500;
  const ACCENTS = ['255 151 112', '90 219 218', '225 195 139', '177 157 255'];
  let dispose = function () {};

  const escapeHtml = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character];
    });
  };

  const safeUrl = function (value, fallback) {
    const candidate = String(value || '').trim();
    if (!candidate || /[\u0000-\u001f\\]/.test(candidate) || candidate.startsWith('//')) return fallback;
    if (/^[a-z][a-z\d+.-]*:/i.test(candidate) && !/^https:/i.test(candidate)) return fallback;
    try {
      const parsed = new URL(candidate, window.location.href);
      if (parsed.protocol !== 'https:' && parsed.origin !== window.location.origin) return fallback;
      return candidate;
    } catch (_) {
      return fallback;
    }
  };

  const number = function (value) { return String(value).padStart(2, '0'); };
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function mount(rawItems) {
    dispose();
    const section = document.getElementById('nouveautes');
    const region = section && section.querySelector('.stoom-news');
    const stage = document.getElementById('homeNewsStage');
    const toolbar = document.getElementById('homeNewsToolbar');
    const previews = document.getElementById('homeNewsPreviews');
    const previous = document.getElementById('homeNewsPrev');
    const next = document.getElementById('homeNewsNext');
    const pause = document.getElementById('homeNewsPause');
    const current = document.getElementById('homeNewsCurrent');
    const total = document.getElementById('homeNewsTotal');
    const count = document.getElementById('homeNewsCount');
    const meter = document.getElementById('homeNewsMeter');
    const fill = meter && meter.querySelector('i');
    const status = document.getElementById('homeNewsStatus');
    if (!region || !stage || !toolbar || !previews || !previous || !next || !pause) return;

    const items = Array.isArray(rawItems) ? rawItems.filter(function (item) {
      return item && typeof item === 'object' && String(item.titre || '').trim();
    }) : [];
    toolbar.hidden = items.length < 2;
    previews.hidden = items.length < 2;
    region.classList.remove('is-running');
    if (count) count.textContent = items.length + (items.length === 1 ? ' nouveauté à explorer' : ' nouveautés à explorer');
    if (total) total.textContent = number(items.length);
    if (status) status.textContent = '';

    if (!items.length) {
      stage.innerHTML = '<p class="stoom-news-empty">Nos prochaines nouveautés arrivent bientôt. Découvrez les gammes disponibles en boutique.</p>';
      previews.innerHTML = '';
      if (current) current.textContent = '00';
      return;
    }

    stage.innerHTML = items.map(function (item, index) {
      const title = String(item.titre);
      const src = safeUrl(item.image, '');
      const imageSource = src ? ' src="' + escapeHtml(src) + '"' : '';
      const loading = index === 0 ? 'eager' : 'lazy';
      return '<article class="stoom-news-slide' + (src ? '' : ' is-image-missing') + '" role="group" aria-roledescription="diapositive" aria-label="' + escapeHtml((index + 1) + ' sur ' + items.length + ' : ' + title) + '" style="--news-accent:' + ACCENTS[index % ACCENTS.length] + '">' +
        '<img class="stoom-news-backdrop"' + imageSource + ' alt="" aria-hidden="true" loading="' + loading + '" decoding="async">' +
        '<span class="stoom-news-number" aria-hidden="true">' + number(index + 1) + '</span>' +
        '<div class="stoom-news-copy">' +
          '<span class="stoom-news-tag">' + escapeHtml(item.categorie || 'Nouveauté STOOM') + '</span>' +
          '<h3 class="stoom-news-title' + (title.length > 19 ? ' is-long' : '') + '">' + escapeHtml(title) + '</h3>' +
          '<p class="stoom-news-description">' + escapeHtml(item.description || '') + '</p>' +
          '<a class="stoom-news-link" href="' + escapeHtml(safeUrl(item.lien, 'contact.html')) + '"><span>' + escapeHtml(item.bouton || 'Découvrir') + '</span>' + arrow + '</a>' +
        '</div>' +
        '<div class="stoom-news-art"><img' + imageSource + ' alt="' + escapeHtml(title) + '" loading="' + loading + '" decoding="async"></div>' +
      '</article>';
    }).join('');

    previews.innerHTML = items.map(function (item, index) {
      const src = safeUrl(item.image, '');
      return '<button class="stoom-news-preview" type="button" aria-label="Afficher ' + escapeHtml(item.titre) + '" style="--news-accent:' + ACCENTS[index % ACCENTS.length] + '">' +
        '<img' + (src ? ' src="' + escapeHtml(src) + '"' : '') + ' alt="" loading="lazy" decoding="async">' +
        '<span class="stoom-news-preview-copy"><small>' + escapeHtml(item.categorie || 'Nouveauté') + '</small><strong>' + escapeHtml(item.titre) + '</strong></span>' +
        '<span class="stoom-news-preview-number" aria-hidden="true">' + number(index + 1) + '</span>' +
      '</button>';
    }).join('');

    const slides = Array.from(stage.querySelectorAll('.stoom-news-slide'));
    const selectors = Array.from(previews.querySelectorAll('.stoom-news-preview'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width:760px)');
    const listeners = new AbortController();
    let index = 0;
    let elapsed = 0;
    let lastFrame = 0;
    let frame = 0;
    let inView = !('IntersectionObserver' in window);
    let hovered = false;
    let focused = region.contains(document.activeElement);
    let userPaused = false;
    let touch = null;
    let suppressClickUntil = 0;
    let observer = null;

    const listen = function (target, event, handler, options) {
      target.addEventListener(event, handler, Object.assign({}, options, { signal: listeners.signal }));
    };
    const canRun = function () {
      return items.length > 1 && inView && !document.hidden && !hovered && !focused && !userPaused && !reducedMotion.matches && !mobile.matches;
    };
    const paintMeter = function () {
      if (fill) fill.style.transform = 'scaleX(' + Math.min(1, elapsed / CYCLE_MS) + ')';
    };

    const revealPreview = function () {
      const button = selectors[index];
      const box = button.getBoundingClientRect();
      const rail = previews.getBoundingClientRect();
      let delta = 0;
      if (box.left < rail.left) delta = box.left - rail.left - 4;
      else if (box.right > rail.right) delta = box.right - rail.right + 4;
      if (delta) previews.scrollBy({ left: delta, top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    };

    const show = function (target, manual) {
      const focusWasOnSlide = slides[index].contains(document.activeElement);
      index = (target + items.length) % items.length;
      elapsed = 0;
      lastFrame = 0;
      slides.forEach(function (slide, position) {
        const active = position === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.inert = !active;
        slide.querySelector('.stoom-news-link').tabIndex = active ? 0 : -1;
        selectors[position].classList.toggle('is-active', active);
        if (active) selectors[position].setAttribute('aria-current', 'true');
        else selectors[position].removeAttribute('aria-current');
      });
      region.style.setProperty('--news-accent', ACCENTS[index % ACCENTS.length]);
      if (current) current.textContent = number(index + 1);
      paintMeter();
      revealPreview();
      if (manual && status) status.textContent = (index + 1) + ' sur ' + items.length + ' : ' + items[index].titre;
      if (manual && focusWasOnSlide) slides[index].querySelector('.stoom-news-link').focus({ preventScroll: true });
    };

    const tick = function (now) {
      frame = 0;
      if (!canRun()) { sync(); return; }
      if (lastFrame) elapsed += now - lastFrame;
      lastFrame = now;
      if (elapsed >= CYCLE_MS) show(index + 1, false);
      paintMeter();
      frame = window.requestAnimationFrame(tick);
    };
    function sync() {
      const running = canRun();
      region.classList.toggle('is-running', running);
      pause.classList.toggle('is-paused', userPaused);
      pause.setAttribute('aria-pressed', String(userPaused));
      pause.setAttribute('aria-label', userPaused ? 'Reprendre le défilement automatique' : 'Mettre le défilement automatique en pause');
      pause.title = userPaused ? 'Reprendre le défilement' : 'Mettre en pause';
      pause.hidden = mobile.matches || reducedMotion.matches || items.length < 2;
      if (running && !frame) { lastFrame = 0; frame = window.requestAnimationFrame(tick); }
      if (!running && frame) { window.cancelAnimationFrame(frame); frame = 0; lastFrame = 0; }
    }
    const navigate = function (target) { show(target, true); sync(); };

    listen(previous, 'click', function () { navigate(index - 1); });
    listen(next, 'click', function () { navigate(index + 1); });
    listen(pause, 'click', function () { userPaused = !userPaused; sync(); });
    selectors.forEach(function (button, position) {
      listen(button, 'click', function () { navigate(position); });
    });
    listen(region, 'keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      navigate(index + (event.key === 'ArrowRight' ? 1 : -1));
    });
    listen(region, 'pointerenter', function (event) {
      if (event.pointerType === 'mouse') { hovered = true; sync(); }
    });
    listen(region, 'pointerleave', function (event) {
      if (event.pointerType === 'mouse') { hovered = false; sync(); }
    });
    listen(region, 'focusin', function () { focused = true; sync(); });
    listen(region, 'focusout', function () {
      queueMicrotask(function () {
        if (listeners.signal.aborted) return;
        focused = region.contains(document.activeElement);
        sync();
      });
    });
    listen(document, 'visibilitychange', sync);
    listen(reducedMotion, 'change', sync);
    listen(mobile, 'change', sync);
    listen(stage, 'pointerdown', function (event) {
      if (event.pointerType !== 'mouse' && event.isPrimary) touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }, { passive: true });
    listen(stage, 'pointerup', function (event) {
      if (!touch || touch.id !== event.pointerId) return;
      const dx = event.clientX - touch.x;
      const dy = event.clientY - touch.y;
      touch = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3 || items.length < 2) return;
      suppressClickUntil = performance.now() + 500;
      navigate(index + (dx < 0 ? 1 : -1));
    }, { passive: true });
    listen(stage, 'pointercancel', function () { touch = null; }, { passive: true });
    listen(stage, 'click', function (event) {
      if (performance.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
    }, { capture: true });
    slides.forEach(function (slide) {
      const art = slide.querySelector('.stoom-news-art img');
      listen(art, 'error', function () { slide.classList.add('is-image-missing'); });
    });

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.2;
        sync();
      }, { threshold: [0, 0.2] });
      observer.observe(stage);
    }
    dispose = function () {
      listeners.abort();
      window.cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      region.classList.remove('is-running');
    };
    show(0, false);
    sync();
  }

  window.STOOMNews = { mount: mount };
})();
