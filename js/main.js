/* ==========================================================
   Global site logic: nav, theme, reveal, shared partials
   ========================================================== */

(function () {
  // Theme toggle with persistence
  const savedTheme = localStorage.getItem('vs-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function setupThemeToggle() {
    const btn = document.querySelector('[data-action="toggle-theme"]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? null : 'dark';
      if (next) document.documentElement.setAttribute('data-theme', next);
      else document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('vs-theme', next || 'light');
      btn.textContent = next === 'dark' ? '☀' : '☾';
    });
    btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾';
  }

  function setupLangToggle() {
    const btn = document.querySelector('[data-action="toggle-lang"]');
    if (!btn) return;
    btn.addEventListener('click', () => toggleLang());
  }

  function setupMobileMenu() {
    const toggle = document.querySelector('[data-action="toggle-menu"]');
    const nav = document.querySelector('.primary-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.textContent = '☰';
      })
    );
  }

  function highlightActiveNav() {
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.primary-nav a').forEach((a) => {
      const href = (a.getAttribute('href') || '').toLowerCase();
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  function setupReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  function setupLazyImg() {
    document.querySelectorAll('img[data-src]').forEach((img) => {
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.src = e.target.dataset.src;
              e.target.removeAttribute('data-src');
              io.unobserve(e.target);
            }
          });
        });
        io.observe(img);
      } else {
        img.src = img.dataset.src;
      }
    });
  }

  // ---- Header / Footer injection for consistency ----
  const HEADER_HTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a href="index.html" class="brand" aria-label="Acharya Vidyasagar — Home">
          <span class="brand-mark">ॐ</span>
          <span class="brand-text">
            <span class="brand-name" data-i18n="brand.name">Acharya Vidyasagar</span>
            <span class="brand-sub" data-i18n="brand.sub">Maharaj Ji</span>
          </span>
        </a>
        <nav class="primary-nav" aria-label="Main">
          <a href="index.html" data-i18n="nav.home">Home</a>
          <a href="gallery.html" data-i18n="nav.gallery">Gallery</a>
          <a href="location.html" data-i18n="nav.location">Live Location</a>
          <a href="events.html" data-i18n="nav.events">Events</a>
          <a href="about.html" data-i18n="nav.about">About</a>
          <a href="portfolio.html" data-i18n="nav.portfolio">Portfolio</a>
        </nav>
        <div class="nav-tools">
          <button class="icon-btn lang-switch" data-action="toggle-lang" aria-label="Change language">
            <span class="lang-current">EN</span>
          </button>
          <button class="icon-btn" data-action="toggle-theme" aria-label="Toggle theme">☾</button>
          <button class="icon-btn menu-toggle" data-action="toggle-menu" aria-label="Open menu">☰</button>
        </div>
      </div>
    </header>
  `;

  const FOOTER_HTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="brand" style="margin-bottom:14px;">
              <span class="brand-mark">ॐ</span>
              <span class="brand-text">
                <span class="brand-name" data-i18n="brand.name">Acharya Vidyasagar</span>
                <span class="brand-sub" data-i18n="brand.sub">Maharaj Ji</span>
              </span>
            </a>
            <p style="max-width:340px;" data-i18n="footer.tag">A humble digital offering.</p>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.explore">Explore</h4>
            <a href="index.html" data-i18n="nav.home">Home</a>
            <a href="gallery.html" data-i18n="nav.gallery">Gallery</a>
            <a href="location.html" data-i18n="nav.location">Live Location</a>
            <a href="events.html" data-i18n="nav.events">Events</a>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.connect">Connect</h4>
            <a href="about.html" data-i18n="nav.about">About</a>
            <a href="portfolio.html" data-i18n="nav.portfolio">Portfolio</a>
            <a href="admin.html" data-i18n="nav.admin">Admin</a>
          </div>
          <div class="footer-col">
            <h4 data-i18n="footer.languages">Languages</h4>
            <a href="#" data-lang-select="en">English</a>
            <a href="#" data-lang-select="hi">हिन्दी</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span data-i18n="footer.copy">© 2026 A devotional archive.</span>
          <span class="om-mark" aria-hidden="true">ॐ <span data-i18n="footer.ahimsa">Live Ahimsa.</span></span>
        </div>
      </div>
    </footer>
  `;

  function injectShared() {
    const headerHost = document.querySelector('[data-include="header"]');
    const footerHost = document.querySelector('[data-include="footer"]');
    if (headerHost) headerHost.outerHTML = HEADER_HTML;
    if (footerHost) footerHost.outerHTML = FOOTER_HTML;
  }

  function setupFooterLangLinks() {
    document.querySelectorAll('[data-lang-select]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        setLang(a.getAttribute('data-lang-select'));
      });
    });
  }

  function boot() {
    injectShared();
    setupThemeToggle();
    setupLangToggle();
    setupMobileMenu();
    setupFooterLangLinks();
    highlightActiveNav();
    if (typeof applyI18n === 'function') applyI18n();
    setupReveal();
    setupLazyImg();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
