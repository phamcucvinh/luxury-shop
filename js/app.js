import { renderHeader, initHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderHome } from './pages/home.js';
import { renderBrands } from './pages/brands.js';
import { renderShop, initShop } from './pages/shop.js';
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

async function router() {
  const { path, params } = getRoute();
  const routeKey = path.split('/')[0];
  const render = routes[routeKey] || renderHome;

  const app = document.getElementById('app');
  app.classList.add('fade-out');

  await new Promise(r => setTimeout(r, 150));

  const content = await render(params, path);
  app.innerHTML = content;
  if (routeKey === 'shop') initShop();
  initScrollAnimations();
  app.classList.remove('fade-out');
  app.classList.add('fade-in');

  setTimeout(() => app.classList.remove('fade-in'), 300);
  window.scrollTo(0, 0);
}

function init() {
  document.getElementById('site-header').innerHTML = renderHeader();
  initHeader();
  document.getElementById('site-footer').innerHTML = renderFooter();

  window.addEventListener('hashchange', router);
  router();
}

document.addEventListener('DOMContentLoaded', init);
