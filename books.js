/* =========================================================
   書櫃 BOOKSHELF — 畫書櫃的程式（不用改）
   書的資料在 books-data.js，或用後台 admin/index.html 編輯
   ========================================================= */
(function () {
  const root = document.getElementById('bookshelf');
  if (!root || typeof BOOKS === 'undefined') return;
  const zh = document.documentElement.lang.startsWith('zh');
  const base = root.dataset.base || '';
  const CATS = (typeof BOOK_CATEGORIES !== 'undefined') ? BOOK_CATEGORIES : [];
  const palette = ['#C9D3DE', '#E4D9CC', '#D5DCCF', '#E8D4D0', '#D9D4E2', '#CFDCDB', '#E6E0C8', '#D8D2CA'];
  const heights = [196, 212, 186, 222, 204, 190, 216];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const src = p => !p ? '' : (/^(https?:|data:)/.test(p) ? p : base + p);
  const other = zh ? '其他' : 'Other';
  const catName = id => { const c = CATS.find(c => c.id === id); return c ? (zh ? c.zh : c.en) : other; };

  // 每本書固定一個顏色和高度（不會因為切換排序而改變）
  const books = BOOKS.map((b, k) => Object.assign({ _k: k }, b));

  function bookHTML(b) {
    const title = zh ? b.title : (b.title_en || b.title);
    const note = zh ? b.note : (b.note_en || b.note);
    const color = b.color || palette[b._k % palette.length];
    const h = b.height || heights[b._k % heights.length];
    const cover = b.cover ? src(b.cover) : (b.isbn ? `https://covers.openlibrary.org/b/isbn/${b.isbn}-M.jpg?default=false` : '');
    const spine = b.spine ? `<img class="spine-img" src="${esc(src(b.spine))}" alt="" onload="this.parentNode.style.setProperty('--w', Math.max(26, Math.min(90, Math.round(${h} * this.naturalWidth / this.naturalHeight))) + 'px'); this.parentNode.classList.add('has-spine')" onerror="this.remove()">` : '';
    const sub = b.subtitle && (zh || !b.title_en) ? `<i>${esc(b.subtitle)}</i>` : '';
    return `<button class="book" type="button" style="--c:${color};--h:${h}px" aria-label="${esc(title)}">
        ${spine}<span class="spine-title">${esc(title)}</span><span class="spine-author">${esc(b.author)}</span>
        <span class="book-pop" role="tooltip">
          <span class="pop-cover" style="--c:${color}">
            <span class="pop-fallback"><em>${esc(title)}</em><small>${esc(b.author)}</small></span>
            ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
          </span>
          <span class="pop-text"><strong>${esc(title)}</strong>${sub}<small>${esc(b.author)} · ${esc(b.year)} · ${esc(catName(b.category))}</small><span>${esc(note)}</span></span>
        </span>
      </button>`;
  }

  function groups(view) {
    if (view === 'category') {
      const ids = CATS.map(c => c.id).filter(id => books.some(b => b.category === id));
      const out = ids.map(id => ({ label: catName(id), items: books.filter(b => b.category === id) }));
      const rest = books.filter(b => !CATS.some(c => c.id === b.category));
      if (rest.length) out.push({ label: other, items: rest });
      out.forEach(g => g.items.sort((a, b) => (b.year || 0) - (a.year || 0)));
      return out;
    }
    const years = [...new Set(books.map(b => b.year || '—'))].sort((a, b) => (b === '—' ? -1 : a === '—' ? 1 : b - a));
    return years.map(y => ({ label: String(y), items: books.filter(b => (b.year || '—') === y) }));
  }

  const count = document.getElementById('book-count');
  if (count) count.textContent = books.length;
  const stats = document.getElementById('book-years');

  function render(view) {
    const gs = groups(view);
    root.dataset.view = view;
    root.innerHTML = '<div class="shelf-books">' + gs.map(g =>
      `<span class="bookend"><span>${esc(g.label)}</span></span>` + g.items.map(bookHTML).join('')
    ).join('') + '</div>';
    if (stats) stats.innerHTML = gs.map(g => `<li><span>${esc(g.label)}</span><b>${g.items.length}</b></li>`).join('');
    document.querySelectorAll('.shelf-view button').forEach(btn => btn.classList.toggle('is-active', btn.dataset.view === view));
  }

  document.querySelectorAll('.shelf-view button').forEach(btn => btn.addEventListener('click', () => render(btn.dataset.view)));
  render('year');

  // 手機：點一下打開，再點別的地方關掉
  root.addEventListener('click', e => {
    const b = e.target.closest('.book');
    root.querySelectorAll('.book.is-open').forEach(x => { if (x !== b) x.classList.remove('is-open'); });
    if (b) b.classList.toggle('is-open');
  });
  document.addEventListener('click', e => { if (!root.contains(e.target)) root.querySelectorAll('.book.is-open').forEach(x => x.classList.remove('is-open')); });
})();
