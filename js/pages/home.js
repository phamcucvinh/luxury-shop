export async function renderHome() {
  const [brands, products] = await Promise.all([
    fetch('data/brands.json').then(r => r.json()),
    fetch('data/products.json').then(r => r.json()),
  ]);

  const newArrivals = products.filter(p => p.isNew).slice(0, 6);

  return `
    <section class="hero">
      <div class="hero__overlay">
        <p class="hero__subtitle">Curated Luxury, Timeless Style</p>
        <a href="#shop" class="hero__cta">SHOP NOW</a>
      </div>
    </section>

    <section class="brands-bar">
      <div class="brands-bar__inner">
        ${brands.map(b => `
          <a href="#shop?brand=${b.id}" class="brands-bar__logo">
            <span>${b.name}</span>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="new-arrivals">
      <h2 class="section-title">NEW ARRIVALS</h2>
      <div class="product-grid">
        ${newArrivals.map(p => `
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
        `).join('')}
      </div>
    </section>

    <section class="cta-banner">
      <p class="cta-banner__text">궁금하신 상품이 있으시면 편하게 문의하세요</p>
      <a href="https://pf.kakao.com/YOUR_CHANNEL" target="_blank" rel="noopener" class="btn btn--primary">카카오톡 문의하기</a>
    </section>
  `;
}
