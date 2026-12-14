/**
 * Сайт о Дега
 * Навигация, год в футере и лайтбокс галереи.
 */

(() => {
  'use strict';
  // ---------- Elegant reveal on scroll ----------
  document.documentElement.classList.add('js');
  const revealItems = Array.from(document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-fade'));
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
      title: 'Урок танца',
      info: 'ок. 1871–1874 • Холст, масло • Музей Орсе, Париж',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Degas_-_The_Ballet_Class_-_Google_Art_Project.jpg?width=1600',
      alt: 'Урок танца, Эдгар Дега'
    },
    {
      title: 'Класс танца',
      info: '1874 • Холст, масло • Метрополитен-музей, Нью-Йорк',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Degas_The_Dance_Class.jpg?width=1600',
      alt: 'Класс танца, Эдгар Дега'
    },
    {
      title: 'Звезда (L\'Étoile)',
      info: 'ок. 1876–1877 • Пастель • Музей Орсе, Париж',
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Degas_-_Ballet_(L'Étoile).jpg?width=1600",
      alt: 'Звезда (L\'Étoile), Эдгар Дега'
    },
    {
      title: 'Танцовщицы у станка',
      info: 'ок. 1888 • Холст, масло • Коллекция Филлипса',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Degas_-_Dancers_at_the_Barre_-_Google_Art_Project.jpg?width=1600',
      alt: 'Танцовщицы у станка, Эдгар Дега'
    },
    {
      title: 'Голубые танцовщицы',
      info: 'ок. 1897 • Пастель на бумаге • ГМИИ им. А. С. Пушкина, Москва',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Germain_Hilaire_Degas_076.jpg?width=1600',
      alt: 'Голубые танцовщицы, Эдгар Дега'
    },
    {
      title: 'Репетиция балета на сцене',
      info: 'ок. 1874 • Холст, масло • Музей Орсе, Париж',
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edgar_Germain_Hilaire_Degas_033.jpg?width=1600',
      alt: 'Репетиция балета на сцене, Эдгар Дега'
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
