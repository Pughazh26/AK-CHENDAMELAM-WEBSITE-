// AK Chendamelam - Main Frontend Script

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 2. Helper Functions
  // --------------------------------------------------------------------------
  function buildWhatsAppUrl(customMessage) {
    const config = window.SITE_CONFIG || {};
    const number = (config.WHATSAPP_NUMBER || "919884682102").replace(/\D/g, "");
    const msg = customMessage || config.WHATSAPP_MESSAGE || "Hi, I am interested in your event management services.";
    return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  }

  // --------------------------------------------------------------------------
  // 3. Populate Dynamic Links from config.js
  // --------------------------------------------------------------------------
  function applyConfigLinks() {
    const config = window.SITE_CONFIG;
    if (!config) return;

    // Direct WhatsApp Buttons with default text
    document.querySelectorAll('[data-link="whatsapp"]').forEach(el => {
      el.href = buildWhatsAppUrl();
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    // Package WhatsApp Buttons with package-specific message
    document.querySelectorAll('[data-package-name]').forEach(el => {
      const packageName = el.getAttribute('data-package-name');
      const customMsg = `Hi, I am interested in the ${packageName} package from AK Chendamelam. Please share more details and availability.`;
      el.href = buildWhatsAppUrl(customMsg);
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    // Social Links
    document.querySelectorAll('[data-link="instagram"]').forEach(el => {
      el.href = config.INSTAGRAM_URL || "https://www.instagram.com/ak_kalasamithi";
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    document.querySelectorAll('[data-link="youtube"]').forEach(el => {
      el.href = config.YOUTUBE_URL || "#";
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    document.querySelectorAll('[data-link="facebook"]').forEach(el => {
      el.href = config.FACEBOOK_URL || "#";
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    document.querySelectorAll('[data-link="maps"]').forEach(el => {
      if (config.MAPS_URL) el.href = config.MAPS_URL;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });

    // Phone / Call Links
    document.querySelectorAll('[data-link="tel"]').forEach(el => {
      el.href = `tel:${config.PHONE_TEL || config.PHONE_NUMBER || ""}`;
    });

    // Email Links
    document.querySelectorAll('[data-link="email"]').forEach(el => {
      el.href = `mailto:${config.EMAIL_ADDRESS || ""}`;
    });

    // Text Placeholders
    document.querySelectorAll('[data-text="instagram-handle"]').forEach(el => {
      el.textContent = config.INSTAGRAM_HANDLE || "@ak_kalasamithi";
    });

    document.querySelectorAll('[data-text="phone-number"]').forEach(el => {
      el.textContent = config.PHONE_NUMBER || "+91 98846 82102";
    });

    document.querySelectorAll('[data-text="email-address"]').forEach(el => {
      el.textContent = config.EMAIL_ADDRESS || "vallarasukumaran10@gmail.com";
    });

    document.querySelectorAll('[data-text="address-line"]').forEach(el => {
      el.textContent = config.ADDRESS_LINE || "No. 4/15, Murugappa Naicker Street, Ganapathy Nagar, Alapakkam, Chennai - 600116";
    });

    document.querySelectorAll('[data-text="service-locations"]').forEach(el => {
      el.textContent = config.SERVICE_LOCATIONS || "Serving all districts across Tamil Nadu";
    });
  }

  // --------------------------------------------------------------------------
  // 4. Mobile Hamburger Menu Toggle
  // --------------------------------------------------------------------------
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const drawer = document.getElementById('mobileNavDrawer');
    const backdrop = document.getElementById('mobileNavBackdrop');
    if (!toggleBtn || !drawer) return;

    function openMenu() {
      toggleBtn.classList.add('is-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-visible');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      toggleBtn.classList.remove('is-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-visible');
      document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (backdrop) {
      backdrop.addEventListener('click', closeMenu);
    }

    // Close when clicking any nav link inside drawer
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. Active Nav Link Highlighter
  // --------------------------------------------------------------------------
  function highlightActiveNavLink() {
    const pathname = window.location.pathname;
    const isHome = pathname === '/' || pathname.endsWith('/index.html') || pathname === 'index.html';
    const currentFile = pathname.split('/').pop();
    document.querySelectorAll('.nav-item-link, .mobile-nav-links a').forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === '/' ? isHome : href === currentFile;
      link.classList.toggle('active', isActive);
    });
  }

  // --------------------------------------------------------------------------
  // 6. Hero Slideshow with Crossfade & Content Sync (index.html)
  // --------------------------------------------------------------------------
  function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-slide');
    const contentSlides = document.querySelectorAll('.hero-slide-content');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    if (slides.length === 0) return;

    let currentIndex = 0;
    let slideInterval = null;

    function loadSlideBg(slide) {
      if (!slide) return;
      const bg = slide.getAttribute('data-bg');
      if (bg) {
        slide.style.backgroundImage = `url('${bg}')`;
        slide.removeAttribute('data-bg');
      }
    }

    function loadDeferredSlides() {
      slides.forEach(loadSlideBg);
    }

    if (document.readyState === 'complete') {
      loadDeferredSlides();
    } else {
      window.addEventListener('load', loadDeferredSlides, { once: true });
    }

    function goToSlide(index) {
      slides[currentIndex].classList.remove('is-active');
      if (contentSlides[currentIndex]) contentSlides[currentIndex].classList.remove('is-active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('is-active');

      currentIndex = (index + slides.length) % slides.length;
      loadSlideBg(slides[currentIndex]);

      slides[currentIndex].classList.add('is-active');
      if (contentSlides[currentIndex]) contentSlides[currentIndex].classList.add('is-active');
      if (dots[currentIndex]) dots[currentIndex].classList.add('is-active');
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function resetTimer() {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 6000);
    }

    // Start auto slideshow every 6 seconds
    slideInterval = setInterval(nextSlide, 6000);

    // Indicator click handlers
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetTimer();
      });
    });

    // Arrow navigation
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. Smooth Staggered Stats Reveal on Scroll (index.html)
  // --------------------------------------------------------------------------
  function initCountUpStats() {
    const ribbon = document.querySelector('.about-stats-ribbon');
    const statItems = document.querySelectorAll('.stat-ribbon-item');
    if (!ribbon || statItems.length === 0) return;

    // Ensure final values are always rendered cleanly with zero layout shift
    document.querySelectorAll('[data-counter-target]').forEach(el => {
      const target = el.getAttribute('data-counter-target');
      if (target) el.textContent = target;
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      statItems.forEach(item => item.classList.add('is-stat-revealed'));
      return;
    }

    const revealStats = () => {
      statItems.forEach((item, idx) => {
        setTimeout(() => {
          item.classList.add('is-stat-revealed');
        }, idx * 140);
      });
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealStats();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    observer.observe(ribbon);
  }

  // --------------------------------------------------------------------------
  // 8. Scroll Fade-Up Observer & Staggered Cards
  // --------------------------------------------------------------------------
  function initScrollFadeUp() {
    const autoTargets = document.querySelectorAll(
      '.live-video-feature-box, .faq-item, .contact-card'
    );
    autoTargets.forEach(el => {
      if (!el.classList.contains('fade-up-element')) {
        el.classList.add('fade-up-element');
      }
    });

    const staggerGroups = document.querySelectorAll(
      '.attractions-grid, .packages-grid, .live-video-features, .faq-list, .contact-info-panel'
    );
    staggerGroups.forEach(group => {
      const children = group.querySelectorAll('.fade-up-element');
      children.forEach((child, idx) => {
        const delayMs = (idx % 4) * 85;
        child.dataset.staggerDelay = String(delayMs);
      });
    });

    const elements = document.querySelectorAll('.fade-up-element');
    if (elements.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delayMs = parseInt(el.dataset.staggerDelay || '0', 10);
          if (delayMs > 0) {
            el.style.transitionDelay = delayMs + 'ms';
          }
          el.classList.add('is-visible');
          el.dispatchEvent(new CustomEvent('fadeup:visible'));
          if (delayMs > 0) {
            setTimeout(() => {
              el.style.transitionDelay = '';
            }, delayMs + 750);
          }
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  // --------------------------------------------------------------------------
  // 8b. Scroll Progress Bar & Typewriter Cursor Effect
  // --------------------------------------------------------------------------
  function initScrollProgressBar() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.scroll-progress-bar')) return;

    const bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let ticking = false;
    function updateBar() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateBar);
        ticking = true;
      }
    }, { passive: true });
    updateBar();
  }

  function splitGraphemes(text) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      const segmenter = new Intl.Segmenter('ta', { granularity: 'grapheme' });
      return Array.from(segmenter.segment(text), seg => seg.segment);
    }
    return Array.from(text);
  }

  function initScrollTypewriter() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = document.querySelectorAll(
      '.page-banner-title, .section-title, .traditional-quote, .leader-quote, .form-title, .attractions-cta-text h3, .instagram-strip h3'
    );
    if (targets.length === 0) return;

    targets.forEach(el => {
      if (el.dataset.twReady === 'true') return;
      const rawText = el.textContent.trim().replace(/\s+/g, ' ');
      if (!rawText) return;

      el.dataset.twReady = 'true';
      el.dataset.twRaw = rawText;
      el.setAttribute('aria-label', rawText);
      el.classList.add('tw-host');
      el.innerHTML = `<span class="tw-ghost" aria-hidden="true"></span><span class="tw-live" aria-hidden="true"><span class="tw-text"></span><span class="tw-cursor"></span></span>`;
      el.querySelector('.tw-ghost').textContent = rawText;
    });

    function runTypewriter(el) {
      if (el.dataset.twStarted === 'true') return;
      el.dataset.twStarted = 'true';

      const rawText = el.dataset.twRaw || '';
      const graphemes = splitGraphemes(rawText);
      const textSpan = el.querySelector('.tw-text');
      const cursorSpan = el.querySelector('.tw-cursor');
      if (!textSpan || !cursorSpan) return;

      const stepMs = graphemes.length > 55 ? 20 : 30;
      let index = 0;
      let startTime = null;

      function tick(now) {
        if (startTime === null) startTime = now;
        const targetIndex = Math.min(graphemes.length, Math.floor((now - startTime) / stepMs) + 1);
        if (targetIndex > index) {
          index = targetIndex;
          textSpan.textContent = graphemes.slice(0, index).join('');
        }

        if (index < graphemes.length) {
          requestAnimationFrame(tick);
        } else {
          cursorSpan.classList.add('is-done');
          setTimeout(() => {
            el.classList.remove('tw-host');
            el.removeAttribute('aria-label');
            el.textContent = rawText;
          }, 1500);
        }
      }

      requestAnimationFrame(tick);
    }

    const triggerAfterFade = (target) => {
      const hiddenParent = target.closest('.fade-up-element:not(.is-visible)');
      if (!hiddenParent) {
        runTypewriter(target);
        return;
      }
      hiddenParent.addEventListener('fadeup:visible', () => {
        setTimeout(() => runTypewriter(target), 180);
      }, { once: true });
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerAfterFade(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    targets.forEach(el => {
      if (el.dataset.twReady === 'true') {
        observer.observe(el);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. FAQ Accordion (packages.html)
  // --------------------------------------------------------------------------
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
      const trigger = item.querySelector('.faq-trigger');
      const content = item.querySelector('.faq-content');
      if (!trigger || !content) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-active');

        // Close other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('is-active');
            const otherTrigger = otherItem.querySelector('.faq-trigger');
            const otherContent = otherItem.querySelector('.faq-content');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            if (otherContent) otherContent.style.maxHeight = null;
          }
        });

        // Toggle clicked item
        if (isOpen) {
          item.classList.remove('is-active');
          trigger.setAttribute('aria-expanded', 'false');
          content.style.maxHeight = null;
        } else {
          item.classList.add('is-active');
          trigger.setAttribute('aria-expanded', 'true');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. Interactive Contact Enquiry Form to WhatsApp (contact.html)
  // --------------------------------------------------------------------------
  function initContactForm() {
    const form = document.getElementById('enquiryForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('formName')?.value.trim() || 'Not specified';
      const phone = document.getElementById('formPhone')?.value.trim() || 'Not specified';
      const eventType = document.getElementById('formEventType')?.value || 'General Enquiry';
      const eventDate = document.getElementById('formDate')?.value || 'To be decided';
      const location = document.getElementById('formLocation')?.value.trim() || 'Tamil Nadu';
      const message = document.getElementById('formMessage')?.value.trim() || 'None';

      const formattedMessage =
        `வணக்கம் ஏ.கே. செண்டை மேளம் (AK Chendamelam),\n\n` +
        `நான் புதிய நிகழ்வு முன்பதிவு பற்றிய விவரங்களை அறிய விரும்புகிறேன்:\n\n` +
        `*பெயர் (Name):* ${name}\n` +
        `*தொலைபேசி (Phone):* ${phone}\n` +
        `*நிகழ்வு வகை (Event):* ${eventType}\n` +
        `*தேதி (Date):* ${eventDate}\n` +
        `*இடம் / ஊர் (Location):* ${location}\n` +
        `*கூடுதல் விவரங்கள் (Message):* ${message}\n\n` +
        `தயவுசெய்து கட்டணம் மற்றும் கிடைக்கும் விவரங்களை தெரிவிக்கவும். நன்றி!`;

      const whatsappUrl = buildWhatsAppUrl(formattedMessage);
      window.open(whatsappUrl, '_blank');
    });
  }

  // Event services filter
  function initAttractionsFilter() {
    const filterBtns = document.querySelectorAll('.attractions-filter-btn');
    const cards = document.querySelectorAll('.attractions-grid .attraction-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.getAttribute('data-attraction-filter');

        const section = document.getElementById('live-performance');
    const enableVideoMetadata = () => {
      allVideos.forEach(v => {
        if (v.preload === 'none') {
          v.preload = 'metadata';
        }
      });
    };

    if (section && 'IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries, obs) => {
        if (entries.some(entry => entry.isIntersecting)) {
          enableVideoMetadata();
          obs.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      videoObserver.observe(section);
    } else {
      window.addEventListener('load', enableVideoMetadata, { once: true });
    }

    cards.forEach(card => {
          const cat = card.getAttribute('data-attraction-cat');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Live performance multi-video player (auto-pauses siblings when one plays)
  function initLiveVideoPlayer() {
    const cards = Array.from(document.querySelectorAll('#live-performance .live-video-card'));
    if (!cards.length) return;

    const allVideos = cards
      .map(card => card.querySelector('video.live-video-player'))
      .filter(Boolean);

    function pauseOtherVideos(activeVideo) {
      allVideos.forEach(other => {
        if (other !== activeVideo && !other.paused) {
          other.pause();
        }
      });
    }

    const section = document.getElementById('live-performance');
    const enableVideoMetadata = () => {
      allVideos.forEach(v => {
        if (v.preload === 'none') {
          v.preload = 'metadata';
        }
      });
    };

    if (section && 'IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries, obs) => {
        if (entries.some(entry => entry.isIntersecting)) {
          enableVideoMetadata();
          obs.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      videoObserver.observe(section);
    } else {
      window.addEventListener('load', enableVideoMetadata, { once: true });
    }

    cards.forEach(card => {
      const video = card.querySelector('video.live-video-player');
      const playBtn = card.querySelector('.video-custom-play-btn');
      const liveBadge = card.querySelector('.video-live-badge');
      if (!video) return;

      const setOverlayHidden = (hidden) => {
        if (playBtn) playBtn.classList.toggle('is-hidden', hidden);
        if (liveBadge) liveBadge.classList.toggle('is-hidden', hidden);
      };

      const setInitialFrame = () => {
        if (video.currentTime === 0) {
          try { video.currentTime = 0.1; } catch (e) {}
        }
      };

      if (video.readyState >= 1) {
        setInitialFrame();
      } else {
        video.addEventListener('loadedmetadata', setInitialFrame, { once: true });
      }

      if (playBtn) {
        playBtn.addEventListener('click', function () {
          pauseOtherVideos(video);
          if (video.currentTime <= 0.2) {
            video.currentTime = 0;
          }
          const p = video.play();
          if (p !== undefined) p.catch(function () {});
          setOverlayHidden(true);
        });
      }

      video.addEventListener('play', function () {
        setOverlayHidden(true);
        pauseOtherVideos(video);
      });

      video.addEventListener('pause', function () {
        setOverlayHidden(false);
      });

      video.addEventListener('ended', function () {
        setOverlayHidden(false);
        try { video.currentTime = 0.1; } catch (e) {}
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyConfigLinks();
    initMobileMenu();
    highlightActiveNavLink();
    initHeroSlideshow();
    initCountUpStats();
    initScrollProgressBar();
    initScrollTypewriter();
    initScrollFadeUp();
    initFaqAccordion();
    initAttractionsFilter();
    initLiveVideoPlayer();
    initContactForm();
  });

})();
