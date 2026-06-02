/* script.js — ديكوريشن للجبس الماليزي والكرانيش وبيوت النور */

(function () {
  'use strict';

  // ============================================================
  // NAVBAR SCROLL BEHAVIOR
  // ============================================================
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ============================================================
  // ACTIVE NAV LINK ON SCROLL
  // ============================================================
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(function (section) {
      if (
        section.offsetTop <= scrollY &&
        section.offsetTop + section.offsetHeight > scrollY
      ) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
        });
        const activeLink = document.querySelector(
          '.nav-link[href="#' + section.id + '"]'
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  // ============================================================
  // HAMBURGER / MOBILE MENU
  // ============================================================
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (
      mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ============================================================
  // SMOOTH SCROLL FOR ALL ANCHOR LINKS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 84;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // Stagger delay for siblings
          const siblings = entry.target.parentElement
            ? Array.from(entry.target.parentElement.querySelectorAll('.reveal'))
            : [];
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);

          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ============================================================
  // ANIMATED COUNTERS
  // ============================================================
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  let countersStarted = false;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  function startCounters() {
    if (countersStarted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      countersStarted = true;
      statNums.forEach(function (el) {
        animateCounter(el);
      });
    }
  }

  window.addEventListener('scroll', startCounters, { passive: true });
  // Trigger on load in case hero is already visible
  setTimeout(startCounters, 400);

  // ============================================================
  // GALLERY LIGHTBOX
  // ============================================================
  const galleryItems   = document.querySelectorAll('.gallery-item');
  const lightbox       = document.getElementById('lightbox');
  const lightboxClose  = document.getElementById('lightboxClose');
  const lightboxPrev   = document.getElementById('lightboxPrev');
  const lightboxNext   = document.getElementById('lightboxNext');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxCaption = document.getElementById('lightboxCaption');

  let currentIndex = 0;

  // Build an array of gallery data
  const galleryData = Array.from(galleryItems).map(function (item) {
    const overlaySpan = item.querySelector('.gallery-overlay span');
    const placeholderSpan = item.querySelector('.gallery-placeholder span');
    const img = item.querySelector('img');
    return {
      src:     img ? img.src : null,
      caption: overlaySpan ? overlaySpan.textContent : (placeholderSpan ? placeholderSpan.textContent : ''),
    };
  });

  function openLightbox(index) {
    currentIndex = index;
    renderLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderLightbox() {
    const item = galleryData[currentIndex];
    lightboxCaption.textContent = item.caption;

    if (item.src) {
      lightboxContent.innerHTML =
        '<img src="' + item.src + '" alt="' + item.caption + '" style="max-width:90vw;max-height:80vh;border-radius:8px;display:block;" />';
    } else {
      // Placeholder display in lightbox
      lightboxContent.innerHTML =
        '<div class="lightbox-placeholder">' +
          '<i class="fas fa-image"></i>' +
          '<span>' + item.caption + '</span>' +
          '<small style="color:#6a6060;font-size:0.78rem;">ضع صورة العمل هنا</small>' +
        '</div>';
    }
  }

  galleryItems.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      openLightbox(idx);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightboxPrev.addEventListener('click', function () {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    renderLightbox();
  });

  lightboxNext.addEventListener('click', function () {
    currentIndex = (currentIndex + 1) % galleryData.length;
    renderLightbox();
  });

  // Close on backdrop click
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') lightboxPrev.click(); // RTL
    if (e.key === 'ArrowLeft')  lightboxNext.click();
  });

  // ============================================================
  // BACK TO TOP BUTTON
  // ============================================================
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ============================================================
  // FOOTER YEAR
  // ============================================================
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ============================================================
  // SERVICE CARDS — TILT EFFECT ON HOVER (subtle)
  // ============================================================
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = 'translateY(-8px) rotateX(' + (-y * 4) + 'deg) rotateY(' + (x * 4) + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // ============================================================
  // SECTION ENTRY ANIMATIONS (additional polish)
  // ============================================================
  // Hero stat items count up when they come into view
  const heroStatsSection = document.querySelector('.hero-stats');

  if (heroStatsSection) {
    const statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            statNums.forEach(function (el) {
              animateCounter(el);
            });
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    statsObserver.observe(heroStatsSection);
  }

  // ============================================================
  // STRENGTH CARDS — ENTRANCE STAGGER
  // ============================================================
  const strengthCards = document.querySelectorAll('.strength-card');

  const strengthObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const idx = Array.from(strengthCards).indexOf(entry.target);
          setTimeout(function () {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 60);
          strengthObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  strengthCards.forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(18px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    strengthObserver.observe(card);
  });

  // ============================================================
  // CONTACT CARDS — ENTRANCE STAGGER
  // ============================================================
  const contactCards = document.querySelectorAll('.contact-card');

  const contactObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const idx = Array.from(contactCards).indexOf(entry.target);
          setTimeout(function () {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, idx * 100);
          contactObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  contactCards.forEach(function (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.4s ease, box-shadow 0.4s ease';
    contactObserver.observe(card);
  });

  // ============================================================
  // GALLERY ITEMS STAGGER
  // ============================================================
  const galleryObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const idx = parseInt(entry.target.getAttribute('data-index') || '0', 10);
          setTimeout(function () {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
          }, idx * 50);
          galleryObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  galleryItems.forEach(function (item) {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.94)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.4s ease, box-shadow 0.4s ease';
    galleryObserver.observe(item);
  });

})();

document.addEventListener("DOMContentLoaded", () => {

  const track = document.getElementById("tickerTrack");
  const content = document.getElementById("tickerContent");

  function fillTicker() {
    const screenWidth = window.innerWidth;

    while (track.offsetWidth < screenWidth * 2) {
      const clone = content.cloneNode(true);
      track.appendChild(clone);
    }
  }

  fillTicker();

  window.addEventListener("resize", () => {
    track.innerHTML = "";
    track.appendChild(content);
    fillTicker();
  });

});