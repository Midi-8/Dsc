/**
 * DSC — Domingos Silva & Cunha, Lda.
 * Core Navigation, Scroll & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Fullscreen Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('menu-closed');
    mobileMenu.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('menu-open');
    mobileMenu.classList.add('menu-closed');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('menu-open')) {
      closeMenu();
    }
  });

  // 2. Active Navigation Link + Scroll-Spy on Homepage
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = Array.from(document.querySelectorAll('header nav a'));
  const sectionAnchors = navLinks
    .map(link => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return null;
      const target = document.querySelector(href);
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (sectionAnchors.length === 0) {
    document.querySelectorAll('header nav a, #mobile-menu nav a').forEach(link => {
      if (link.getAttribute('href') === currentFile) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  } else {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach(a => {
            const match = a.getAttribute('href') === id;
            a.classList.toggle('active', match);
            if (match) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sectionAnchors.forEach(({ target }) => spyObserver.observe(target));
  }

  // 3. Header Scroll State, Classic Subtle Hero Parallax & Back to Top
  const header = document.querySelector('.site-header');
  const heroSection = document.getElementById('hero-section');
  const heroMedia = document.getElementById('hero-media');
  const heroContent = document.getElementById('hero-content');
  const backTop = document.getElementById('back-to-top');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  function updateOnScroll() {
    ticking = false;
    const y = window.scrollY;

    if (header) {
      const threshold = heroSection && header.classList.contains('header-transparent')
        ? Math.max(heroSection.offsetHeight - header.offsetHeight, 36)
        : 36;
      header.classList.toggle('scrolled', y >= threshold);
    }

    if (heroSection && !prefersReducedMotion) {
      const h = heroSection.offsetHeight || 1;
      if (y <= h) {
        if (heroMedia) {
          heroMedia.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
        }
        if (heroContent) {
          const p = Math.min(y / h, 1);
          heroContent.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
          heroContent.style.opacity = String(Math.max(0, 1 - p * 1.15));
        }
      }
    }

    if (backTop) {
      backTop.classList.toggle('opacity-0', y <= 520);
      backTop.classList.toggle('pointer-events-none', y <= 520);
      backTop.classList.toggle('opacity-100', y > 520);
      backTop.classList.toggle('pointer-events-auto', y > 520);
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 4. Subtle Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -32px 0px', threshold: 0.06 });

    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 5. Copy to Clipboard
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-copy');
      if (!val) return;
      navigator.clipboard.writeText(val).then(() => {
        window.showDscToast(`Copiado: ${val}`);
      }).catch(() => {});
    });
  });
});

window.showDscToast = function(message, duration = 3200) {
  let toast = document.getElementById('dsc-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'dsc-toast';
    toast.className = 'dsc-toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._dscToastTimer);
  window._dscToastTimer = setTimeout(() => toast.classList.remove('show'), duration);
};
