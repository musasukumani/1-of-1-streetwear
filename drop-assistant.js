// 1 OF 1 Drop Assistant
// Set window.ONE_OF_ONE_MAKE_WEBHOOK_URL before this script to override the Make.com webhook.

(function () {
  const DEFAULT_MAKE_WEBHOOK_URL = 'https://hook.eu2.make.com/huf23llp78ladeqsdo1bhdj6jrcsm59d';
  const MAKE_WEBHOOK_URL = window.ONE_OF_ONE_MAKE_WEBHOOK_URL || DEFAULT_MAKE_WEBHOOK_URL;
  const SESSION_KEY = '1of1_drop_assistant_session';
  const CONSENT_KEY = '1of1_drop_assistant_consent';

  const PRODUCTS = [
    {
      id: 'originals-tee',
      name: 'The Originals Graphic Tee',
      category: 'T-Shirts',
      price: 849,
      badge: 'New Drop',
      fit: 'Oversized',
      material: '100% Heavy Cotton',
      sizes: { S: 8, M: 11, L: 6, XL: 4, XXL: 2 },
      colors: ['Black', 'White'],
      url: 'product.html?id=originals-tee',
      care: 'Cold wash inside-out, hang dry, and iron inside-out over the print.',
      keywords: ['originals', 'graphic', 'tee', 'tshirt', 't-shirt']
    },
    {
      id: 'patron-hoodie',
      name: 'Patron Heavyweight Hoodie',
      category: 'Hoodies',
      price: 1399,
      badge: 'Premium',
      fit: 'Relaxed',
      material: '400GSM Fleece Cotton',
      sizes: { S: 5, M: 7, L: 3, XL: 2, XXL: 1 },
      colors: ['Black', 'Charcoal'],
      url: 'product.html?id=patron-hoodie',
      care: 'Cold wash inside-out, skip bleach, and dry flat to keep the heavyweight fleece sharp.',
      keywords: ['patron', 'hoodie', 'heavyweight']
    },
    {
      id: 'street-art-tracksuit',
      name: 'Street Art Tracksuit',
      category: 'Matching Sets',
      price: 1999,
      badge: 'New Drop',
      fit: 'Regular',
      material: 'Cotton-Poly Blend',
      sizes: { S: 4, M: 5, L: 2, XL: 1 },
      colors: ['Black'],
      url: 'product.html?id=street-art-tracksuit',
      care: 'Machine wash cold, zip before washing, and air dry to protect the set finish.',
      keywords: ['street', 'art', 'tracksuit', 'set', 'matching']
    },
    {
      id: 'signature-bomber',
      name: '1/1 Signature Bomber',
      category: 'Jackets',
      price: 2499,
      badge: 'Limited',
      fit: 'Regular',
      material: 'Satin Shell, Rib Cuffs',
      sizes: { S: 2, M: 2, L: 1, XL: 1 },
      colors: ['Black'],
      url: 'product.html?id=signature-bomber',
      care: 'Spot clean when possible. For a full clean, use a gentle cold cycle and hang dry.',
      keywords: ['signature', 'bomber', 'jacket', '1/1', 'limited']
    },
    {
      id: 'void-hoodie',
      name: 'Void Pullover Hoodie',
      category: 'Hoodies',
      price: 1199,
      fit: 'Oversized',
      material: '350GSM Fleece Cotton',
      sizes: { S: 7, M: 9, L: 5, XL: 3, XXL: 2 },
      colors: ['Black'],
      url: 'product.html?id=void-hoodie',
      care: 'Cold wash inside-out and hang dry. Avoid tumble drying to preserve the oversized drape.',
      keywords: ['void', 'hoodie', 'pullover']
    },
    {
      id: 'foundation-cargo',
      name: 'Foundation Cargo Pants',
      category: 'Bottoms',
      price: 1299,
      fit: 'Relaxed Cargo',
      material: 'Heavy Twill Cotton',
      sizes: { 28: 3, 30: 5, 32: 4, 34: 2 },
      colors: ['Black', 'Olive'],
      url: 'product.html?id=foundation-cargo',
      care: 'Cold wash with similar colors and hang dry to keep the twill structured.',
      keywords: ['foundation', 'cargo', 'pants', 'bottoms']
    },
    {
      id: 'ghost-writer-tee',
      name: 'Ghost Writer Essential Tee',
      category: 'T-Shirts',
      price: 440,
      oldPrice: 550,
      badge: 'Sale',
      fit: 'Regular',
      material: '100% Cotton',
      sizes: { S: 6, M: 8, L: 5, XL: 3, XXL: 2 },
      colors: ['Black', 'White'],
      url: 'product.html?id=ghost-writer-tee',
      care: 'Cold wash inside-out, hang dry, and keep direct heat away from the print.',
      keywords: ['ghost', 'writer', 'tee', 'essential']
    },
    {
      id: 'urban-prophet-cap',
      name: 'Urban Prophet Fitted Cap',
      category: 'Accessories',
      price: 549,
      badge: 'Sold Out',
      fit: 'Fitted',
      material: 'Structured Wool Blend',
      sizes: { 'One Size': 0 },
      colors: ['Black'],
      url: 'product.html?id=urban-prophet-cap',
      care: 'Spot clean only and air dry on a flat surface to protect the crown shape.',
      keywords: ['urban', 'prophet', 'cap', 'hat', 'fitted']
    },
    {
      id: 'fire-season-crewneck',
      name: 'Fire Season Crewneck',
      category: 'Hoodies',
      price: 1099,
      badge: 'New Drop',
      fit: 'Regular',
      material: '350GSM Fleece Cotton',
      sizes: { S: 4, M: 6, L: 4, XL: 2, XXL: 1 },
      colors: ['Black', 'Fire Red'],
      url: 'product.html?id=fire-season-crewneck',
      care: 'Cold wash inside-out with similar colors and hang dry to hold the fleece shape.',
      keywords: ['fire', 'season', 'crewneck', 'sweater']
    },
    {
      id: 'heritage-denim',
      name: 'Heritage Denim Jacket',
      category: 'Jackets',
      price: 2199,
      badge: 'Premium',
      fit: 'Classic',
      material: '12oz Selvedge Denim',
      sizes: { S: 3, M: 4, L: 2, XL: 1 },
      colors: ['Indigo', 'Black'],
      url: 'product.html?id=heritage-denim',
      care: 'Wash cold only when needed, inside-out, and hang dry. Denim improves with wear.',
      keywords: ['heritage', 'denim', 'jacket']
    },
    {
      id: 'concrete-board-shorts',
      name: 'Concrete Board Shorts',
      category: 'Bottoms',
      price: 599,
      fit: 'Relaxed',
      material: 'Quick-Dry Nylon',
      sizes: { 28: 5, 30: 6, 32: 4, 34: 3 },
      colors: ['Grey', 'Black'],
      url: 'product.html?id=concrete-board-shorts',
      care: 'Rinse after salt or pool water, cold wash, and air dry.',
      keywords: ['concrete', 'board', 'shorts']
    },
    {
      id: 'signal-jogger-set',
      name: 'Signal Jogger Set',
      category: 'Matching Sets',
      price: 1799,
      badge: 'New Drop',
      fit: 'Relaxed',
      material: 'Cotton-Poly French Terry',
      sizes: { S: 4, M: 6, L: 3, XL: 2 },
      colors: ['Black', 'Grey'],
      url: 'product.html?id=signal-jogger-set',
      care: 'Cold wash inside-out and hang dry. Wash the top and joggers together to keep color matched.',
      keywords: ['signal', 'jogger', 'set', 'matching']
    }
  ];

  const DROP = {
    name: 'Winter 2026 Collection',
    status: 'live',
    next: 'The Winter 2026 drop is live now. The next micro-restock is queued for Friday at 10:00 SAST.',
    includes: 'New tees, heavyweight fleece, matching sets, jackets, cargos, shorts, and accessories.'
  };

  let state = {
    open: false,
    awaiting: null,
    lastProductId: null,
    openedTracked: false,
    sessionId: getSessionId()
  };

  function getSessionId() {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next = 'drop-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    localStorage.setItem(SESSION_KEY, next);
    return next;
  }

  function money(value) {
    return 'R ' + value.toLocaleString('en-ZA');
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function productStock(product) {
    const entries = Object.entries(product.sizes);
    const total = entries.reduce((sum, [, qty]) => sum + qty, 0);
    const sizeLine = entries.map(([size, qty]) => `${size}: ${qty > 0 ? qty : 'sold out'}`).join(', ');
    return { total, sizeLine };
  }

  function findProduct(text) {
    const clean = text.toLowerCase();
    const byUrl = new URLSearchParams(window.location.search).get('id');
    const fromPage = PRODUCTS.find(product => product.id === byUrl);
    const exact = PRODUCTS.find(product => clean.includes(product.id) || clean.includes(product.name.toLowerCase()));
    if (exact) return exact;
    const keyword = PRODUCTS.find(product => product.keywords.some(word => clean.includes(word)));
    if (keyword) return keyword;
    if (clean.includes('jacket')) return PRODUCTS.find(product => product.category === 'Jackets');
    if (clean.includes('hoodie')) return PRODUCTS.find(product => product.category === 'Hoodies');
    if (clean.includes('tee') || clean.includes('shirt')) return PRODUCTS.find(product => product.category === 'T-Shirts');
    if (clean.includes('set') || clean.includes('tracksuit')) return PRODUCTS.find(product => product.category === 'Matching Sets');
    return fromPage || null;
  }

  function findSize(text, product) {
    const sizes = product ? Object.keys(product.sizes) : ['XXL', 'XL', 'L', 'M', 'S', '34', '32', '30', '28', 'One Size'];
    const upper = text.toUpperCase();
    return sizes.find(size => upper.includes(String(size).toUpperCase())) || null;
  }

  function buildWidget() {
    if (document.getElementById('dropAssistantRoot')) return;

    const root = document.createElement('section');
    root.id = 'dropAssistantRoot';
    root.className = 'drop-assistant';
    root.setAttribute('aria-label', 'Drop Assistant');
    root.innerHTML = `
      <button class="drop-assistant-launcher" id="dropAssistantLauncher" type="button" aria-expanded="false" aria-controls="dropAssistantPanel" aria-label="Open Drop Assistant">
        <span class="drop-assistant-launcher-mark" aria-hidden="true">1</span>
        <span class="drop-assistant-launcher-copy">
          <strong>Drop Assistant</strong>
          <small>Live stock + sizing</small>
        </span>
      </button>
      <div class="drop-assistant-panel" id="dropAssistantPanel" role="dialog" aria-modal="false" aria-labelledby="dropAssistantTitle" aria-hidden="true">
        <div class="drop-assistant-head">
          <div>
            <p class="drop-assistant-kicker">1 OF 1</p>
            <h2 id="dropAssistantTitle">Drop Assistant</h2>
          </div>
          <button class="drop-assistant-close" id="dropAssistantClose" type="button" aria-label="Close Drop Assistant">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="drop-assistant-status" aria-live="polite">
          <span></span>${MAKE_WEBHOOK_URL ? 'Connected to Make.com' : 'Demo mode - add Make webhook for live automation'}
        </div>
        <div class="drop-assistant-messages" id="dropAssistantMessages" aria-live="polite"></div>
        <div class="drop-assistant-chips" aria-label="Quick questions">
          <button type="button" data-prompt="When is the next drop?">Next drop</button>
          <button type="button" data-prompt="Is size L still available?">Stock check</button>
          <button type="button" data-prompt="I like oversized fits. What should I buy?">Fit help</button>
          <button type="button" data-prompt="Send me a restock notification">Restock alert</button>
        </div>
        <form class="drop-assistant-form" id="dropAssistantForm">
          <label class="sr-only" for="dropAssistantInput">Message Drop Assistant</label>
          <input id="dropAssistantInput" type="text" autocomplete="off" placeholder="Ask about drops, stock, sizing, orders..." />
          <button type="submit" aria-label="Send message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(root);
    wireWidget();
    addBotMessage('Drop Assistant online. Ask me about the current drop, size availability, fit, restocks, shipping, returns, or care.');
  }

  function wireWidget() {
    document.getElementById('dropAssistantLauncher').addEventListener('click', toggleOpen);
    document.getElementById('dropAssistantClose').addEventListener('click', closePanel);
    document.getElementById('dropAssistantForm').addEventListener('submit', function (event) {
      event.preventDefault();
      const input = document.getElementById('dropAssistantInput');
      const value = input.value.trim();
      if (!value) return;
      input.value = '';
      handleUserMessage(value);
    });

    document.querySelectorAll('.drop-assistant-chips button').forEach(button => {
      button.addEventListener('click', () => handleUserMessage(button.dataset.prompt));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && state.open) closePanel();
    });
  }

  function toggleOpen() {
    state.open ? closePanel() : openPanel();
  }

  function openPanel() {
    state.open = true;
    const panel = document.getElementById('dropAssistantPanel');
    const launcher = document.getElementById('dropAssistantLauncher');
    panel.setAttribute('aria-hidden', 'false');
    launcher.setAttribute('aria-expanded', 'true');
    document.getElementById('dropAssistantInput').focus();
    if (!state.openedTracked) {
      state.openedTracked = true;
      postMakeEvent('assistant_opened', { source: location.pathname });
    }
  }

  function closePanel() {
    state.open = false;
    document.getElementById('dropAssistantPanel').setAttribute('aria-hidden', 'true');
    document.getElementById('dropAssistantLauncher').setAttribute('aria-expanded', 'false');
    document.getElementById('dropAssistantLauncher').focus();
  }

  function addMessage(role, html) {
    const messages = document.getElementById('dropAssistantMessages');
    const node = document.createElement('div');
    node.className = `drop-assistant-message ${role}`;
    node.innerHTML = html;
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
  }

  function addBotMessage(text, actions) {
    let html = `<p>${esc(text)}</p>`;
    if (actions && actions.length) {
      html += `<div class="drop-assistant-actions">${actions.map(action => `<a href="${esc(action.href)}">${esc(action.label)}</a>`).join('')}</div>`;
    }
    addMessage('bot', html);
  }

  function addUserMessage(text) {
    addMessage('user', `<p>${esc(text)}</p>`);
  }

  function addTyping() {
    const messages = document.getElementById('dropAssistantMessages');
    const node = document.createElement('div');
    node.className = 'drop-assistant-message bot is-typing';
    node.id = 'dropAssistantTyping';
    node.innerHTML = '<p>Checking the drop...</p>';
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
  }

  function removeTyping() {
    document.getElementById('dropAssistantTyping')?.remove();
  }

  async function handleUserMessage(text) {
    openPanel();
    addUserMessage(text);
    addTyping();

    const makeReply = await postMakeEvent('chat_message', {
      message: text,
      page: location.pathname,
      productId: new URLSearchParams(location.search).get('id')
    });

    removeTyping();
    if (makeReply && makeReply.reply) {
      addBotMessage(makeReply.reply, makeReply.actions);
      return;
    }

    routeMessage(text);
  }

  function routeMessage(text) {
    const clean = text.toLowerCase();
    const product = findProduct(clean);
    if (product) state.lastProductId = product.id;

    if (state.awaiting === 'restock_contact') {
      captureRestock(text);
      return;
    }

    if (clean.includes('restock') || clean.includes('notify me') || clean.includes('notification')) {
      state.awaiting = 'restock_contact';
      const restockProduct = product || PRODUCTS.find(item => item.id === state.lastProductId) || PRODUCTS.find(item => item.badge === 'Sold Out');
      state.lastProductId = restockProduct.id;
      addBotMessage(`I can do that. Send your email or WhatsApp number and I will tag you for ${restockProduct.name} restock alerts.`);
      return;
    }

    if (clean.includes('drop') || clean.includes('release') || clean.includes('launch')) {
      addBotMessage(`${DROP.next} Current drop includes: ${DROP.includes}`, [{ label: 'Shop the drop', href: 'shop.html' }]);
      return;
    }

    if (clean.includes('included') || clean.includes('what comes') || clean.includes('set')) {
      const set = product && product.category === 'Matching Sets' ? product : PRODUCTS.find(item => item.id === 'street-art-tracksuit');
      addBotMessage(`${set.name} is a coordinated matching set in ${set.colors.join('/')} with a ${set.fit.toLowerCase()} fit. Stock by size: ${productStock(set).sizeLine}.`, [{ label: 'View set', href: set.url }]);
      return;
    }

    if (clean.includes('stock') || clean.includes('available') || clean.includes('size')) {
      handleStockQuestion(text, product);
      return;
    }

    if (clean.includes('oversized') || clean.includes('fit') || clean.includes('recommend') || clean.includes('buy')) {
      handleFitQuestion(text, product);
      return;
    }

    if (clean.includes('shipping') || clean.includes('track') || clean.includes('order')) {
      addBotMessage('Orders ship nationwide in South Africa. Standard delivery is 3-5 business days, express is 1-2 business days for Joburg and Cape Town. For live tracking, send your order number or open tracking.', [{ label: 'Track order', href: 'track-order.html' }]);
      return;
    }

    if (clean.includes('return') || clean.includes('refund') || clean.includes('exchange')) {
      addBotMessage('Returns are accepted within 30 days on unworn items with tags intact. Exchanges depend on size availability, so move fast if the piece is limited.', [{ label: 'Returns', href: 'returns.html' }]);
      return;
    }

    if (clean.includes('care') || clean.includes('wash') || clean.includes('clean')) {
      const careProduct = product || PRODUCTS.find(item => item.id === state.lastProductId);
      addBotMessage(careProduct ? `${careProduct.name}: ${careProduct.care}` : 'Cold wash inside-out, hang dry, avoid bleach, and keep heat away from prints or structured pieces.');
      return;
    }

    addBotMessage('I can help with drop timing, stock by size, fit advice, add-to-cart links, restock alerts, shipping, returns, and care. Try asking: "Is the Patron Hoodie available in L?"');
  }

  function handleStockQuestion(text, product) {
    const target = product || PRODUCTS.find(item => item.id === state.lastProductId) || PRODUCTS[0];
    const size = findSize(text, target);
    const stock = productStock(target);
    if (size) {
      const qty = target.sizes[size] ?? 0;
      if (qty > 0) {
        addBotMessage(`Yes. ${target.name} in size ${size} is still available, with ${qty} left on site stock.`, [{ label: 'View product', href: target.url }]);
      } else {
        state.awaiting = 'restock_contact';
        state.lastProductId = target.id;
        addBotMessage(`${target.name} in size ${size} is sold out right now. Send your email or WhatsApp number and I will tag you for the restock alert.`);
      }
      return;
    }
    addBotMessage(`${target.name} has ${stock.total} pieces left. Size run: ${stock.sizeLine}.`, [{ label: 'View product', href: target.url }]);
  }

  function handleFitQuestion(text, product) {
    const clean = text.toLowerCase();
    if (clean.includes('jacket')) {
      const bomber = PRODUCTS.find(item => item.id === 'signature-bomber');
      const denim = PRODUCTS.find(item => item.id === 'heritage-denim');
      addBotMessage('For jackets: take your normal size in the Signature Bomber for a clean regular fit, or size up for a roomier streetwear layer. Heritage Denim is classic, so size up if you want hoodie room underneath.', [
        { label: 'Signature Bomber', href: bomber.url },
        { label: 'Heritage Denim', href: denim.url }
      ]);
      return;
    }

    if (clean.includes('oversized')) {
      const voidHoodie = PRODUCTS.find(item => item.id === 'void-hoodie');
      const originals = PRODUCTS.find(item => item.id === 'originals-tee');
      addBotMessage('For oversized fits, start with your normal size in the Void Hoodie or Originals Tee. If you want extra drop-shoulder volume, go one size up.', [
        { label: 'Void Hoodie', href: voidHoodie.url },
        { label: 'Originals Tee', href: originals.url }
      ]);
      return;
    }

    const target = product || PRODUCTS.find(item => item.id === state.lastProductId) || PRODUCTS.find(item => item.id === 'patron-hoodie');
    addBotMessage(`${target.name} is a ${target.fit.toLowerCase()} fit. If you are between sizes, go up for a streetwear drape or down only if you prefer a closer shape.`, [{ label: 'View product', href: target.url }]);
  }

  function captureRestock(text) {
    const email = text.match(/[^\s@]+@[^\s@]+\.[^\s@]+/);
    const phone = text.match(/(?:\+?\d[\d\s().-]{7,}\d)/);
    const product = PRODUCTS.find(item => item.id === state.lastProductId) || PRODUCTS.find(item => item.badge === 'Sold Out');

    if (!email && !phone) {
      addBotMessage('Send a valid email or WhatsApp number and I will lock in the alert.');
      return;
    }

    localStorage.setItem(CONSENT_KEY, 'restock-alert');
    state.awaiting = null;
    postMakeEvent('restock_alert', {
      productId: product.id,
      productName: product.name,
      email: email ? email[0] : '',
      whatsapp: phone ? phone[0] : ''
    });
    addBotMessage(`You are on the alert list for ${product.name}. We will hit you up when it comes back.`, [{ label: 'Keep shopping', href: 'shop.html' }]);
  }

  async function postMakeEvent(eventName, payload) {
    if (!MAKE_WEBHOOK_URL) return null;

    try {
      const response = await fetch(MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: eventName,
          sessionId: state.sessionId,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          url: location.href,
          payload
        })
      });
      if (!response.ok) return null;
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return null;
      return response.json();
    } catch (error) {
      return null;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildWidget);
  } else {
    buildWidget();
  }
})();
