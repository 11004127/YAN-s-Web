// THE ARCHIVE — shared behavior

document.addEventListener('DOMContentLoaded', () => {

  /* ── 導覽列滾動偵測 (往下滾動自動變色) ── */
  const nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('nav-shrunk', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── 手機版抽屜選單 ── */
  const toggle   = document.getElementById('nav-toggle');
  const drawer   = document.getElementById('nav-drawer');
  const overlay  = document.getElementById('nav-overlay');

  if (toggle && drawer && overlay) {
    function openDrawer() {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.classList.add('open');
      drawer.classList.add('open');
      overlay.classList.add('visible');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.classList.remove('open');
      drawer.classList.remove('open');
      overlay.classList.remove('visible');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
    overlay.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ── 點擊箭頭平滑滾動到指定區塊 ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── 畫廊標籤篩選功能 (Gallery tag filtering) ── */
  const filterRow = document.querySelector('.filter-row');
  const grid = document.querySelector('.gallery-grid');
  if (filterRow && grid) {
    const buttons = filterRow.querySelectorAll('.filter-btn');
    const cards = grid.querySelectorAll('.index-card');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;

        grid.classList.add('is-filtering');
        cards.forEach(card => {
          const tags = (card.dataset.tags || '').split(',');
          const show = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ── 捲動淡入 (Glass 版新增) ── */
  const revealTargets = document.querySelectorAll('.index-card, .cv-section, .page-header .container, .pro-col, .pro-row, .pro-p-item, .pro-hero-photo, .notes-list li');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // 淡入完成後移除延遲，避免 hover 反應變慢
          setTimeout(() => { entry.target.style.transitionDelay = ''; }, 1400);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 70 + 'ms';
      io.observe(el);
    });
  }


  /* ── 左右兩側的直書小字（雜誌風，Editorial 版新增） ── */
  if (!document.querySelector('.ed-rail')) {
    const left = document.createElement('div');
    left.className = 'ed-rail ed-rail-left';
    left.innerHTML = '<a href="#">instagram</a><a href="#">linkedin</a><a href="mailto:you@example.com">email</a>';
    const right = document.createElement('div');
    right.className = 'ed-rail ed-rail-right';
    right.setAttribute('aria-hidden', 'true');
    right.textContent = 'you@example.com';
    document.body.append(left, right);
  }

});
