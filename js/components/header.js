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
