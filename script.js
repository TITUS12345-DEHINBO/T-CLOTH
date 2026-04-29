/* ============================================================
   T CLOTH — script.js
   Full e-commerce: Auth, WhatsApp Orders, Cart, Wishlist,
   Search, Filters, Local Storage, Responsive interactions
   ============================================================ */

const WHATSAPP_NUMBER = '2348053950665';
const STORE_NAME = 'T CLOTH';

const KEYS = {
  USER: 'tcloth_user',
  USERS: 'tcloth_users',
  CART: 'tcloth_cart',
  WISHLIST: 'tcloth_wishlist',
  ORDERS: 'tcloth_orders'
};

/* ===== PRODUCTS DATA ===== */
const products = [
  { id:1, title:'Urban Elegance Tee', price:89.99, originalPrice:129.99, image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop', category:'mens', description:'Premium cotton blend t-shirt with modern design. Perfect for everyday wear with a sleek, minimalist aesthetic.', rating:4.8, reviews:125, isNew:true },
  { id:2, title:'Street Vibe Hoodie', price:79.99, originalPrice:119.99, image:'https://cdn.karmaloopassets.com/media/catalog/product/cache/image/1200x1200/e9c3970ab036de70892d86c6d221abfe/c/3/c3f9af516b67a52b14229a15416d2133.jpg', category:'mens', description:'Comfortable hoodie perfect for casual wear. Made with soft, breathable fabric for maximum comfort.', rating:4.6, reviews:98, isNew:false },
  { id:3, title:'Casual Comfort Jacket', price:69.99, originalPrice:99.99, image:'https://cdn.mos.cms.futurecdn.net/whowhatwear/posts/285294/comfortable-non-legging-outfits-285294-1580732616942-image.jpg?interlace=true&quality=70', category:'womens', description:'Lightweight jacket for all seasons. Versatile design that works with any outfit.', rating:4.7, reviews:112, isNew:false },
  { id:4, title:'Premium Fit Jeans', price:99.99, originalPrice:149.99, image:'https://5.imimg.com/data5/SELLER/Default/2023/4/298407817/FX/ZJ/OC/69111335/brand-quality-premium-denim-jeans-pant-1000x1000.jpg', category:'mens', description:'High-quality denim with perfect fit. Classic style that never goes out of fashion.', rating:4.9, reviews:156, isNew:false },
  { id:5, title:'Elegant Dress', price:119.99, originalPrice:179.99, image:'https://stylesatlife.com/wp-content/uploads/2018/04/15-Beautiful-Occasion-Dress-Designs-for-Men-and-Women.jpg', category:'womens', description:'Sophisticated dress for any occasion. Elegant design with premium fabric.', rating:4.8, reviews:142, isNew:true },
  { id:6, title:'Casual Shorts', price:49.99, originalPrice:79.99, image:'https://ae01.alicdn.com/kf/HTB1IbWiLVXXXXXUXFXXq6xXFXXXT/2016-New-brand-mens-shorts-print-casual-Men-s-shorts-fashion-cotton-shorts-homme-shorts-khaki.jpg', category:'mens', description:'Perfect shorts for summer. Comfortable and stylish for warm weather.', rating:4.5, reviews:87, isNew:false },
  { id:7, title:'Stylish Blouse', price:69.99, originalPrice:109.99, image:'https://i.pinimg.com/736x/68/c8/9d/68c89d55550bfb955120933fb8ba1b56.jpg', category:'womens', description:'Modern blouse with unique design. Perfect for work or casual outings.', rating:4.7, reviews:103, isNew:false },
  { id:8, title:'Premium Sweater', price:89.99, originalPrice:139.99, image:'https://img1.g-star.com/product/c_fill,f_auto,h_2000,q_80/v1662394622/D21367-B692-4287-M04/g-star-raw-premium-core-turtle-neck-knitted-sweater-green.jpg', category:'womens', description:'Cozy sweater for cold weather. Made with premium materials for warmth and comfort.', rating:4.6, reviews:95, isNew:false },
  { id:9, title:'Classic Polo', price:59.99, originalPrice:89.99, image:'https://boutiqueethica.com/wp-content/uploads/2024/02/polo-t-shirt-unisex-polo-unisexe-heather-grey-gris-attraction-ethica-671-v2.jpg', category:'mens', description:'Timeless polo shirt. A wardrobe essential that works for any occasion.', rating:4.4, reviews:76, isNew:false },
  { id:10, title:'Trendy Skirt', price:79.99, originalPrice:119.99, image:'https://i5.walmartimages.com/seo/qolati-Women-s-Elegant-Mesh-Midi-Skirts-Elastic-High-Waist-Tulle-A-Line-Skirt-Trendy-Solid-Color-High-Waist-Pleated-Skirt_05b24aed-2130-4cba-9194-d1f6ca613743.73efa06bfcbb43a1f04d542e26fd7f85.jpeg', category:'womens', description:'Fashion-forward skirt with modern design. Perfect for any season.', rating:4.7, reviews:118, isNew:false },
  { id:11, title:'Athletic Tank', price:39.99, originalPrice:59.99, image:'https://di2ponv0v5otw.cloudfront.net/posts/2025/02/28/67c1dab4f62533b710501062/m_67c1dab4f62533b710501063.jpg', category:'mens', description:'Breathable athletic wear. Perfect for workouts and active lifestyle.', rating:4.5, reviews:89, isNew:false },
  { id:12, title:'Casual Cardigan', price:99.99, originalPrice:149.99, image:'https://i5.walmartimages.com/seo/Boys-Girls-School-Uniform-Cardigan-Kids-Unisex-Long-Sleeve-Button-up-Sweater-V-Neck-Cotton-Plain-School-Cardigans-for-Girls-and-Boys-Age-2-13-Years_0430509f-3ac5-4e97-8d25-f798c6314497.914f6cbd40554faa13d8b44c6ab36ace.jpeg', category:'womens', description:'Versatile cardigan for layering. Perfect for transitional seasons.', rating:4.8, reviews:134, isNew:true },
  { id:13, title:'Leather Belt', price:34.99, originalPrice:54.99, image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', category:'accessories', description:'Genuine leather belt with classic buckle. A must-have wardrobe accessory.', rating:4.6, reviews:67, isNew:false },
  { id:14, title:'Sunglasses Classic', price:44.99, originalPrice:74.99, image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop', category:'accessories', description:'Stylish UV-protection sunglasses. Timeless design for all face shapes.', rating:4.5, reviews:89, isNew:true },
  { id:15, title:'Fashion Sneakers', price:89.99, originalPrice:134.99, image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', category:'sale', description:'Trendy sneakers with premium sole. Comfort meets style in every step.', rating:4.7, reviews:201, isNew:false },
  { id:16, title:'Floral Sundress', price:54.99, originalPrice:94.99, image:'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop', category:'sale', description:'Light and breezy floral sundress. Perfect for warm weather and casual outings.', rating:4.6, reviews:114, isNew:false }
];

/* ===== FOOTER MODAL CONTENT ===== */
const footerContent = {
  shipping: {
    content: `<h2>Shipping Information</h2>
      <p>We offer fast and reliable shipping across Nigeria and beyond.</p>
      <h3>Shipping Options:</h3>
      <ul>
        <li>Standard Delivery: 3-5 business days</li>
        <li>Express Delivery: 1-2 business days</li>
        <li>Same Day Delivery: Available in Lagos & Abuja</li>
        <li>Free Shipping: Orders over $100</li>
      </ul>
      <h3>Tracking:</h3>
      <p>All orders include tracking. You'll receive updates via WhatsApp once your order ships.</p>`
  },
  returns: {
    content: `<h2>Returns & Refunds</h2>
      <p>We want you completely satisfied. Returns are easy!</p>
      <h3>Return Policy:</h3>
      <ul>
        <li>30-day return window from purchase date</li>
        <li>Items must be unworn and in original condition</li>
        <li>Original tags must be attached</li>
        <li>Contact us via WhatsApp to initiate a return</li>
      </ul>
      <h3>Refund Process:</h3>
      <ul>
        <li>Refunds processed within 5-7 business days</li>
        <li>Exchanges available for different sizes/colors</li>
      </ul>`
  },
  faq: {
    content: `<h2>Frequently Asked Questions</h2>
      <h3>Q: How do I place an order?</h3>
      <p>A: Create an account, browse products, then click "Order via WhatsApp". We'll handle the rest!</p>
      <h3>Q: What payment methods do you accept?</h3>
      <p>A: Bank transfer, cash on delivery, and mobile money. All arranged via WhatsApp.</p>
      <h3>Q: How do I track my order?</h3>
      <p>A: You'll receive real-time updates via WhatsApp from our team.</p>
      <h3>Q: Do you ship internationally?</h3>
      <p>A: Yes! We ship to most countries. Contact us on WhatsApp for international rates.</p>
      <h3>Q: Is my data secure?</h3>
      <p>A: Absolutely. Your data is stored locally and never shared with third parties.</p>`
  },
  contact: {
    content: `<h2>Contact Us</h2>
      <p>We're always here to help!</p>
      <h3>📱 WhatsApp:</h3>
      <p>+234 805 395 0665 (Available 24/7)</p>
      <h3>📧 Email:</h3>
      <p>hello@tcloth.com</p>
      <h3>📍 Address:</h3>
      <p>123 Fashion Street, Style City, Nigeria</p>
      <h3>🕐 Business Hours:</h3>
      <p>Monday – Friday: 9AM – 6PM<br>Saturday – Sunday: 10AM – 4PM</p>`
  }
};

/* ===== STATE ===== */
let currentUser = null;
let cart = [];
let wishlist = [];
let orders = [];
let currentProduct = null;
let currentFilter = 'all';

/* ===== LOAD FROM STORAGE ===== */
function loadFromStorage() {
  try {
    currentUser = JSON.parse(localStorage.getItem(KEYS.USER)) || null;
    cart = JSON.parse(localStorage.getItem(KEYS.CART)) || [];
    wishlist = JSON.parse(localStorage.getItem(KEYS.WISHLIST)) || [];
    orders = JSON.parse(localStorage.getItem(KEYS.ORDERS)) || [];
    if (!localStorage.getItem(KEYS.USERS)) localStorage.setItem(KEYS.USERS, '[]');
  } catch(e) {
    cart = []; wishlist = []; orders = []; currentUser = null;
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(KEYS.USER, JSON.stringify(currentUser));
    localStorage.setItem(KEYS.CART, JSON.stringify(cart));
    localStorage.setItem(KEYS.WISHLIST, JSON.stringify(wishlist));
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  } catch(e) { console.warn('Storage error:', e); }
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  renderFeaturedProducts();
  renderTrendingProducts(products);
  updateBadges();
  updateAccountUI();
  initCursor();
  initScrollEffects();
  initAOS();
  initNavLinks();
  initQuantityControls();
  initForms();
});

/* ===== CURSOR ===== */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  if (!cursor || !dot) return;
  const isMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isMouse) return;
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });
  function animCursor() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    cursor.style.left = rx + 'px'; cursor.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
  document.addEventListener('mouseover', e => {
    const clickable = e.target.closest('a,button,input,select,.product-card,.category-card,.cat-btn');
    cursor.classList.toggle('hover', !!clickable);
  });
}

/* ===== SCROLL EFFECTS ===== */
function initScrollEffects() {
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (backToTop) backToTop.classList.toggle('show', window.scrollY > 400);
  });
}

/* ===== AOS (Animate on Scroll) ===== */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('aos-animate');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ===== NAV LINKS ===== */
function initNavLinks() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      closeMobileMenu();
    });
  });
}

/* ===== SCROLL TO TOP ===== */
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ===== HAMBURGER / MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    document.getElementById('mobileMenu').classList.toggle('open');
    document.getElementById('mobileOverlay').classList.toggle('active');
  });
}
function closeMobileMenu() {
  if (hamburger) hamburger.classList.remove('open');
  document.getElementById('mobileMenu')?.classList.remove('open');
  document.getElementById('mobileOverlay')?.classList.remove('active');
}

/* ===== SEARCH ===== */
const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchBarWrap = document.getElementById('searchBarWrap');
const searchCloseBtn = document.getElementById('searchCloseBtn');

if (searchToggleBtn) {
  searchToggleBtn.addEventListener('click', () => {
    searchBarWrap.classList.toggle('open');
    if (searchBarWrap.classList.contains('open')) {
      document.getElementById('searchInput')?.focus();
    }
  });
}
if (searchCloseBtn) {
  searchCloseBtn.addEventListener('click', () => {
    searchBarWrap.classList.remove('open');
    const si = document.getElementById('searchInput');
    if (si) si.value = '';
  });
}

const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') performSearch();
  });
}

function performSearch() {
  const q = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  if (!q) { showToast('Please enter a search term', 'warning'); return; }
  runSearch(q);
  searchBarWrap?.classList.remove('open');
}

function performMobileSearch() {
  const q = (document.getElementById('mobileSearchInput')?.value || '').trim().toLowerCase();
  if (!q) { showToast('Please enter a search term', 'warning'); return; }
  runSearch(q);
}

function runSearch(q) {
  const results = products.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
  const trendingTitle = document.getElementById('trendingTitle');
  if (trendingTitle) trendingTitle.textContent = `Results for "${q}" (${results.length})`;
  renderTrendingProducts(results.length ? results : []);
  if (!results.length) showToast('No products found for that search', 'info');
  document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
}

/* ===== ACCOUNT DROPDOWN ===== */
const accountBtn = document.getElementById('accountBtn');
const accountDropdown = document.getElementById('accountDropdown');
if (accountBtn) {
  accountBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    accountDropdown.classList.toggle('open');
  });
}
function closeDropdown() { accountDropdown?.classList.remove('open'); }
document.addEventListener('click', e => {
  if (accountDropdown && !accountDropdown.contains(e.target) && e.target !== accountBtn) {
    closeDropdown();
  }
});

/* ===== MODALS ===== */
function openModal(id) {
  document.getElementById(id)?.classList.add('active');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}
function closeModalOutside(e, id) {
  if (e.target.id === id) closeModal(id);
}
function switchModal(closeId, openId) {
  closeModal(closeId);
  setTimeout(() => openModal(openId), 200);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['loginModal','signupModal','authRequiredModal','footerModal'].forEach(closeModal);
    closeProductModal();
    closeCart();
    closeDropdown();
    closeMobileMenu();
  }
});

/* ===== AUTH — SIGNUP ===== */
function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupConfirm').value;

  if (!name || !email || !password || !confirm) { showToast('Please fill in all fields', 'error'); return; }
  if (password.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
  if (password !== confirm) { showToast('Passwords do not match', 'error'); return; }

  const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  if (users.some(u => u.email === email)) { showToast('Email already registered. Please sign in.', 'error'); return; }

  const newUser = {
    id: 'U-' + Date.now(),
    name, email, password,
    createdAt: new Date().toLocaleDateString('en-GB')
  };
  users.push(newUser);
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));

  currentUser = newUser;
  saveToStorage();
  updateAccountUI();
  closeModal('signupModal');
  showToast(`Welcome to T CLOTH, ${name}! 🎉`, 'success');
  document.getElementById('signupName').value = '';
  document.getElementById('signupEmail').value = '';
  document.getElementById('signupPassword').value = '';
  document.getElementById('signupConfirm').value = '';
}

/* ===== AUTH — LOGIN ===== */
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) { showToast('Please fill in all fields', 'error'); return; }

  const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    saveToStorage();
    updateAccountUI();
    closeModal('loginModal');
    showToast(`Welcome back, ${user.name}! 👋`, 'success');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
  } else {
    showToast('Invalid email or password', 'error');
    const pwInput = document.getElementById('loginPassword');
    pwInput.style.borderColor = '#ef4444';
    setTimeout(() => pwInput.style.borderColor = '', 2000);
  }
}

/* ===== LOGOUT ===== */
function logout() {
  currentUser = null;
  saveToStorage();
  updateAccountUI();
  closeDropdown();
  showToast('Logged out. See you soon! 👋', 'info');
}

/* ===== UPDATE ACCOUNT UI ===== */
function updateAccountUI() {
  const guestDrop = document.getElementById('guestDropdown');
  const userDrop = document.getElementById('userDropdown');
  const mobileAuth = document.getElementById('mobileMenuAuth');
  const mobileUser = document.getElementById('mobileMenuUser');

  if (currentUser) {
    if (guestDrop) guestDrop.style.display = 'none';
    if (userDrop) userDrop.style.display = 'block';
    const av = document.getElementById('dropAvatar');
    const dn = document.getElementById('dropName');
    const de = document.getElementById('dropEmail');
    if (av) av.textContent = currentUser.name.charAt(0).toUpperCase();
    if (dn) dn.textContent = currentUser.name;
    if (de) de.textContent = currentUser.email;
    if (mobileAuth) mobileAuth.style.display = 'none';
    if (mobileUser) {
      mobileUser.style.display = 'flex';
      const mg = document.getElementById('mobileGreeting');
      if (mg) mg.textContent = `Hi, ${currentUser.name}! 👋`;
    }
  } else {
    if (guestDrop) guestDrop.style.display = 'block';
    if (userDrop) userDrop.style.display = 'none';
    if (mobileAuth) mobileAuth.style.display = 'flex';
    if (mobileUser) mobileUser.style.display = 'none';
  }
}

/* ===== PASSWORD HELPERS ===== */
function togglePass(id, btn) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
  btn.textContent = input.type === 'password' ? '👁' : '🙈';
}

function checkStrength(val) {
  const bar = document.getElementById('pwStrength');
  if (!bar) return;
  let s = 0;
  if (val.length >= 6) s++;
  if (val.length >= 10) s++;
  if (/[A-Z]/.test(val)) s++;
  if (/[0-9]/.test(val)) s++;
  if (/[^A-Za-z0-9]/.test(val)) s++;
  const colors = ['','#ef4444','#f97316','#eab308','#22c55e','#16a34a'];
  const widths = ['0%','20%','40%','60%','80%','100%'];
  bar.style.background = colors[s] || '#252525';
  bar.style.width = widths[s];
}

/* ===== RENDER STARS ===== */
function renderStars(rating) {
  const full = Math.floor(rating);
  return '★'.repeat(full) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - full - (rating % 1 >= 0.5 ? 1 : 0));
}

/* ===== CREATE PRODUCT CARD ===== */
function createCard(product) {
  const disc = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const isWl = wishlist.some(w => w.id === product.id);
  const badge = product.isNew
    ? `<div class="product-new-badge">NEW</div>`
    : `<div class="product-discount-badge">-${disc}%</div>`;

  return `
    <div class="product-card" data-id="${product.id}" onclick="openProductModal(${product.id})">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.title}" loading="lazy"
             onerror="this.src='https://via.placeholder.com/400x500/1a1f3a/ff006e?text=T+CLOTH'">
        ${badge}
        <button class="product-wl-btn ${isWl ? 'active' : ''}"
          onclick="toggleWishlistItem(event, ${product.id})">${isWl ? '♥' : '♡'}</button>
      </div>
      <div class="product-info">
        <p class="product-cat">${product.category.toUpperCase()}</p>
        <h3 class="product-name">${product.title}</h3>
        <div class="product-stars">${renderStars(product.rating)} <span style="color:var(--text-faint);font-size:10px">(${product.reviews})</span></div>
        <div class="product-price-row">
          <span class="product-price">$${product.price}</span>
          <span class="product-orig">$${product.originalPrice}</span>
        </div>
        <div class="product-card-actions">
          <button class="btn-order-wa" onclick="quickOrderWA(event, ${product.id})">💬 Order WA</button>
          <button class="btn-add-cart" onclick="addToCartCard(event, ${product.id})">🛒</button>
        </div>
      </div>
    </div>`;
}

/* ===== RENDER FEATURED ===== */
function renderFeaturedProducts() {
  const el = document.getElementById('featuredGrid');
  if (!el) return;
  el.innerHTML = products.slice(0, 8).map(createCard).join('');
}

/* ===== RENDER TRENDING ===== */
function renderTrendingProducts(list = products) {
  const el = document.getElementById('trendingGrid');
  if (!el) return;
  if (!list.length) {
    el.innerHTML = `<div class="empty-state-msg" style="min-width:100%;grid-column:1/-1"><div class="ei">🔍</div><h3>No products found</h3><p>Try a different search or category</p></div>`;
    return;
  }
  el.innerHTML = list.map(createCard).join('');
}

/* ===== FILTER PRODUCTS ===== */
function filterProducts(category) {
  currentFilter = category;

  /* Fix active button matching using data-category attribute */
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.category === category);
  });

  const filtered = category === 'all' ? products : products.filter(p => p.category === category);

  const labels = { all:'All Products', mens:"Men's Collection", womens:"Women's Collection", accessories:'Accessories', sale:'Sale Items' };
  const trendingTitle = document.getElementById('trendingTitle');
  if (trendingTitle) trendingTitle.textContent = labels[category] || category;

  renderTrendingProducts(filtered);

  /* Scroll to trending section after render completes */
  setTimeout(() => {
    const section = document.getElementById('trending');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

/* ===== SORT PRODUCTS ===== */
function sortProducts() {
  const val = document.getElementById('sortSelect')?.value;
  let list = currentFilter === 'all' ? [...products] : products.filter(p => p.category === currentFilter);
  switch(val) {
    case 'price-low': list.sort((a,b) => a.price - b.price); break;
    case 'price-high': list.sort((a,b) => b.price - a.price); break;
    case 'rating': list.sort((a,b) => b.rating - a.rating); break;
  }
  renderTrendingProducts(list);
}

/* ===== OPEN PRODUCT MODAL ===== */
function openProductModal(productId) {
  currentProduct = products.find(p => p.id === productId);
  if (!currentProduct) return;

  const disc = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
  const isWl = wishlist.some(w => w.id === currentProduct.id);

  document.getElementById('modalImage').src = currentProduct.image;
  document.getElementById('modalCategory').textContent = currentProduct.category.toUpperCase();
  document.getElementById('modalTitle').textContent = currentProduct.title;
  document.getElementById('modalStars').textContent = renderStars(currentProduct.rating);
  document.getElementById('modalReviews').textContent = `(${currentProduct.reviews} reviews)`;
  document.getElementById('modalPrice').textContent = `$${currentProduct.price}`;
  document.getElementById('modalOriginalPrice').textContent = `$${currentProduct.originalPrice}`;
  document.getElementById('modalDiscount').textContent = `-${disc}%`;
  document.getElementById('modalDescription').textContent = currentProduct.description;
  document.getElementById('modalBadge').textContent = currentProduct.isNew ? 'NEW' : `-${disc}% OFF`;
  document.getElementById('quantityInput').value = 1;
  document.getElementById('sizeSelect').value = 'M';

  const favBtn = document.getElementById('saveFavBtn');
  if (favBtn) {
    favBtn.textContent = isWl ? '♥ SAVED' : '♡ SAVE';
    favBtn.classList.toggle('active', isWl);
  }

  document.getElementById('productModal').classList.add('active');
  document.getElementById('modalBackdrop').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  document.getElementById('productModal')?.classList.remove('active');
  document.getElementById('modalBackdrop')?.classList.remove('active');
  document.body.style.overflow = '';
}

/* ===== QUANTITY CONTROLS ===== */
function initQuantityControls() {
  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    const i = document.getElementById('quantityInput');
    if (i && parseInt(i.value) > 1) i.value = parseInt(i.value) - 1;
  });
  document.getElementById('qtyPlus')?.addEventListener('click', () => {
    const i = document.getElementById('quantityInput');
    if (i && parseInt(i.value) < 10) i.value = parseInt(i.value) + 1;
  });
}

/* ===== WHATSAPP ORDER ===== */
function buildWAMessage(product, qty, size) {
  const total = (product.price * qty).toFixed(2);
  const name = currentUser ? currentUser.name : '';
  return encodeURIComponent(
    `Hi, my name is *${name}*! 👋\n\n` +
    `I would like to order from *${STORE_NAME}*:\n\n` +
    `👕 *Product:* ${product.title}\n` +
    `📏 *Size:* ${size}\n` +
    `🔢 *Quantity:* ${qty}\n` +
    `💰 *Unit Price:* $${product.price}\n` +
    `💵 *Total:* $${total}\n\n` +
    `Please confirm availability and delivery details. Thank you!`
  );
}

function buildCartWAMessage() {
  if (!cart.length) return '';
  const name = currentUser ? currentUser.name : '';
  let msg = `Hi, my name is *${name}*! 👋\n\nI would like to order the following from *${STORE_NAME}*:\n\n`;
  let subtotal = 0;
  cart.forEach((item, i) => {
    const line = item.price * item.quantity;
    subtotal += line;
    msg += `${i+1}. *${item.title}*\n   Size: ${item.size} | Qty: ${item.quantity} × $${item.price} = $${line.toFixed(2)}\n\n`;
  });
  const shipping = subtotal > 0 ? 5 : 0;
  const total = subtotal + shipping;
  msg += `━━━━━━━━━━━━━━\n💰 *Subtotal:* $${subtotal.toFixed(2)}\n🚚 *Shipping:* $${shipping.toFixed(2)}\n💵 *TOTAL: $${total.toFixed(2)}*\n\nPlease confirm and arrange delivery. Thank you!`;
  return encodeURIComponent(msg);
}

/* Check login before ordering */
function requireLogin(callback) {
  if (!currentUser) {
    openModal('authRequiredModal');
    return false;
  }
  callback();
  return true;
}

/* Order from modal */
document.getElementById('orderWaBtn')?.addEventListener('click', () => {
  requireLogin(() => {
    if (!currentProduct) return;
    const qty = parseInt(document.getElementById('quantityInput').value) || 1;
    const size = document.getElementById('sizeSelect').value;
    const msg = buildWAMessage(currentProduct, qty, size);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    saveOrder([{ ...currentProduct, quantity: qty, size }]);
    closeProductModal();
    showToast('Opening WhatsApp... 💬', 'success');
  });
});

/* Quick order from card */
function quickOrderWA(e, productId) {
  e.stopPropagation();
  requireLogin(() => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const msg = buildWAMessage(product, 1, 'M');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    saveOrder([{ ...product, quantity: 1, size: 'M' }]);
    showToast('Opening WhatsApp... 💬', 'success');
  });
}

/* Cart checkout via WhatsApp */
function checkoutWhatsApp() {
  requireLogin(() => {
    if (!cart.length) { showToast('Your cart is empty!', 'warning'); return; }
    const msg = buildCartWAMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    const subtotal = cart.reduce((s,i) => s + i.price * i.quantity, 0);
    saveOrder([...cart]);
    cart = [];
    saveToStorage();
    updateBadges();
    renderCart();
    closeCart();
    showToast('Order sent via WhatsApp! 🎉', 'success');
  });
}

/* Save order to history */
function saveOrder(items) {
  const subtotal = items.reduce((s,i) => s + i.price * i.quantity, 0);
  const order = {
    id: 'ORD-' + Date.now(),
    userId: currentUser ? currentUser.id : 'guest',
    items,
    total: subtotal + 5,
    status: 'pending',
    date: new Date().toLocaleDateString('en-GB')
  };
  orders.push(order);
  saveToStorage();
}

/* ===== CART ===== */
function addToCartCard(e, productId) {
  e.stopPropagation();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  addToCart(product, 1, 'M');
}

document.getElementById('addToCartBtn')?.addEventListener('click', () => {
  if (!currentProduct) return;
  const qty = parseInt(document.getElementById('quantityInput').value) || 1;
  const size = document.getElementById('sizeSelect').value;
  addToCart(currentProduct, qty, size);
  closeProductModal();
});

function addToCart(product, qty, size) {
  const existing = cart.find(i => i.id === product.id && i.size === size);
  if (existing) existing.quantity += qty;
  else cart.push({ ...product, quantity: qty, size });
  saveToStorage();
  updateBadges();
  showToast(`${product.title} added to cart 🛒`, 'success');
  const badge = document.getElementById('cartCount');
  if (badge) { badge.style.transform = 'scale(1.6)'; setTimeout(() => badge.style.transform = '', 300); }
}

function openCart() {
  document.getElementById('cartSidebar')?.classList.add('active');
  document.getElementById('cartOverlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderCart();
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('active');
  document.getElementById('cartOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn')?.addEventListener('click', openCart);

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  if (!container) return;
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty-msg"><p>🛒</p><p>Your cart is empty</p><small style="color:var(--text-faint)">Add items to get started</small></div>`;
    document.getElementById('cartTotalDisplay').textContent = '$0.00';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/70/1a1f3a/ff006e?text=T'"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.title}</div>
        <div class="cart-item-meta">Size: ${item.size} | Qty: ${item.quantity}</div>
        <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">Remove</button>
      </div>
    </div>`).join('');
  const total = cart.reduce((s,i) => s + i.price * i.quantity, 0);
  document.getElementById('cartTotalDisplay').textContent = `$${(total + 5).toFixed(2)}`;
}

function removeFromCart(productId, size) {
  const item = cart.find(i => i.id === productId && i.size === size);
  cart = cart.filter(i => !(i.id === productId && i.size === size));
  saveToStorage();
  updateBadges();
  renderCart();
  if (item) showToast(`${item.title} removed`, 'info');
}

/* ===== WISHLIST ===== */
function toggleWishlistItem(e, productId) {
  if (e) e.stopPropagation();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const idx = wishlist.findIndex(w => w.id === productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.push(product);
    showToast(`${product.title} saved! ❤️`, 'success');
  }
  saveToStorage();
  updateBadges();
  // update all card buttons
  document.querySelectorAll('.product-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    const btn = card.querySelector('.product-wl-btn');
    if (btn) { const wl = wishlist.some(w => w.id === id); btn.textContent = wl ? '♥' : '♡'; btn.classList.toggle('active', wl); }
  });
  // update modal fav btn
  if (currentProduct && currentProduct.id === productId) {
    const fb = document.getElementById('saveFavBtn');
    const isWl = wishlist.some(w => w.id === productId);
    if (fb) { fb.textContent = isWl ? '♥ SAVED' : '♡ SAVE'; fb.classList.toggle('active', isWl); }
  }
}

document.getElementById('saveFavBtn')?.addEventListener('click', () => {
  if (currentProduct) toggleWishlistItem(null, currentProduct.id);
});

document.getElementById('wishlistNavBtn')?.addEventListener('click', openWishlistPage);

function openWishlistPage() {
  const page = document.getElementById('wishlistPage');
  if (!page) return;
  page.style.display = 'block';
  document.body.style.overflow = 'hidden';
  const grid = document.getElementById('wishlistGrid');
  if (!grid) return;
  if (!wishlist.length) {
    grid.innerHTML = `<div class="empty-state-msg" style="min-width:100%"><div class="ei">❤️</div><h3>Your wishlist is empty</h3><p>Save products you love!</p></div>`;
    return;
  }
  grid.innerHTML = wishlist.map(createCard).join('');
}

function openOrdersPage() {
  if (!currentUser) { openModal('loginModal'); return; }
  const page = document.getElementById('ordersPage');
  if (!page) return;
  page.style.display = 'block';
  document.body.style.overflow = 'hidden';
  renderOrders();
}

function renderOrders() {
  const container = document.getElementById('ordersList');
  if (!container) return;
  const userOrders = orders.filter(o => o.userId === currentUser?.id);
  if (!userOrders.length) {
    container.innerHTML = `<div class="empty-state-msg"><div class="ei">📦</div><h3>No orders yet</h3><p>Start shopping and your orders will appear here!</p></div>`;
    return;
  }
  container.innerHTML = [...userOrders].reverse().map(order => `
    <div class="order-card">
      <div class="order-card-head">
        <div>
          <div class="order-id">${order.id}</div>
          <div class="order-date">📅 ${order.date}</div>
        </div>
        <span class="order-status">${order.status.toUpperCase()}</span>
      </div>
      <div class="order-items-preview">
        ${order.items.slice(0,3).map(item => `
          <div class="order-item-row">
            <div class="order-item-img"><img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/52/1a1f3a/ff006e?text=T'"></div>
            <div>
              <div class="order-item-name">${item.title}</div>
              <div class="order-item-qty">Qty: ${item.quantity}${item.size ? ' | Size: '+item.size : ''}</div>
            </div>
          </div>`).join('')}
        ${order.items.length > 3 ? `<p style="color:var(--text-faint);font-size:12px">+${order.items.length - 3} more items</p>` : ''}
      </div>
      <div class="order-card-foot">
        <div>
          <div style="font-size:12px;color:var(--text-muted)">Total Paid</div>
          <div class="order-total">$${order.total.toFixed(2)}</div>
        </div>
        <button class="reorder-btn" onclick="reorderWA('${order.id}')">Reorder via WA 💬</button>
      </div>
    </div>`).join('');
}

function reorderWA(orderId) {
  if (!currentUser) { openModal('loginModal'); return; }
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  let msg = `Hi, my name is *${currentUser.name}*! 👋\n\nI'd like to reorder from my previous order *${orderId}*:\n\n`;
  order.items.forEach((item, i) => { msg += `${i+1}. *${item.title}* × ${item.quantity}\n`; });
  msg += `\nPlease confirm and arrange delivery. Thank you!`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function closeFullPage(id) {
  const page = document.getElementById(id);
  if (page) page.style.display = 'none';
  document.body.style.overflow = '';
}

/* ===== BADGES ===== */
function updateBadges() {
  const cartTotal = cart.reduce((s,i) => s + i.quantity, 0);
  const cc = document.getElementById('cartCount');
  const wc = document.getElementById('wishlistCount');
  if (cc) cc.textContent = cartTotal;
  if (wc) wc.textContent = wishlist.length;
}

/* ===== FOOTER MODAL ===== */
function openFooterModal(type) {
  const content = footerContent[type];
  if (!content) return;
  const body = document.getElementById('footerModalBody');
  if (body) body.innerHTML = content.content;
  openModal('footerModal');
}

/* ===== FORMS ===== */
function initForms() {
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast("Message sent! We'll get back to you soon. 📨", 'success');
    e.target.reset();
  });
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Successfully subscribed! 🎉', 'success');
    e.target.reset();
  });
}

/* ===== TOAST ===== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

/* ===== KEYBOARD SHORTCUT: Ctrl+K opens search ===== */
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'k') {
    e.preventDefault();
    searchBarWrap?.classList.add('open');
    document.getElementById('searchInput')?.focus();
  }
});