/* ==========================================================================
   KICKS 365 — Client-Side E-Commerce Demo Logic
   Pure Vanilla JavaScript | localStorage Bag Persistence | Zero Backend/APIs
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'kicks365_cart_v1';
  const SIZES = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];

  const PRODUCTS = [
    {
      id: 'aero-pulse-low',
      name: 'Aero Pulse Low',
      primaryCategory: 'Running',
      categories: ['Men', 'Running', 'Streetwear'],
      isNew: true,
      price: 5499,
      originalPrice: 7999,
      rating: 4.8,
      reviewsLabel: 'Demo rating',
      image: 'assets/aero-pulse.webp',
      alt: 'Aero Pulse Low running sneaker in crisp white mesh, dove grey suede, and orange heel tab',
      description:
        'Engineered for featherlight city miles, pairing breathable open-weave mesh with plush suede overlays and a responsive split-sole cushion.',
      specs: [
        'Breathable engineered knit upper',
        'Dual-density rebound foam midsole',
        'Signal orange TPU heel stabilizer'
      ]
    },
    {
      id: 'volt-runner-pro',
      name: 'Volt Runner Pro',
      primaryCategory: 'Running',
      categories: ['Men', 'Running', 'Sports'],
      isNew: true,
      price: 7499,
      originalPrice: 10999,
      rating: 4.9,
      reviewsLabel: 'Demo rating',
      image: 'assets/volt-runner.webp',
      alt: 'Volt Runner Pro marathon shoe in matte black knit with white rocker midsole and orange heel counter',
      description:
        'Built for tempo sessions and daily training alike, featuring a sculpted rocker midsole and locked-in matte black knit construction.',
      specs: [
        'Adaptive seamless knit forefoot',
        'High-stack rocker geometry sole',
        'Grippy carbon-rubber traction zones'
      ]
    },
    {
      id: 'mono-court-leather',
      name: 'Mono Court Leather',
      primaryCategory: 'Sneakers',
      categories: ['Men', 'Sneakers', 'Streetwear'],
      isNew: false,
      price: 4799,
      originalPrice: 6499,
      rating: 4.9,
      reviewsLabel: 'Demo rating',
      image: 'assets/mono-court.webp',
      alt: 'Mono Court Leather low-top sneaker in chalk off-white leather with tonal suede toe and gum sole',
      description:
        'A pared-back everyday classic cut from supple chalk leather, finished with a tonal suede toe guard and heritage gum cupsole.',
      specs: [
        'Full-grain tumbled synthetic leather',
        'Tonal suede T-toe reinforcement',
        'Stitched natural gum rubber outsole'
      ]
    },
    {
      id: 'strata-lime-02',
      name: 'Strata Lime 02',
      primaryCategory: 'Sports',
      categories: ['Men', 'Sports', 'Streetwear'],
      isNew: true,
      price: 6299,
      originalPrice: 8999,
      rating: 4.9,
      reviewsLabel: 'Demo rating',
      image: 'assets/strata-lime.webp',
      alt: 'Strata Lime 02 athletic sneaker in cloud white, cool grey suede, and volt lime heel tab',
      description:
        'Clean court proportions punctuated by electric lime accents. Versatile enough for studio training and weekend street rotations.',
      specs: [
        'Lateral support suede midfoot wrap',
        'Lightweight EVA impact footbed',
        'Signature lime heel pull detail'
      ]
    },
    {
      id: 'blush-luxe-low',
      name: 'Blush Luxe Low',
      primaryCategory: 'Sneakers',
      categories: ['Women', 'Sneakers'],
      isNew: true,
      price: 4499,
      originalPrice: 5999,
      rating: 4.8,
      reviewsLabel: 'Demo rating',
      image: 'assets/blush-luxe.webp',
      alt: 'Blush Luxe Low women sneaker in soft rose-ivory leather with dusty rose cupsole',
      description:
        'Refined tonal warmth in a sleek low-profile silhouette. Cushioned heel collar and soft lining deliver effortless all-day wear.',
      specs: [
        'Soft-touch matte rose-ivory upper',
        'Padded ergonomic ankle collar',
        'Tonal stitched low-profile outsole'
      ]
    },
    {
      id: 'crimson-pace-v2',
      name: 'Crimson Pace V2',
      primaryCategory: 'Running',
      categories: ['Women', 'Running', 'Sports'],
      isNew: true,
      price: 5999,
      originalPrice: 8499,
      rating: 4.8,
      reviewsLabel: 'Demo rating',
      image: 'assets/crimson-pace.webp',
      alt: 'Crimson Pace V2 charcoal knit runner with white midsole and crimson heel accent',
      description:
        'Designed for agile everyday runs with a contoured women’s-first fit, sculpted arch stability, and bold crimson heel detailing.',
      specs: [
        'Air-channel woven mesh upper',
        'Responsive heel-to-toe transition sole',
        'Reinforced crimson heel counter'
      ]
    },
    {
      id: 'cobalt-drift-x',
      name: 'Cobalt Drift X',
      primaryCategory: 'Streetwear',
      categories: ['Men', 'Running', 'Streetwear'],
      isNew: false,
      price: 5899,
      originalPrice: 8499,
      rating: 4.7,
      reviewsLabel: 'Demo rating',
      image: 'assets/cobalt-drift.webp',
      alt: 'Cobalt Drift X ice-blue and grey mesh runner with cobalt accent tab',
      description:
        'Cool glacier tones meet kinetic runner tooling. Built to anchor minimal denim, cargos, and crisp technical streetwear.',
      specs: [
        'Ice-toned breathable mesh panels',
        'Sculpted midfoot torsion bridge',
        'Cobalt anodized eyelet and tab details'
      ]
    },
    {
      id: 'stealth-lime-knit',
      name: 'Stealth Lime Knit',
      primaryCategory: 'Sports',
      categories: ['Men', 'Sports', 'Running'],
      isNew: false,
      price: 6799,
      originalPrice: 9499,
      rating: 4.7,
      reviewsLabel: 'Demo rating',
      image: 'assets/stealth-lime.webp',
      alt: 'Stealth Lime Knit black sports training shoe with neon lime heel counter',
      description:
        'Triple-dark upper contrasted against razor-sharp volt lime heel trim and high-energy foam for gym-to-street versatility.',
      specs: [
        'Abrasion-resistant engineered knit',
        'Wide stable forefoot landing base',
        'High-visibility lime heel accent'
      ]
    },
    {
      id: 'sand-zephyr',
      name: 'Sand Zephyr',
      primaryCategory: 'Sneakers',
      categories: ['Women', 'Sneakers', 'Streetwear'],
      isNew: true,
      price: 4999,
      originalPrice: 6999,
      rating: 4.8,
      reviewsLabel: 'Demo rating',
      image: 'assets/sand-zephyr.webp',
      alt: 'Sand Zephyr warm beige and cream mesh sneaker with terracotta heel accent',
      description:
        'Earthy neutral layers paired with a subtle terracotta spark. Ultra-light construction keeps long city days feeling weightless.',
      specs: [
        'Warm sand suede overlay construction',
        'Featherlight breathable sock liner',
        'Flexible segmented outsole geometry'
      ]
    },
    {
      id: 'midnight-sprint',
      name: 'Midnight Sprint',
      primaryCategory: 'Sports',
      categories: ['Men', 'Sports', 'Streetwear'],
      isNew: false,
      price: 6499,
      originalPrice: 8999,
      rating: 4.6,
      reviewsLabel: 'Demo rating',
      image: 'assets/midnight-sprint.webp',
      alt: 'Midnight Sprint deep navy knit sports shoe with crisp white sole and cyan heel accent',
      description:
        'Deep midnight navy upper with athletic white tooling and electric cyan heel trim — structured for quick cuts and daily wear.',
      specs: [
        'Structured navy lock-down lacing',
        'Plush shock-absorbing foam stack',
        'Non-marking multi-surface outsole'
      ]
    },
    {
      id: 'sage-terrace-court',
      name: 'Sage Terrace Court',
      primaryCategory: 'Sneakers',
      categories: ['Women', 'Sneakers', 'Streetwear'],
      isNew: false,
      price: 4699,
      originalPrice: 6499,
      rating: 4.7,
      reviewsLabel: 'Demo rating',
      image: 'assets/sage-terrace.webp',
      alt: 'Sage Terrace Court pastel sage leather sneaker with classic gum rubber outsole',
      description:
        'Muted botanical sage meets timeless terrace minimalism. Pairs seamlessly with crisp white tees, relaxed tailoring, and linen.',
      specs: [
        'Smooth sage-tinted matte upper',
        'Soft cotton-blend interior lining',
        'Classic amber gum rubber sole'
      ]
    },
    {
      id: 'ivory-noir-classic',
      name: 'Ivory Noir Classic',
      primaryCategory: 'Sneakers',
      categories: ['Women', 'Men', 'Sneakers'],
      isNew: false,
      price: 5299,
      originalPrice: 7499,
      rating: 4.9,
      reviewsLabel: 'Demo rating',
      image: 'assets/ivory-noir.webp',
      alt: 'Ivory Noir Classic unisex white leather sneaker with dark charcoal sole',
      description:
        'Sharp architectural contrast pairing a luminous platinum-ivory upper with a grounded obsidian cupsole for year-round rotation.',
      specs: [
        'Unisex tailored court silhouette',
        'Contrast dark slate cupsole construction',
        'Cushioned removable comfort insole'
      ]
    }
  ];

  // Utility: Format INR currency cleanly (₹5,499)
  const formatINR = (amount) =>
    `₹${Number(amount).toLocaleString('en-IN')}`;

  const getDiscountPct = (price, originalPrice) =>
    Math.round(((originalPrice - price) / originalPrice) * 100);

  // State
  let activeFilter = 'All';
  let searchQuery = '';
  let sortBy = 'featured';
  let cart = loadCart();
  let activeModalProduct = null;
  let modalSize = 'UK 8';
  let modalQty = 1;
  let toastTimer = 0;

  // DOM References
  const grid = document.getElementById('product-grid');
  const emptyState = document.getElementById('catalog-empty');
  const countEl = document.getElementById('catalog-count');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const inlineSearch = document.getElementById('inline-search-input');
  const sortSelect = document.getElementById('sort-select');
  const activeTagBar = document.getElementById('active-tag-bar');
  const activeTagName = document.getElementById('active-tag-name');
  const clearTagBtn = document.getElementById('clear-tag-btn');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  // Header & Cart UI
  const cartCountBadge = document.getElementById('cart-count');
  const cartOpenBtn = document.getElementById('cart-open-btn');
  const cartDialog = document.getElementById('cart-dialog');
  const cartItemsEl = document.getElementById('cart-items-container');
  const cartFooterEl = document.getElementById('cart-footer');
  const cartTotalItemsEl = document.getElementById('cart-total-items');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartClearBtn = document.getElementById('cart-clear-btn');
  const checkoutDemoBtn = document.getElementById('checkout-demo-btn');
  const checkoutDialog = document.getElementById('checkout-dialog');
  const checkoutSummaryBox = document.getElementById('checkout-summary-box');

  // Product Modal UI
  const productDialog = document.getElementById('product-dialog');
  const pdImage = document.getElementById('pd-image');
  const pdDiscount = document.getElementById('pd-discount');
  const pdCategory = document.getElementById('pd-category');
  const pdRating = document.getElementById('pd-rating');
  const pdTitle = document.getElementById('pd-title');
  const pdPrice = document.getElementById('pd-price');
  const pdOrigPrice = document.getElementById('pd-orig-price');
  const pdDiscountText = document.getElementById('pd-discount-text');
  const pdDesc = document.getElementById('pd-desc');
  const pdSpecs = document.getElementById('pd-specs');
  const pdSizeDisplay = document.getElementById('pd-size-display');
  const pdSizeBtns = Array.from(document.querySelectorAll('#pd-size-grid .size-btn'));
  const pdQtyMinus = document.getElementById('pd-qty-minus');
  const pdQtyPlus = document.getElementById('pd-qty-plus');
  const pdQtyValue = document.getElementById('pd-qty-value');
  const pdAddBtn = document.getElementById('pd-add-to-cart');

  // Search Dialog UI
  const searchOpenBtn = document.getElementById('search-open-btn');
  const searchDialog = document.getElementById('search-dialog');
  const modalSearchInput = document.getElementById('modal-search-input');
  const modalSearchResults = document.getElementById('modal-search-results');

  // Toast UI
  const toastEl = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastActionBtn = document.getElementById('toast-action-btn');

  /* ------------------------------------------------------------------------
     localStorage Cart Helpers
     ------------------------------------------------------------------------ */
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          PRODUCTS.some((p) => p.id === item.productId) &&
          SIZES.includes(item.size) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
      );
    } catch (_) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
      // Gracefully ignore storage quota / privacy mode blocks
    }
  }

  function getCartTotals() {
    let totalItems = 0;
    let subtotal = 0;
    for (const item of cart) {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (!prod) continue;
      totalItems += item.quantity;
      subtotal += prod.price * item.quantity;
    }
    return { totalItems, subtotal };
  }

  function addToCart(productId, size = 'UK 8', quantity = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find(
      (item) => item.productId === productId && item.size === size
    );
    if (existing) {
      existing.quantity = Math.min(20, existing.quantity + quantity);
    } else {
      cart.push({ productId, size, quantity: Math.min(20, quantity) });
    }

    saveCart();
    renderCart();

    cartCountBadge.classList.remove('is-bump');
    void cartCountBadge.offsetWidth;
    cartCountBadge.classList.add('is-bump');
    setTimeout(() => cartCountBadge.classList.remove('is-bump'), 280);

    showToast(`Added ${product.name} (${size}) to bag`, true);
  }

  function updateCartQty(productId, size, delta) {
    const idx = cart.findIndex(
      (item) => item.productId === productId && item.size === size
    );
    if (idx === -1) return;

    cart[idx].quantity += delta;
    if (cart[idx].quantity <= 0) {
      cart.splice(idx, 1);
    } else if (cart[idx].quantity > 20) {
      cart[idx].quantity = 20;
    }

    saveCart();
    renderCart();
  }

  function removeCartItem(productId, size) {
    cart = cart.filter(
      (item) => !(item.productId === productId && item.size === size)
    );
    saveCart();
    renderCart();
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  function showToast(message, showBagAction = false) {
    if (!toastEl || !toastMessage) return;
    toastMessage.textContent = message;
    toastActionBtn.hidden = !showBagAction;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  toastActionBtn?.addEventListener('click', () => {
    toastEl.hidden = true;
    openCart();
  });

  /* ------------------------------------------------------------------------
     Product Filtering, Sorting & Rendering
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((p) => {
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'new' ? p.isNew : p.categories.includes(activeFilter));

      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.primaryCategory.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q));

      return matchesFilter && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating - a.rating || a.price - b.price);
    } else if (sortBy === 'discount-desc') {
      sorted.sort(
        (a, b) =>
          getDiscountPct(b.price, b.originalPrice) -
          getDiscountPct(a.price, a.originalPrice)
      );
    }

    return sorted;
  }

  function createStarIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '13');
    svg.setAttribute('height', '13');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute(
      'd',
      'M12 2.4l2.9 6.1 6.7.9-4.9 4.7 1.2 6.7L12 17.6 6.1 20.8l1.2-6.7-4.9-4.7 6.7-.9L12 2.4z'
    );
    svg.appendChild(path);
    return svg;
  }

  function renderProducts() {
    if (!grid || !countEl || !emptyState) return;
    const list = getFilteredProducts();

    countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} pairs`;
    grid.textContent = '';

    if (list.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();

    list.forEach((product) => {
      const discount = getDiscountPct(product.price, product.originalPrice);

      const card = document.createElement('article');
      card.className = 'product-card';

      // Media block
      const media = document.createElement('div');
      media.className = 'product-media';

      const imgBtn = document.createElement('button');
      imgBtn.type = 'button';
      imgBtn.className = 'product-img-btn';
      imgBtn.setAttribute('aria-label', `View details for ${product.name}`);
      imgBtn.addEventListener('click', () => openProductModal(product.id));

      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.alt;
      img.width = 880;
      img.height = 660;
      img.loading = 'lazy';
      img.decoding = 'async';
      imgBtn.appendChild(img);

      const badges = document.createElement('div');
      badges.className = 'product-badges';

      const discBadge = document.createElement('span');
      discBadge.className = 'discount-badge';
      discBadge.textContent = `-${discount}%`;
      badges.appendChild(discBadge);

      if (product.isNew) {
        const newBadge = document.createElement('span');
        newBadge.className = 'new-badge';
        newBadge.textContent = 'NEW';
        badges.appendChild(newBadge);
      }

      const qvOverlay = document.createElement('button');
      qvOverlay.type = 'button';
      qvOverlay.className = 'quick-view-pill';
      qvOverlay.textContent = 'Quick View';
      qvOverlay.addEventListener('click', () => openProductModal(product.id));

      media.append(imgBtn, badges, qvOverlay);

      // Card body
      const body = document.createElement('div');
      body.className = 'product-body';

      const metaTop = document.createElement('div');
      metaTop.className = 'product-meta-top';

      const cat = document.createElement('span');
      cat.className = 'product-category';
      cat.textContent = product.primaryCategory;

      const rating = document.createElement('span');
      rating.className = 'product-rating';
      rating.setAttribute('title', 'Illustrative demo rating');
      rating.appendChild(createStarIcon());
      const ratingNum = document.createElement('span');
      ratingNum.textContent = product.rating.toFixed(1);
      const ratingNote = document.createElement('span');
      ratingNote.className = 'product-rating-note';
      ratingNote.textContent = '(demo)';
      rating.append(ratingNum, ratingNote);

      metaTop.append(cat, rating);

      const titleBtn = document.createElement('button');
      titleBtn.type = 'button';
      titleBtn.className = 'product-title-btn';
      titleBtn.textContent = product.name;
      titleBtn.addEventListener('click', () => openProductModal(product.id));

      const priceRow = document.createElement('div');
      priceRow.className = 'product-price-row';

      const priceCur = document.createElement('span');
      priceCur.className = 'price-current';
      priceCur.textContent = formatINR(product.price);

      const priceOrig = document.createElement('span');
      priceOrig.className = 'price-orig';
      priceOrig.textContent = formatINR(product.originalPrice);

      const priceOff = document.createElement('span');
      priceOff.className = 'price-off';
      priceOff.textContent = `${discount}% OFF`;

      priceRow.append(priceCur, priceOrig, priceOff);

      const actions = document.createElement('div');
      actions.className = 'product-actions';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-cart-btn';
      addBtn.textContent = 'Add to Cart';
      addBtn.addEventListener('click', () => addToCart(product.id, 'UK 8', 1));

      const qvBtn = document.createElement('button');
      qvBtn.type = 'button';
      qvBtn.className = 'card-qv-btn';
      qvBtn.textContent = 'Quick View';
      qvBtn.addEventListener('click', () => openProductModal(product.id));

      actions.append(addBtn, qvBtn);

      body.append(metaTop, titleBtn, priceRow, actions);
      card.append(media, body);
      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  function applyFilter(filterName, shouldScroll = false) {
    activeFilter = filterName;

    // Update filter pills
    const pillMatch = filterPills.some((btn) => btn.dataset.filter === filterName);
    filterPills.forEach((btn) => {
      const isActive = pillMatch
        ? btn.dataset.filter === filterName
        : false;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Show active tag banner for Streetwear or New Arrivals
    if (filterName === 'Streetwear' || filterName === 'new') {
      activeTagName.textContent =
        filterName === 'new' ? 'New Arrivals' : 'Streetwear Collection';
      activeTagBar.hidden = false;
    } else {
      activeTagBar.hidden = true;
    }

    // Sync top nav active highlight
    document.querySelectorAll('#site-menu .nav-link').forEach((link) => {
      const trigger = link.dataset.filterTrigger;
      const isHome = link.dataset.nav === 'home' && filterName === 'All';
      const isActive = isHome || trigger === filterName;
      link.classList.toggle('is-active', isActive);
      link.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    renderProducts();

    if (shouldScroll) {
      const catalog = document.getElementById('catalog');
      catalog?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  filterPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter, false);
    });
  });

  clearTagBtn?.addEventListener('click', () => {
    applyFilter('All', false);
  });

  resetFiltersBtn?.addEventListener('click', () => {
    searchQuery = '';
    sortBy = 'featured';
    if (inlineSearch) inlineSearch.value = '';
    if (sortSelect) sortSelect.value = 'featured';
    applyFilter('All', false);
  });

  inlineSearch?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect?.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Global filter trigger buttons/links (nav, hero, category cards, promo, footer)
  document.querySelectorAll('[data-filter-trigger]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const filterVal = el.getAttribute('data-filter-trigger');
      if (!filterVal) return;

      // Close mobile popover menu if open
      const menu = document.getElementById('site-menu');
      if (menu && Object.hasOwn(HTMLElement.prototype, 'popover') && menu.matches(':popover-open')) {
        menu.hidePopover();
      } else if (menu) {
        menu.classList.remove(':popover-open');
      }

      e.preventDefault();
      applyFilter(filterVal, true);
    });
  });

  /* ------------------------------------------------------------------------
     Product Details / Quick View Modal
     ------------------------------------------------------------------------ */
  function syncModalSize(size) {
    modalSize = size;
    pdSizeDisplay.textContent = size;
    pdSizeBtns.forEach((btn) => {
      const selected = btn.dataset.size === size;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !productDialog) return;

    activeModalProduct = product;
    modalQty = 1;
    pdQtyValue.textContent = '1';
    syncModalSize('UK 8');

    const discount = getDiscountPct(product.price, product.originalPrice);
    pdImage.src = product.image;
    pdImage.alt = product.alt;
    pdDiscount.textContent = `-${discount}%`;
    pdCategory.textContent = product.categories.join(' · ');
    pdRating.textContent = `★ ${product.rating.toFixed(1)} (Illustrative)`;
    pdTitle.textContent = product.name;
    pdPrice.textContent = formatINR(product.price);
    pdOrigPrice.textContent = formatINR(product.originalPrice);
    pdDiscountText.textContent = `${discount}% OFF`;
    pdDesc.textContent = product.description;

    pdSpecs.textContent = '';
    product.specs.forEach((spec) => {
      const li = document.createElement('li');
      li.textContent = spec;
      pdSpecs.appendChild(li);
    });

    productDialog.showModal();
  }

  pdSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => syncModalSize(btn.dataset.size));
  });

  pdQtyMinus?.addEventListener('click', () => {
    modalQty = Math.max(1, modalQty - 1);
    pdQtyValue.textContent = String(modalQty);
  });

  pdQtyPlus?.addEventListener('click', () => {
    modalQty = Math.min(10, modalQty + 1);
    pdQtyValue.textContent = String(modalQty);
  });

  pdAddBtn?.addEventListener('click', () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct.id, modalSize, modalQty);
    productDialog.close();
  });

  /* ------------------------------------------------------------------------
     Slide-Over Shopping Cart Drawer
     ------------------------------------------------------------------------ */
  function renderCart() {
    const { totalItems, subtotal } = getCartTotals();

    cartCountBadge.textContent = String(totalItems);
    cartOpenBtn.setAttribute(
      'aria-label',
      `Open shopping bag, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`
    );
    cartTotalItemsEl.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
    cartSubtotalEl.textContent = formatINR(subtotal);

    cartItemsEl.textContent = '';

    if (cart.length === 0) {
      cartFooterEl.hidden = true;
      const empty = document.createElement('div');
      empty.className = 'cart-empty';
      const title = document.createElement('h3');
      title.textContent = 'Your bag is empty';
      const text = document.createElement('p');
      text.textContent = 'Explore our demo collection and add your favourite pair to preview the cart.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.textContent = 'Start Shopping';
      btn.addEventListener('click', () => {
        cartDialog.close();
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      });
      empty.append(title, text, btn);
      cartItemsEl.appendChild(empty);
      return;
    }

    cartFooterEl.hidden = false;
    const fragment = document.createDocumentFragment();

    cart.forEach((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return;

      const row = document.createElement('article');
      row.className = 'cart-item';

      const img = document.createElement('img');
      img.className = 'cart-item-img';
      img.src = product.image;
      img.alt = product.alt;
      img.width = 78;
      img.height = 62;

      const details = document.createElement('div');
      details.className = 'cart-item-details';

      const top = document.createElement('div');
      top.className = 'cart-item-top';

      const name = document.createElement('span');
      name.className = 'cart-item-name';
      name.textContent = product.name;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cart-remove-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', `Remove ${product.name} ${item.size}`);
      removeBtn.addEventListener('click', () =>
        removeCartItem(item.productId, item.size)
      );

      top.append(name, removeBtn);

      const sizeMeta = document.createElement('span');
      sizeMeta.className = 'cart-item-size';
      sizeMeta.textContent = `Size: ${item.size} · ${formatINR(product.price)} each`;

      const bottom = document.createElement('div');
      bottom.className = 'cart-item-bottom';

      const qtyBox = document.createElement('div');
      qtyBox.className = 'cart-qty';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('aria-label', `Decrease quantity of ${product.name}`);
      minus.addEventListener('click', () =>
        updateCartQty(item.productId, item.size, -1)
      );

      const qtyVal = document.createElement('span');
      qtyVal.textContent = String(item.quantity);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('aria-label', `Increase quantity of ${product.name}`);
      plus.addEventListener('click', () =>
        updateCartQty(item.productId, item.size, 1)
      );

      qtyBox.append(minus, qtyVal, plus);

      const lineTotal = document.createElement('span');
      lineTotal.className = 'cart-item-total';
      lineTotal.textContent = formatINR(product.price * item.quantity);

      bottom.append(qtyBox, lineTotal);
      details.append(top, sizeMeta, bottom);
      row.append(img, details);
      fragment.appendChild(row);
    });

    cartItemsEl.appendChild(fragment);
  }

  function openCart() {
    renderCart();
    if (cartDialog && !cartDialog.open) {
      cartDialog.showModal();
    }
  }

  cartOpenBtn?.addEventListener('click', openCart);
  document.getElementById('footer-cart-btn')?.addEventListener('click', openCart);

  cartClearBtn?.addEventListener('click', () => {
    cart = [];
    saveCart();
    renderCart();
    showToast('Shopping bag cleared');
  });

  function openCheckoutDemo() {
    const { totalItems, subtotal } = getCartTotals();
    checkoutSummaryBox.textContent = '';

    const line1 = document.createElement('div');
    line1.textContent = `Demo Bag Items: ${totalItems}`;
    const line2 = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = `Illustrative Subtotal: ${formatINR(subtotal)}`;
    line2.appendChild(strong);
    checkoutSummaryBox.append(line1, line2);

    if (cartDialog.open) cartDialog.close();
    checkoutDialog.showModal();
  }

  checkoutDemoBtn?.addEventListener('click', openCheckoutDemo);
  document.getElementById('footer-demo-info-btn')?.addEventListener('click', openCheckoutDemo);

  /* ------------------------------------------------------------------------
     Search Overlay Dialog
     ------------------------------------------------------------------------ */
  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.primaryCategory.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }).slice(0, 6);

    modalSearchResults.textContent = '';

    if (matches.length === 0) {
      const p = document.createElement('p');
      p.style.padding = '1rem 0.25rem';
      p.style.color = '#666666';
      p.style.fontSize = '0.9rem';
      p.textContent = `No footwear matched "${query}". Try "Aero", "Court", or "Runner".`;
      modalSearchResults.appendChild(p);
      return;
    }

    matches.forEach((product) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-item';
      btn.addEventListener('click', () => {
        searchDialog.close();
        openProductModal(product.id);
      });

      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.alt;
      img.width = 64;
      img.height = 48;

      const info = document.createElement('span');
      info.className = 'search-result-info';
      const name = document.createElement('span');
      name.className = 'search-result-name';
      name.textContent = product.name;
      const cat = document.createElement('span');
      cat.className = 'search-result-cat';
      cat.textContent = product.categories.join(' · ');
      info.append(name, cat);

      const price = document.createElement('span');
      price.className = 'search-result-price';
      price.textContent = formatINR(product.price);

      btn.append(img, info, price);
      modalSearchResults.appendChild(btn);
    });
  }

  function openSearch() {
    if (!searchDialog) return;
    renderSearchResults(modalSearchInput.value || '');
    searchDialog.showModal();
    setTimeout(() => modalSearchInput.focus(), 40);
  }

  searchOpenBtn?.addEventListener('click', openSearch);
  document.getElementById('footer-search-btn')?.addEventListener('click', openSearch);
  modalSearchInput?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  /* ------------------------------------------------------------------------
     Dialog Dismiss Helpers (closedby fallback for Safari & older browsers)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (dialog.open) dialog.close();
      });
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation Popover ARIA Sync
     ------------------------------------------------------------------------ */
  const initMobileMenu = () => {
    const menu = document.getElementById('site-menu');
    const toggleBtn = document.querySelector('.menu-toggle');
    if (!menu || !toggleBtn) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
    if (supportsPopover) {
      menu.addEventListener('toggle', (event) => {
        toggleBtn.setAttribute('aria-expanded', String(event.newState === 'open'));
      });
    } else {
      toggleBtn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle(':popover-open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }
  };

  /* ------------------------------------------------------------------------
     Social Icon Placeholders
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-social-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-social-demo') || 'Social';
      showToast(`${name} icon is a placeholder — no real account linked.`, false);
    });
  });

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  initMobileMenu();
  renderProducts();
  renderCart();
})();
