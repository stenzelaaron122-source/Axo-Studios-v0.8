// =======================================
// AXO Studios – Store & Product System (v0.8)
// =======================================
// Renders every product card on the site (featured sections on the
// homepage AND the full Store catalog) from the single source of
// truth in data/products.js. Every card – no matter which section –
// opens the exact same product modal. Products never exist twice.
//
// Extension points for later (v0.9/v1.0):
// - buyNow() is intentionally isolated -> Stripe/PayPal checkout will
//   hook in here later without touching the rest.
// - downloadProduct() already works login-independent; a login gate
//   can be inserted before triggerFileDownload() later.

document.addEventListener('DOMContentLoaded', () => {
    if (typeof PRODUCTS === 'undefined') {
        console.error('AXO Store: data/products.js failed to load.');
        return;
    }

    // Featured (homepage) grids – one category each, no search/filter
    const uiPackagesGrid = document.getElementById('uiPackagesGrid');
    const templatesGrid = document.getElementById('templatesGrid');
    const scriptsGrid = document.getElementById('scriptsGrid');
    const freeGrid = document.getElementById('freeGrid');

    // Full Store catalog (search + filters)
    const grid = document.getElementById('storeGrid');
    const emptyState = document.getElementById('storeEmpty');
    const searchInput = document.getElementById('storeSearch');
    const categoryFilters = document.getElementById('storeCategoryFilters');
    const typeFilters = document.getElementById('storeTypeFilters');

    // Product modal
    const modal = document.getElementById('productModal');
    const closeBtn = document.getElementById('closeProductModal');
    const preview = document.getElementById('productPreview');
    const badge = document.getElementById('productBadge');
    const ratingEl = document.getElementById('productRating');
    const titleEl = document.getElementById('productTitle');
    const descEl = document.getElementById('productDescription');
    const featuresEl = document.getElementById('productFeatures');
    const screenshotsEl = document.getElementById('productScreenshots');
    const actionBtn = document.getElementById('productActionBtn');

    let activeCategory = 'all';
    let activeType = 'all';
    let searchTerm = '';
    let activeProduct = null;

    // ---------------------------------------
    // Featured sections (homepage) – static subsets, no controls
    // ---------------------------------------
    function renderFeaturedGrids() {
        if (uiPackagesGrid) {
            PRODUCTS.filter(p => p.category === 'ui' && p.type === 'premium')
                .forEach(p => uiPackagesGrid.appendChild(buildCard(p)));
        }
        if (templatesGrid) {
            PRODUCTS.filter(p => p.category === 'bundles' && p.type === 'premium')
                .forEach(p => templatesGrid.appendChild(buildCard(p)));
        }
        if (scriptsGrid) {
            PRODUCTS.filter(p => p.category === 'scripts' && p.type === 'premium')
                .forEach(p => scriptsGrid.appendChild(buildCard(p)));
        }
        if (freeGrid) {
            PRODUCTS.filter(p => p.type === 'free')
                .forEach(p => freeGrid.appendChild(buildCard(p)));
        }
    }

    // ---------------------------------------
    // Store catalog – search + filters
    // ---------------------------------------
    function renderGrid() {
        if (!grid) return;

        const filtered = PRODUCTS.filter(p => {
            const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
            const matchesType = activeType === 'all' || p.type === activeType;
            const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesType && matchesSearch;
        });

        grid.innerHTML = '';

        if (filtered.length === 0) {
            emptyState.hidden = false;
        } else {
            emptyState.hidden = true;
            filtered.forEach(product => grid.appendChild(buildCard(product)));
        }
    }

    // ---------------------------------------
    // Shared card component
    // ---------------------------------------
    function buildCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card reveal show';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.dataset.id = product.id;

        const badgeClass = product.comingSoon ? 'soon' : product.type;
        const badgeText = product.comingSoon ? 'Coming Soon' : product.price;
        const buttonText = product.comingSoon ? 'Coming Soon' : (product.type === 'free' ? 'Download' : 'View');
        const thumbContent = product.image
            ? `<img src="${product.image}" alt="${product.title}" loading="lazy">`
            : (product.icon || '📦');

        card.innerHTML = `
            <div class="product-thumb${product.image ? ' has-image' : ''}">${thumbContent}</div>
            <div class="product-card-body">
                <div class="product-card-top">
                    <span class="product-badge ${badgeClass}">${badgeText}</span>
                    ${product.rating ? `<span class="product-card-rating">${renderStars(product.rating)}</span>` : ''}
                </div>
                <h3>${product.title}</h3>
                <p>${product.shortDesc}</p>
                <button class="product-card-btn">${buttonText}</button>
            </div>
        `;

        card.addEventListener('click', () => openProductModal(product));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProductModal(product);
            }
        });

        return card;
    }

    function renderStars(rating) {
        const full = Math.round(rating);
        return '★'.repeat(full) + '☆'.repeat(5 - full);
    }

    // ---------------------------------------
    // Search & filter events (Store catalog only)
    // ---------------------------------------
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value;
            renderGrid();
        });
    }

    if (categoryFilters) {
        categoryFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-filter-category]');
            if (!btn) return;
            activeCategory = btn.dataset.filterCategory;
            setActivePill(categoryFilters, btn);
            renderGrid();
        });
    }

    if (typeFilters) {
        typeFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-filter-type]');
            if (!btn) return;
            activeType = btn.dataset.filterType;
            setActivePill(typeFilters, btn);
            renderGrid();
        });
    }

    function setActivePill(container, activeBtn) {
        container.querySelectorAll('.filter-pill').forEach(el => el.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    // ---------------------------------------
    // Product modal (shared by every card on the site)
    // ---------------------------------------
    function openProductModal(product) {
        activeProduct = product;

        preview.innerHTML = product.image
            ? `<img src="${product.image}" alt="${product.title}">`
            : (product.icon || '📦');
        preview.classList.toggle('has-image', Boolean(product.image));

        if (product.comingSoon) {
            badge.textContent = 'Coming Soon';
            badge.className = 'product-badge soon';
        } else {
            badge.textContent = product.price + (product.badge ? ` · ${product.badge}` : '');
            badge.className = `product-badge ${product.type}`;
        }

        ratingEl.textContent = product.rating ? renderStars(product.rating) : '';
        titleEl.textContent = product.title;
        descEl.textContent = product.description;

        featuresEl.innerHTML = (product.features || [])
            .map(f => `<li>✓ ${f}</li>`)
            .join('');

        // Screenshot placeholders – ready for real images (added later)
        screenshotsEl.innerHTML = [1, 2, 3]
            .map(() => `<div class="screenshot-placeholder">Screenshot coming soon</div>`)
            .join('');

        if (product.comingSoon) {
            actionBtn.textContent = 'Coming Soon';
            actionBtn.classList.remove('buy-btn', 'is-error');
            actionBtn.disabled = true;
            actionBtn.onclick = null;
        } else if (product.type === 'free') {
            actionBtn.textContent = 'Download';
            actionBtn.classList.remove('buy-btn');
            actionBtn.disabled = false;
            actionBtn.onclick = () => downloadProduct(product);
        } else {
            actionBtn.textContent = 'Buy Now';
            actionBtn.classList.add('buy-btn');
            actionBtn.disabled = false;
            actionBtn.onclick = () => buyNow(product);
        }

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        activeProduct = null;
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeModal();
    });

    // ---------------------------------------
    // Free download (file check + trigger)
    // ---------------------------------------
    async function downloadProduct(product) {
        if (!product.file) return;

        setActionState('checking', 'Checking…');

        try {
            const response = await fetch(product.file, { method: 'HEAD' });
            if (!response.ok) throw new Error('File not found');

            triggerFileDownload(product.file);
            setActionState('success', 'Download started ✓');
            setTimeout(resetActionButton, 2500);
        } catch (err) {
            setActionState('error', 'File unavailable');
            setTimeout(resetActionButton, 2500);
        }
    }

    function triggerFileDownload(file) {
        const link = document.createElement('a');
        link.href = file;
        link.download = '';
        document.body.appendChild(link);
        link.click();
        link.remove();
    }

    // ---------------------------------------
    // Buy Now (placeholder until Stripe/PayPal is added in v0.9+)
    // ---------------------------------------
    function buyNow(product) {
        showToast(`"${product.title}" – checkout is coming soon. Thanks for your interest! 💜`);
    }

    function setActionState(state, text) {
        actionBtn.textContent = text;
        actionBtn.classList.toggle('is-error', state === 'error');
        actionBtn.disabled = state === 'checking';
    }

    function resetActionButton() {
        if (!activeProduct) return;
        actionBtn.textContent = activeProduct.type === 'free' ? 'Download' : 'Buy Now';
        actionBtn.classList.remove('is-error');
        actionBtn.disabled = false;
    }

    // ---------------------------------------
    // Lightweight toast (no browser alert)
    // ---------------------------------------
    let toastTimeout;
    function showToast(message) {
        let toast = document.getElementById('axoToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'axoToast';
            toast.className = 'axo-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
    }

    renderFeaturedGrids();
    renderGrid();
});
