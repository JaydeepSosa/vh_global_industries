/**
 * VHL Global Industries — B2B Product Catalogue (Comet Chemicals Layout)
 * - Category cards overview + two-column view with sticky category accordion sidebar
 * - Horizontal product rows with HD photo (click-to-zoom Quick-View), Product Details table,
 *   technical description, and direct Call (+91 87585 99805), WhatsApp & Enquiry actions
 * - No pricing and no Download PDF button
 */

(function () {
  'use strict';

  const PHONE_DISPLAY = '+91 87585 99805';
  const PHONE_TEL = '+918758599805';
  const WA_NUMBER = '918758599805';

  // ── DOM References ──
  const tabsContainer       = document.getElementById('prod-tabs');
  const panel               = document.getElementById('prod-panel');
  const panelTitle          = document.getElementById('prod-panel-title');
  const panelDesc           = document.getElementById('prod-panel-desc');
  const panelCount          = document.getElementById('prod-panel-count');
  const bcCurrent           = document.getElementById('prod-bc-current');
  const cardsGrid           = document.getElementById('prod-cards-grid');
  const catCardsGrid        = document.getElementById('cat-cards-grid');
  const sidebarList         = document.getElementById('prod-sidebar-list');
  const sidebarEl           = document.getElementById('prod-sidebar');
  const mobileCatToggle     = document.getElementById('prod-mobile-cat-toggle');
  const mobileCatLabel      = document.getElementById('prod-mobile-cat-label');
  const sidebarSearchInput  = document.getElementById('prod-sidebar-search-input');
  const productsSec         = document.getElementById('products');
  const backBtn             = document.getElementById('prod-back-btn');
  const mobileEnquireBtn    = document.getElementById('mobile-enquire-btn');
  const enquireBtn          = document.getElementById('prod-enquire-btn');
  const searchInput         = document.getElementById('prod-search-input');
  const searchClear         = document.getElementById('prod-search-clear');
  const searchStats         = document.getElementById('prod-search-stats');
  const trendingTrack       = document.getElementById('trending-products-track');

  // Quick-View Modal Refs
  const qvOverlay           = document.getElementById('vhl-quickview');
  const qvClose             = document.getElementById('vhl-qv-close');
  const qvImg               = document.getElementById('vhl-qv-img');
  const qvCat               = document.getElementById('vhl-qv-cat');
  const qvTitle             = document.getElementById('vhl-qv-title');
  const qvSpecs             = document.getElementById('vhl-qv-specs');
  const qvDesc              = document.getElementById('vhl-qv-desc');
  const qvEnquire           = document.getElementById('vhl-qv-enquire');
  const qvWa                = document.getElementById('vhl-qv-wa');

  let currentCategory = '';
  let isSearchActive = false;
  let lastRenderedItems = [];
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  if (!panel || typeof VHL_PRODUCTS === 'undefined') return;

  const PHONE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>`;
  const MAIL_ICON  = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
  const WA_ICON    = `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;
  const ZOOM_ICON  = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(str) {
    return 'prod-' + String(str || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 64);
  }

  function buildWaUrl(productName, category) {
    const text = `Hello VHL Global Industries, I am interested in *${productName}* (${category}). Please share technical details, packaging options, availability, and MOQ.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function buildSpecRowsHtml(p, catName) {
    const size = p.packSize || '';
    const type = p.packType || p.packaging || 'Standard Industrial Pack';
    const rows = [
      ['Physical Form', p.form || 'Industrial Grade'],
      ['Category', catName],
      ['Packaging Type', type]
    ];
    if (size && size !== 'On Request') {
      rows.push(['Packaging Size', size]);
    }
    rows.push(['Usage / Application', p.uses || 'Textile Wet Processing']);
    rows.push(['Brand', 'VHL Global Industries']);

    return rows.map(([label, val]) => `
      <tr>
        <th>${esc(label)}</th>
        <td>${esc(val)}</td>
      </tr>
    `).join('');
  }

  const reduceCatalogMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const catalogRevealObserver = !reduceCatalogMotion && 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          catalogRevealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    : null;

  function revealCatalogCards(container, selector) {
    if (!container) return;
    container.querySelectorAll(selector).forEach((card, index) => {
      card.classList.add('catalog-reveal');
      card.style.setProperty('--catalog-reveal-delay', `${Math.min(index, 5) * 45}ms`);
      if (!catalogRevealObserver) {
        card.classList.add('is-visible');
      } else {
        catalogRevealObserver.observe(card);
      }
    });
  }

  function syncPanelState() {
    const panelShown = panel.style.display === 'block';
    if (productsSec) productsSec.classList.toggle('panel-open', panelShown);
    document.body.classList.toggle('products-open', panelShown && isMobile());
  }
  window.addEventListener('resize', syncPanelState);

  // ══════════════════════════════════════════
  // 1. TRENDING PRODUCTS CAROUSEL
  // ══════════════════════════════════════════
  function buildTrendingProducts() {
    if (!trendingTrack) return;
    const featured = Object.entries(VHL_PRODUCTS)
      .map(([category, data]) => ({ category, product: data.products[0] }))
      .filter(item => item.product);

    const cardContent = ({ category, product }) => `
      <span class="trending-product-category">${esc(category)}</span>
      <span class="trending-product-name">${esc(product.name)}</span>
      <span class="trending-product-bottom">
        <span class="trending-product-meta">${esc(product.form || product.packType || 'Chemical')}</span>
        <span class="trending-product-link">View Product <span aria-hidden="true">→</span></span>
      </span>
    `;
    const accessibleCards = featured.map(item => `
      <button class="trending-product-card" type="button" data-category="${esc(item.category)}" aria-label="View ${esc(item.product.name)} in ${esc(item.category)}">
        ${cardContent(item)}
      </button>
    `).join('');
    const visualLoop = featured.map(item => `
      <div class="trending-product-card">${cardContent(item)}</div>
    `).join('');

    trendingTrack.innerHTML = `
      <div class="trending-products-segment">${accessibleCards}</div>
      <div class="trending-products-segment" aria-hidden="true">${visualLoop}</div>
    `;

    trendingTrack.querySelectorAll('.trending-product-card').forEach(card => {
      if (card.tagName === 'BUTTON') {
        card.addEventListener('click', () => openCategory(card.getAttribute('data-category')));
      }
    });
  }

  // ══════════════════════════════════════════
  // 2. DESKTOP TABS (data hook)
  // ══════════════════════════════════════════
  function buildDesktopTabs() {
    if (!tabsContainer) return;
    const categories = Object.keys(VHL_PRODUCTS);
    tabsContainer.innerHTML = categories.map(cat => {
      const data = VHL_PRODUCTS[cat];
      return `
        <button class="prod-tab" role="tab" data-category="${esc(cat)}" aria-selected="false">
          ${data.icon || ''}
          ${esc(cat)}
          <span class="prod-tab-count">${data.products.length}</span>
        </button>
      `;
    }).join('');
  }

  // ══════════════════════════════════════════
  // 3. CATEGORY OVERVIEW CARDS
  // ══════════════════════════════════════════
  function buildCategoryCards() {
    if (!catCardsGrid) return;
    const categories = Object.keys(VHL_PRODUCTS);

    catCardsGrid.innerHTML = categories.map(cat => {
      const data = VHL_PRODUCTS[cat];
      if (!data) return '';
      const cover = data.products.find(p => p.image)?.image || '';
      const previews = data.products.slice(0, 3).map(p => `
        <li>
          <span class="preview-pname" title="${esc(p.name)}">${esc(p.name)}</span>
          <span class="preview-form">${esc(p.form || 'Chemical')}</span>
        </li>
      `).join('');

      return `
        <div class="cat-card" role="button" tabindex="0" data-category="${esc(cat)}" aria-label="View ${esc(cat)} products">
          ${cover ? `
          <div class="cat-card-thumb">
            <img src="${esc(cover)}" alt="${esc(cat)}" loading="lazy" decoding="async" />
          </div>` : ''}
          <div class="cat-card-header">
            <span class="cat-card-icon" aria-hidden="true">${data.icon || ''}</span>
            <div>
              <h3 class="cat-card-title">${esc(cat)}</h3>
              <span class="cat-card-count">${data.products.length} Products</span>
            </div>
          </div>
          <ul class="cat-preview-list">${previews}</ul>
          <div class="cat-card-actions">
            <button type="button" class="cat-view-btn">
              View All ${data.products.length} Products
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');

    revealCatalogCards(catCardsGrid, '.cat-card');

    catCardsGrid.querySelectorAll('.cat-card').forEach(card => {
      const open = () => openCategory(card.getAttribute('data-category'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ══════════════════════════════════════════
  // 4. LEFT SIDEBAR ACCORDION (COMET STYLE)
  // ══════════════════════════════════════════
  function buildSidebar(activeCat) {
    if (!sidebarList) return;
    const categories = Object.keys(VHL_PRODUCTS);

    sidebarList.innerHTML = categories.map(cat => {
      const data = VHL_PRODUCTS[cat];
      const isOpen = cat === activeCat && !isSearchActive;
      const subLinks = isOpen
        ? `<ul class="prod-sidebar-sub">
            ${data.products.map(p => `
              <li>
                <a href="#${slugify(cat + '-' + p.name)}" class="prod-sidebar-sublink" data-target="${slugify(cat + '-' + p.name)}">${esc(p.name)}</a>
              </li>
            `).join('')}
          </ul>`
        : '';

      return `
        <div class="prod-sidebar-group ${isOpen ? 'is-active' : ''}">
          <button type="button" class="prod-sidebar-cat" data-category="${esc(cat)}" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span class="prod-sidebar-cat-name">${esc(cat)}</span>
            <span class="prod-sidebar-cat-count">${data.products.length}</span>
          </button>
          ${subLinks}
        </div>
      `;
    }).join('');

    sidebarList.querySelectorAll('.prod-sidebar-cat').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        if (sidebarEl) sidebarEl.classList.remove('is-open');
        if (mobileCatToggle) mobileCatToggle.setAttribute('aria-expanded', 'false');
        if (cat) openCategory(cat);
      });
    });

    sidebarList.querySelectorAll('.prod-sidebar-sublink').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        if (sidebarEl) sidebarEl.classList.remove('is-open');
        if (mobileCatToggle) mobileCatToggle.setAttribute('aria-expanded', 'false');
        const id = link.getAttribute('data-target');
        const target = id ? document.getElementById(id) : null;
        if (target) {
          const top = window.pageYOffset + target.getBoundingClientRect().top - 78;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          target.classList.remove('is-highlighted');
          void target.offsetWidth;
          target.classList.add('is-highlighted');
        }
      });
    });
  }

  // ══════════════════════════════════════════
  // 5. HORIZONTAL PRODUCT ROW (COMET STYLE)
  // ══════════════════════════════════════════
  function renderProductRow(p, index, catName, showCategoryBadge = false) {
    const rowId = slugify(catName + '-' + p.name);
    const imgSrc = p.image || 'images/products/chemical-drums-bulk.jpg';
    const waUrl = buildWaUrl(p.name, catName);
    const catPill = showCategoryBadge
      ? `<span class="prod-row-cat-pill">${esc(catName)}</span>`
      : '';

    return `
      <article class="prod-row-card" id="${rowId}" data-item-index="${index}">
        <div class="prod-row-head">
          <div class="prod-row-title-wrap">
            <h4 class="prod-row-title">${esc(p.name)}</h4>
            <div class="prod-row-pills">
              <span class="prod-row-form-pill">${esc(p.form || 'Industrial Grade')}</span>
              ${catPill}
            </div>
          </div>
          <a href="tel:${PHONE_TEL}" class="prod-row-callback-btn" aria-label="Call ${PHONE_DISPLAY} about ${esc(p.name)}">
            ${PHONE_ICON}
            <span>Call ${PHONE_DISPLAY}</span>
          </a>
        </div>

        <div class="prod-row-grid">
          <!-- Left Photo Column -->
          <div class="prod-row-media">
            <button type="button" class="prod-row-img-btn" data-qv-index="${index}" aria-label="Zoom image of ${esc(p.name)}">
              <img src="${esc(imgSrc)}" alt="${esc(p.name)}" loading="lazy" decoding="async" />
              <span class="prod-row-zoom-hint">${ZOOM_ICON} Zoom</span>
            </button>
            <button type="button" class="prod-row-quote-btn prod-card-enquire-btn" data-product="${esc(p.name)}" data-category="${esc(catName)}">
              ${MAIL_ICON}
              Get Best Quote
            </button>
          </div>

          <!-- Right Details & Spec Table Column -->
          <div class="prod-row-details">
            <div class="prod-row-spec-heading">Product Details:</div>
            <table class="vhl-spec-table">
              <tbody>
                ${buildSpecRowsHtml(p, catName)}
              </tbody>
            </table>

            <p class="prod-row-desc">${esc(p.description)}</p>

            <div class="prod-row-actions">
              <button type="button" class="prod-btn-interested prod-card-enquire-btn" data-product="${esc(p.name)}" data-category="${esc(catName)}">
                Yes! I am Interested
              </button>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="prod-btn-wa">
                ${WA_ICON}
                WhatsApp
              </a>
              <a href="tel:${PHONE_TEL}" class="prod-btn-call-outline">
                ${PHONE_ICON}
                ${PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function attachRowHandlers() {
    cardsGrid.querySelectorAll('.prod-card-enquire-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        triggerProductEnquiry(btn.getAttribute('data-product'), btn.getAttribute('data-category'));
      });
    });

    cardsGrid.querySelectorAll('[data-qv-index]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-qv-index'));
        const item = lastRenderedItems[idx];
        if (item) openQuickView(item.product, item.category);
      });
    });
  }

  // ══════════════════════════════════════════
  // 6. FULL-SCREEN QUICK-VIEW LIGHTBOX
  // ══════════════════════════════════════════
  function openQuickView(product, category) {
    if (!qvOverlay) return;
    qvImg.src = product.image || 'images/products/chemical-drums-bulk.jpg';
    qvImg.alt = product.name;
    qvCat.textContent = category;
    qvTitle.textContent = product.name;
    qvSpecs.innerHTML = `<tbody>${buildSpecRowsHtml(product, category)}</tbody>`;
    qvDesc.textContent = product.description || '';
    qvWa.href = buildWaUrl(product.name, category);
    qvEnquire.onclick = () => {
      closeQuickView();
      triggerProductEnquiry(product.name, category);
    };
    qvOverlay.hidden = false;
    document.body.classList.add('overflow-hidden');
    if (qvClose) qvClose.focus();
  }

  function closeQuickView() {
    if (!qvOverlay || qvOverlay.hidden) return;
    qvOverlay.hidden = true;
    document.body.classList.remove('overflow-hidden');
  }

  if (qvClose) qvClose.addEventListener('click', closeQuickView);
  if (qvOverlay) {
    qvOverlay.addEventListener('click', e => {
      if (e.target === qvOverlay) closeQuickView();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeQuickView();
  });

  // ══════════════════════════════════════════
  // 7. OPEN CATEGORY
  // ══════════════════════════════════════════
  function openCategory(category, options = {}) {
    const data = VHL_PRODUCTS[category];
    if (!data) return;

    currentCategory = category;
    isSearchActive = false;

    if (options.fromSearch !== true) {
      if (searchInput) searchInput.value = '';
      if (sidebarSearchInput) sidebarSearchInput.value = '';
      if (searchClear) searchClear.style.display = 'none';
      if (searchStats) searchStats.style.display = 'none';
    }

    if (bcCurrent) bcCurrent.textContent = category;
    if (mobileCatLabel) mobileCatLabel.textContent = `Category: ${category}`;
    if (sidebarEl) sidebarEl.classList.remove('is-open');
    if (mobileCatToggle) mobileCatToggle.setAttribute('aria-expanded', 'false');
    panelTitle.textContent = category;
    panelDesc.textContent = data.description;
    panelCount.textContent = `${data.products.length} Products`;

    buildSidebar(category);

    lastRenderedItems = data.products.map(p => ({ product: p, category }));
    cardsGrid.innerHTML = lastRenderedItems.map((item, i) => renderProductRow(item.product, i, item.category, false)).join('');
    revealCatalogCards(cardsGrid, '.prod-row-card');
    attachRowHandlers();

    panel.style.display = 'block';
    syncPanelState();

    if (tabsContainer) {
      tabsContainer.querySelectorAll('.prod-tab').forEach(t => {
        t.setAttribute('aria-selected', t.getAttribute('data-category') === category ? 'true' : 'false');
      });
    }
    if (catCardsGrid) {
      catCardsGrid.querySelectorAll('.cat-card').forEach(c => {
        c.classList.toggle('cat-active', c.getAttribute('data-category') === category);
      });
    }

    if (options.scroll !== false) {
      setTimeout(() => {
        const rect = panel.getBoundingClientRect();
        const top = window.pageYOffset + rect.top - 78;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }, 60);
    }
  }

  // ══════════════════════════════════════════
  // 8. ENQUIRE DISPATCHER
  // ══════════════════════════════════════════
  function triggerProductEnquiry(productName, category) {
    if (window.preselectProductCategory && category) {
      window.preselectProductCategory(category);
    }
    const messageInput = document.getElementById('message');
    if (messageInput) {
      messageInput.value = `Hello VHL Team, I am interested in ${productName}. Please share technical specifications, availability, delivery timeline, and minimum order quantity.`;
      messageInput.focus();
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const top = window.pageYOffset + contactSection.getBoundingClientRect().top - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  if (enquireBtn) {
    enquireBtn.addEventListener('click', () => {
      triggerProductEnquiry(currentCategory ? `${currentCategory} range` : 'Textile Chemicals', currentCategory);
    });
  }
  if (mobileEnquireBtn && enquireBtn) {
    mobileEnquireBtn.addEventListener('click', () => enquireBtn.click());
  }

  // ══════════════════════════════════════════
  // 9. BACK TO ALL CATEGORIES
  // ══════════════════════════════════════════
  function showAllCategories() {
    panel.style.display = 'none';
    currentCategory = '';
    isSearchActive = false;
    syncPanelState();

    if (catCardsGrid) {
      catCardsGrid.querySelectorAll('.cat-card').forEach(c => c.classList.remove('cat-active'));
    }
    if (searchInput) searchInput.value = '';
    if (sidebarSearchInput) sidebarSearchInput.value = '';
    if (searchClear) searchClear.style.display = 'none';
    if (searchStats) searchStats.style.display = 'none';

    setTimeout(() => {
      const target = catCardsGrid || productsSec;
      if (!target) return;
      const top = window.pageYOffset + target.getBoundingClientRect().top - 90;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }, 60);
  }
  if (backBtn) backBtn.addEventListener('click', showAllCategories);
  if (mobileCatToggle && sidebarEl) {
    mobileCatToggle.addEventListener('click', () => {
      const open = sidebarEl.classList.toggle('is-open');
      mobileCatToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ══════════════════════════════════════════
  // 10. LIVE SEARCH (Top & Sidebar synced)
  // ══════════════════════════════════════════
  function handleSearch(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      if (searchClear) searchClear.style.display = 'none';
      if (searchStats) searchStats.style.display = 'none';
      if (isSearchActive) showAllCategories();
      return;
    }

    if (searchClear) searchClear.style.display = 'block';
    isSearchActive = true;

    if (searchInput && searchInput.value !== query) searchInput.value = query;
    if (sidebarSearchInput && sidebarSearchInput.value !== query) sidebarSearchInput.value = query;

    const results = [];
    Object.keys(VHL_PRODUCTS).forEach(cat => {
      VHL_PRODUCTS[cat].products.forEach(p => {
        const hay = `${p.name} ${cat} ${p.description || ''} ${p.uses || ''} ${p.form || ''} ${p.packaging || ''}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({ product: p, category: cat });
        }
      });
    });

    if (bcCurrent) bcCurrent.textContent = `Search: "${query}"`;
    panelTitle.textContent = `Search Results for "${query}"`;
    panelDesc.textContent = `Showing matching textile chemicals and auxiliaries across all ${Object.keys(VHL_PRODUCTS).length} categories.`;
    panelCount.textContent = `${results.length} Found`;
    buildSidebar('');

    lastRenderedItems = results;
    if (results.length > 0) {
      cardsGrid.innerHTML = results.map((r, i) => renderProductRow(r.product, i, r.category, true)).join('');
      revealCatalogCards(cardsGrid, '.prod-row-card');
      attachRowHandlers();
    } else {
      cardsGrid.innerHTML = `
        <div class="prod-no-results">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <h4>No products found matching "${esc(query)}"</h4>
          <p>Please check the spelling or call us directly at <a href="tel:${PHONE_TEL}" style="color:#1d4ed8;font-weight:700;">${PHONE_DISPLAY}</a>.</p>
          <button type="button" class="btn-primary prod-reset-search-btn" id="prod-reset-search-btn">View All Categories</button>
        </div>
      `;
      const resetBtn = document.getElementById('prod-reset-search-btn');
      if (resetBtn) resetBtn.addEventListener('click', showAllCategories);
    }

    if (searchStats) {
      searchStats.textContent = `Found ${results.length} product${results.length === 1 ? '' : 's'}`;
      searchStats.style.display = 'block';
    }

    panel.style.display = 'block';
    syncPanelState();
  }

  let debounceTimer;
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => handleSearch(e.target.value), 200);
    });
  }
  if (sidebarSearchInput) {
    sidebarSearchInput.addEventListener('input', e => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => handleSearch(e.target.value), 200);
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (sidebarSearchInput) sidebarSearchInput.value = '';
      handleSearch('');
      if (searchInput) searchInput.focus();
    });
  }

  // ══════════════════════════════════════════
  // 11. HEADER DROPDOWN & FOOTER LINKS
  // ══════════════════════════════════════════
  function attachNavLinks() {
    const selectors = ['.dropdown-item[data-category]', '.footer-product-link[data-category]'];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        const newEl = el.cloneNode(true);
        el.parentNode.replaceChild(newEl, el);
        newEl.addEventListener('click', e => {
          e.preventDefault();
          const cat = newEl.getAttribute('data-category');
          document.querySelector('.mobile-menu')?.classList.remove('active');
          document.body.classList.remove('overflow-hidden');
          const sec = document.getElementById('products');
          if (sec) {
            const top = window.pageYOffset + sec.getBoundingClientRect().top - 84;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          }
          setTimeout(() => {
            if (cat && VHL_PRODUCTS[cat]) openCategory(cat);
          }, 300);
        });
      });
    });
  }

  window.vhlOpenCategory = openCategory;

  function init() {
    buildDesktopTabs();
    buildTrendingProducts();
    buildCategoryCards();
    attachNavLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
