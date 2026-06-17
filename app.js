/* ═══════════════════════════════════════════════════════════
   DECO MURALE — App Logic
   Full SPA: Products, Cart, Search, Routing, Animations
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ── DATA ─────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1305,
    name: 'Miroir Déformé',
    slug: 'miroir-deforme-xl',
    category: 'miroirs-decoratifs',
    tags: ['led', 'popular'],
    price: 16500,
    oldPrice: null,
    sku: '',
    description: `<p>Un chef-d'œuvre architectural pour vos espaces de vie. Le Miroir Déformé XL réinvente la forme, offrant une expérience visuelle unique grâce à ses contours organiques et son verre de qualité importation.</p>
    <ul><li>Dimensions : 180 × 80 cm</li><li>Qualité : importation premium</li><li>Matière : verre réel haute définition</li><li>Options : avec LED jaune ou blanc</li></ul>`,
    specs: [
      { label: 'Dimensions', value: '180 × 80 cm' },
      { label: 'Matière', value: 'Verre importation' },
      { label: 'Éclairage', value: 'LED jaune / blanc' },
      { label: 'Installation', value: 'Fixation murale incluse' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2026/05/1000033869.png',
      'https://decomurale.store/wp-content/uploads/2026/05/1000032997.jpg',
      'https://decomurale.store/wp-content/uploads/2026/05/1000032993.jpg',
    ],
    sizes: ['120×60 cm', '150×70 cm', '180×80 cm'],
    colors: [
      { name: 'Noir', hex: '#1C1C1C' },
      { name: 'Doré', hex: '#C5A572' },
      { name: 'Argenté', hex: '#B0B0B0' },
    ],
    isNew: true,
    inStock: true,
  },
  {
    id: 1300,
    name: 'Miroir Design Premium',
    slug: 'miroir-design-premium',
    category: 'miroirs-decoratifs',
    tags: ['popular'],
    price: 18500,
    oldPrice: 19900,
    sku: '',
    description: `<p>Le Miroir Design Premium incarne l'élégance contemporaine. Sa silhouette épurée et ses finitions irréprochables en font la pièce maîtresse de tout intérieur raffiné.</p>
    <ul><li>Dimensions : sur-mesure disponibles</li><li>Finition : haute brillance</li><li>Compatible salon, chambre, entrée</li></ul>`,
    specs: [
      { label: 'Type', value: 'Miroir décoratif' },
      { label: 'Finition', value: 'Haute brillance' },
      { label: 'Usage', value: 'Intérieur' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2026/05/1000033863.png',
      'https://decomurale.store/wp-content/uploads/2026/05/1000032968-scaled.jpg',
      'https://decomurale.store/wp-content/uploads/2026/05/1000032967-scaled.jpg',
    ],
    sizes: ['Standard', 'Grand format'],
    colors: [
      { name: 'Noir', hex: '#1C1C1C' },
      { name: 'Blanc', hex: '#F5F5F5' },
    ],
    isNew: false,
    inStock: true,
  },
  {
    id: 1261,
    name: 'Miroir Organique D4',
    slug: 'miroir-organique-d4',
    category: 'miroirs-decoratifs',
    tags: ['organiques'],
    price: 5300,
    oldPrice: 6800,
    sku: 'D4',
    description: `<p><strong>Miroir organique 120×60 cm – Cadre noir</strong></p>
    <p>Un miroir mural au design moderne et fluide, encadré d'un cadre noir élégant. Idéal pour les entrées, salons ou chambres, il apporte une touche artistique et contemporaine à votre intérieur tout en agrandissant visuellement l'espace.</p>`,
    specs: [
      { label: 'Dimensions', value: '120 × 60 cm' },
      { label: 'Cadre', value: 'Noir élégant' },
      { label: 'Style', value: 'Organique contemporain' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/10/1000051344.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051345.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051346.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051347.jpg',
    ],
    sizes: ['120×60 cm'],
    colors: [{ name: 'Cadre Noir', hex: '#1C1C1C' }],
    isNew: false,
    inStock: true,
  },
  {
    id: 1251,
    name: 'Miroir Déformé D15 LED',
    slug: 'miroir-deforme-d15',
    category: 'miroirs-decoratifs',
    tags: ['led', 'popular'],
    price: 8500,
    oldPrice: 12500,
    sku: 'D15',
    description: `<p>Miroir D15 — Moderne et lumineux (150×70 cm). Transformez votre entrée en une œuvre d'art avec ce miroir déformé exclusif. Son design organique audacieux et son éclairage LED créent une atmosphère chaleureuse et raffinée.</p>`,
    specs: [
      { label: 'Dimensions', value: '150 × 70 cm' },
      { label: 'Éclairage', value: 'LED jaune warm' },
      { label: 'Style', value: 'Déformé / Organique' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/10/1000051847.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051836.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051848.jpg',
      'https://decomurale.store/wp-content/uploads/2025/10/1000051846.jpg',
    ],
    sizes: ['150×70 cm', '180×80 cm'],
    colors: [
      { name: 'LED Jaune', hex: '#F5C842' },
      { name: 'LED Blanc', hex: '#E8F4FF' },
    ],
    isNew: false,
    inStock: true,
  },
  {
    id: 697,
    name: 'Miroir Rose 🩷',
    slug: 'miroir-rose',
    category: 'miroirs-decoratifs',
    tags: ['popular'],
    price: 22500,
    oldPrice: 24800,
    sku: '',
    description: `<p>Une déclaration de style audacieuse. Le Miroir Rose sublime vos espaces avec son coloris unique et sa forme travaillée. Une pièce signature qui devient immédiatement le point focal de toute pièce.</p>`,
    specs: [
      { label: 'Couleur', value: 'Rose poudré' },
      { label: 'Type', value: 'Miroir décoratif' },
      { label: 'Usage', value: 'Salon, chambre' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/04/1000113593.jpg',
    ],
    sizes: ['Standard', 'Sur-mesure'],
    colors: [{ name: 'Rose', hex: '#F4A7B9' }],
    isNew: true,
    inStock: true,
  },
  {
    id: 95,
    name: 'Miroir Arcade Bois',
    slug: 'miroir-arcade-bois',
    category: 'miroirs-decoratifs',
    tags: ['arcade', 'popular'],
    price: 28400,
    oldPrice: 32000,
    sku: '',
    description: `<p>🪞 <strong>Miroir Arcade en Bois – 180×80cm</strong></p>
    <p>📐 Dimensions : 180 cm (hauteur) × 80 cm (largeur)<br/>🪵 Cadre : Bois naturel massif / finition lisse et chaleureuse<br/>🧩 Forme : Arcade (voûtée) – design doux et harmonieux<br/>✨ Style : Moderne & rustique chic<br/>📍 Utilisation : Parfait pour les entrées, salons, chambres ou couloirs</p>`,
    specs: [
      { label: 'Dimensions', value: '180 × 80 cm' },
      { label: 'Cadre', value: 'Bois naturel massif' },
      { label: 'Forme', value: 'Arcade voûtée' },
      { label: 'Style', value: 'Moderne & rustique chic' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/04/received_1801175837368841-e1745607699537.jpeg',
    ],
    sizes: ['180×80 cm'],
    colors: [{ name: 'Bois Naturel', hex: '#A0785A' }],
    isNew: false,
    inStock: true,
  },
  {
    id: 93,
    name: 'Coiffeuse Suspendue LED',
    slug: 'coiffeuse-suspendue',
    category: 'coiffeuse',
    tags: ['popular'],
    price: 32600,
    oldPrice: 38000,
    sku: '',
    description: `<p>💄 <strong>Coiffeuse Suspendue 100cm avec Miroir LED 80cm</strong></p>
    <ul>
      <li>Tablette : 100 cm (largeur) × 35 cm (profondeur)</li>
      <li>Miroir LED : 80 cm diamètre</li>
    </ul>
    <p>🪵 Matériaux : Bois MDF haute qualité + finition brillante high gloss<br/>💡 Éclairage : Miroir LED intégré – lumière jaune chaude<br/>🧲 Fixation : Système mural solide inclus</p>`,
    specs: [
      { label: 'Tablette', value: '100 × 35 cm' },
      { label: 'Miroir LED', value: '80 cm diamètre' },
      { label: 'Matière', value: 'MDF + High Gloss' },
      { label: 'Éclairage', value: 'LED jaune intégrée' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/04/IMG-20250308-WA0014.jpg',
    ],
    sizes: ['100 cm'],
    colors: [
      { name: 'Blanc', hex: '#F5F5F5' },
      { name: 'Noir', hex: '#1C1C1C' },
      { name: 'Bois', hex: '#A0785A' },
    ],
    isNew: false,
    inStock: true,
  },
  {
    id: 91,
    name: 'Miroir Hélal',
    slug: 'miroir-helal',
    category: 'miroirs-decoratifs',
    tags: ['popular'],
    price: 7800,
    oldPrice: 9900,
    sku: '',
    description: `<p>Inspiration islamique et formes traditionnelles – Design « hélal » (arc oriental). Spécialement conçu pour les salles de bain (résistance à l'eau et à la vapeur). Fixation : Système mural sécurisé inclus.</p>`,
    specs: [
      { label: 'Forme', value: 'Arc hélal oriental' },
      { label: 'Usage', value: 'Salle de bain / Salon' },
      { label: 'Résistance', value: 'Eau et vapeur' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/04/IMG_20240517_000927_029-scaled.jpg',
    ],
    sizes: ['80 cm', 'Sur-mesure'],
    colors: [
      { name: 'Noir', hex: '#1C1C1C' },
      { name: 'Doré', hex: '#C5A572' },
    ],
    isNew: false,
    inStock: true,
  },
  {
    id: 89,
    name: 'Miroir Arcade 160×60',
    slug: 'miroir-arcade-160',
    category: 'miroirs-decoratifs',
    tags: ['arcade'],
    price: 12800,
    oldPrice: 15500,
    sku: '',
    description: `<p>🪞 <strong>Miroir Arcade 160×60cm – Cadre Plastique Noir / Doré / Argenté</strong></p>
    <p>Dimensions : 160 cm (hauteur) × 60 cm (largeur). Forme arcade voûtée – style doux et raffiné. Cadre de qualité supérieure.</p>`,
    specs: [
      { label: 'Dimensions', value: '160 × 60 cm' },
      { label: 'Cadre', value: 'Plastique premium' },
      { label: 'Forme', value: 'Arcade voûtée' },
    ],
    images: [
      'https://decomurale.store/wp-content/uploads/2025/04/received_963492725957260-169x300.jpeg',
    ],
    sizes: ['160×60 cm'],
    colors: [
      { name: 'Noir', hex: '#1C1C1C' },
      { name: 'Doré', hex: '#C5A572' },
      { name: 'Argenté', hex: '#B0B0B0' },
    ],
    isNew: false,
    inStock: true,
  },
];

// ── STATE ─────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('dm_cart') || '[]');
let currentPage = 'home';
let activeFilter = 'all';
let lightboxImages = [];
let lightboxIdx = 0;
let currentProduct = null;
let selectedSize = null;
let selectedColor = null;
let qty = 1;
let wishlist = JSON.parse(localStorage.getItem('dm_wishlist') || '[]');

// ── HELPERS ───────────────────────────────────────────────
function formatPrice(p) {
  return new Intl.NumberFormat('fr-DZ').format(Math.round(p / 100)) + ' DA';
}
function calcDiscount(price, old) {
  return Math.round((1 - price / old) * 100);
}
function saveCart() {
  localStorage.setItem('dm_cart', JSON.stringify(cart));
}
function saveWishlist() {
  localStorage.setItem('dm_wishlist', JSON.stringify(wishlist));
}

// ── TOAST ─────────────────────────────────────────────────
function showToast(msg, duration = 3200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ── PAGE ROUTING ──────────────────────────────────────────
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showShop(filter) {
  showPage('shop');
  if (filter) {
    activeFilter = filter;
    const btn = [...document.querySelectorAll('.filter-btn')]
      .find(b => b.onclick && b.getAttribute('onclick') && b.getAttribute('onclick').includes(filter));
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  renderShopProducts();
}

function filterCategory(cat) {
  activeFilter = cat;
  showPage('shop');
  setTimeout(() => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    renderShopProducts();
  }, 50);
}

function filterProducts(cat, btn) {
  activeFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderShopProducts();
}

function sortProducts(val) {
  renderShopProducts(val);
}

// ── PRODUCT FILTERING / SORTING ───────────────────────────
function getFilteredProducts(filter = activeFilter, sort = 'default') {
  let prods = [...PRODUCTS];

  if (filter !== 'all') {
    prods = prods.filter(p => {
      if (filter === 'sale') return p.oldPrice !== null;
      if (filter === 'popular') return p.tags.includes('popular');
      if (filter === 'led') return p.tags.includes('led');
      if (filter === 'arcade') return p.tags.includes('arcade');
      if (filter === 'organiques') return p.tags.includes('organiques');
      if (filter === 'coiffeuse') return p.category === 'coiffeuse';
      if (filter === 'miroirs-decoratifs') return p.category === 'miroirs-decoratifs';
      return p.category === filter || p.tags.includes(filter);
    });
  }

  if (sort === 'price-asc') prods.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') prods.sort((a, b) => b.price - a.price);
  else if (sort === 'name') prods.sort((a, b) => a.name.localeCompare(b.name));

  return prods;
}

// ── RENDER PRODUCT CARD ───────────────────────────────────
function renderCard(p) {
  const disc = p.oldPrice ? calcDiscount(p.price, p.oldPrice) : 0;
  const inWish = wishlist.includes(p.id);
  const mainImg = p.images[0];
  const hoverImg = p.images[1] || p.images[0];
  const catLabel = {
    'miroirs-decoratifs': 'Miroir',
    'coiffeuse': 'Coiffeuse',
  }[p.category] || 'Décoration';

  const swatches = p.colors.slice(0, 4).map((c, i) =>
    `<span class="swatch ${i === 0 ? 'active' : ''}" style="background:${c.hex}" title="${c.name}"></span>`
  ).join('');

  const badge = p.isNew
    ? `<span class="badge-new">Nouveau</span>`
    : p.oldPrice
      ? `<span class="badge-sale">−${disc}%</span>`
      : '';

  return `
    <article class="product-card" onclick="showProductDetail(${p.id})">
      <div class="product-card-img">
        <img src="${mainImg}" alt="${p.name}" loading="lazy" />
        ${p.images[1] ? `<img class="img-hover" src="${hoverImg}" alt="${p.name}" loading="lazy" />` : ''}
        ${badge}
        <div class="product-card-actions">
          <button class="action-btn wishlist-btn ${inWish ? 'wishlist-active' : ''}"
            onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)"
            aria-label="Favoris">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button class="action-btn"
            onclick="event.stopPropagation(); quickAddToCart(${p.id})"
            aria-label="Ajouter au panier">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-card-info">
        <p class="product-category">${catLabel}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span><span class="price-save">−${disc}%</span>` : ''}
        </div>
        <div class="product-swatches">${swatches}</div>
      </div>
    </article>`;
}

// ── RENDER FEATURED PRODUCTS (HOME) ───────────────────────
function renderFeaturedProducts() {
  const el = document.getElementById('featuredProducts');
  if (!el) return;
  const featured = PRODUCTS.filter(p => p.tags.includes('popular')).slice(0, 4);
  el.innerHTML = featured.map(renderCard).join('');
}

// ── RENDER SHOP PRODUCTS ──────────────────────────────────
function renderShopProducts(sort = document.getElementById('sortSelect')?.value || 'default') {
  const el = document.getElementById('shopProducts');
  const countEl = document.getElementById('productCount');
  if (!el) return;

  el.innerHTML = PRODUCTS.slice(0, 4).map(() =>
    `<div class="skeleton skeleton-card"></div>`
  ).join('');

  setTimeout(() => {
    const prods = getFilteredProducts(activeFilter, sort);
    if (countEl) countEl.textContent = `${prods.length} produit${prods.length !== 1 ? 's' : ''}`;
    el.innerHTML = prods.length
      ? prods.map(renderCard).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:80px 20px;color:#888;">
          <p style="font-size:20px;margin-bottom:12px;">Aucun produit trouvé</p>
          <button class="btn btn--outline" onclick="filterProducts('all',document.querySelector('.filter-btn'))">Voir tout</button>
        </div>`;
  }, 400);
}

// ── PRODUCT DETAIL PAGE ───────────────────────────────────
function showProductDetail(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  selectedSize = p.sizes[0] || null;
  selectedColor = p.colors[0] || null;
  qty = 1;

  const disc = p.oldPrice ? calcDiscount(p.price, p.oldPrice) : 0;
  const inWish = wishlist.includes(p.id);

  const thumbnails = p.images.map((src, i) =>
    `<div class="pd-thumb ${i === 0 ? 'active' : ''}" onclick="switchPdImage(${i}, this)">
      <img src="${src}" alt="${p.name} ${i + 1}" loading="lazy" />
    </div>`
  ).join('');

  const sizeBtns = p.sizes.map((s, i) =>
    `<button class="size-btn ${i === 0 ? 'active' : ''}" onclick="selectSize('${s}', this)">${s}</button>`
  ).join('');

  const colorOptions = p.colors.map((c, i) =>
    `<div class="color-option ${i === 0 ? 'active' : ''}" onclick="selectColor('${c.name}', this)">
      <div class="color-swatch-lg" style="background:${c.hex}"></div>
      <p class="color-option-label">${c.name}</p>
    </div>`
  ).join('');

  const catLabel = {
    'miroirs-decoratifs': 'Miroirs Décoratifs',
    'coiffeuse': 'Coiffeuses',
  }[p.category] || 'Collection';

  const specsHtml = p.specs.map(s =>
    `<tr><td style="padding:8px 0;font-size:13px;color:#888;width:140px;border-bottom:1px solid #f0ede8">${s.label}</td>
     <td style="padding:8px 0;font-size:13px;color:#2e2e2e;border-bottom:1px solid #f0ede8">${s.value}</td></tr>`
  ).join('');

  const detail = document.getElementById('productDetail');
  detail.innerHTML = `
    <div class="container">
      <div class="pd-breadcrumb">
        <a href="#" onclick="showPage('home');return false;">Accueil</a>
        <span>›</span>
        <a href="#" onclick="showShop();return false;">Boutique</a>
        <span>›</span>
        <span>${p.name}</span>
      </div>
      <div class="pd-grid">

        <!-- Gallery -->
        <div class="pd-gallery">
          <div class="pd-main-img" id="pdMainImg" onclick="openProductLightbox(0)">
            <img id="pdMainImgEl" src="${p.images[0]}" alt="${p.name}" />
          </div>
          ${p.images.length > 1 ? `<div class="pd-thumbnails" id="pdThumbs">${thumbnails}</div>` : ''}
        </div>

        <!-- Info -->
        <div class="pd-info">
          <p class="pd-category">${catLabel}</p>
          <h1 class="pd-name">${p.name}</h1>

          <div class="pd-price-wrap">
            <span class="pd-price" id="pdPriceEl">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="pd-price-old">${formatPrice(p.oldPrice)}</span><span class="pd-discount">−${disc}%</span>` : ''}
          </div>

          <!-- Size selector -->
          ${p.sizes.length > 0 ? `
          <div class="pd-variants">
            <p class="variant-label">Dimensions <span id="selectedSizeLabel">${p.sizes[0]}</span></p>
            <div class="size-grid">${sizeBtns}</div>
          </div>` : ''}

          <!-- Color selector -->
          ${p.colors.length > 0 ? `
          <div class="pd-variants">
            <p class="variant-label">Couleur / Finition <span id="selectedColorLabel">${p.colors[0].name}</span></p>
            <div class="color-grid">${colorOptions}</div>
          </div>` : ''}

          <!-- Quantity + CTA -->
          <div class="pd-actions">
            <div class="pd-qty-row">
              <div class="qty-control">
                <button onclick="changeQty(-1)" aria-label="Diminuer">−</button>
                <input type="number" id="pdQtyInput" value="1" min="1" max="99" readonly />
                <button onclick="changeQty(1)" aria-label="Augmenter">+</button>
              </div>
              <span style="font-size:13px;color:#888;">
                ${p.inStock
                  ? '<span style="color:var(--brand-green);">● En stock</span>'
                  : '<span style="color:#E74C3C;">● Rupture de stock</span>'}
              </span>
            </div>
            <div class="pd-cta-row">
              <button class="btn--add-cart" onclick="addToCartFromDetail()" id="addCartBtn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:6px">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Ajouter au panier
              </button>
              <button class="btn--buy-now" onclick="buyNow()">Commander</button>
              <button class="btn--wishlist ${inWish ? 'active' : ''}" id="pdWishBtn"
                onclick="toggleWishlist(${p.id}, this); this.classList.toggle('active')" aria-label="Favoris">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Shipping note -->
          <div class="pd-shipping">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <div class="pd-shipping-text">
              <strong>🚚 Livraison & Paiement</strong>
              Livraison dans toute l'Algérie sous 3 à 7 jours ouvrables. Paiement à la livraison disponible. Emballage sécurisé garanti.
            </div>
          </div>

          <!-- Description tabs -->
          <div class="pd-desc">
            <div class="pd-desc-tabs">
              <button class="pd-tab active" onclick="switchTab('desc', this)">Description</button>
              <button class="pd-tab" onclick="switchTab('specs', this)">Caractéristiques</button>
            </div>
            <div class="pd-tab-content active" id="tab-desc">
              ${p.description}
            </div>
            <div class="pd-tab-content" id="tab-specs">
              <table style="width:100%;border-collapse:collapse">${specsHtml}</table>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  showPage('product');
}

// Gallery controls
function switchPdImage(idx, thumbEl) {
  const img = document.getElementById('pdMainImgEl');
  if (!img || !currentProduct) return;
  img.style.opacity = '0';
  setTimeout(() => {
    img.src = currentProduct.images[idx];
    img.style.opacity = '1';
  }, 200);
  img.style.transition = 'opacity 0.2s';
  document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
  if (thumbEl) thumbEl.classList.add('active');
}

function openProductLightbox(idx) {
  if (!currentProduct) return;
  lightboxImages = currentProduct.images;
  lightboxIdx = idx;
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  lbImg.src = lightboxImages[lightboxIdx];
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openLookbook(idx) {
  const imgs = [
    'https://decomurale.store/wp-content/uploads/2025/10/1000051847.jpg',
    'https://decomurale.store/wp-content/uploads/2025/10/1000051836.jpg',
    'https://decomurale.store/wp-content/uploads/2025/10/1000051344.jpg',
    'https://decomurale.store/wp-content/uploads/2026/05/1000032997.jpg',
    'https://decomurale.store/wp-content/uploads/2025/04/1000113593.jpg',
  ];
  lightboxImages = imgs;
  lightboxIdx = idx;
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = lightboxImages[lightboxIdx];
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  lightboxIdx = (lightboxIdx + dir + lightboxImages.length) % lightboxImages.length;
  document.getElementById('lightboxImg').src = lightboxImages[lightboxIdx];
}

// Variant selectors
function selectSize(size, btn) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const label = document.getElementById('selectedSizeLabel');
  if (label) label.textContent = size;
}

function selectColor(color, el) {
  selectedColor = { name: color };
  document.querySelectorAll('.color-option').forEach(e => e.classList.remove('active'));
  el.classList.add('active');
  const label = document.getElementById('selectedColorLabel');
  if (label) label.textContent = color;
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(99, qty + delta));
  const input = document.getElementById('pdQtyInput');
  if (input) input.value = qty;
}

function switchTab(id, btn) {
  document.querySelectorAll('.pd-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pd-tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  const el = document.getElementById('tab-' + id);
  if (el) el.classList.add('active');
}

// ── CART FUNCTIONS ────────────────────────────────────────
function quickAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  addToCart({
    id: p.id,
    name: p.name,
    price: p.price,
    img: p.images[0],
    size: p.sizes[0] || '',
    color: p.colors[0]?.name || '',
    qty: 1,
  });
}

function addToCartFromDetail() {
  if (!currentProduct) return;
  addToCart({
    id: currentProduct.id,
    name: currentProduct.name,
    price: currentProduct.price,
    img: currentProduct.images[0],
    size: selectedSize || '',
    color: selectedColor?.name || '',
    qty,
  });
  const btn = document.getElementById('addCartBtn');
  if (btn) {
    btn.textContent = '✓ Ajouté !';
    btn.style.background = '#27AE60';
    setTimeout(() => {
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:6px"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>Ajouter au panier`;
      btn.style.background = '';
    }, 2000);
  }
}

function addToCart(item) {
  const existing = cart.find(c =>
    c.id === item.id && c.size === item.size && c.color === item.color
  );
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push({ ...item });
  }
  saveCart();
  updateCartUI();
  showToast(`✓ ${item.name} ajouté au panier`);
  animateCartBadge();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function updateCartQty(idx, delta) {
  cart[idx].qty = Math.max(1, cart[idx].qty + delta);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = total;

  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (!itemsEl) return;

  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = 'flex';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'flex';

  // Render items
  const itemsHtml = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.img}" alt="${item.name}" />
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-variant">${[item.size, item.color].filter(Boolean).join(' · ')}</p>
        <p class="cart-item-price">${formatPrice(item.price * item.qty)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateCartQty(${idx}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
          <button class="cart-item-remove" onclick="removeFromCart(${idx})">Retirer</button>
        </div>
      </div>
    </div>
  `).join('');

  // Replace items (keep empty placeholder)
  const existing = itemsEl.querySelectorAll('.cart-item');
  existing.forEach(e => e.remove());
  itemsEl.insertAdjacentHTML('afterbegin', itemsHtml);

  if (emptyEl) emptyEl.style.display = 'none';

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = formatPrice(cartTotal);
}

function animateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
  }
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function buyNow() {
  if (!currentProduct) return;
  addToCartFromDetail();
  setTimeout(() => {
    closeCart();
    openCart();
    showToast('🛒 Finaliser votre commande dans le panier');
  }, 300);
}

// ── WISHLIST ──────────────────────────────────────────────
function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    showToast('❤️ Ajouté aux favoris');
    if (btn) {
      btn.classList.add('wishlist-active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'currentColor');
    }
  } else {
    wishlist.splice(idx, 1);
    showToast('Retiré des favoris');
    if (btn) {
      btn.classList.remove('wishlist-active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'none');
    }
  }
  saveWishlist();
}

// ── SEARCH ────────────────────────────────────────────────
function setupSearch() {
  const toggle = document.getElementById('searchToggle');
  const bar = document.getElementById('searchBar');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  if (toggle) toggle.addEventListener('click', () => {
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) {
      setTimeout(() => input?.focus(), 100);
    }
  });

  if (input) input.addEventListener('input', debounce(e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q || q.length < 2) { results.innerHTML = ''; return; }
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.includes(q) ||
      p.tags.some(t => t.includes(q))
    ).slice(0, 5);

    results.innerHTML = matches.length
      ? matches.map(p => `
          <div class="search-result-item" onclick="showProductDetail(${p.id}); bar.classList.remove('open'); results.innerHTML='';">
            <img src="${p.images[0]}" alt="${p.name}" />
            <div class="search-result-info">
              <strong>${p.name}</strong>
              <span>${formatPrice(p.price)}</span>
            </div>
          </div>`).join('')
      : `<p style="padding:12px;color:#888;font-size:14px;">Aucun résultat pour "${q}"</p>`;
  }, 250));
}

function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// ── MOBILE MENU ───────────────────────────────────────────
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('open');
  document.getElementById('hamburgerBtn').classList.remove('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.getElementById('hamburgerBtn');
  const open = !menu.classList.contains('open');
  menu.classList.toggle('open', open);
  overlay.classList.toggle('open', open);
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function toggleMobileAcc(btn) {
  const content = btn.nextElementSibling;
  const isOpen = content.classList.contains('open');
  content.classList.toggle('open', !isOpen);
  btn.querySelector('span').textContent = isOpen ? '+' : '−';
}

// ── SCROLL EFFECTS ────────────────────────────────────────
function setupScrollEffects() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Intersection Observer for reveal animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const targets = document.querySelectorAll(
    '.vp-item, .featured-list li, .cat-card, .section-header, .footer-col'
  );
  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.7s ${i * 0.08}s var(--ease-out), transform 0.7s ${i * 0.08}s var(--ease-out)`;
    observer.observe(el);
  });
}

// ── KEYBOARD SHORTCUTS ────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeCart();
    closeMobileMenu();
    document.getElementById('searchBar').classList.remove('open');
  }
  if (e.key === 'ArrowLeft' && document.getElementById('lightbox').classList.contains('open')) lightboxNav(-1);
  if (e.key === 'ArrowRight' && document.getElementById('lightbox').classList.contains('open')) lightboxNav(1);
});

// ── INIT ──────────────────────────────────────────────────
function init() {
  // Cart toggle
  document.getElementById('cartToggle')?.addEventListener('click', openCart);

  // Hamburger
  document.getElementById('hamburgerBtn')?.addEventListener('click', toggleMobileMenu);

  // Search
  setupSearch();

  // Scroll effects
  setupScrollEffects();

  // Initial renders
  renderFeaturedProducts();
  updateCartUI();

  // Product cards in shop on first navigation
  document.querySelectorAll('[onclick*="showShop"]').forEach(el => {
    el.addEventListener('click', () => setTimeout(renderShopProducts, 100));
  });

  // Hero fallback image
  const heroBg = document.getElementById('heroBg');
  if (heroBg) {
    heroBg.onerror = () => {
      heroBg.style.background = 'linear-gradient(135deg, #1C1C1C 0%, #2E2E2E 100%)';
      heroBg.style.display = 'none';
    };
  }

  console.log('%c✦ DECO MURALE — Luxury Store Loaded ✦', 
    'color:#FE8C03;font-size:14px;font-weight:700;font-family:Georgia,serif;');
}

document.addEventListener('DOMContentLoaded', init);
