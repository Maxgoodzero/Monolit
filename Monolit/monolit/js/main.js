const getCart = () => JSON.parse(localStorage.getItem('monolit_cart') || '[{"name":"Цемент М500 (25 кг)","price":185,"qty":2},{"name":"Шпаклівка фінішна (20 кг)","price":340,"qty":1}]');
const saveCart = (c) => localStorage.setItem('monolit_cart', JSON.stringify(c));
const updateBadge = () => {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCart().reduce((s, i) => s + i.qty, 0);
};
updateBadge();
const burger = document.getElementById('burger-btn');
const nav = document.getElementById('main-nav');
if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('open'));
const qtyVal = document.getElementById('qty-val');
if (qtyVal) {
  document.getElementById('qty-minus').onclick = () => { if (+qtyVal.value > 1) qtyVal.value = +qtyVal.value - 1; };
  document.getElementById('qty-plus').onclick = () => { qtyVal.value = +qtyVal.value + 1; };
}
const mainImg = document.getElementById('main-product-img');
if (mainImg) {
  document.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.thumb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.dataset.src;
    });
  });
}
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const cart = getCart();
    const name = btn.dataset.name;
    const price = +btn.dataset.price;
    const qty = btn.dataset.qty && qtyVal ? +qtyVal.value : 1;
    const item = cart.find(i => i.name === name);
    if (item) item.qty += qty; else cart.push({ name, price, qty });
    saveCart(cart);
    updateBadge();
    btn.textContent = 'Додано ✓';
    setTimeout(() => btn.textContent = btn.dataset.qty ? 'У кошик' : 'Купити', 1000);
  });
});
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-panel').forEach(e => e.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});
const filterCatalog = (query = '') => {
  const catEl = document.getElementById('filter-cat');
  const priceEl = document.getElementById('filter-price');
  if (!catEl) return;
  const cat = catEl.value;
  const maxP = +priceEl.value || Infinity;
  const q = query.trim().toLowerCase();
  document.querySelectorAll('#catalog-grid .product-card').forEach(card => {
    const okCat = cat === 'all' || card.dataset.cat === cat;
    const okPrice = +card.dataset.price <= maxP;
    const okQuery = !q || card.textContent.toLowerCase().includes(q);
    card.style.display = (okCat && okPrice && okQuery) ? 'flex' : 'none';
  });
};
const applyFilter = document.getElementById('apply-filter');
if (applyFilter) {
  applyFilter.addEventListener('click', () => filterCatalog());
  const params = new URLSearchParams(window.location.search);
  if (params.get('cat')) document.getElementById('filter-cat').value = params.get('cat');
  filterCatalog(params.get('q') || '');
}
const cartItemsEl = document.getElementById('cart-items');
const renderCart = () => {
  if (!cartItemsEl) return;
  const cart = getCart();
  cartItemsEl.innerHTML = cart.length ? cart.map((i, idx) => `<div class="cart-item"><span>${i.name} × ${i.qty}</span><strong>${i.price * i.qty} грн</strong><button class="btn-outline" onclick="removeItem(${idx})">✕</button></div>`).join('') : '<p class="muted">Кошик порожній</p>';
  document.getElementById('summary-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('summary-total').textContent = cart.reduce((s, i) => s + i.price * i.qty, 0) + ' грн';
};
window.removeItem = (idx) => {
  const cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
  updateBadge();
  renderCart();
};
renderCart();
const clearBtn = document.getElementById('clear-cart');
if (clearBtn) clearBtn.onclick = () => { saveCart([]); updateBadge(); renderCart(); };
const orderForm = document.getElementById('order-form');
if (orderForm) orderForm.onsubmit = (e) => { e.preventDefault(); alert('Замовлення успішно оформлено!'); saveCart([]); updateBadge(); renderCart(); orderForm.reset(); };
const contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.onsubmit = (e) => { e.preventDefault(); alert('Повідомлення надіслано!'); contactForm.reset(); };
