export async function renderProduct(params, path) {
  const productId = path.split('/')[1];
  if (!productId) return renderNotFound();

  const [brands, products] = await Promise.all([
    fetch('data/brands.json').then(r => r.json()),
    fetch('data/products.json').then(r => r.json()),
  ]);

  const product = products.find(p => p.id === productId);
  if (!product) return renderNotFound();

  const brand = brands.find(b => b.id === product.brand);

  return `
    <section class="product-detail">
      <a href="#shop" class="product-detail__back">← BACK TO SHOP</a>

      <div class="product-detail__layout">
        <div class="product-detail__gallery">
          <div class="gallery__main">
            <div class="gallery__placeholder">${product.name}</div>
          </div>
          ${product.images.length > 1 ? `
            <div class="gallery__dots">
              ${product.images.map((_, i) => `
                <button class="gallery__dot ${i === 0 ? 'gallery__dot--active' : ''}"
                        data-index="${i}" aria-label="이미지 ${i + 1}"></button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="product-detail__info">
          <a href="#shop?brand=${product.brand}" class="product-detail__brand">${brand?.name || ''}</a>
          <h1 class="product-detail__name">${product.name}</h1>
          <p class="product-detail__price">₩${product.price.toLocaleString()}</p>
          <p class="product-detail__desc">${product.description}</p>

          <div class="product-detail__actions">
            <a href="https://pf.kakao.com/YOUR_CHANNEL/chat?msg=${encodeURIComponent(product.name + ' 문의드립니다')}"
               target="_blank" rel="noopener" class="btn btn--primary btn--full">카카오톡 문의하기</a>
            <a href="tel:02-1234-5678" class="btn btn--secondary btn--full">전화 문의하기</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderNotFound() {
  return `
    <section class="page" style="text-align: center; padding: 120px 40px;">
      <h2 style="font-family: var(--font-display); font-weight: 400; margin-bottom: 16px;">상품을 찾을 수 없습니다</h2>
      <a href="#shop" class="btn btn--secondary">SHOP으로 돌아가기</a>
    </section>
  `;
}
