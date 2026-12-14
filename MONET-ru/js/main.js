/**
 * Сайт о Моне
 * Навигация, год в футере, анимации появления и лайтбокс галереи.
 */

(() => {
  'use strict';

  // ---------- Плавное появление при прокрутке ----------
  document.documentElement.classList.add('js');
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Мобильная навигация ----------
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
    const closeNav = () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Открыть меню');
      document.body.classList.remove('nav-open');
    };

    const openNav = () => {
      nav.classList.add('open');
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Закрыть меню');
      document.body.classList.add('nav-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      if (isOpen) closeNav();
      else openNav();
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('open')) return;
      if (toggle.contains(e.target) || nav.contains(e.target)) return;
      closeNav();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeNav();
    });
  }

  // ---------- Год в футере ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- Лайтбокс галереи ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxInfo = document.getElementById('lightbox-info');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const backdrop = document.getElementById('lightbox-backdrop');
  const items = Array.from(document.querySelectorAll('.gallery-item[data-index]'));

  if (!lightbox || !lightboxImage || items.length === 0) return;

  const artworks = [
    {
      title: 'Впечатление. Восход солнца',
      info: '1872 • Холст, масло • Музей Мармоттан-Моне, Париж',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet%2C_Impression%2C_soleil_levant.jpg?width=1600',
      alt: 'Впечатление. Восход солнца, Клод Моне'
    },
    {
      title: 'Дама с зонтиком',
      info: '1875 • Холст, масло • Национальная галерея искусства, Вашингтон',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet_023.jpg?width=1600',
      alt: 'Дама с зонтиком, Клод Моне'
    },
    {
      title: 'Кувшинки',
      info: '1906 • Холст, масло • Чикагский институт искусств',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg?width=1600',
      alt: 'Кувшинки, Клод Моне'
    },
    {
      title: 'Пруд с кувшинками',
      info: 'ок. 1900 • Холст, масло • Музей изящных искусств, Бостон',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Water-Lily_Pond_1900_Claude_Monet_Boston_MFA.jpg?width=1600',
      alt: 'Пруд с кувшинками, Клод Моне'
    },
    {
      title: 'Сад художника в Живерни',
      info: 'ок. 1900 • Холст, масло • Музей Орсе, Париж',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet_044.jpg?width=1600',
      alt: 'Сад художника в Живерни, Клод Моне'
    },
    {
      title: 'Сан-Джорджо Маджоре в сумерках',
      info: '1908 • Холст, масло • Национальный музей Кардиффа',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Claude_Monet%2C_Saint-Georges_majeur_au_crépuscule.jpg?width=1600',
      alt: 'Сан-Джорджо Маджоре в сумерках, Клод Моне'
    }
  ];

  let currentIndex = 0;
  let lastFocused = null;

  const render = (index) => {
    const art = artworks[index];
    if (!art) return;
    currentIndex = index;
    lightboxImage.src = art.src;
    lightboxImage.alt = art.alt;
    lightboxTitle.textContent = art.title;
    lightboxInfo.textContent = art.info;
  };

  const openLightbox = (index) => {
    lastFocused = document.activeElement;
    render(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  const showPrev = () => {
    const nextIndex = (currentIndex - 1 + artworks.length) % artworks.length;
    render(nextIndex);
  };

  const showNext = () => {
    const nextIndex = (currentIndex + 1) % artworks.length;
    render(nextIndex);
  };

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const index = Number(item.getAttribute('data-index'));
      if (!Number.isNaN(index)) openLightbox(index);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);
  if (nextBtn) nextBtn.addEventListener('click', showNext);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
})();
