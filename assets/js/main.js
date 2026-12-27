/* ==========================================================================
   ROYAL TRAINING CENTER — main.js
   Preloader, hero intro, scroll reveals, counters, live status, tabs,
   coach dialog, gallery horizontal pin + lightbox, custom cursor, particles
   ========================================================================== */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var hasGSAP = typeof window.gsap !== 'undefined';
  var hasST = hasGSAP && typeof window.ScrollTrigger !== 'undefined';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var faDigits = '۰۱۲۳۴۵۶۷۸۹';
  var lenis = null;

  function toFa(value) {
    return String(value).replace(/\d/g, function (d) { return faDigits[+d]; });
  }
  function padFa(num) {
    return toFa(num < 10 ? '0' + num : String(num));
  }
  function safe(fn, label) {
    try { fn(); } catch (err) {
      if (window.console && console.warn) console.warn('[Royal] ' + label + ':', err);
    }
  }

  /* Split a heading into per-word spans without breaking Persian letter joining.
     Returns the inner (animatable) spans. Whitespace and <br> are preserved. */
  function splitWords(root) {
    if (!root) return [];
    var inners = [];
    function walk(node) {
      if (node.nodeType === 3) {
        var text = node.nodeValue;
        if (!text || !text.trim()) return;
        var frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var outer = document.createElement('span');
          outer.className = 'w';
          var inner = document.createElement('span');
          inner.className = 'w-in';
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          inners.push(inner);
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        if (/^(BR|SCRIPT|STYLE|SVG)$/i.test(node.tagName)) return;
        Array.prototype.slice.call(node.childNodes).forEach(walk);
      }
    }
    walk(root);
    return inners;
  }

  /* Smooth scrolling with Lenis (MIT) wired into GSAP ScrollTrigger.
     Skipped entirely for touch-native scrolling and reduced-motion users. */
  function initSmoothScroll() {
    if (!hasGSAP || !hasST || reduceMotion || typeof window.Lenis === 'undefined') return;
    try {
      var gsap = window.gsap;
      lenis = new window.Lenis({
        autoRaf: false,
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        syncTouch: false
      });
      lenis.on('scroll', window.ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
      docEl.classList.add('has-smooth');
      if (docEl.classList.contains('is-preloading')) lenis.stop();

      // Anchor navigation routed through Lenis for a consistent glide
      document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a || a.classList.contains('skip-link')) return;
        var hash = a.getAttribute('href');
        if (!hash || hash === '#' || hash.length < 2) return;
        var target = document.getElementById(hash.slice(1));
        if (!target) return;
        e.preventDefault();
        var isHome = hash === '#home';
        var offset = isHome ? 0 : (window.innerWidth <= 767 ? -60 : -68);
        lenis.scrollTo(target, {
          offset: offset,
          duration: isHome ? 1.15 : 1.45,
          easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
          onComplete: function () {
            if (window.history && history.replaceState) {
              history.replaceState(null, '', isHome ? (location.pathname + location.search) : hash);
            }
          }
        });
      }, false);
    } catch (err) {
      lenis = null;
      docEl.classList.remove('has-smooth');
      if (window.console && console.warn) console.warn('[Royal] smooth scroll:', err);
    }
  }

  if (reduceMotion) docEl.classList.add('no-motion');
  if (hasGSAP && hasST) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ------------------------------------------------------------------------
     PRELOADER + HERO INTRO
     ------------------------------------------------------------------------ */
  var preloader = $('#preloader');
  var heroIntroDone = false;

  function setupHeroIntro() {
    if (!hasGSAP || reduceMotion) return null;
    var lines = $$('.hero__title .line__in');
    var eyebrow = $('.hero__eyebrow');
    var lead = $('.hero__lead');
    var actions = $('.hero__actions');
    var trust = $('.hero__trust');
    var stage = $('.hero__stage');
    var frameImg = $('.hero__frame img');
    var mini = $('.hero__mini');
    var stamp = $('.hero__stamp');
    var live = $('.hero__live');
    var hours = $('.hero__hours');
    var word = $('.hero__word');
    var scroll = $('.hero__scroll');

    var gsap = window.gsap;
    gsap.set(lines, { yPercent: 112 });
    gsap.set([eyebrow, lead, actions, trust], { autoAlpha: 0, y: 24 });
    gsap.set(stage, { autoAlpha: 0, y: 46, scale: 0.955 });
    gsap.set(frameImg, { scale: 1.18 });
    gsap.set(mini, { autoAlpha: 0, y: 24, rotation: -10 });
    gsap.set(stamp, { autoAlpha: 0, scale: 0.55, rotation: -24 });
    gsap.set([live, hours], { autoAlpha: 0, y: 16 });
    gsap.set(word, { autoAlpha: 0 });
    gsap.set(scroll, { autoAlpha: 0, y: -8 });

    var tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: function () { heroIntroDone = true; document.body.classList.add('hero-ready'); }
    });
    tl.to(word, { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.1)
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.12)
      .to(lines, { yPercent: 0, duration: 1.05, stagger: 0.11, ease: 'power4.out' }, 0.16)
      .to(stage, { autoAlpha: 1, y: 0, scale: 1, duration: 1.15 }, 0.26)
      .to(frameImg, { scale: 1.05, duration: 1.7, ease: 'power2.out' }, 0.26)
      .to(lead, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.44)
      .to(actions, { autoAlpha: 1, y: 0, duration: 0.75 }, 0.56)
      .to(trust, { autoAlpha: 1, y: 0, duration: 0.75 }, 0.66)
      .to(stamp, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.95, ease: 'back.out(1.7)' }, 0.72)
      .to(mini, { autoAlpha: 1, y: 0, rotation: -4.5, duration: 0.9, ease: 'back.out(1.5)' }, 0.78)
      .to(live, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.94)
      .to(hours, { autoAlpha: 1, y: 0, duration: 0.55 }, 1.01)
      .to(scroll, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.08);
    return tl;
  }

  function startPreloader() {
    var preloadActive = docEl.classList.contains('is-preloading');
    var heroTl = null;

    if (!hasGSAP || reduceMotion || docEl.classList.contains('no-motion')) {
      docEl.classList.remove('is-preloading');
      if (preloader) preloader.style.display = 'none';
      return;
    }

    if (!preloadActive) {
      if (preloader) preloader.style.display = 'none';
      if (lenis) lenis.start();
      heroTl = setupHeroIntro();
      if (heroTl) heroTl.play(0);
      return;
    }

    var gsap = window.gsap;
    var bar = $('#preloader-bar');
    var num = $('#preloader-num');
    var inner = preloader ? $('.preloader__inner', preloader) : null;
    var counter = { v: 0 };

    heroTl = setupHeroIntro();

    var tl = gsap.timeline({
      onComplete: function () {
        docEl.classList.remove('is-preloading');
        if (preloader) preloader.style.display = 'none';
        if (hasST) window.ScrollTrigger.refresh();
      }
    });
    tl.to(counter, {
        v: 100,
        duration: 1.15,
        ease: 'power2.inOut',
        onUpdate: function () {
          var val = Math.round(counter.v);
          if (bar) bar.style.width = val + '%';
          if (num) num.textContent = toFa(val);
        }
      }, 0)
      .to(inner, { y: -18, autoAlpha: 0, duration: 0.38, ease: 'power2.in' }, '+=0.08')
      .to(preloader, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.85,
        ease: 'power4.inOut',
        onStart: function () {
          if (heroTl) heroTl.play(0);
          if (lenis) lenis.start();
        }
      }, '-=0.05');
    gsap.set(preloader, { clipPath: 'inset(0 0 0 0)' });
  }

  safe(initSmoothScroll, 'smooth scroll');
  safe(startPreloader, 'preloader/intro');

  if (!hasGSAP || !hasST) {
    docEl.classList.add('preload-fallback');
    if (preloader) preloader.style.display = 'none';
    docEl.classList.remove('is-preloading');
  }

  /* ------------------------------------------------------------------------
     HEADER, SCROLL PROGRESS, BACK TO TOP, ACTIVE NAV
     ------------------------------------------------------------------------ */
  safe(function () {
    var header = $('#site-header');
    var progressBar = $('#scroll-progress-bar');
    var toTop = $('#to-top');
    var ticking = false;

    function updateScrollUI() {
      var y = window.pageYOffset || docEl.scrollTop || 0;
      var max = Math.max(1, docEl.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, y / max));
      if (header) header.classList.toggle('is-scrolled', y > 28);
      if (progressBar) progressBar.style.transform = 'scaleX(' + ratio + ')';
      if (toTop) toTop.classList.toggle('is-visible', y > window.innerHeight * 0.85);
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    if (toTop) {
      toTop.addEventListener('click', function () {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.2, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
        } else {
          window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        var brand = $('.site-header .brand');
        if (brand) window.setTimeout(function () { brand.focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
      });
    }

    // Active nav link via IntersectionObserver
    if ('IntersectionObserver' in window) {
      var links = $$('.nav__links a');
      var map = {};
      links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var visible = {};
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var current = null;
        links.forEach(function (a) {
          var id = a.getAttribute('href').slice(1);
          if (visible[id] && !current) current = id;
        });
        links.forEach(function (a) {
          a.classList.toggle('is-active', current !== null && a === map[current]);
        });
      }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
      Object.keys(map).forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec) spy.observe(sec);
      });
    }
  }, 'scroll UI');

  /* ------------------------------------------------------------------------
     MOBILE MENU
     ------------------------------------------------------------------------ */
  safe(function () {
    var menu = $('#mobile-menu');
    var toggle = $('#menu-toggle');
    var closeBtn = $('#menu-close');
    if (!menu || !toggle) return;
    var inertTargets = [$('#site-header'), $('#main'), $('.site-footer')].filter(Boolean);

    function setInert(state) {
      inertTargets.forEach(function (el) { if ('inert' in el) el.inert = state; });
    }
    function openMenu() {
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'بستن منو');
      document.body.classList.add('menu-open');
      if (lenis) lenis.stop();
      setInert(true);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    function closeMenu(returnFocus) {
      if (!menu.classList.contains('is-open')) return;
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'باز کردن منو');
      document.body.classList.remove('menu-open');
      if (lenis) lenis.start();
      setInert(false);
      if (returnFocus !== false) toggle.focus({ preventScroll: true });
    }
    toggle.addEventListener('click', function () {
      if (menu.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeMenu(); });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        closeMenu();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1140 && menu.classList.contains('is-open')) closeMenu(false);
    }, { passive: true });
  }, 'mobile menu');

  /* ------------------------------------------------------------------------
     LIVE OPEN / CLOSED STATUS (Tehran time)
     ------------------------------------------------------------------------ */
  safe(function () {
    var pills = $$('[data-open-status]');
    var rows = $$('.srow[data-day]');
    if (!pills.length && !rows.length) return;

    var dayMap = { Sat: 'sat', Sun: 'sun', Mon: 'mon', Tue: 'tue', Wed: 'wed', Thu: 'thu', Fri: 'fri' };
    var weekOrder = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];

    function getTehranNow() {
      var now = new Date();
      var wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Tehran' }).format(now);
      var parts = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran'
      }).formatToParts(now);
      var hh = 0, mm = 0;
      parts.forEach(function (p) {
        if (p.type === 'hour') hh = parseInt(p.value, 10);
        if (p.type === 'minute') mm = parseInt(p.value, 10);
      });
      return { day: dayMap[wd] || 'sat', mins: hh * 60 + mm };
    }

    function hoursFor(hall, day) {
      if (day === 'fri') return [600, 1080];
      if (hall === 'men' && day === 'thu') return [420, 1380];
      return hall === 'men' ? [420, 1440] : [420, 1380];
    }
    function fmtMins(mins) {
      var h = Math.floor(mins / 60) % 24;
      var m = mins % 60;
      if (mins === 1440) return '۲۴:۰۰';
      return toFa((h < 10 ? '0' : '') + h) + ':' + toFa((m < 10 ? '0' : '') + m);
    }

    function refresh() {
      var now = getTehranNow();
      var men = hoursFor('men', now.day);
      var women = hoursFor('women', now.day);
      var menOpen = now.mins >= men[0] && now.mins < men[1];
      var womenOpen = now.mins >= women[0] && now.mins < women[1];
      var open = menOpen || womenOpen;
      var closing = 0;
      if (menOpen) closing = Math.max(closing, men[1]);
      if (womenOpen) closing = Math.max(closing, women[1]);

      pills.forEach(function (pill) {
        pill.classList.toggle('is-open', open);
        pill.classList.toggle('is-closed', !open);
        var title = $('[data-open-title]', pill);
        var note = $('[data-open-note]', pill);
        if (title) title.textContent = open ? 'الان باز است' : 'الان بسته است';
        if (note) note.textContent = open ? 'تا ' + fmtMins(closing) : 'بر اساس ساعات عادی';
        var label = 'وضعیت فعلی بر اساس ساعات عادی: ' + (open ? 'باز است' : 'بسته است');
        if (!pill.hasAttribute('aria-label')) pill.setAttribute('role', 'status');
        pill.setAttribute('aria-label', label);
      });

      rows.forEach(function (row) {
        row.classList.toggle('is-today', row.getAttribute('data-day') === now.day);
      });
    }

    refresh();
    window.setInterval(refresh, 60000);

    // expose day order for other scripts if needed
    window.__royalDayOrder = weekOrder;
  }, 'live status');

  /* ------------------------------------------------------------------------
     SCHEDULE TABS
     ------------------------------------------------------------------------ */
  safe(function () {
    var tabs = $$('.schedule__tabs [role="tab"]');
    if (!tabs.length) return;

    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        t.tabIndex = isCurrent ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.classList.toggle('is-active', isCurrent);
          if (isCurrent) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
          if (isCurrent && hasGSAP && !reduceMotion) {
            window.gsap.fromTo(panel, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' });
          }
        }
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () { activate(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); activate(next, true); }
      });
    });
  }, 'schedule tabs');

  /* ------------------------------------------------------------------------
     PROGRAMS EXPLORER — hover / tap switches the live preview
     ------------------------------------------------------------------------ */
  safe(function () {
    var explorer = $('[data-explorer]');
    if (!explorer) return;
    var tabs = $$('[data-explorer-tab]', explorer);
    var slides = $$('[data-explorer-slide]', explorer);
    var visual = $('[data-explorer-visual]', explorer);
    var ghost = $('[data-explorer-ghost]', explorer);
    var indexEl = $('[data-explorer-index]', explorer);
    var captionEl = $('[data-explorer-caption]', explorer);
    var current = 0;

    function pad2(n) { return n < 10 ? '0' + n : String(n); }

    function activate(i) {
      if (i === current || i < 0 || i >= tabs.length) return;
      current = i;
      var tab = tabs[i];
      tabs.forEach(function (t, idx) {
        var on = idx === i;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      slides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === i); });
      if (visual) visual.setAttribute('data-tone', tab.getAttribute('data-tone') || 'gold');

      var ghostText = tab.hasAttribute('data-ghost') ? tab.getAttribute('data-ghost') : (tab.getAttribute('data-en') || '');
      if (ghost) {
        ghost.textContent = ghostText;
        if (hasGSAP && !reduceMotion) {
          window.gsap.fromTo(ghost, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out', overwrite: true });
        }
      }
      if (indexEl) {
        indexEl.textContent = pad2(i + 1);
        if (hasGSAP && !reduceMotion) {
          window.gsap.fromTo(indexEl, { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out', overwrite: true });
        }
      }
      if (captionEl) {
        captionEl.textContent = tab.getAttribute('data-caption') || '';
        if (hasGSAP && !reduceMotion) {
          window.gsap.fromTo(captionEl, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out', overwrite: true });
        }
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        activate(i);
      });
      tab.addEventListener('focus', function () { activate(i); });
      tab.addEventListener('click', function () { activate(i); });
    });

    // Warm the remaining preview images once the section is approached
    if ('IntersectionObserver' in window) {
      var warm = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          $$('img', explorer).forEach(function (im) { var pre = new Image(); pre.src = im.getAttribute('src'); });
          warm.disconnect();
        }
      }, { rootMargin: '300px 0px' });
      warm.observe(explorer);
    }

    if (visual && tabs[0]) visual.setAttribute('data-tone', tabs[0].getAttribute('data-tone') || 'gold');
  }, 'programs explorer');

  /* ------------------------------------------------------------------------
     SPOTLIGHT HOVER + MAGNETIC BUTTONS + SEAL TILT
     ------------------------------------------------------------------------ */
  safe(function () {
    if (!finePointer || reduceMotion) return;

    $$('.spotlight').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    });

    if (hasGSAP) {
      var gsap = window.gsap;
      $$('.magnetic').forEach(function (el) {
        var xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
        var yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.16);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
        });
        el.addEventListener('pointerleave', function () {
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, .45)', overwrite: 'auto' });
        });
      });

      $$('[data-tilt]').forEach(function (el) {
        gsap.set(el, { transformPerspective: 800 });
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5;
          var py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, { rotationY: px * 20, rotationX: -py * 20, y: -4, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
        });
        el.addEventListener('pointerleave', function () {
          gsap.to(el, { rotationY: 0, rotationX: 0, y: 0, duration: 0.85, ease: 'elastic.out(1, .5)', overwrite: 'auto' });
        });
      });

      // Hero pointer parallax (subtle)
      var hero = $('.hero');
      var heroImg = $('.hero__frame img');
      var heroMini = $('.hero__mini');
      var heroStamp = $('.hero__stamp');
      if (hero && heroImg) {
        var ix = gsap.quickTo(heroImg, 'x', { duration: 0.9, ease: 'power2.out' });
        var iy = gsap.quickTo(heroImg, 'y', { duration: 0.9, ease: 'power2.out' });
        var mx = gsap.quickTo(heroMini, 'x', { duration: 0.9, ease: 'power2.out' });
        var my = gsap.quickTo(heroMini, 'y', { duration: 0.9, ease: 'power2.out' });
        var sx = gsap.quickTo(heroStamp, 'x', { duration: 0.9, ease: 'power2.out' });
        var sy = gsap.quickTo(heroStamp, 'y', { duration: 0.9, ease: 'power2.out' });
        hero.addEventListener('pointermove', function (e) {
          if (!heroIntroDone) return;
          var r = hero.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          ix(dx * 14); iy(dy * 10);
          mx(-dx * 16); my(-dy * 12);
          sx(dx * 10); sy(dy * 8);
        });
        hero.addEventListener('pointerleave', function () {
          ix(0); iy(0); mx(0); my(0); sx(0); sy(0);
        });
      }
    }
  }, 'hover effects');

  /* ------------------------------------------------------------------------
     CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  safe(function () {
    if (!finePointer || reduceMotion) return;
    var cursor = $('#cursor');
    if (!cursor) return;
    docEl.classList.add('has-cursor');
    var ring = $('.cursor__ring', cursor);
    var dot = $('.cursor__dot', cursor);
    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var rx = tx, ry = ty, dx = tx, dy = ty;
    var active = false;
    var rafId = null;

    function render() {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      dx += (tx - dx) * 0.55;
      dy += (ty - dy) * 0.55;
      ring.style.transform = 'translate3d(' + rx.toFixed(2) + 'px,' + ry.toFixed(2) + 'px,0)';
      dot.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
      if (active) rafId = window.requestAnimationFrame(render);
    }
    function wake() {
      if (!active) { active = true; rafId = window.requestAnimationFrame(render); }
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      tx = e.clientX; ty = e.clientY;
      cursor.style.opacity = '1';
      wake();
      var hot = e.target && e.target.closest && e.target.closest('a, button, summary, [role="tab"], [data-tilt], .g-item__open');
      cursor.classList.toggle('is-hover', !!hot);
    }, { passive: true });
    window.addEventListener('pointerdown', function () { cursor.classList.add('is-down'); }, { passive: true });
    window.addEventListener('pointerup', function () { cursor.classList.remove('is-down'); }, { passive: true });
    document.addEventListener('mouseleave', function () { cursor.style.opacity = '0'; });
  }, 'custom cursor');

  /* ------------------------------------------------------------------------
     HERO CANVAS — floating gold / crimson embers
     ------------------------------------------------------------------------ */
  safe(function () {
    if (reduceMotion) return;
    var canvas = $('#hero-canvas');
    var hero = $('.hero');
    if (!canvas || !hero || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1;
    var particles = [];
    var rafId = null;
    var inView = true;
    var pageVisible = !document.hidden;

    function rand(min, max) { return min + Math.random() * (max - min); }

    function buildParticles() {
      var count = Math.max(20, Math.min(64, Math.round(w / 23)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: rand(0.7, 2.2),
          vx: rand(-0.18, 0.12),
          vy: rand(-0.28, -0.06),
          alpha: rand(0.18, 0.6),
          phase: Math.random() * Math.PI * 2,
          twinkle: rand(0.008, 0.022),
          gold: Math.random() > 0.34
        });
      }
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function frame() {
      if (!inView || !pageVisible) { rafId = null; return; }
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkle;
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        var a = p.alpha * (0.58 + 0.42 * Math.sin(p.phase));
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = p.gold ? '#e9c275' : '#e63946';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (!rafId) rafId = window.requestAnimationFrame(frame);
    }

    resize();
    start();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { resize(); start(); }, 180);
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) start();
      }, { threshold: 0.02 }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () {
      pageVisible = !document.hidden;
      if (pageVisible) start();
    });
  }, 'hero canvas');

  /* ------------------------------------------------------------------------
     SCROLL REVEALS, COUNTERS & PARALLAX (GSAP ScrollTrigger)
     ------------------------------------------------------------------------ */
  safe(function () {
    if (!hasGSAP || !hasST || reduceMotion) return;
    var gsap = window.gsap;

    // 1) Section titles: masked word-by-word rise (word-level keeps Persian joins intact)
    $$('.section-title').forEach(function (title) {
      var words = splitWords(title);
      if (!words.length) return;
      gsap.set(words, { yPercent: 112 });
      gsap.to(words, {
        yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.04,
        scrollTrigger: { trigger: title, start: 'top 86%', once: true }
      });
    });

    // Manifesto words are prepared here and scrubbed further below
    var manifesto = $('.manifesto');
    var manifestoWords = manifesto ? splitWords($('.manifesto__text')) : [];

    // 2) Generic fade-up reveals, grouped by parent for a soft stagger
    var groups = new Map();
    $$('[data-reveal]').forEach(function (el) {
      if (el.closest('.hero')) return;
      var parent = el.parentElement || document.body;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });
    groups.forEach(function (list) {
      list.forEach(function (el, i) {
        var light = !!el.querySelector('.section-title');
        gsap.fromTo(el,
          { autoAlpha: 0, y: light ? 14 : 30 },
          {
            autoAlpha: 1, y: 0, duration: light ? 0.75 : 0.9, ease: 'power3.out',
            delay: Math.min(i, 5) * 0.075,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          }
        );
      });
    });

    // 3) Cinematic hero scrub-out as the visitor starts scrolling
    var hero = $('.hero');
    if (hero) {
      gsap.timeline({
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      })
        .to('.hero__content', { y: -84, autoAlpha: 0.06, ease: 'none' }, 0)
        .to('.hero__visual', { y: 76, scale: 0.94, autoAlpha: 0.12, ease: 'none' }, 0)
        .to('.hero__word', { xPercent: -6, ease: 'none' }, 0)
        .to('.hero__bg .hero__glow--gold', { yPercent: 26, ease: 'none' }, 0)
        .to('.hero__scroll', { autoAlpha: 0, ease: 'none' }, 0);
    }

    // 4) Clip-path image reveals
    function revealClip(selector, fromClip, toClip, extra) {
      $$(selector).forEach(function (el, i) {
        gsap.fromTo(el,
          { clipPath: fromClip, webkitClipPath: fromClip },
          Object.assign({
            clipPath: toClip, webkitClipPath: toClip,
            duration: 1.3, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            onComplete: function () { el.style.clipPath = ''; el.style.webkitClipPath = ''; }
          }, extra ? extra(i) : {})
        );
      });
    }
    revealClip('.about__img--main', 'inset(9% 9% 9% 9% round 24px)', 'inset(0% 0% 0% 0% round 24px)');
    revealClip('.halls__photo', 'inset(0% 0% 0% 100% round 24px)', 'inset(0% 0% 0% 0% round 24px)');
    revealClip('.wcard--amenity .wcard__img', 'inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)', function (i) { return { delay: (i % 3) * 0.09 }; });
    revealClip('.coach-card__img', 'inset(0% 0% 100% 0% round 24px)', 'inset(0% 0% 0% 0% round 24px)', function (i) { return { delay: (i % 4) * 0.09 }; });

    // 5) Manifesto: pinned scroll-scrubbed word illumination (desktop / tablet)
    if (manifesto && manifestoWords.length) {
      var mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', function () {
        gsap.set(manifestoWords, { opacity: 0.14 });
        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: manifesto,
            start: 'top top',
            end: '+=145%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        tl.fromTo('.manifesto__bg-word', { xPercent: -6 }, { xPercent: 6, ease: 'none', duration: 1 }, 0)
          .fromTo('.manifesto__glow', { scale: 0.55, opacity: 0.45 }, { scale: 1.15, opacity: 1, ease: 'none', duration: 1 }, 0)
          .fromTo('.manifesto__photo', { scale: 1.12, yPercent: -2.5 }, { scale: 1.02, yPercent: 2.5, ease: 'none', duration: 1 }, 0)
          .to(manifestoWords, { opacity: 1, stagger: 0.26, duration: 0.35, ease: 'none' }, 0.02);
        return function () {
          gsap.set(manifestoWords, { clearProps: 'opacity' });
          gsap.set('.manifesto__photo', { clearProps: 'transform' });
        };
      });
    }

    // 6) Animated counters
    $$('[data-count]').forEach(function (el) {
      var end = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var state = { v: 0 };
      var done = false;
      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: function () {
          if (done) return;
          done = true;
          gsap.to(state, {
            v: end, duration: 1.8, ease: 'power2.out',
            onUpdate: function () { el.textContent = toFa(Math.round(state.v)) + suffix; },
            onComplete: function () { el.textContent = toFa(end) + suffix; }
          });
        }
      });
    });

    // 7) Subtle parallax for the floating about image
    var subImg = $('.about__img--sub');
    if (subImg && window.innerWidth > 991) {
      gsap.fromTo(subImg, { y: 30 }, {
        y: -24, ease: 'none',
        scrollTrigger: { trigger: '.about__media', start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    }

    // 8) Oversized footer wordmark reveal (editorial close)
    var footerBig = $('.site-footer__big span');
    if (footerBig) {
      gsap.fromTo(footerBig,
        { yPercent: 34, autoAlpha: 0 },
        {
          yPercent: 0, autoAlpha: 1, duration: 1.35, ease: 'power4.out',
          scrollTrigger: { trigger: '.site-footer__big', start: 'top 97%', once: true }
        }
      );
    }

    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); });
    }
  }, 'scroll reveals');

  /* ------------------------------------------------------------------------
     COACHES — dialog + data
     ------------------------------------------------------------------------ */
  safe(function () {
    var modal = $('#coach-modal');
    if (!modal) return;
    var visual = $('#coach-modal-visual');
    var nameEl = $('#coach-modal-name');
    var roleEl = $('#coach-modal-role');
    var tagsEl = $('#coach-modal-tags');
    var listEl = $('#coach-modal-list');
    var noteText = 'سابقه تفصیلی این مربی در وب‌سایت رسمی رویال منتشر نشده است. برای آشنایی و انتخاب مربی، با پذیرش رویال تماس بگیرید.';

    var coachData = {
      iman: {
        name: 'ایمان یزدان دوست', role: 'مربی بدنسازی و فیزیک', img: 'assets/img/team/coach-iman.webp',
        tags: ['کارشناس تربیت بدنی', '۱۵ سال سابقه مربی‌گری', '۱۰ سال سابقه باشگاه‌داری'],
        list: [
          'رکورددار کسب بیشترین تعداد کاپ قهرمانی تیمی در رشته فیزیک مسابقات استان گیلان',
          'آماده‌سازی و داشتن بیش از ۱۵۰ قهرمان در رشته‌های فیزیک، فیزیک کلاسیک، بادی کلاسیک و بادی‌بیلدینگ در سطوح استانی، کشوری و برون‌مرزی'
        ]
      },
      mahyar: {
        name: 'مهیار حقدار', role: 'مربی بدنسازی و پرورش اندام', img: 'assets/img/team/coach-mahyar.webp',
        tags: ['مربی‌گری درجه ۳ آمادگی جسمانی', '۱۲ سال سابقه مربی‌گری', '۴ عنوان قهرمانی پرورش اندام گیلان', '۲ عنوان قهرمانی پرس سینه گیلان'],
        list: [
          'چهار عنوان قهرمانی مسابقات پرورش اندام استان گیلان',
          'دو عنوان قهرمانی مسابقات پرس سینه استان گیلان'
        ]
      },
      milad: {
        name: 'میلاد گوراب زرمخی', role: 'مربی رویال', img: 'assets/img/team/coach-milad.webp',
        tags: ['عضو کادر مربیان مجموعه ورزشی رویال'], list: []
      },
      mehrad: {
        name: 'سید مهراد کامران', role: 'مربی رویال', img: 'assets/img/team/coach-mehrad.webp',
        tags: ['عضو کادر مربیان مجموعه ورزشی رویال'], list: []
      },
      sepideh: {
        name: 'سپیده قلیزاده', role: 'مربی بانوان · فیزیولوژی ورزشی', mono: '۰۱',
        tags: ['کارشناس ارشد فیزیولوژی ورزشی', 'مربی بدنسازی و آمادگی جسمانی', 'بیش از ۱۴ سال سابقه مربی‌گری', 'بیش از ۲۰ سال فعالیت ورزشی'],
        list: [
          'مقام دوم کشوری مسابقات آمادگی جسمانی کارکنان دولت',
          'بیش از ۲۰ سال سابقه حضور در فعالیت‌های ورزشی و بیش از ۱۴ سال سابقه مربی‌گری'
        ]
      },
      shahrzad: {
        name: 'شهرزاد لطفی', role: 'مربی بانوان', mono: '۰۲',
        tags: ['عضو کادر مربیان بانوان مجموعه ورزشی رویال'], list: []
      },
      sahar: {
        name: 'سحر باقرنیا', role: 'مربی بانوان', mono: '۰۳',
        tags: ['عضو کادر مربیان بانوان مجموعه ورزشی رویال'], list: []
      },
      leila: {
        name: 'لیلا شمسی‌نیا', role: 'مربی بدنسازی و TRX', mono: '۰۴',
        tags: ['مربی بدنسازی', 'مربی TRX', 'قهرمان کشوری ووشو', 'عضو لیگ حرفه‌ای'],
        list: [
          'قهرمان کشوری چند سال پیاپی در رشته ورزشی ووشو',
          'کسب یک مدال طلا، دو نقره و یک برنز کشوری',
          'دو مدال طلای لیگ و عضویت در لیگ حرفه‌ای',
          'سابقه بازی در تیم‌های نفت تهران و گاز مازندران و دعوت به تیم ملی'
        ]
      },
      zahra: {
        name: 'زهرا مولایی', role: 'آسیب‌شناسی و حرکات اصلاحی', mono: '۰۵',
        tags: ['کارشناس ارشد آسیب‌شناسی و حرکات اصلاحی', 'کارشناس تربیت بدنی و علوم ورزشی', 'مربی درجه ۳ بدنسازی و پرورش اندام', 'مربی درجه ۳ شنا و بسکتبال'],
        list: [
          'مربی شنا و آمادگی جسمانی تیم علوم پزشکی گیلان در سال‌های ۱۳۹۷ تا ۱۳۹۸',
          'سابقه مربی‌گری شنا از سال ۱۳۹۴ و بدنسازی از سال ۱۳۹۵',
          'مدرک ماساژ ورزشی و هیدروتراپی',
          'دوره‌های تخصصی کراس‌فیت، طراحی تمرینات مقاومتی و رویکردهای تغذیه‌ای'
        ]
      },
      yasaman: {
        name: 'یاسمن امیرحشمتی', role: 'آمادگی جسمانی و تمرینات معلق', mono: '۰۶',
        tags: ['فوق‌لیسانس هوش مصنوعی', 'مربی آمادگی جسمانی', '۷ سال سابقه', 'مدرک رسمی دانشگاه خوارزمی تهران'],
        list: [
          'دوره‌های تمرینات معلق: TRX، بونجی، ایرال، 4D Pro و CrossCore',
          'کارگاه برنامه‌نویسی تمرین و حرکات اصلاحی دکتر علی لطافت‌کار'
        ]
      },
      matin: {
        name: 'متین پارسا', role: 'آمادگی جسمانی و فانکشنال', mono: '۰۷',
        tags: ['مربی‌گری درجه ۳ آمادگی جسمانی', 'مربی‌گری فانکشنال', '۶ سال سابقه مربی‌گری', '۱۰ سال فعالیت حرفه‌ای بدنسازی و فیتنس'],
        list: [
          'طراحی تمرینات مقاومتی و برنامه‌نویسی هایپرتروفی',
          'سمینار شیوه‌های نوین فیتنس و طراحی تمرین با رویکرد چربی‌سوزی',
          'کسب مقام‌های استانی در رشته‌های دو و بسکتبال'
        ]
      },
      kashmeh: {
        name: 'کرشمه شاعری', role: 'مربی فیتنس', mono: '۰۸',
        tags: ['مدرک مربی‌گری فیتنس', 'طراحی رژیم غذایی و مکمل', 'حرکات اصلاحی', '۸ سال سابقه'],
        list: [
          'دوره طراحی تمرینات فانکشنال در بدنسازی و فیتنس',
          'لیسانس مهندسی کامپیوتر (نرم‌افزار)',
          '۸ سال سابقه تمرینات بدنسازی و فیتنس'
        ]
      },
      yalda: {
        name: 'یلدا خرم دلزاد', role: 'مربی بانوان', mono: '۰۹',
        tags: ['مدرک مربی‌گری درجه ۳', '۷ سال فعالیت ورزشی'],
        list: ['۷ سال سابقه فعالیت‌های ورزشی']
      }
    };

    var lastTrigger = null;

    function openCoach(key, trigger) {
      var c = coachData[key];
      if (!c) return;
      lastTrigger = trigger || null;
      if (c.img) {
        visual.innerHTML = '<img src="' + c.img + '" alt="' + c.name + '" width="440" height="420">';
      } else {
        visual.innerHTML = '<span class="coach-modal__mono" data-label="ROYAL COACH">' + (c.mono || '★') + '</span>';
      }
      nameEl.textContent = c.name;
      roleEl.textContent = c.role;
      tagsEl.innerHTML = (c.tags || []).map(function (t) { return '<span>' + t + '</span>'; }).join('');
      if (c.list && c.list.length) {
        listEl.innerHTML = '<ul class="coach-modal__list">' + c.list.map(function (item) {
          return '<li><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg><span>' + item + '</span></li>';
        }).join('') + '</ul>';
      } else {
        listEl.innerHTML = '<p class="coach-modal__note">' + noteText + '</p>';
      }
      if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      document.body.classList.add('modal-open');
      if (lenis) lenis.stop();
    }
    function closeModal() {
      if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
    }

    $$('[data-coach]').forEach(function (btn) {
      btn.addEventListener('click', function () { openCoach(btn.getAttribute('data-coach'), btn); });
    });
    var closeBtn = $('[data-close-coach]', modal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('pointerdown', function (e) {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      if (lenis) lenis.start();
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus({ preventScroll: true });
    });
  }, 'coach dialog');

  /* ------------------------------------------------------------------------
     GALLERY — pinned horizontal scroll on desktop + lightbox
     ------------------------------------------------------------------------ */
  safe(function () {
    var gallery = $('#gallery');
    var viewport = $('#gallery-viewport');
    var track = $('#gallery-track');
    var progressEl = $('#gallery-progress');
    var currentEl = $('#gallery-current');
    var buttons = $$('.g-item__open');
    if (!gallery || !viewport || !track || !buttons.length) return;

    var items = buttons.map(function (btn) {
      var img = $('img', btn);
      return {
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt') || '',
        tag: $('.g-item__tag', btn) ? $('.g-item__tag', btn).textContent.trim() : '',
        title: $('.g-item__cap', btn) ? $('.g-item__cap', btn).textContent.trim() : ''
      };
    });
    var total = items.length;
    var shownIndex = 0;

    function setProgress(p, idx) {
      if (progressEl) progressEl.style.transform = 'scaleX(' + Math.max(0, Math.min(1, p)).toFixed(4) + ')';
      if (typeof idx === 'number' && currentEl) currentEl.textContent = padFa(idx + 1);
    }

    // Horizontal pin
    if (hasGSAP && hasST && !reduceMotion) {
      var gsap = window.gsap;
      var mm = gsap.matchMedia();
      mm.add('(min-width: 992px)', function () {
        gallery.classList.add('is-pinned');
        var getDistance = function () {
          return Math.max(0, Math.round(track.scrollWidth - viewport.clientWidth));
        };
        var st = null;
        var tween = gsap.to(track, {
          x: function () { return -getDistance(); },
          ease: 'none',
          scrollTrigger: {
            trigger: gallery,
            start: 'top top',
            end: function () { return '+=' + (getDistance() + Math.round(window.innerHeight * 0.35)); },
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: function (self) {
              var p = self.progress;
              var idx = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
              setProgress(p, idx);
            },
            onRefresh: function (self) {
              setProgress(self.progress, Math.min(total - 1, Math.round(self.progress * (total - 1))));
            }
          }
        });
        st = tween.scrollTrigger;
        return function () {
          gallery.classList.remove('is-pinned');
          if (st) st.kill();
          tween.kill();
          gsap.set(track, { clearProps: 'transform' });
          setProgress(0, 0);
        };
      });
    }

    // Fallback / mobile horizontal scroller progress
    var scrollTicking = false;
    viewport.addEventListener('scroll', function () {
      if (gallery.classList.contains('is-pinned')) return;
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        var max = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
        var p = Math.max(0, Math.min(1, viewport.scrollLeft / max));
        setProgress(p, Math.min(total - 1, Math.round(p * (total - 1))));
        scrollTicking = false;
      });
    }, { passive: true });

    // Lightbox
    var lightbox = $('#lightbox');
    var lbImg = $('#lightbox-img');
    var lbTag = $('#lightbox-tag');
    var lbTitle = $('#lightbox-title');
    var lbCount = $('#lightbox-count');
    var lbIndex = 0;
    var lbTrigger = null;

    function renderLightbox() {
      var item = items[lbIndex];
      if (!item) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbTag.textContent = item.tag;
      lbTitle.textContent = item.title;
      lbCount.textContent = padFa(lbIndex + 1) + ' / ' + toFa(total);
      // warm the neighbours
      [lbIndex - 1, lbIndex + 1].forEach(function (i) {
        var n = items[(i + total) % total];
        if (n) { var pre = new Image(); pre.src = n.src; }
      });
    }
    function openLightbox(index, trigger) {
      lbIndex = ((index % total) + total) % total;
      lbTrigger = trigger || null;
      renderLightbox();
      if (typeof lightbox.showModal === 'function') lightbox.showModal(); else lightbox.setAttribute('open', '');
      document.body.classList.add('modal-open');
      if (lenis) lenis.stop();
    }
    function closeLightbox() {
      if (typeof lightbox.close === 'function') lightbox.close(); else lightbox.removeAttribute('open');
    }
    function step(dir) {
      lbIndex = (lbIndex + dir + total) % total;
      renderLightbox();
    }

    buttons.forEach(function (btn, i) {
      btn.addEventListener('click', function () { openLightbox(i, btn); });
    });
    if (lightbox) {
      var closeBtn = $('[data-lightbox-close]', lightbox);
      var prevBtn = $('[data-lightbox-prev]', lightbox);
      var nextBtn = $('[data-lightbox-next]', lightbox);
      if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
      if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
      lightbox.addEventListener('pointerdown', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      lightbox.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      });
      lightbox.addEventListener('close', function () {
        document.body.classList.remove('modal-open');
        if (lenis) lenis.start();
        if (lbTrigger && typeof lbTrigger.focus === 'function') lbTrigger.focus({ preventScroll: true });
      });
    }
  }, 'gallery');

  /* ------------------------------------------------------------------------
     EXTERNAL / ANCHOR SAFETY + IMAGE FALLBACKS
     ------------------------------------------------------------------------ */
  safe(function () {
    // Add loading="eager" & decoding to hero, async decode to others (progressive polish)
    $$('img').forEach(function (img) {
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
    });
    var heroImg = $('.hero__frame img');
    if (heroImg) { heroImg.setAttribute('decoding', 'sync'); heroImg.setAttribute('fetchpriority', 'high'); }
  }, 'image polish');

  window.__royalReady = true;

})();
