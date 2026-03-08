const CATEGORIES = [
  { id: 'all', name: '전체' },
  { id: 'bag', name: '가방' },
  { id: 'wallet', name: '지갑' },
  { id: 'clothing', name: '의류' },
  { id: 'accessory', name: '액세서리' },
];

const SORT_OPTIONS = [
  { id: 'newest', name: '최신순' },
  { id: 'price-asc', name: '가격 낮은순' },
  { id: 'price-desc', name: '가격 높은순' },
];

export async function renderShop(params) {
  const [brands, products] = await Promise.all([
    fetch('data/brands.json').then(r => r.json()),
    fetch('data/products.json').then(r => r.json()),
  ]);

  const activeBrand = params?.get('brand') || 'all';
  const activeCategory = params?.get('category') || 'all';
  const activeSort = params?.get('sort') || 'newest';

  return `
    <section class="page-header">
      <h1 class="page-header__title">SHOP</h1>
    </section>

    <section class="shop">
      <div class="shop__filters">
        <div class="filter-tabs">
          ${CATEGORIES.map(c => `
            <button class="filter-tab ${c.id === activeCategory ? 'filter-tab--active' : ''}"
                    data-category="${c.id}">${c.name}</button>
          `).join('')}
        </div>
        <div class="filter-selects">
          <select class="filter-select" data-filter="brand">
            <option value="all">전체 브랜드</option>
            ${brands.map(b => `
              <option value="${b.id}" ${b.id === activeBrand ? 'selected' : ''}>${b.name}</option>
            `).join('')}
          </select>
          <select class="filter-select" data-filter="sort">
            ${SORT_OPTIONS.map(s => `
              <option value="${s.id}" ${s.id === activeSort ? 'selected' : ''}>${s.name}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <div class="product-grid" id="shop-grid">
        ${renderProducts(products, brands, activeCategory, activeBrand, activeSort)}
      </div>
    </section>
  `;
}

function renderProducts(products, brands, category, brand, sort) {
  let filtered = [...products];

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }
  if (brand !== 'all') {
    filtered = filtered.filter(p => p.brand === brand);
  }

  switch (sort) {
    case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
    case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
  }

  if (filtered.length === 0) {
    return '<p class="shop__empty">조건에 맞는 상품이 없습니다.</p>';
  }

  return filtered.map(p => `
    <a href="#product/${p.id}" class="product-card">
      <div class="product-card__img">
        <div class="product-card__placeholder">${p.name}</div>
      </div>
      <div class="product-card__info">
        <span class="product-card__brand">${brands.find(b => b.id === p.brand)?.name || ''}</span>
        <span class="product-card__name">${p.name}</span>
        <span class="product-card__price">₩${p.price.toLocaleString()}</span>
      </div>
    </a>
  `).join('');
}

export function initShop() {
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;

    const category = tab.dataset.category;
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    window.location.hash = `shop${params.toString() ? '?' + params : ''}`;
  });

  document.addEventListener('change', (e) => {
    const select = e.target.closest('.filter-select');
    if (!select) return;

    const filterType = select.dataset.filter;
    const value = select.value;
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');

    if (value === 'all' || value === 'newest') {
      params.delete(filterType);
    } else {
      params.set(filterType, value);
    }
    window.location.hash = `shop${params.toString() ? '?' + params : ''}`;
  });
}
