// ── 1 OF 1 Cart ────────────────────────────────────────────────────────────

const CART_KEY = '1of1_cart';

function _esc(s) {
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

const Cart = {

  // ── State ────────────────────────────────────────────────────────────────

  get items() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
    catch { return []; }
  },

  _save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    this._updateBadge();
    this._renderDrawer();
  },

  add(product, size, color) {
    const items = this.items;
    const key = `${product.id}||${size}||${color}`;
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ key, product, size, color, quantity: 1 });
    }
    this._save(items);
    this.openDrawer();
    this._toast(product.name.replace(/\n/g, ' ') + ' added to cart');
  },

  remove(key) {
    this._save(this.items.filter(i => i.key !== key));
  },

  setQty(key, qty) {
    const items = this.items;
    const item = items.find(i => i.key === key);
    if (!item) return;
    if (qty < 1) { this.remove(key); return; }
    item.quantity = qty;
    this._save(items);
  },

  clear() {
    localStorage.removeItem(CART_KEY);
    this._updateBadge();
    this._renderDrawer();
  },

  get count() {
    return this.items.reduce((s, i) => s + i.quantity, 0);
  },

  get total() {
    return this.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  },

  _fmt(n) {
    return 'R ' + n.toLocaleString('en-ZA');
  },

  // ── Badge ─────────────────────────────────────────────────────────────────

  _updateBadge() {
    const n = this.count;
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = n;
      el.style.display = n > 0 ? 'flex' : 'none';
    });
  },

  // ── Drawer ───────────────────────────────────────────────────────────────

  _lastFocus: null,

  openDrawer() {
    this._lastFocus = document.activeElement;
    document.getElementById('cartOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('closeCart')?.focus(), 60);
  },

  closeDrawer() {
    document.getElementById('cartOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
    this._lastFocus?.focus();
  },

  _renderDrawer() {
    const body   = document.getElementById('cartDrawerBody');
    const foot   = document.getElementById('cartDrawerFoot');
    const cntEl  = document.getElementById('cartDrawerCount');
    if (!body) return;
    if (cntEl) cntEl.textContent = this.count;

    const items = this.items;

    if (items.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
            <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          <p>Your cart is empty</p>
          <a href="shop.html" class="btn btn-fire btn-sm" onclick="Cart.closeDrawer()">Browse Shop</a>
        </div>`;
      if (foot) foot.innerHTML = '';
      return;
    }

    body.innerHTML = items.map(item => `
      <div class="cart-drawer-item">
        <div class="cart-item-img">
          <img src="${_esc(item.product.img)}" alt="${_esc(item.product.name.replace(/\n/g,' '))}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${_esc(item.product.name.replace(/\n/g,' '))}</div>
          <div class="cart-item-meta">${_esc(item.size)} &middot; ${_esc(item.color)}</div>
          <div class="cart-item-price">${this._fmt(item.product.price)}</div>
        </div>
        <div class="cart-item-right">
          <button class="cart-item-remove" onclick="Cart.remove('${_esc(item.key)}')" aria-label="Remove ${_esc(item.product.name.replace(/\n/g,' '))} from cart">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="Cart.setQty('${_esc(item.key)}', ${item.quantity - 1})" aria-label="Decrease quantity">−</button>
            <span aria-label="Quantity: ${item.quantity}">${item.quantity}</span>
            <button class="qty-btn" onclick="Cart.setQty('${_esc(item.key)}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>`).join('');

    if (foot) foot.innerHTML = `
      <div class="cart-subtotal">
        <span>Subtotal</span>
        <span>${this._fmt(this.total)}</span>
      </div>
      <p class="cart-ship-note">Shipping calculated at checkout</p>
      <a href="checkout.html" class="btn btn-fire btn-lg btn-full">Checkout</a>
      <a href="cart.html" class="btn btn-dark btn-full" style="margin-top:var(--sp-2)">View Full Cart</a>`;
  },

  // ── Toast ─────────────────────────────────────────────────────────────────

  _toast(msg) {
    const t = document.createElement('div');
    t.className = 'cart-toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => t.classList.add('show'));
    });
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 300);
    }, 2800);
  },

  // ── Init ─────────────────────────────────────────────────────────────────

  init() {
    // Inject drawer
    if (!document.getElementById('cartOverlay')) {
      const overlay = document.createElement('div');
      overlay.id = 'cartOverlay';
      overlay.className = 'cart-overlay';
      overlay.innerHTML = `
        <div id="cartDrawer" class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div class="cart-drawer-head">
            <span class="cart-drawer-title">Cart &nbsp;<span id="cartDrawerCount" style="color:var(--fire)">0</span></span>
            <button id="closeCart" class="nav-btn" aria-label="Close cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="cart-drawer-body" id="cartDrawerBody"></div>
          <div class="cart-drawer-foot" id="cartDrawerFoot"></div>
        </div>`;
      document.body.appendChild(overlay);

      overlay.addEventListener('click', e => { if (e.target === overlay) this.closeDrawer(); });
      document.getElementById('closeCart').addEventListener('click', () => this.closeDrawer());

      // Focus trap inside drawer
      overlay.addEventListener('keydown', e => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape') { this.closeDrawer(); return; }
        if (e.key !== 'Tab') return;
        const focusable = Array.from(document.getElementById('cartDrawer')
          .querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'))
          .filter(el => !el.closest('[hidden]'));
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    }

    // Wire cart icon(s) in nav
    document.querySelectorAll('[aria-label="Shopping cart"], [aria-label^="Shopping cart,"]').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); this.openDrawer(); });
    });

    // Wire Quick Add buttons on cards
    document.querySelectorAll('.pcard').forEach(card => {
      const link = card.querySelector('.pcard-link');
      if (!link) return;
      const quickBtn = card.querySelector('.pcard-overlay .btn');
      if (quickBtn) {
        quickBtn.addEventListener('click', e => {
          e.stopPropagation();
          window.location.href = link.href;
        });
      }
    });

    this._updateBadge();
    this._renderDrawer();
  }
};

// Auto-init
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Cart.init());
} else {
  Cart.init();
}
