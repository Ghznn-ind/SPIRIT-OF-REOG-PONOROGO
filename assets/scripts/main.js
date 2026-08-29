document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────────
   * 1. NAVBAR SCROLL EFFECT
   * ───────────────────────────────────────────── */
  const navbar = document.getElementById('mainNav');
  const isDetailPage = window.location.pathname.includes('character_details/');

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      if (!isDetailPage) {
        navbar?.classList.remove('scrolled');
      }
    }
  }

  if (navbar) {
    handleNavbarScroll();
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  }


  /* ─────────────────────────────────────────────
   * 2. LANGUAGE TOGGLE (EN / ID)
   * ───────────────────────────────────────────── */
  const langBtn = document.getElementById('langBtn');
  let currentLang = localStorage.getItem('preferredLang') || 'en';

  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.style.pointerEvents = 'auto';
    langBtn.style.cursor = 'pointer';

    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'id' : 'en';
      applyLanguage(currentLang);
      localStorage.setItem('preferredLang', currentLang);
    });
  }

  function applyLanguage(lang) {
    // Set html[lang] attribute
    document.documentElement.setAttribute('lang', lang);

    // Update button label
    if (langBtn) {
      langBtn.innerHTML = lang === 'en'
        ? '<strong>EN</strong> / ID'
        : 'EN / <strong>ID</strong>';
    }

    // ── Text & HTML nodes ──────────────────────
    document.querySelectorAll('[data-en][data-id]').forEach(el => {
      const translation = el.getAttribute(`data-${lang}`);
      if (translation === null) return;

      if (el.tagName === 'INPUT') {
        // Handle placeholder
        const placeholderKey = `data-placeholder-${lang}`;
        if (el.hasAttribute(placeholderKey)) {
          el.setAttribute('placeholder', el.getAttribute(placeholderKey));
        }
      } else if (el.tagName === 'TITLE') {
        document.title = translation;
      } else {
        // Allow HTML in translation strings (e.g. <span>, <strong>)
        el.innerHTML = translation;
      }
    });

    // ── Standalone placeholder inputs ─────────
    document.querySelectorAll(`[data-placeholder-${lang}]`).forEach(el => {
      el.setAttribute('placeholder', el.getAttribute(`data-placeholder-${lang}`));
    });
  }


  /* ─────────────────────────────────────────────
   * 3. SUBSCRIBE FORM — Toast Notification
   * ───────────────────────────────────────────── */
  const subscribeBtn = document.getElementById('subscribeBtn');
  const emailInput   = document.getElementById('subscribeEmail');

  if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener('click', () => {
      const email = emailInput.value.trim();
      const valid = email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      const msg = valid
        ? (currentLang === 'en'
            ? '🎉 Thank you for subscribing! You\'ll be the first to know.'
            : '🎉 Terima kasih! Anda akan mendapat kabar terbaru dari kami.')
        : (currentLang === 'en'
            ? '⚠️ Please enter a valid email address.'
            : '⚠️ Silakan masukkan alamat email yang valid.');

      showToast(msg, valid ? 'success' : 'error');
      if (valid) emailInput.value = '';
    });

    // Allow Enter key to trigger subscription
    emailInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') subscribeBtn.click();
    });
  }

  function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existing = document.getElementById('reog-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'reog-toast';
    toast.textContent = message;
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: '9999',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      fontFamily: "'Montserrat', sans-serif",
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#0a0a0a',
      background: type === 'success' ? '#d4af37' : '#c0392b',
      color: type === 'success' ? '#0a0a0a' : '#fff',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      transform: 'translateY(20px)',
      opacity: '0',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      maxWidth: '320px',
      lineHeight: '1.4'
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
      });
    });

    // Auto-remove after 4s
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }


  /* ─────────────────────────────────────────────
   * 4. SCROLL-TRIGGERED REVEAL (IntersectionObserver)
   * ───────────────────────────────────────────── */
  const revealSelectors = [
    '.intro-left', '.intro-right',
    '.intro-left-img', '.intro-right-text',
    '.gallery-card',
    '.req-card',
    '.h-tl-item',
    '.grid-char-card',
    '.act-step',
    '.event-item',
    '.gallery-item',
    '.detail-img-container',
    '.detail-content',
    '.rekomendasi-card',
    '.content-panel',
    '.ub-inner',
    '.cta-box'
  ];

  const animatedElements = document.querySelectorAll(revealSelectors.join(', '));

  animatedElements.forEach(el => {
    el.style.opacity     = '0';
    el.style.transform   = 'translateY(30px)';
    el.style.transition  = 'opacity 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    el.style.willChange  = 'opacity, transform';
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  animatedElements.forEach(el => revealObserver.observe(el));


  /* ─────────────────────────────────────────────
   * 5. ACTIVE NAV LINK HIGHLIGHT (auto-detect)
   * ───────────────────────────────────────────── */
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href && currentPath && href === currentPath) {
      link.classList.add('active');
    }
  });


  /* ─────────────────────────────────────────────
   * 6. NAVBAR COLLAPSE ON LINK CLICK (Mobile UX)
   * ───────────────────────────────────────────── */
  const navCollapse = document.getElementById('navMenu');
  if (navCollapse) {
    document.querySelectorAll('#navMenu .nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }

});
