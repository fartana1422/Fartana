    // Toast feedback helper
    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('apple-toast');
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 2600);
    }

    // Search Overlay logic
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    function openSearch() {
      searchOverlay.classList.remove('hidden');
      requestAnimationFrame(() => {
        searchOverlay.classList.remove('opacity-0');
        searchInput.focus();
      });
    }
    function closeSearch() {
      searchOverlay.classList.add('opacity-0');
      setTimeout(() => searchOverlay.classList.add('hidden'), 200);
    }

    searchBtn.addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);
    document.querySelectorAll('.search-link').forEach(link => {
      link.addEventListener('click', closeSearch);
    });

    // Shopping Bag feedback
    document.getElementById('bag-btn').addEventListener('click', () => {
      showToast('سلة طلباتك فارغة حالياً.');
    });

    // Mobile Menu Drawer logic
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuClose = document.getElementById('menu-close');

    function openMenu() {
      mobileMenu.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => mobileMenu.classList.remove('opacity-0'));
    }
    function closeMenu() {
      mobileMenu.classList.add('opacity-0');
      document.body.style.overflow = '';
      setTimeout(() => mobileMenu.classList.add('hidden'), 200);
    }

    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Decor refresh animation
    const homeviewBtn = document.getElementById('homeview-refresh-btn');
    const homeviewIcon = document.getElementById('homeview-refresh-icon');
    const homeviewVisual = document.getElementById('homeview-visual');

    homeviewBtn.addEventListener('click', () => {
      homeviewIcon.classList.remove('spin-once');
      homeviewVisual.classList.remove('homeview-refresh');
      void homeviewIcon.offsetWidth;
      homeviewIcon.classList.add('spin-once');
      homeviewVisual.classList.add('homeview-refresh');
      showToast('تحديث عرض تنسيق الزوايا');
    });

    // TV section Play/Pause toggle
    const watchToggleBtn = document.getElementById('watch-toggle-btn');
    const watchSvg = document.getElementById('watch-hero-svg');
    const pauseIcon = document.getElementById('watch-pause-icon');
    const playIcon = document.getElementById('watch-play-icon');
    let watchPlaying = true;

    watchToggleBtn.addEventListener('click', () => {
      watchPlaying = !watchPlaying;
      watchSvg.classList.toggle('watch-paused', !watchPlaying);
      pauseIcon.classList.toggle('hidden', !watchPlaying);
      playIcon.classList.toggle('hidden', watchPlaying);
      showToast(watchPlaying ? 'تم تشغيل العرض' : 'تم إيقاف العرض مؤقتاً');
    });

    // Packages carousel arrows (RTL friendly)
    const track = document.getElementById('carousel-track');
    document.getElementById('carousel-prev')?.addEventListener('click', () => {
      track.scrollBy({ left: 340, behavior: 'smooth' });
    });
    document.getElementById('carousel-next')?.addEventListener('click', () => {
      track.scrollBy({ left: -340, behavior: 'smooth' });
    });

    // Mobile Footer Accordions
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        if (window.innerWidth >= 768) return;
        const item = trigger.closest('.accordion-item');
        item.classList.toggle('open');
      });
    });
  
