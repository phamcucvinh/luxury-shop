# 명품 편집샵 홈페이지 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 멀티브랜드 명품 편집샵 SPA 홈페이지 구현 (카카오톡/전화 문의 기반, JSON 데이터)

**Architecture:** 순수 HTML/CSS/JS SPA. hash-based 라우터로 페이지 전환, JSON 파일에서 상품/브랜드 데이터 로드, ES6 모듈로 페이지별 렌더링 함수 분리.

**Tech Stack:** HTML5, CSS3 (커스텀 프로퍼티, Grid, Flexbox), Vanilla JS (ES6 modules), Google Fonts (Pretendard, Cormorant Garamond)

**Design Doc:** `docs/plans/2026-03-08-luxury-shop-design.md`

---

### Task 1: 프로젝트 구조 + index.html 셸

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/app.js`
- Create: `js/components/header.js`
- Create: `js/components/footer.js`
- Create: `js/pages/home.js`
- Create: `js/pages/brands.js`
- Create: `js/pages/shop.js`
- Create: `js/pages/product.js`
- Create: `data/brands.json`
- Create: `data/products.json`

**Step 1: 디렉토리 구조 생성**

```bash
mkdir -p css js/pages js/components data images/hero images/brands images/products
```

**Step 2: index.html 작성**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MAISON — Curated Luxury</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header id="site-header"></header>
  <main id="app"></main>
  <footer id="site-footer"></footer>
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

**Step 3: 기본 CSS 변수 + 리셋 작성**

`css/style.css`:

```css
:root {
  --black: #000;
  --white: #fff;
  --gray: #888;
  --light-bg: #f5f5f5;
  --max-width: 1200px;
  --font-body: 'Pretendard', -apple-system, sans-serif;
  --font-display: 'Cormorant Garamond', serif;
  --transition: 300ms ease;
}

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  color: var(--black);
  background: var(--white);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
}
```

**Step 4: 빈 모듈 파일 생성**

각 JS 파일에 빈 export 함수 작성:

`js/components/header.js`:
```js
export function renderHeader() {
  return '';
}
```

`js/components/footer.js`:
```js
export function renderFooter() {
  return '';
}
```

`js/pages/home.js`:
```js
export function renderHome() {
  return '<section class="page"><h1>Home</h1></section>';
}
```

`js/pages/brands.js`:
```js
export function renderBrands() {
  return '<section class="page"><h1>Brands</h1></section>';
}
```

`js/pages/shop.js`:
```js
export function renderShop() {
  return '<section class="page"><h1>Shop</h1></section>';
}
```

`js/pages/product.js`:
```js
export function renderProduct() {
  return '<section class="page"><h1>Product</h1></section>';
}
```

**Step 5: app.js 라우터 작성**

`js/app.js`:
```js
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderHome } from './pages/home.js';
import { renderBrands } from './pages/brands.js';
import { renderShop } from './pages/shop.js';
import { renderProduct } from './pages/product.js';

const routes = {
  '': renderHome,
  'brands': renderBrands,
  'shop': renderShop,
  'product': renderProduct,
};

function getRoute() {
  const hash = window.location.hash.slice(1);
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '', params };
}

async function router() {
  const { path, params } = getRoute();
  const routeKey = path.split('/')[0];
  const render = routes[routeKey] || renderHome;

  const app = document.getElementById('app');
  app.classList.add('fade-out');

  await new Promise(r => setTimeout(r, 150));

  const content = await render(params, path);
  app.innerHTML = content;
  app.classList.remove('fade-out');
  app.classList.add('fade-in');

  setTimeout(() => app.classList.remove('fade-in'), 300);
  window.scrollTo(0, 0);
}

function init() {
  document.getElementById('site-header').innerHTML = renderHeader();
  document.getElementById('site-footer').innerHTML = renderFooter();

  window.addEventListener('hashchange', router);
  router();
}

document.addEventListener('DOMContentLoaded', init);
```

**Step 6: 샘플 JSON 데이터 작성**

`data/brands.json`:
```json
[
  {
    "id": "gucci",
    "name": "GUCCI",
    "description": "이탈리아 럭셔리 하우스, 1921",
    "image": "images/brands/gucci.jpg"
  },
  {
    "id": "prada",
    "name": "PRADA",
    "description": "밀라노 기반 럭셔리 패션 하우스, 1913",
    "image": "images/brands/prada.jpg"
  },
  {
    "id": "celine",
    "name": "CELINE",
    "description": "파리지앵 미니멀리즘, 1945",
    "image": "images/brands/celine.jpg"
  },
  {
    "id": "bottega",
    "name": "BOTTEGA VENETA",
    "description": "이탈리안 장인정신, 인트레치아토, 1966",
    "image": "images/brands/bottega.jpg"
  },
  {
    "id": "loewe",
    "name": "LOEWE",
    "description": "스페인 가죽 장인의 하우스, 1846",
    "image": "images/brands/loewe.jpg"
  }
]
```

`data/products.json`:
```json
[
  {
    "id": "gucci-marmont-bag",
    "brand": "gucci",
    "name": "GG 마몽 숄더백",
    "category": "bag",
    "price": 2350000,
    "images": ["images/products/gucci-marmont-1.jpg"],
    "description": "GG 마몽 라인의 시그니처 숄더백. 더블 G 하드웨어와 쉐브론 퀼팅 가죽으로 메종의 아이코닉한 디자인을 담았습니다.",
    "isNew": true
  },
  {
    "id": "prada-re-edition",
    "brand": "prada",
    "name": "리에디션 2005 나일론 숄더백",
    "category": "bag",
    "price": 1890000,
    "images": ["images/products/prada-re-edition-1.jpg"],
    "description": "프라다의 아카이브에서 영감받은 리에디션 숄더백. 리사이클 나일론 소재로 지속가능성과 럭셔리를 결합했습니다.",
    "isNew": true
  },
  {
    "id": "celine-triomphe-wallet",
    "brand": "celine",
    "name": "트리옹프 콤팩트 지갑",
    "category": "wallet",
    "price": 750000,
    "images": ["images/products/celine-triomphe-1.jpg"],
    "description": "트리옹프 클래스프가 돋보이는 콤팩트 지갑. 시니 카프스킨 소재로 세련된 일상을 완성합니다.",
    "isNew": false
  },
  {
    "id": "bottega-cassette-bag",
    "brand": "bottega",
    "name": "카세트 크로스바디백",
    "category": "bag",
    "price": 3100000,
    "images": ["images/products/bottega-cassette-1.jpg"],
    "description": "보테가 베네타의 시그니처 인트레치아토 위빙이 돋보이는 카세트백. 부드러운 나파 가죽의 장인정신이 담겨 있습니다.",
    "isNew": true
  },
  {
    "id": "loewe-puzzle-bag",
    "brand": "loewe",
    "name": "퍼즐 스몰 백",
    "category": "bag",
    "price": 3650000,
    "images": ["images/products/loewe-puzzle-1.jpg"],
    "description": "기하학적 패턴이 특징인 퍼즐백. 여러 가지 방법으로 착용할 수 있는 다목적 디자인입니다.",
    "isNew": false
  },
  {
    "id": "gucci-horsebit-loafer",
    "brand": "gucci",
    "name": "홀스빗 레더 로퍼",
    "category": "accessory",
    "price": 1280000,
    "images": ["images/products/gucci-horsebit-1.jpg"],
    "description": "구찌 아카이브에서 탄생한 아이코닉 홀스빗 로퍼. 클래식한 디자인과 이탈리안 크래프트맨십의 결합입니다.",
    "isNew": false
  }
]
```

**Step 7: 브라우저에서 확인**

Run: 프로젝트 루트에서 로컬 서버 실행
```bash
cd ~/luxury-shop && python3 -m http.server 8080
```
Expected: `http://localhost:8080` 접속 시 "Home" 텍스트 표시, `#brands`, `#shop` 해시 이동 시 페이지 전환 동작

**Step 8: 커밋**

```bash
git init && git add -A
git commit -m "feat: project scaffold with SPA router and sample data"
```

---

### Task 2: 헤더 + 푸터 컴포넌트

**Files:**
- Modify: `js/components/header.js`
- Modify: `js/components/footer.js`
- Modify: `css/style.css`

**Step 1: 헤더 구현**

`js/components/header.js`:
```js
export function renderHeader() {
  return `
    <nav class="nav">
      <div class="nav__inner">
        <a href="#" class="nav__logo">MAISON</a>
        <ul class="nav__menu">
          <li><a href="#brands" class="nav__link">BRANDS</a></li>
          <li><a href="#shop" class="nav__link">SHOP</a></li>
          <li><a href="#contact" class="nav__link">CONTACT</a></li>
        </ul>
        <button class="nav__toggle" aria-label="메뉴 열기">
          <span></span><span></span>
        </button>
      </div>
    </nav>
  `;
}

export function initHeader() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('nav__menu--open');
    toggle.classList.toggle('nav__toggle--active');
  });

  window.addEventListener('hashchange', () => {
    menu.classList.remove('nav__menu--open');
    toggle.classList.remove('nav__toggle--active');
  });

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    lastScroll = window.scrollY;
  });
}
```

**Step 2: 푸터 구현**

`js/components/footer.js`:
```js
export function renderFooter() {
  return `
    <div class="footer__inner">
      <p class="footer__copy">&copy; 2026 MAISON</p>
      <div class="footer__links">
        <a href="https://pf.kakao.com/YOUR_CHANNEL" target="_blank" rel="noopener">카카오톡</a>
        <a href="https://instagram.com/YOUR_ACCOUNT" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div>
  `;
}
```

**Step 3: 헤더/푸터 CSS 추가**

`css/style.css`에 추가:
```css
/* ─── Header ─── */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  transition: var(--transition);
}

.nav--scrolled {
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.08);
}

.nav__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 24px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: padding var(--transition);
}

.nav--scrolled .nav__inner {
  padding: 16px 40px;
}

.nav__logo {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 500;
  letter-spacing: 4px;
}

.nav__menu {
  display: flex;
  list-style: none;
  gap: 40px;
}

.nav__link {
  font-size: 13px;
  letter-spacing: 2px;
  position: relative;
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--black);
  transition: width var(--transition);
}

.nav__link:hover::after {
  width: 100%;
}

.nav__toggle {
  display: none;
  flex-direction: column;
  gap: 6px;
  padding: 4px;
}

.nav__toggle span {
  display: block;
  width: 24px;
  height: 1px;
  background: var(--black);
  transition: var(--transition);
}

.nav__toggle--active span:first-child {
  transform: rotate(45deg) translate(2px, 2px);
}

.nav__toggle--active span:last-child {
  transform: rotate(-45deg) translate(2px, -2px);
}

/* ─── Footer ─── */
#site-footer {
  border-top: 1px solid var(--light-bg);
  padding: 40px 0;
  margin-top: 80px;
}

.footer__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer__copy {
  font-size: 12px;
  color: var(--gray);
  letter-spacing: 1px;
}

.footer__links {
  display: flex;
  gap: 24px;
}

.footer__links a {
  font-size: 12px;
  color: var(--gray);
  letter-spacing: 1px;
  transition: color var(--transition);
}

.footer__links a:hover {
  color: var(--black);
}

/* ─── App / Page Transitions ─── */
#app {
  min-height: 100vh;
  padding-top: 80px;
  transition: opacity 150ms ease;
}

.fade-out {
  opacity: 0;
}

.fade-in {
  opacity: 1;
}

.page {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 40px;
}

/* ─── Mobile ─── */
@media (max-width: 768px) {
  .nav__inner {
    padding: 20px 24px;
  }

  .nav--scrolled .nav__inner {
    padding: 14px 24px;
  }

  .nav__toggle {
    display: flex;
  }

  .nav__menu {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--white);
    padding: 24px;
    gap: 20px;
    border-bottom: 1px solid var(--light-bg);
  }

  .nav__menu--open {
    display: flex;
  }

  .page {
    padding: 0 24px;
  }

  .footer__inner {
    padding: 0 24px;
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}
```

**Step 4: app.js에서 initHeader 호출**

`js/app.js`에 import 추가:
```js
import { renderHeader, initHeader } from './components/header.js';
```

`init()` 함수에서 `renderHeader()` 후 `initHeader()` 호출 추가.

**Step 5: 브라우저 확인**

Expected: 고정 헤더 표시, 스크롤 시 축소, 해시 네비게이션 동작, 모바일에서 햄버거 메뉴 동작

**Step 6: 커밋**

```bash
git add js/components/ css/style.css js/app.js
git commit -m "feat: header and footer components with responsive nav"
```

---

### Task 3: 메인 페이지 (Home)

**Files:**
- Modify: `js/pages/home.js`
- Modify: `css/style.css`

**Step 1: home.js 구현**

`js/pages/home.js`:
```js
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
```

**Step 2: 메인 페이지 CSS 추가**

```css
/* ─── Hero ─── */
.hero {
  height: 100vh;
  margin-top: -80px;
  background: var(--light-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero__overlay {
  text-align: center;
}

.hero__subtitle {
  font-family: var(--font-display);
  font-size: clamp(24px, 4vw, 48px);
  font-weight: 400;
  letter-spacing: 4px;
  margin-bottom: 32px;
}

.hero__cta {
  display: inline-block;
  font-size: 13px;
  letter-spacing: 3px;
  padding: 16px 48px;
  border: 1px solid var(--black);
  transition: var(--transition);
}

.hero__cta:hover {
  background: var(--black);
  color: var(--white);
}

/* ─── Brands Bar ─── */
.brands-bar {
  padding: 60px 40px;
  border-bottom: 1px solid var(--light-bg);
}

.brands-bar__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 48px;
  flex-wrap: wrap;
}

.brands-bar__logo {
  font-family: var(--font-display);
  font-size: 18px;
  letter-spacing: 3px;
  color: var(--gray);
  transition: color var(--transition);
}

.brands-bar__logo:hover {
  color: var(--black);
}

/* ─── Section Title ─── */
.section-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 400;
  letter-spacing: 4px;
  text-align: center;
  margin: 80px 0 48px;
}

/* ─── Product Grid ─── */
.product-grid {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

/* ─── Product Card ─── */
.product-card {
  display: block;
}

.product-card__img {
  aspect-ratio: 1;
  background: var(--light-bg);
  overflow: hidden;
  margin-bottom: 16px;
}

.product-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: var(--gray);
  letter-spacing: 1px;
}

.product-card__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 500ms ease;
}

.product-card:hover .product-card__img img {
  transform: scale(1.03);
}

.product-card__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-card__brand {
  font-size: 11px;
  color: var(--gray);
  letter-spacing: 2px;
}

.product-card__name {
  font-size: 14px;
}

.product-card__price {
  font-size: 14px;
  margin-top: 4px;
}

/* ─── CTA Banner ─── */
.cta-banner {
  max-width: var(--max-width);
  margin: 80px auto;
  padding: 60px 40px;
  text-align: center;
  background: var(--light-bg);
}

.cta-banner__text {
  font-size: 16px;
  margin-bottom: 24px;
  color: var(--gray);
}

/* ─── Buttons ─── */
.btn {
  display: inline-block;
  font-size: 13px;
  letter-spacing: 2px;
  padding: 16px 48px;
  transition: var(--transition);
}

.btn--primary {
  background: var(--black);
  color: var(--white);
}

.btn--primary:hover {
  background: #333;
}

.btn--secondary {
  background: var(--white);
  color: var(--black);
  border: 1px solid var(--black);
}

.btn--secondary:hover {
  background: var(--black);
  color: var(--white);
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 24px;
    gap: 20px;
  }

  .brands-bar {
    padding: 40px 24px;
  }

  .brands-bar__inner {
    gap: 24px;
  }

  .cta-banner {
    margin: 60px 24px;
    padding: 40px 24px;
  }
}
```

**Step 3: 브라우저 확인**

Expected: 히어로 섹션, 브랜드 바, 신상품 그리드, CTA 배너 표시. 반응형 동작 확인.

**Step 4: 커밋**

```bash
git add js/pages/home.js css/style.css
git commit -m "feat: home page with hero, brands bar, new arrivals, CTA"
```

---

### Task 4: 브랜드 목록 페이지 (Brands)

**Files:**
- Modify: `js/pages/brands.js`
- Modify: `css/style.css`

**Step 1: brands.js 구현**

`js/pages/brands.js`:
```js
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
```

**Step 2: 브랜드 페이지 CSS 추가**

```css
/* ─── Page Header ─── */
.page-header {
  text-align: center;
  padding: 60px 40px;
}

.page-header__title {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 400;
  letter-spacing: 6px;
  margin-bottom: 12px;
}

.page-header__subtitle {
  font-size: 14px;
  color: var(--gray);
}

/* ─── Brands Grid ─── */
.brands-grid {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}

.brand-card {
  display: block;
}

.brand-card__img {
  position: relative;
  aspect-ratio: 3 / 2;
  background: var(--light-bg);
  overflow: hidden;
  margin-bottom: 16px;
}

.brand-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 24px;
  letter-spacing: 4px;
  color: var(--gray);
}

.brand-card__overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition);
}

.brand-card__overlay span {
  color: var(--white);
  font-size: 13px;
  letter-spacing: 3px;
}

.brand-card:hover .brand-card__overlay {
  opacity: 1;
}

.brand-card__name {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 3px;
  margin-bottom: 4px;
}

.brand-card__desc {
  font-size: 13px;
  color: var(--gray);
}

@media (max-width: 768px) {
  .brands-grid {
    grid-template-columns: 1fr;
    padding: 0 24px;
  }

  .page-header {
    padding: 40px 24px;
  }
}
```

**Step 3: 브라우저 확인**

Expected: `#brands` 접속 시 2열 브랜드 카드 그리드 표시, hover 시 오버레이, 클릭 시 `#shop?brand=xxx`로 이동

**Step 4: 커밋**

```bash
git add js/pages/brands.js css/style.css
git commit -m "feat: brands page with grid and hover overlay"
```

---

### Task 5: 상품 목록 페이지 (Shop)

**Files:**
- Modify: `js/pages/shop.js`
- Modify: `css/style.css`

**Step 1: shop.js 구현**

`js/pages/shop.js`:
```js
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
```

**Step 2: Shop 페이지 CSS 추가**

```css
/* ─── Shop Filters ─── */
.shop {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 40px;
}

.shop__filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--light-bg);
}

.filter-tabs {
  display: flex;
  gap: 24px;
}

.filter-tab {
  font-size: 13px;
  letter-spacing: 1px;
  color: var(--gray);
  padding: 8px 0;
  position: relative;
  transition: color var(--transition);
}

.filter-tab--active,
.filter-tab:hover {
  color: var(--black);
}

.filter-tab--active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--black);
}

.filter-selects {
  display: flex;
  gap: 16px;
}

.filter-select {
  font-family: var(--font-body);
  font-size: 13px;
  padding: 8px 32px 8px 12px;
  border: 1px solid #ddd;
  background: var(--white);
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  cursor: pointer;
}

.shop__empty {
  grid-column: 1 / -1;
  text-align: center;
  padding: 80px 0;
  color: var(--gray);
  font-size: 14px;
}

.shop .product-grid {
  max-width: none;
  padding: 0;
}

@media (max-width: 768px) {
  .shop {
    padding: 0 24px;
  }

  .shop__filters {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .filter-tabs {
    overflow-x: auto;
    width: 100%;
    gap: 16px;
  }

  .filter-selects {
    width: 100%;
  }

  .filter-select {
    flex: 1;
  }
}
```

**Step 3: app.js에서 initShop 호출**

`js/app.js`의 router 함수에서 shop 페이지 렌더링 후 `initShop()` 호출 추가.

```js
import { renderShop, initShop } from './pages/shop.js';
```

router 함수 내 렌더링 후:
```js
if (routeKey === 'shop') initShop();
```

**Step 4: 브라우저 확인**

Expected: `#shop` 접속 시 필터 탭 + 상품 그리드 표시. 카테고리 클릭, 브랜드/정렬 변경 시 URL 해시 업데이트 + 필터링 동작.

**Step 5: 커밋**

```bash
git add js/pages/shop.js js/app.js css/style.css
git commit -m "feat: shop page with category/brand filters and sorting"
```

---

### Task 6: 상품 상세 페이지 (Product Detail)

**Files:**
- Modify: `js/pages/product.js`
- Modify: `css/style.css`

**Step 1: product.js 구현**

`js/pages/product.js`:
```js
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
```

**Step 2: 상품 상세 CSS 추가**

```css
/* ─── Product Detail ─── */
.product-detail {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 20px 40px 80px;
}

.product-detail__back {
  display: inline-block;
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--gray);
  margin-bottom: 40px;
  transition: color var(--transition);
}

.product-detail__back:hover {
  color: var(--black);
}

.product-detail__layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

/* Gallery */
.gallery__main {
  aspect-ratio: 1;
  background: var(--light-bg);
  overflow: hidden;
}

.gallery__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--gray);
  letter-spacing: 1px;
}

.gallery__dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}

.gallery__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ddd;
  transition: background var(--transition);
}

.gallery__dot--active {
  background: var(--black);
}

/* Info */
.product-detail__brand {
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--gray);
  transition: color var(--transition);
}

.product-detail__brand:hover {
  color: var(--black);
}

.product-detail__name {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 400;
  letter-spacing: 1px;
  margin: 12px 0 20px;
}

.product-detail__price {
  font-size: 18px;
  margin-bottom: 24px;
}

.product-detail__desc {
  font-size: 14px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 40px;
}

.product-detail__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn--full {
  width: 100%;
  text-align: center;
}

@media (max-width: 768px) {
  .product-detail {
    padding: 20px 24px 120px;
  }

  .product-detail__layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .product-detail__actions {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 16px 24px;
    background: var(--white);
    box-shadow: 0 -1px 0 rgba(0, 0, 0, 0.08);
    z-index: 50;
  }
}
```

**Step 3: 브라우저 확인**

Expected: `#product/gucci-marmont-bag` 접속 시 2컬럼 레이아웃, 카카오톡/전화 문의 버튼 동작, 모바일에서 CTA 하단 고정

**Step 4: 커밋**

```bash
git add js/pages/product.js css/style.css
git commit -m "feat: product detail page with gallery and inquiry CTAs"
```

---

### Task 7: 스크롤 애니메이션 + 최종 마무리

**Files:**
- Modify: `js/app.js`
- Modify: `css/style.css`

**Step 1: Intersection Observer 기반 스크롤 애니메이션**

`js/app.js`에 추가:
```js
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card, .brand-card, .cta-banner, .section-title').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
}
```

router 함수에서 렌더링 완료 후 `initScrollAnimations()` 호출 추가.

**Step 2: 애니메이션 CSS**

```css
/* ─── Scroll Animations ─── */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 600ms ease, transform 600ms ease;
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

**Step 3: placeholder 이미지 개선**

히어로에 그라디언트 배경 추가 (이미지 없을 때):
```css
.hero {
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
}
```

**Step 4: 전체 브라우저 테스트**

확인 항목:
- [ ] 메인 → 브랜드 → 상품목록 → 상품상세 네비게이션 동작
- [ ] 필터/정렬 동작
- [ ] 브랜드 카드 클릭 → 필터된 Shop 이동
- [ ] 카카오톡/전화 문의 링크 동작
- [ ] 모바일 반응형 (768px 이하)
- [ ] 스크롤 애니메이션 동작
- [ ] 헤더 스크롤 축소

**Step 5: 최종 커밋**

```bash
git add -A
git commit -m "feat: scroll animations and final polish"
```

---

## 요약

| Task | 내용 | 예상 시간 |
|------|------|----------|
| 1 | 프로젝트 구조 + SPA 라우터 + 샘플 데이터 | ~10분 |
| 2 | 헤더/푸터 컴포넌트 (반응형 네비) | ~8분 |
| 3 | 메인 페이지 (히어로, 브랜드바, 신상품, CTA) | ~8분 |
| 4 | 브랜드 목록 페이지 | ~5분 |
| 5 | 상품 목록 + 필터/정렬 | ~10분 |
| 6 | 상품 상세 페이지 | ~8분 |
| 7 | 스크롤 애니메이션 + 최종 마무리 | ~5분 |
