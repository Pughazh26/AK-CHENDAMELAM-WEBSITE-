// AK Chendamelam - Main Frontend Script

(function () {
  'use strict';

  const GALLERY_ITEMS = [
    {
      id: 1,
      src: "assets/videos/temple-performance.mp4",
      category: "videos",
      type: "video",
      title: "Temple Chendamelam (கோவில் திருவிழா)",
      caption: "Sacred temple Chendamelam rhythm performance with traditional lamp ceremony."
    },
    {
      id: 2,
      src: "assets/videos/marriage-performance.mp4",
      category: "videos",
      type: "video",
      title: "Marriage Chendamelam (திருமண வரவேற்பு)",
      caption: "High-energy wedding stage Chendamelam reception performance with grand celebration."
    },
    {
      id: 3,
      src: "assets/images/troupe.jpg",
      category: "temple",
      type: "image",
      title: "AK Chendamelam Festival Troupe",
      caption: "Full uniformed Kerala percussion ensemble in traditional Kasavu attire ready for temple & wedding performances."
    },
    {
      id: 4,
      src: "assets/images/singari-melam.jpg",
      category: "processions",
      type: "image",
      title: "Singari Melam Live Performance",
      caption: "High-voltage energetic Kerala Singari Melam with synchronized dynamic steps, acrobatics, and rapid drumming."
    },
    {
      id: 5,
      src: "assets/images/nadaswaram.jpg",
      category: "weddings",
      type: "image",
      title: "Traditional Nadaswaram & Thavil",
      caption: "Auspicious classical Mangala Isai by master Nadaswaram and Thavil vidwans for wedding muhurthams and poojas."
    },
    {
      id: 6,
      src: "assets/images/chariot.jpg",
      category: "weddings",
      type: "image",
      title: "Royal Wedding Chariot Entry",
      caption: "Majestic flower-garlanded royal horse chariot (Ratham) with traditional silk canopy for grand groom and couple arrivals."
    },
    {
      id: 7,
      src: "assets/images/doli-baza.jpg",
      category: "weddings",
      type: "image",
      title: "Royal Doli Baza (Bridal Pallakku)",
      caption: "Opulent handcrafted royal doli (bridal pallakku) with fresh flower decor and traditional uniformed bearers."
    },
    {
      id: 8,
      src: "assets/images/welcome-girls.jpg",
      category: "weddings",
      type: "image",
      title: "Traditional Welcome Girls (Aarthi)",
      caption: "Graceful traditional welcome hospitality in authentic Kerala Kasavu sarees with brass lamps, rose water, and flower petals."
    },
    {
      id: 9,
      src: "assets/images/welcome-dance.jpg",
      category: "weddings",
      type: "image",
      title: "Ceremonial Welcome Dance",
      caption: "Mesmerizing Kerala classical and folk welcome dance performances receiving dignitaries and wedding couples."
    },
    {
      id: 10,
      src: "assets/images/surprise-dance-entry.jpg",
      category: "weddings",
      type: "image",
      title: "Grand Surprise Dance Wedding Entry",
      caption: "Grand couple entrance with smoke cannons, cold pyros, synchronized dancers, and celebratory beats."
    },
    {
      id: 11,
      src: "assets/images/photography.jpg",
      category: "weddings",
      type: "image",
      title: "Wedding Photography & Film",
      caption: "Professional high-definition candid photography, 4K cinematic reels, aerial drone shoots, and luxury wedding albums."
    },
    {
      id: 12,
      src: "assets/images/kathakali-theyyam.jpg",
      category: "temple",
      type: "image",
      title: "Kerala Theyyam & Kathakali Traditional Art",
      caption: "Majestic Kerala classical and spiritual art forms with authentic Vesham makeup, divine mudras, and royal attire."
    },
    {
      id: 13,
      src: "assets/images/stage-decoration.jpg",
      category: "decor",
      type: "image",
      title: "Designer Floral Stage Decoration",
      caption: "Grand floral arches, royal couch setup, and elegant event lighting for wedding and reception."
    },
    {
      id: 14,
      src: "assets/images/dj-music.jpg",
      category: "decor",
      type: "image",
      title: "Live DJ Music & Club Party Lighting",
      caption: "High-octane sound console and dynamic moving-head lights for wedding sangeet, reception, and youth parties."
    },
    {
      id: 15,
      src: "assets/images/popcorn-stall.jpg",
      category: "decor",
      type: "image",
      title: "Live Fresh Popcorn Machine Stall",
      caption: "Hot, buttery fresh popcorn popped live on-site with vintage cinema stall presentation."
    },
    {
      id: 16,
      src: "assets/images/cotton-candy.jpg",
      category: "decor",
      type: "image",
      title: "Sweet Fluffy Cotton Candy Cart",
      caption: "Pastel carnival wagon spinning fresh colorful cotton candy treats for wedding guests and kids."
    },
    {
      id: 17,
      src: "assets/images/mascot-costume-1.jpg",
      category: "decor",
      type: "image",
      title: "Tom & Jerry Mascot Characters",
      caption: "Exciting walk-around cartoon mascot suits to entertain families, kids, and guests."
    },
    {
      id: 18,
      src: "assets/images/mascot-costume-2.jpg",
      category: "decor",
      type: "image",
      title: "Giant Panda & Gorilla Mascot Costumes",
      caption: "Friendly giant Panda and Kong Gorilla mascots creating high-energy interactive fun."
    }
  ];

  // Expose gallery items globally for flexibility
  window.GALLERY_ITEMS = GALLERY_ITEMS;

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
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item-link, .mobile-nav-links a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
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

    function goToSlide(index) {
      slides[currentIndex].classList.remove('is-active');
      if (contentSlides[currentIndex]) contentSlides[currentIndex].classList.remove('is-active');
      if (dots[currentIndex]) dots[currentIndex].classList.remove('is-active');

      currentIndex = (index + slides.length) % slides.length;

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
  // 7. Count-Up Stats Animation on Scroll (index.html)
  // --------------------------------------------------------------------------
  function initCountUpStats() {
    const statElements = document.querySelectorAll('[data-counter-target]');
    if (statElements.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-counter-target'), 10);
          const duration = 1800; // ms
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic calculation
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.floor(easeOutProgress * target);

            el.textContent = currentVal;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = target;
            }
          }

          requestAnimationFrame(updateCounter);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    statElements.forEach(el => observer.observe(el));
  }

  // --------------------------------------------------------------------------
  // 8. Scroll Fade-Up Observer & Staggered Cards
  // --------------------------------------------------------------------------
  function initScrollFadeUp() {
    const autoTargets = document.querySelectorAll(
      '.live-video-feature-box, .stat-minimal-card, .faq-item, .asym-gallery-grid .gallery-grid-card, .bento-card, .process-step-card, .timeline-node'
    );
    autoTargets.forEach(el => {
      if (!el.classList.contains('fade-up-element')) {
        el.classList.add('fade-up-element');
      }
    });

    const staggerGroups = document.querySelectorAll(
      '.attractions-grid, .packages-grid, .asym-gallery-grid, .live-video-features, .faq-list, .about-stats-row, .bento-showcase-grid, .process-strip-grid, .timeline-connector'
    );
    staggerGroups.forEach(group => {
      const children = group.querySelectorAll('.fade-up-element');
      children.forEach((child, idx) => {
        const delayMs = (idx % 5) * 80;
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
          if (delayMs > 0) {
            setTimeout(() => {
              el.style.transitionDelay = '';
            }, delayMs + 750);
          }
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  // --------------------------------------------------------------------------
  // 8b. Hero Ambient Particle Sphere + Scroll Word Reveal + Typewriter
  // --------------------------------------------------------------------------
  function initHeroParticles() {
    const canvas = document.getElementById('heroParticlesCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const particles = [];
    const COUNT = 110;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radiusFactor = Math.sqrt(Math.random());
      particles.push({
        angle,
        radiusFactor,
        speed: (Math.random() * 0.002 + 0.0008) * (Math.random() > 0.5 ? 1 : -1),
        size: Math.random() * 2.2 + 0.9,
        alpha: Math.random() * 0.55 + 0.2,
        warm: Math.random() > 0.35
      });
    }

    function draw() {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.62;
      const cy = height * 0.48;
      const maxR = Math.min(width, height) * 0.44;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;
        const r = p.radiusFactor * maxR;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r * 0.88;

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(234, 84, 36, ${p.alpha})`
          : `rgba(230, 197, 103, ${p.alpha * 0.8})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const heroObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(draw);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }, { threshold: 0.05 });

    heroObserver.observe(canvas);
    rafId = requestAnimationFrame(draw);
  }

  function initScrollWordReveal() {
    const statements = document.querySelectorAll('.scroll-reveal-statement');
    if (statements.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    statements.forEach(el => {
      const text = el.textContent.trim().replace(/\s+/g, ' ');
      if (!text) return;
      const words = text.split(' ');
      el.innerHTML = words
        .map(w => `<span class="reveal-word${reduced ? ' is-lit' : ''}">${w}</span>`)
        .join(' ');
    });

    if (reduced) return;

    let ticking = false;
    function updateWords() {
      const vh = window.innerHeight || 800;
      statements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const spans = el.querySelectorAll('.reveal-word');
        if (!spans.length) return;

        const start = vh * 0.85;
        const end = vh * 0.25;
        const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
        const litCount = Math.floor(progress * spans.length);

        spans.forEach((sp, idx) => {
          if (idx <= litCount) {
            sp.classList.add('is-lit');
          } else {
            sp.classList.remove('is-lit');
          }
        });
      });
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateWords);
        ticking = true;
      }
    }, { passive: true });
    updateWords();
  }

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
      '.page-banner-title, .editorial-heading .serif-accent, .owner-quote, .form-title, .editorial-cta-banner h3'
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

      const stepMs = graphemes.length > 55 ? 16 : 26;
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

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runTypewriter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -25px 0px' });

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
  // 10. Gallery Renderer, Filtering & Lightbox (gallery.html)
  // --------------------------------------------------------------------------
  function initGalleryPage() {
    const galleryContainer = document.getElementById('galleryContainer');
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    if (!galleryContainer) return;

    let activeFilter = 'all';
    let currentLightboxIndex = 0;
    let filteredItems = [...GALLERY_ITEMS];

    // Render cards into container
    function renderGallery(itemsToRender) {
      filteredItems = itemsToRender;
      galleryContainer.innerHTML = '';

      if (itemsToRender.length === 0) {
        galleryContainer.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--ink-dark-muted);">
            No items found for this category.
          </div>
        `;
        return;
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cardObserver = reducedMotion
        ? null
        : new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                const card = entry.target;
                const delay = parseInt(card.dataset.staggerDelay || '0', 10);
                if (delay > 0) card.style.transitionDelay = delay + 'ms';
                card.classList.add('is-visible');
                if (delay > 0) {
                  setTimeout(() => { card.style.transitionDelay = ''; }, delay + 750);
                }
                obs.unobserve(card);
              }
            });
          }, { threshold: 0.08 });

      itemsToRender.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = reducedMotion ? 'gallery-card fade-up-element is-visible' : 'gallery-card fade-up-element';
        card.dataset.staggerDelay = String((index % 4) * 75);
        card.setAttribute('data-category', item.category);

        const isVideo = item.type === 'video';
        const badgeLabel = isVideo ? 'Video' : item.category.toUpperCase();
        const mediaHtml = isVideo
          ? `<video src="${item.src}#t=0.1" muted preload="metadata" playsinline></video>`
          : `<img src="${item.src}" alt="${item.title}" loading="lazy">`;

        card.innerHTML = `
          <div class="gallery-card-badge-top">${badgeLabel}</div>
          ${isVideo ? `
            <div class="video-play-indicator" aria-label="Play Video">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          ` : ''}
          <div class="media-frame">
            ${mediaHtml}
          </div>
          <div class="gallery-card-overlay">
            <span class="gallery-card-badge">${badgeLabel}</span>
            <h4 class="gallery-card-title">${item.title}</h4>
          </div>
        `;

        card.addEventListener('click', () => {
          openLightbox(index);
        });

        galleryContainer.appendChild(card);
        if (cardObserver) cardObserver.observe(card);
      });
    }

    // Filter Navigation Handler
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-filter');

        if (activeFilter === 'all') {
          renderGallery(GALLERY_ITEMS);
        } else if (activeFilter === 'videos') {
          renderGallery(GALLERY_ITEMS.filter(it => it.type === 'video'));
        } else {
          renderGallery(GALLERY_ITEMS.filter(it => it.category === activeFilter));
        }
      });
    });

    // Initial render
    renderGallery(GALLERY_ITEMS);

    // Lightbox Functionality
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxMedia = document.getElementById('lightboxMedia');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (!lightboxModal) return;

    function openLightbox(index) {
      currentLightboxIndex = index;
      updateLightboxContent();
      lightboxModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightboxModal.classList.remove('is-open');
      document.body.style.overflow = '';
      if (lightboxMedia) {
        // Pause any playing video
        const vid = lightboxMedia.querySelector('video');
        if (vid) vid.pause();
        lightboxMedia.innerHTML = '';
      }
    }

    function updateLightboxContent() {
      const item = filteredItems[currentLightboxIndex];
      if (!item) return;

      lightboxMedia.innerHTML = '';
      if (item.type === 'video') {
        const videoEl = document.createElement('video');
        videoEl.src = item.src;
        videoEl.poster = item.poster || '';
        videoEl.controls = true;
        videoEl.autoplay = true;
        videoEl.playsInline = true;
        lightboxMedia.appendChild(videoEl);
      } else {
        const imgEl = document.createElement('img');
        imgEl.src = item.src;
        imgEl.alt = item.title;
        lightboxMedia.appendChild(imgEl);
      }

      if (lightboxCaption) {
        lightboxCaption.innerHTML = `<strong>${item.title}</strong> — ${item.caption}`;
      }
    }

    function showPrev() {
      currentLightboxIndex = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
      updateLightboxContent();
    }

    function showNext() {
      currentLightboxIndex = (currentLightboxIndex + 1) % filteredItems.length;
      updateLightboxContent();
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    });
  }

  // --------------------------------------------------------------------------
  // 11. Interactive Contact Enquiry Form to WhatsApp (contact.html)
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

  // Live performance dual video player
  function initLiveVideoPlayer() {
    const setupVideo = (videoId, btnId, otherVideoId) => {
      const video = document.getElementById(videoId);
      const playBtn = document.getElementById(btnId);
      if (!video) return;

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
          const other = document.getElementById(otherVideoId);
          if (other && !other.paused) {
            other.pause();
          }

          if (video.currentTime <= 0.2) {
            video.currentTime = 0;
          }
          const p = video.play();
          if (p !== undefined) p.catch(function () {});
          playBtn.classList.add('is-hidden');
        });
      }

      video.addEventListener('play', function () {
        if (playBtn) playBtn.classList.add('is-hidden');
        const other = document.getElementById(otherVideoId);
        if (other && !other.paused) {
          other.pause();
        }
      });

      video.addEventListener('pause', function () {
        if (playBtn) playBtn.classList.remove('is-hidden');
      });

      video.addEventListener('ended', function () {
        if (playBtn) playBtn.classList.remove('is-hidden');
        try { video.currentTime = 0.1; } catch (e) {}
      });
    };

    setupVideo('livePerformanceVideo1', 'liveVideoPlayBtn1', 'livePerformanceVideo2');
    setupVideo('livePerformanceVideo2', 'liveVideoPlayBtn2', 'livePerformanceVideo1');
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyConfigLinks();
    initMobileMenu();
    highlightActiveNavLink();
    initHeroParticles();
    initHeroSlideshow();
    initCountUpStats();
    initScrollWordReveal();
    initScrollProgressBar();
    initScrollTypewriter();
    initScrollFadeUp();
    initFaqAccordion();
    initGalleryPage();
    initAttractionsFilter();
    initLiveVideoPlayer();
    initContactForm();
  });

})();
