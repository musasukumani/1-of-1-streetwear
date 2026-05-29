// ── 1 OF 1 Search ──────────────────────────────────────────────────────────

const SEARCH_PRODUCTS = [
  { id: 'originals-tee',       name: 'The Originals Graphic Tee',  category: 'T-Shirts',      price: 849,  img: 'originals-tee.jpg',        tags: 'tee shirt graphic cotton oversized new drop' },
  { id: 'patron-hoodie',       name: 'Patron Heavyweight Hoodie',   category: 'Hoodies',       price: 1399, img: 'patron-hoodie.jpg',         tags: 'hoodie heavyweight fleece premium patron' },
  { id: 'street-art-tracksuit',name: 'Street Art Tracksuit',        category: 'Matching Sets', price: 1999, img: 'street-art-tracksuit.jpg',  tags: 'tracksuit set matching street art new drop' },
  { id: 'signature-bomber',    name: '1/1 Signature Bomber',        category: 'Jackets',       price: 2499, img: 'signature-bomber.jpg',      tags: 'bomber jacket satin limited 1of1 signature' },
  { id: 'void-hoodie',         name: 'Void Pullover Hoodie',        category: 'Hoodies',       price: 1199, img: 'void-hoodie.jpg',           tags: 'hoodie pullover void fleece' },
  { id: 'foundation-cargo',    name: 'Foundation Cargo Pants',      category: 'Bottoms',       price: 1299, img: 'foundation-cargo.jpg',      tags: 'cargo pants bottoms utility foundation twill' },
  { id: 'ghost-writer-tee',    name: 'Ghost Writer Essential Tee',  category: 'T-Shirts',      price: 440,  img: 'ghost-writer-tee.jpg',      tags: 'tee shirt essential ghost writer sale' },
  { id: 'urban-prophet-cap',   name: 'Urban Prophet Fitted Cap',    category: 'Accessories',   price: 549,  img: 'urban-prophet-cap.jpg',     tags: 'cap hat accessories fitted urban prophet sold out' },
  { id: 'fire-season-crewneck',name: 'Fire Season Crewneck',        category: 'Hoodies',       price: 1099, img: 'fire-season-crewneck.jpg',  tags: 'crewneck sweatshirt fire season new drop' },
  { id: 'heritage-denim',      name: 'Heritage Denim Jacket',       category: 'Jackets',       price: 2199, img: 'heritage-denim.jpg',        tags: 'denim jacket heritage premium selvedge' },
  { id: 'concrete-board-shorts',name:'Concrete Board Shorts',       category: 'Bottoms',       price: 599,  img: 'concrete-board-shorts.jpg', tags: 'shorts board concrete bottoms nylon' },
  { id: 'signal-jogger-set',   name: 'Signal Jogger Set',           category: 'Matching Sets', price: 1799, img: 'signal-jogger-set.jpg',     tags: 'jogger set matching signal new drop french terry' },
];

const Search = {

  _fmt(n) { return 'R ' + n.toLocaleString('en-ZA'); },

  query(q) {
    if (!q || !q.trim()) return [];
    const terms = q.toLowerCase().trim().split(/\s+/);
    return SEARCH_PRODUCTS.filter(p => {
      const hay = `${p.name} ${p.category} ${p.tags}`.toLowerCase();
      return terms.every(t => hay.includes(t));
    });
  },

  _lastFocus: null,

  open() {
    this._lastFocus = document.activeElement;
    document.getElementById('searchOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('searchInput')?.focus(), 60);
  },

  close() {
    document.getElementById('searchOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
    const inp = document.getElementById('searchInput');
    if (inp) inp.value = '';
    const res = document.getElementById('searchResults');
    if (res) res.innerHTML = '';
    this._lastFocus?.focus();
  },

  _render(results, q) {
    const el = document.getElementById('searchResults');
    if (!el) return;

    if (!q) { el.innerHTML = ''; return; }

    if (results.length === 0) {
      el.innerHTML = `<div class="search-no-results">No results for "<strong>${q}</strong>" — try another term</div>`;
      return;
    }

    el.innerHTML = results.map(p => `
      <a href="product.html?id=${p.id}" class="search-result-item" onclick="Search.close()">
        <div class="search-result-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
        </div>
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-cat">${p.category}</div>
        </div>
        <div class="search-result-price">${this._fmt(p.price)}</div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="flex-shrink:0;color:var(--faint)">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </a>`).join('');
  },

  init() {
    if (document.getElementById('searchOverlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'searchOverlay';
    overlay.className = 'search-overlay';
    overlay.innerHTML = `
      <div class="search-modal" role="dialog" aria-modal="true" aria-label="Search products">
        <div class="search-bar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="flex-shrink:0;color:var(--faint)">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input id="searchInput" class="search-input" type="text"
            placeholder="Search hoodies, jackets, tees…"
            autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Search products">
          <button class="search-close-btn" onclick="Search.close()" aria-label="Close search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div id="searchResults" class="search-results" role="listbox"></div>
        <div class="search-hint">
          <span>Press <kbd>Esc</kbd> to close</span>
          <span><kbd>Enter</kbd> to go to first result</span>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const input = document.getElementById('searchInput');

    input.addEventListener('input', e => {
      const q = e.target.value.trim();
      this._render(this.query(q), q);
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = document.querySelector('.search-result-item');
        if (first) { this.close(); window.location.href = first.href; }
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.close();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); this.open(); }
    });

    overlay.addEventListener('click', e => { if (e.target === overlay) this.close(); });

    // Focus trap inside search modal
    overlay.addEventListener('keydown', e => {
      if (!overlay.classList.contains('open') || e.key !== 'Tab') return;
      const focusable = Array.from(document.querySelector('.search-modal')
        .querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Wire all search buttons in the nav
    document.querySelectorAll('[aria-label="Search"]').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); this.open(); });
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Search.init());
} else {
  Search.init();
}
