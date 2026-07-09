// 1 OF 1 Personalized Product Discovery
// Tracks anonymous style signals locally and sends lightweight events to Make.com.

(function () {
  const DEFAULT_MAKE_WEBHOOK_URL = 'https://hook.eu2.make.com/huf23llp78ladeqsdo1bhdj6jrcsm59d';
  const MAKE_WEBHOOK_URL = window.ONE_OF_ONE_MAKE_WEBHOOK_URL || DEFAULT_MAKE_WEBHOOK_URL;
  const SESSION_KEY = '1of1_style_session';
  const PROFILE_KEY = '1of1_style_profile';
  const MAX_HISTORY = 12;

  const PRODUCTS = [
    {
      id: 'originals-tee',
      name: 'The Originals Graphic Tee',
      category: 'T-Shirts',
      price: 849,
      img: 'originals-tee.jpg',
      url: 'product.html?id=originals-tee',
      fit: 'Oversized',
      tags: ['graphic', 'oversized', 'new-drop', 'cotton'],
      mood: 'bold graphics',
      copy: 'If you like heavyweight cotton and loud identity pieces, this tee is the one that starts the fit.'
    },
    {
      id: 'patron-hoodie',
      name: 'Patron Heavyweight Hoodie',
      category: 'Hoodies',
      price: 1399,
      img: 'patron-hoodie.jpg',
      url: 'product.html?id=patron-hoodie',
      fit: 'Relaxed',
      tags: ['fleece', 'premium', 'winter', 'muted'],
      mood: 'premium fleece',
      copy: 'Built for colder days, heavier layers, and people who want the outfit to feel expensive without shouting.'
    },
    {
      id: 'street-art-tracksuit',
      name: 'Street Art Tracksuit',
      category: 'Matching Sets',
      price: 1999,
      img: 'street-art-tracksuit.jpg',
      url: 'product.html?id=street-art-tracksuit',
      fit: 'Regular',
      tags: ['matching-set', 'graphic', 'new-drop', 'statement'],
      mood: 'coordinated statement',
      copy: 'For the buyer who wants the whole silhouette handled in one move.'
    },
    {
      id: 'signature-bomber',
      name: '1/1 Signature Bomber',
      category: 'Jackets',
      price: 2499,
      img: 'signature-bomber.jpg',
      url: 'product.html?id=signature-bomber',
      fit: 'Regular',
      tags: ['jacket', 'limited', 'premium', 'statement'],
      mood: 'limited outerwear',
      copy: 'If your style leans rare, sharp, and room-commanding, this is the top layer.'
    },
    {
      id: 'void-hoodie',
      name: 'Void Pullover Hoodie',
      category: 'Hoodies',
      price: 1199,
      img: 'void-hoodie.jpg',
      url: 'product.html?id=void-hoodie',
      fit: 'Oversized',
      tags: ['oversized', 'fleece', 'muted', 'minimal'],
      mood: 'quiet oversized',
      copy: 'A clean oversized layer for muted fits, easy stacking, and low-noise confidence.'
    },
    {
      id: 'foundation-cargo',
      name: 'Foundation Cargo Pants',
      category: 'Bottoms',
      price: 1299,
      img: 'foundation-cargo.jpg',
      url: 'product.html?id=foundation-cargo',
      fit: 'Relaxed Cargo',
      tags: ['cargo', 'utility', 'relaxed', 'muted'],
      mood: 'utility bottoms',
      copy: 'For utility pockets, grounded proportions, and outfits that need a stronger base.'
    },
    {
      id: 'ghost-writer-tee',
      name: 'Ghost Writer Essential Tee',
      category: 'T-Shirts',
      price: 440,
      img: 'ghost-writer-tee.jpg',
      url: 'product.html?id=ghost-writer-tee',
      fit: 'Regular',
      tags: ['tee', 'essential', 'sale', 'minimal'],
      mood: 'daily essentials',
      copy: 'A cleaner tee for buyers who like their basics sharp, useful, and easy to repeat.'
    },
    {
      id: 'urban-prophet-cap',
      name: 'Urban Prophet Fitted Cap',
      category: 'Accessories',
      price: 549,
      img: 'urban-prophet-cap.jpg',
      url: 'product.html?id=urban-prophet-cap',
      fit: 'Fitted',
      tags: ['accessory', 'sold-out', 'statement', 'fitted'],
      mood: 'finishing pieces',
      copy: 'A fitted cap for finishing the silhouette without adding noise.'
    },
    {
      id: 'fire-season-crewneck',
      name: 'Fire Season Crewneck',
      category: 'Hoodies',
      price: 1099,
      img: 'fire-season-crewneck.jpg',
      url: 'product.html?id=fire-season-crewneck',
      fit: 'Regular',
      tags: ['fleece', 'new-drop', 'bold-color', 'winter'],
      mood: 'warmth with color',
      copy: 'For buyers who want winter fleece with a little heat in the palette.'
    },
    {
      id: 'heritage-denim',
      name: 'Heritage Denim Jacket',
      category: 'Jackets',
      price: 2199,
      img: 'heritage-denim.jpg',
      url: 'product.html?id=heritage-denim',
      fit: 'Classic',
      tags: ['jacket', 'denim', 'premium', 'heritage'],
      mood: 'heritage outerwear',
      copy: 'A classic jacket choice for buyers who like pieces that get better with wear.'
    },
    {
      id: 'concrete-board-shorts',
      name: 'Concrete Board Shorts',
      category: 'Bottoms',
      price: 599,
      img: 'concrete-board-shorts.jpg',
      url: 'product.html?id=concrete-board-shorts',
      fit: 'Relaxed',
      tags: ['shorts', 'relaxed', 'summer', 'utility'],
      mood: 'relaxed off-duty',
      copy: 'A lighter move for warmer days, easy styling, and street-to-coast energy.'
    },
    {
      id: 'signal-jogger-set',
      name: 'Signal Jogger Set',
      category: 'Matching Sets',
      price: 1799,
      img: 'signal-jogger-set.jpg',
      url: 'product.html?id=signal-jogger-set',
      fit: 'Relaxed',
      tags: ['matching-set', 'relaxed', 'new-drop', 'muted'],
      mood: 'relaxed sets',
      copy: 'For coordinated dressing that still feels loose, wearable, and repeatable.'
    }
  ];

  const COLLECTIONS = [
    {
      key: 'oversized',
      title: 'For Oversized Lovers',
      tags: ['oversized', 'fleece', 'relaxed'],
      fallback: ['void-hoodie', 'originals-tee', 'signal-jogger-set'],
      copy: 'Boxy shapes, relaxed drape, and pieces that give the outfit air.'
    },
    {
      key: 'graphic',
      title: 'For Bold Graphics',
      tags: ['graphic', 'statement', 'bold-color'],
      fallback: ['originals-tee', 'street-art-tracksuit', 'fire-season-crewneck'],
      copy: 'Print, contrast, and pieces that do the talking before you do.'
    },
    {
      key: 'premium',
      title: 'For Premium Layers',
      tags: ['premium', 'jacket', 'winter'],
      fallback: ['signature-bomber', 'heritage-denim', 'patron-hoodie'],
      copy: 'Heavier fabric, sharper finishes, and top layers with presence.'
    },
    {
      key: 'utility',
      title: 'For Utility Fits',
      tags: ['utility', 'cargo', 'muted'],
      fallback: ['foundation-cargo', 'concrete-board-shorts', 'void-hoodie'],
      copy: 'Grounded tones, stronger bases, and clothes built for movement.'
    }
  ];

  const sessionId = getSessionId();

  function getSessionId() {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next = 'style-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    localStorage.setItem(SESSION_KEY, next);
    return next;
  }

  function loadProfile() {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY)) || { views: [], tags: {}, categories: {}, lastProductId: null };
    } catch (_) {
      return { views: [], tags: {}, categories: {}, lastProductId: null };
    }
  }

  function saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }

  function productById(id) {
    return PRODUCTS.find(product => product.id === id);
  }

  function formatPrice(value) {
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

  function currentProductId() {
    if (!location.pathname.endsWith('product.html')) return null;
    return new URLSearchParams(location.search).get('id');
  }

  function trackProductView(product) {
    const profile = loadProfile();
    profile.views = [product.id, ...profile.views.filter(id => id !== product.id)].slice(0, MAX_HISTORY);
    profile.lastProductId = product.id;
    profile.categories[product.category] = (profile.categories[product.category] || 0) + 1;
    product.tags.forEach(tag => {
      profile.tags[tag] = (profile.tags[tag] || 0) + 1;
    });
    saveProfile(profile);
    sendMakeEvent('style_product_viewed', { productId: product.id, productName: product.name, category: product.category, tags: product.tags });
  }

  function trackClick(product, source) {
    sendMakeEvent('style_recommendation_clicked', {
      productId: product.id,
      productName: product.name,
      source
    });
  }

  function sendMakeEvent(event, payload) {
    if (!MAKE_WEBHOOK_URL) return;

    const body = JSON.stringify({
      event,
      payload,
      sessionId,
      url: location.href,
      timestamp: new Date().toISOString()
    });

    if (navigator.sendBeacon) {
      navigator.sendBeacon(MAKE_WEBHOOK_URL, new Blob([body], { type: 'application/json' }));
      return;
    }

    fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    }).catch(() => {});
  }

  function scoreProduct(product, profile, excludeId) {
    if (product.id === excludeId) return -1;
    let score = 0;
    if (profile.views.includes(product.id)) score += 1;
    score += profile.categories[product.category] || 0;
    product.tags.forEach(tag => {
      score += (profile.tags[tag] || 0) * 2;
    });
    if (product.tags.includes('new-drop')) score += 1;
    if (product.tags.includes('sold-out')) score -= 3;
    return score;
  }

  function recommendations(limit, excludeId) {
    const profile = loadProfile();
    const scored = PRODUCTS
      .map(product => ({ product, score: scoreProduct(product, profile, excludeId) }))
      .sort((a, b) => b.score - a.score || a.product.price - b.product.price);

    const picked = scored.filter(item => item.score > 0).map(item => item.product);
    const fallback = ['originals-tee', 'patron-hoodie', 'signature-bomber', 'signal-jogger-set']
      .map(productById)
      .filter(Boolean);

    return [...picked, ...fallback]
      .filter((product, index, list) => product.id !== excludeId && list.findIndex(item => item.id === product.id) === index)
      .slice(0, limit);
  }

  function topCollection() {
    const profile = loadProfile();
    const scored = COLLECTIONS
      .map(collection => ({
        collection,
        score: collection.tags.reduce((sum, tag) => sum + (profile.tags[tag] || 0), 0)
      }))
      .sort((a, b) => b.score - a.score);

    return scored[0].score > 0 ? scored[0].collection : COLLECTIONS[0];
  }

  function collectionProducts(collection) {
    const profile = loadProfile();
    const matches = PRODUCTS
      .filter(product => product.tags.some(tag => collection.tags.includes(tag)))
      .sort((a, b) => scoreProduct(b, profile) - scoreProduct(a, profile));

    const fallback = collection.fallback.map(productById).filter(Boolean);
    return [...matches, ...fallback]
      .filter((product, index, list) => list.findIndex(item => item.id === product.id) === index)
      .slice(0, 3);
  }

  function card(product, source) {
    return `
      <a class="style-card" href="${product.url}" data-style-product="${product.id}" data-style-source="${source}">
        <span class="style-card-img"><img src="${product.img}" alt="${esc(product.name)}"></span>
        <span class="style-card-body">
          <span class="style-card-kicker">${esc(product.category)} / ${esc(product.fit)}</span>
          <strong>${esc(product.name)}</strong>
          <span>${formatPrice(product.price)}</span>
        </span>
      </a>
    `;
  }

  function renderDiscoveryPanel(target, options) {
    const products = options.products;
    if (!target || !products.length) return;

    target.innerHTML = `
      <section class="style-discovery" aria-labelledby="${options.headingId}">
        <div class="style-discovery-copy">
          <div class="sec-eyebrow">${esc(options.eyebrow)}</div>
          <h2 id="${options.headingId}">${esc(options.title)}</h2>
          <p>${esc(options.copy)}</p>
        </div>
        <div class="style-card-grid">
          ${products.map(product => card(product, options.source)).join('')}
        </div>
      </section>
    `;
  }

  function renderHomeOrShop() {
    const homeTarget = document.getElementById('styleDiscoveryHome');
    const shopTarget = document.getElementById('styleDiscoveryShop');
    const collection = topCollection();
    const products = collectionProducts(collection);
    const profile = loadProfile();
    const last = productById(profile.lastProductId);
    const title = last ? `Popular With Buyers Who Viewed ${last.name}` : collection.title;
    const copy = last
      ? `You were checking ${last.mood}. These pieces keep that same energy moving.`
      : collection.copy;

    renderDiscoveryPanel(homeTarget, {
      headingId: 'style-discovery-home-heading',
      eyebrow: 'Curated For You',
      title,
      copy,
      products,
      source: 'home_collection'
    });

    renderDiscoveryPanel(shopTarget, {
      headingId: 'style-discovery-shop-heading',
      eyebrow: 'Personal Edit',
      title: collection.title,
      copy,
      products,
      source: 'shop_collection'
    });
  }

  function renderProductMatch(product) {
    const target = document.getElementById('productStyleMatch');
    if (!target || !product) return;

    const picks = recommendations(3, product.id);
    const copy = `${product.copy} Based on your browsing, these nearby pieces are worth a look next.`;

    renderDiscoveryPanel(target, {
      headingId: 'style-match-heading',
      eyebrow: 'Matches Your Style',
      title: product.mood,
      copy,
      products: picks,
      source: 'product_match'
    });
  }

  function bindRecommendationClicks() {
    document.addEventListener('click', event => {
      const link = event.target.closest('[data-style-product]');
      if (!link) return;
      const product = productById(link.dataset.styleProduct);
      if (product) trackClick(product, link.dataset.styleSource || 'unknown');
    });
  }

  function init() {
    const id = currentProductId();
    const product = id ? productById(id) : null;

    if (product) {
      trackProductView(product);
      renderProductMatch(product);
    } else {
      renderHomeOrShop();
      sendMakeEvent('style_page_viewed', { page: location.pathname.split('/').pop() || 'index.html' });
    }

    bindRecommendationClicks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
