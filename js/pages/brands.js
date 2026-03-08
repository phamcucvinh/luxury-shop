export async function renderBrands() {
  const brands = await fetch('data/brands.json').then(r => r.json());

  return `
    <section class="page-header">
      <h1 class="page-header__title">OUR BRANDS</h1>
      <p class="page-header__subtitle">엄선된 럭셔리 브랜드를 만나보세요</p>
    </section>

    <section class="brands-grid">
      ${brands.map(b => `
        <a href="#shop?brand=${b.id}" class="brand-card">
          <div class="brand-card__img">
            <div class="brand-card__placeholder">${b.name}</div>
            <div class="brand-card__overlay">
              <span>VIEW COLLECTION →</span>
            </div>
          </div>
          <div class="brand-card__info">
            <h3 class="brand-card__name">${b.name}</h3>
            <p class="brand-card__desc">${b.description}</p>
          </div>
        </a>
      `).join('')}
    </section>
  `;
}
