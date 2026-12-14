const store = {
  get: (k, def) => JSON.parse(localStorage.getItem(k) || JSON.stringify(def)),
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};
const getCart = () => store.get('monolit_cart', [{ id: 'cement-m500', qty: 2 }, { id: 'shpaklivka-knauf', qty: 1 }]);
const saveCart = (c) => store.set('monolit_cart', c);
const getWish = () => store.get('monolit_wish', ['drill-pro-18v']);
const saveWish = (w) => store.set('monolit_wish', w);
const getCompare = () => store.get('monolit_compare', []);
const saveCompare = (c) => store.set('monolit_compare', c);
const findProduct = (id) => PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

const toast = (msg) => {
  const wrap = document.getElementById('toast-container');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2600);
};

const updateHeaderBadges = () => {
  const cEl = document.getElementById('cart-count');
  const wEl = document.getElementById('wish-count');
  const cmpEl = document.getElementById('compare-count');
  if (cEl) cEl.textContent = getCart().reduce((s, i) => s + i.qty, 0);
  if (wEl) wEl.textContent = getWish().length;
  if (cmpEl) cmpEl.textContent = getCompare().length;
};
updateHeaderBadges();

// Theme toggle
const themeBtn = document.getElementById('theme-toggle');
if (localStorage.getItem('monolit_theme') === 'dark') {
  document.body.classList.add('dark');
  if (themeBtn) themeBtn.textContent = '☀️';
}
if (themeBtn) {
  themeBtn.onclick = () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('monolit_theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
  };
}

// Burger & Back to top
const burger = document.getElementById('burger-btn');
const nav = document.getElementById('main-nav');
if (burger && nav) burger.onclick = () => nav.classList.toggle('open');
const backTop = document.getElementById('back-top');
if (backTop) {
  window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 300));
  backTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Live search
const searchInput = document.getElementById('live-search');
const searchRes = document.getElementById('search-results');
if (searchInput && searchRes) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) { searchRes.classList.remove('show'); return; }
    const hits = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 5);
    searchRes.innerHTML = hits.length
      ? hits.map(p => `<a href="product.html?id=${p.id}" class="sr-item"><img src="${p.imgs[0]}" alt=""><div><strong>${p.name}</strong><div class="muted">${p.price} грн</div></div></a>`).join('')
      : '<div class="sr-item muted">Нічого не знайдено</div>';
    searchRes.classList.add('show');
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search-wrap')) searchRes.classList.remove('show'); });
}

// Cart / Wish / Compare actions
const addToCart = (id, qty = 1) => {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += qty; else cart.push({ id, qty });
  saveCart(cart);
  updateHeaderBadges();
  toast(`Додано у кошик: ${findProduct(id).name} (${qty} шт.)`);
};
const toggleWish = (id) => {
  let w = getWish();
  if (w.includes(id)) { w = w.filter(x => x !== id); toast('Видалено з обраного'); }
  else { w.push(id); toast('Додано в обране ❤️'); }
  saveWish(w);
  updateHeaderBadges();
  syncToolButtons();
  renderWishlist();
};
const toggleCompare = (id) => {
  let c = getCompare();
  if (c.includes(id)) { c = c.filter(x => x !== id); toast('Прибрано з порівняння'); }
  else if (c.length >= 3) { toast('Можна порівнювати максимум 3 товари'); return; }
  else { c.push(id); toast('Додано до порівняння ⚖️'); }
  saveCompare(c);
  updateHeaderBadges();
  syncToolButtons();
};

const cardHTML = (p) => {
  const w = getWish().includes(p.id) ? 'active' : '';
  const c = getCompare().includes(p.id) ? 'active' : '';
  return `<article class="product-card">
    ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
    <div class="card-tools">
      <button class="tool-btn wish-btn ${w}" data-id="${p.id}" title="В обране">♥</button>
      <button class="tool-btn cmp-btn ${c}" data-id="${p.id}" title="Порівняти">⚖</button>
    </div>
    <a href="product.html?id=${p.id}" class="product-img"><img src="${p.imgs[0]}" alt="${p.name}"></a>
    <div class="card-body">
      <span class="muted">${p.brand} • ★ ${p.rating}</span>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="price-box">
        <span class="price">${p.price} грн</span>
        ${p.oldPrice ? `<span class="old-price">${p.oldPrice} грн</span>` : ''}
      </div>
      <button class="btn-accent full buy-btn" data-id="${p.id}" style="margin-top:8px">Купити</button>
    </div>
  </article>`;
};

const syncToolButtons = () => {
  const w = getWish();
  const c = getCompare();
  document.querySelectorAll('.wish-btn').forEach(b => b.classList.toggle('active', w.includes(b.dataset.id)));
  document.querySelectorAll('.cmp-btn').forEach(b => b.classList.toggle('active', c.includes(b.dataset.id)));
};

document.addEventListener('click', (e) => {
  const buy = e.target.closest('.buy-btn');
  if (buy) { addToCart(buy.dataset.id, 1); return; }
  const wb = e.target.closest('.wish-btn');
  if (wb) { toggleWish(wb.dataset.id); return; }
  const cb = e.target.closest('.cmp-btn');
  if (cb) { toggleCompare(cb.dataset.id); return; }
});

// Compare Modal
const cmpModal = document.getElementById('compare-modal');
const openCmp = document.getElementById('open-compare');
const closeCmp = document.getElementById('close-compare');
if (openCmp && cmpModal) {
  openCmp.onclick = () => {
    const ids = getCompare();
    const body = document.getElementById('compare-body');
    if (!ids.length) {
      body.innerHTML = '<p class="muted">Список порівняння порожній. Натисніть ⚖ на картці товару.</p>';
    } else {
      const items = ids.map(findProduct);
      body.innerHTML = `<table class="specs-table">
        <tr><th>Параметр</th>${items.map(p => `<th><a href="product.html?id=${p.id}">${p.name}</a></th>`).join('')}</tr>
        <tr><td>Ціна</td>${items.map(p => `<td><strong>${p.price} грн</strong></td>`).join('')}</tr>
        <tr><td>Бренд</td>${items.map(p => `<td>${p.brand}</td>`).join('')}</tr>
        <tr><td>Рейтинг</td>${items.map(p => `<td>★ ${p.rating}</td>`).join('')}</tr>
        <tr><td>Категорія</td>${items.map(p => `<td>${p.catName}</td>`).join('')}</tr>
        <tr><td>Дія</td>${items.map(p => `<td><button class="btn-accent buy-btn" data-id="${p.id}">Купити</button></td>`).join('')}</tr>
      </table><button class="btn-outline" style="margin-top:12px" id="clear-cmp">Очистити порівняння</button>`;
      document.getElementById('clear-cmp').onclick = () => { saveCompare([]); updateHeaderBadges(); syncToolButtons(); cmpModal.classList.remove('open'); };
    }
    cmpModal.classList.add('open');
  };
  closeCmp.onclick = () => cmpModal.classList.remove('open');
}

// Quick order modal
const qModal = document.getElementById('quick-modal');
const closeQuick = document.getElementById('close-quick');
if (closeQuick && qModal) {
  closeQuick.onclick = () => qModal.classList.remove('open');
  document.getElementById('quick-form').onsubmit = (e) => {
    e.preventDefault();
    qModal.classList.remove('open');
    e.target.reset();
    toast('Заявку прийнято! Менеджер зателефонує за 5 хв.');
  };
}

// Home page hits
const homeHits = document.getElementById('home-hits');
if (homeHits) {
  const hits = PRODUCTS.filter(p => p.badge).slice(0, 8);
  homeHits.innerHTML = hits.map(cardHTML).join('');
}

// Catalog page
const catGrid = document.getElementById('catalog-grid');
if (catGrid) {
  const params = new URLSearchParams(window.location.search);
  const catSel = document.getElementById('filter-cat');
  const brandSel = document.getElementById('filter-brand');
  const minIn = document.getElementById('filter-min');
  const maxIn = document.getElementById('filter-max');
  const saleChk = document.getElementById('filter-sale');
  const sortSel = document.getElementById('sort-select');
  if (params.get('cat')) catSel.value = params.get('cat');
  if (params.get('sale')) saleChk.checked = true;
  if (params.get('q') && searchInput) searchInput.value = params.get('q');

  const renderCatalog = () => {
    const q = (params.get('q') || '').trim().toLowerCase();
    const minP = +minIn.value || 0;
    const maxP = +maxIn.value || Infinity;
    let list = PRODUCTS.filter(p => {
      if (catSel.value !== 'all' && p.cat !== catSel.value) return false;
      if (brandSel.value !== 'all' && p.brand !== brandSel.value) return false;
      if (p.price < minP || p.price > maxP) return false;
      if (saleChk.checked && !p.oldPrice) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortSel.value === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortSel.value === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortSel.value === 'rating') list.sort((a, b) => b.rating - a.rating);
    document.getElementById('catalog-counter').textContent = `(${list.length})`;
    catGrid.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="card">За обраними фільтрами товарів не знайдено.</div>';
  };
  renderCatalog();
  document.getElementById('apply-filter').onclick = renderCatalog;
  sortSel.onchange = renderCatalog;
  document.getElementById('reset-filter').onclick = () => {
    catSel.value = 'all'; brandSel.value = 'all'; minIn.value = ''; maxIn.value = ''; saleChk.checked = false;
    window.history.replaceState({}, '', 'catalog.html');
    params.delete('q');
    renderCatalog();
  };
  const vGrid = document.getElementById('view-grid');
  const vList = document.getElementById('view-list');
  vGrid.onclick = () => { catGrid.classList.remove('list-view'); vGrid.classList.add('active'); vList.classList.remove('active'); };
  vList.onclick = () => { catGrid.classList.add('list-view'); vList.classList.add('active'); vGrid.classList.remove('active'); };
}

// Product detail page
const prodDetail = document.getElementById('product-detail');
if (prodDetail) {
  const id = new URLSearchParams(window.location.search).get('id') || PRODUCTS[0].id;
  const p = findProduct(id);
  document.title = `${p.name} — Моноліт`;
  document.getElementById('product-breadcrumbs').innerHTML = `<a href="index.html">Головна</a> / <a href="catalog.html">Каталог</a> / <a href="catalog.html?cat=${p.cat}">${p.catName}</a> / ${p.name}`;
  prodDetail.innerHTML = `
    <div class="product-gallery">
      <div class="product-img large"><img id="main-product-img" src="${p.imgs[0]}" alt="${p.name}"></div>
      <div class="thumbs">${p.imgs.map((src, i) => `<button type="button" class="thumb ${i === 0 ? 'active' : ''}" data-src="${src}"><img src="${src}" alt="Фото ${i + 1}"></button>`).join('')}</div>
    </div>
    <div class="product-info">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <h1>${p.name}</h1>
      <p class="muted">Код: ${p.code} • Бренд: ${p.brand} • ★ ${p.rating} • <span class="in-stock">Є в наявності</span></p>
      <div class="price-box" style="margin:12px 0">
        <span class="price big">${p.price} грн</span>
        ${p.oldPrice ? `<span class="old-price">${p.oldPrice} грн</span>` : ''}
      </div>
      <div class="buy-row">
        <div class="qty">
          <button type="button" id="qty-minus">-</button>
          <input type="text" id="qty-val" value="1" readonly>
          <button type="button" id="qty-plus">+</button>
        </div>
        <button class="btn-accent" id="add-detail-cart">У кошик</button>
        <button class="icon-btn wish-btn ${getWish().includes(p.id) ? 'active' : ''}" data-id="${p.id}">♥</button>
        <button class="icon-btn cmp-btn ${getCompare().includes(p.id) ? 'active' : ''}" data-id="${p.id}">⚖</button>
      </div>
      <button class="btn-outline full" id="open-quick-btn">Швидке замовлення в 1 клік</button>
    </div>`;

  const mainImg = document.getElementById('main-product-img');
  document.querySelectorAll('.thumb').forEach(b => b.onclick = () => {
    document.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    mainImg.src = b.dataset.src;
  });
  const qv = document.getElementById('qty-val');
  document.getElementById('qty-minus').onclick = () => { if (+qv.value > 1) qv.value = +qv.value - 1; };
  document.getElementById('qty-plus').onclick = () => { qv.value = +qv.value + 1; };
  document.getElementById('add-detail-cart').onclick = () => addToCart(p.id, +qv.value);
  document.getElementById('open-quick-btn').onclick = () => {
    document.getElementById('quick-product-name').textContent = `${p.name} — ${p.price} грн`;
    qModal.classList.add('open');
  };

  document.getElementById('tab-specs').innerHTML = `<table class="specs-table">${Object.entries(p.specs).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`;
  document.getElementById('tab-desc').innerHTML = `<p>${p.desc}</p>`;

  const getReviews = () => [...p.reviews, ...store.get('monolit_rev_' + p.id, [])];
  const renderReviews = () => {
    const list = getReviews();
    document.getElementById('rev-count').textContent = list.length;
    document.getElementById('reviews-list').innerHTML = list.map(r => `<div class="review-item"><strong>${r.author}</strong> <span class="rating">${'★'.repeat(r.rating)}</span><p style="margin-top:4px">${r.text}</p></div>`).join('');
  };
  renderReviews();
  document.getElementById('review-form').onsubmit = (e) => {
    e.preventDefault();
    const saved = store.get('monolit_rev_' + p.id, []);
    saved.push({ author: document.getElementById('rev-author').value, rating: +document.getElementById('rev-rating').value, text: document.getElementById('rev-text').value });
    store.set('monolit_rev_' + p.id, saved);
    e.target.reset();
    renderReviews();
    toast('Дякуємо! Відгук опубліковано.');
  };
  document.querySelectorAll('.tab-btn').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('.tab-btn, .tab-panel').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
  const rel = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).slice(0, 4);
  document.getElementById('related-products').innerHTML = (rel.length ? rel : PRODUCTS.slice(0, 4)).map(cardHTML).join('');
}

// Calculator page
const calcBtn = document.getElementById('calc-btn');
if (calcBtn) {
  const runCalc = () => {
    const id = document.getElementById('calc-material').value;
    const area = Math.max(1, +document.getElementById('calc-area').value || 1);
    const layer = Math.max(1, +document.getElementById('calc-layer').value || 1);
    const reserve = document.getElementById('calc-reserve').checked ? 1.1 : 1;
    const p = findProduct(id);
    let units = 1;
    let unitLabel = 'шт.';
    if (id === 'cement-m500') { units = Math.ceil((area * (layer / 10) * 6.5 * reserve) / 25); unitLabel = 'мішків (25 кг)'; }
    if (id === 'shpaklivka-knauf') { units = Math.ceil((area * layer * 1.1 * reserve) / 20); unitLabel = 'мішків (20 кг)'; }
    if (id === 'tile-glue-cm11') { units = Math.ceil((area * 3.5 * reserve) / 25); unitLabel = 'мішків (25 кг)'; }
    if (id === 'paint-interior-10l') { units = Math.ceil((area * Math.min(layer, 4) * 0.12 * reserve) / 10); unitLabel = 'відер (10 л)'; }
    if (id === 'mineral-wool-100') { units = Math.ceil((area * reserve) / 10); unitLabel = 'рулонів (10 м²)'; }
    const total = units * p.price;
    document.getElementById('calc-output').innerHTML = `
      <div class="calc-highlight">
        <div class="muted">${p.name}</div>
        <div style="font-size:24px;font-weight:700;margin:6px 0">Потрібно: ${units} ${unitLabel}</div>
        <div>Орієнтовна вартість: <strong>${total} грн</strong></div>
      </div>
      <button class="btn-accent" id="calc-add-cart">Додати ${units} шт. у кошик</button>`;
    document.getElementById('calc-add-cart').onclick = () => addToCart(id, units);
  };
  calcBtn.onclick = runCalc;
  runCalc();
}

// Cart page
const cartItemsEl = document.getElementById('cart-items');
let promoApplied = false;
const renderCart = () => {
  if (!cartItemsEl) return;
  const cart = getCart();
  const delSel = document.getElementById('ord-delivery');
  if (!cart.length) {
    cartItemsEl.innerHTML = '<p class="muted">Кошик порожній. <a href="catalog.html" class="link-accent">Перейти до каталогу</a></p>';
  } else {
    cartItemsEl.innerHTML = cart.map((item, idx) => {
      const p = findProduct(item.id);
      return `<div class="cart-item">
        <div class="cart-item-info">
          <img src="${p.imgs[0]}" alt="${p.name}">
          <div><strong><a href="product.html?id=${p.id}">${p.name}</a></strong><div class="muted">${p.price} грн / шт.</div></div>
        </div>
        <div class="qty">
          <button onclick="changeCartQty(${idx}, -1)">-</button>
          <input type="text" value="${item.qty}" readonly>
          <button onclick="changeCartQty(${idx}, 1)">+</button>
        </div>
        <strong>${p.price * item.qty} грн</strong>
        <button class="icon-btn" onclick="removeCartItem(${idx})">✕</button>
      </div>`;
    }).join('');
  }
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const sub = cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
  const disc = promoApplied ? Math.round(sub * 0.1) : 0;
  const afterDisc = sub - disc;
  const isDelivery = delSel && delSel.value.includes('Вантажна');
  const ship = !sub ? 0 : (isDelivery && afterDisc < 3000 ? 300 : 0);
  document.getElementById('summary-count').textContent = count;
  document.getElementById('summary-sub').textContent = sub + ' грн';
  document.getElementById('discount-row').style.display = promoApplied ? 'flex' : 'none';
  document.getElementById('summary-disc').textContent = '-' + disc + ' грн';
  document.getElementById('summary-ship').textContent = ship ? ship + ' грн' : 'Безкоштовно';
  document.getElementById('summary-total').textContent = (afterDisc + ship) + ' грн';

  const shipBar = document.getElementById('free-ship-bar');
  if (shipBar) {
    const pct = Math.min(100, Math.round((afterDisc / 3000) * 100));
    shipBar.innerHTML = afterDisc >= 3000
      ? `<strong>🎉 Вітаємо! Для вашого замовлення діє безкоштовна доставка.</strong><div class="progress-track"><div class="progress-fill" style="width:100%"></div></div>`
      : `<span>До безкоштовної доставки залишилось <strong>${3000 - afterDisc} грн</strong></span><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  }
};
window.changeCartQty = (idx, delta) => {
  const cart = getCart();
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart(cart); updateHeaderBadges(); renderCart();
};
window.removeCartItem = (idx) => {
  const cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart); updateHeaderBadges(); renderCart();
};
if (cartItemsEl) {
  renderCart();
  document.getElementById('ord-delivery').onchange = renderCart;
  document.getElementById('clear-cart').onclick = () => { saveCart([]); updateHeaderBadges(); renderCart(); toast('Кошик очищено'); };
  document.getElementById('apply-promo').onclick = () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    if (code === 'MONOLIT10') { promoApplied = true; renderCart(); toast('Промокод MONOLIT10 застосовано (-10%)!'); }
    else toast('Невірний промокод. Спробуйте MONOLIT10');
  };
  document.getElementById('order-form').onsubmit = (e) => {
    e.preventDefault();
    const cart = getCart();
    if (!cart.length) { toast('Додайте товари до кошика'); return; }
    const total = document.getElementById('summary-total').textContent;
    const orders = store.get('monolit_orders', [
      { id: '#1048', date: '05.12.2026', total: '1 850 грн', status: 'Виконано' },
      { id: '#1052', date: '08.12.2026', total: '710 грн', status: 'В обробці' }
    ]);
    const today = new Date().toLocaleDateString('uk-UA');
    orders.unshift({ id: '#' + (1053 + orders.length), date: today, total, status: 'Нове' });
    store.set('monolit_orders', orders);
    saveCart([]); promoApplied = false; updateHeaderBadges(); renderCart(); e.target.reset();
    toast('Замовлення успішно оформлено! Перевірте історію в кабінеті.');
  };
}

// Account page
const renderWishlist = () => {
  const grid = document.getElementById('wishlist-grid');
  if (!grid) return;
  const items = getWish().map(findProduct);
  grid.innerHTML = items.length ? items.map(cardHTML).join('') : '<p class="muted">Список обраного порожній.</p>';
};
const ordersWrap = document.getElementById('orders-table-wrap');
if (ordersWrap) {
  const orders = store.get('monolit_orders', [
    { id: '#1048', date: '05.12.2026', total: '1 850 грн', status: 'Виконано' },
    { id: '#1052', date: '08.12.2026', total: '710 грн', status: 'В обробці' }
  ]);
  ordersWrap.innerHTML = `<table class="specs-table"><tr><th>№</th><th>Дата</th><th>Сума</th><th>Статус</th></tr>${orders.map(o => `<tr><td>${o.id}</td><td>${o.date}</td><td>${o.total}</td><td><span class="${o.status === 'Виконано' ? 'in-stock' : 'status-wait'}">${o.status}</span></td></tr>`).join('')}</table>`;
  renderWishlist();

  const prof = store.get('monolit_profile', { name: 'Максим Ващенко', phone: '+380971234567', email: 'client@monolit.ua', city: 'Сміла' });
  document.getElementById('prof-name').value = prof.name;
  document.getElementById('prof-phone').value = prof.phone;
  document.getElementById('prof-email').value = prof.email;
  document.getElementById('prof-city').value = prof.city;
  document.getElementById('profile-form').onsubmit = (e) => {
    e.preventDefault();
    store.set('monolit_profile', {
      name: document.getElementById('prof-name').value,
      phone: document.getElementById('prof-phone').value,
      email: document.getElementById('prof-email').value,
      city: document.getElementById('prof-city').value
    });
    toast('Профіль збережено');
  };

  const switchAcc = (tab) => {
    document.querySelectorAll('.account-menu li, .acc-panel').forEach(el => el.classList.remove('active'));
    document.querySelector(`.account-menu li[data-acc="${tab}"]`)?.classList.add('active');
    document.getElementById('acc-' + tab)?.classList.add('active');
  };
  document.querySelectorAll('.account-menu li').forEach(li => li.onclick = () => switchAcc(li.dataset.acc));
  if (window.location.hash === '#wishlist') switchAcc('wishlist');
}

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.onsubmit = (e) => { e.preventDefault(); toast('Повідомлення надіслано! Дякуємо за звернення.'); contactForm.reset(); };
