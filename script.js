// ============================================================
//  IMAGE URLS (using local images for reliability)
// ============================================================
const FOOD_IMAGE_FALLBACK = 'chop-food-fallback.webp';
const IMG = {
  logo:          'chop.png',
  chopLifeLogo:  'choplifelogo1.png',
  gaKenkey:      'food images/Ga Kenkey.jpeg',
  gariBeans:     'food images/gariandbeans.jpeg',
  gariBeansPlantain: 'food images/gariandbeanswithplantain.jpeg',
  ghana:         'other images/ghana.png',
  hibiscus:      'food images/hibiscus.jpeg',
  riceBeanStew:  'food images/riceandbeansstew.jpeg',
  palavaStew:    'food images/riceandpalava sauce.jpeg',
  riceVegStew:   'food images/riceandstewandchicken.jpeg',
  spaghetti:     'food images/spaghetti.jpeg',
  springRolls:   'food images/springrolls.jpeg',
  vicoStrawberry:'food images/VicoStrawberry.jpeg',
  waakye:        'food images/waakye.jpeg',
  akyeke:        'https://i.ibb.co/L2T8BNB/akyeke.jpg',
  chips:         'food images/chips.jpg',
  pastries:      'food images/patries.jpg',
  plantainChips: 'food images/plantian chips.jpg',
  // Kept original drinks from old menu
  softDrink:     'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&q=80&fit=crop',
};

// ============================================================
//  MENU DATA
// ============================================================
const menuItems = [
  // === RICE DISHES ===
  {
    id: 1, category: 'Rice Dishes', available: false,
    name: 'Rice & Beans Stew',
    desc: 'Classic Ghanaian rice and beans served with rich tomato stew. A hearty, satisfying everyday favourite.',
    price: 30, oldPrice: 38, hot: false,
    img: IMG.riceBeanStew
  },
  {
    id: 2, category: 'Rice Dishes', available: false,
    name: 'Rice & Beans Stew with Fish',
    desc: 'Rice and beans stew elevated with seasoned fried fish on the side — full Ghanaian vibes.',
    price: 38, oldPrice: null, hot: false,
    img: IMG.riceBeanStew
  },
  {
    id: 3, category: 'Rice Dishes', available: false,
    name: 'Rice & Palava Stew with Egg',
    desc: 'Steamed white rice served with rich palava (kontomire) sauce and a boiled egg — pure comfort food.',
    price: 40, oldPrice: 48, hot: false,
    img: IMG.palavaStew
  },
  {
    id: 4, category: 'Rice Dishes', available: false,
    name: 'Rice & Vegetable Stew',
    desc: 'Light, nutritious rice paired with a fresh garden vegetable stew — clean, balanced, and delicious.',
    price: 35, oldPrice: 38, hot: false,
    img: IMG.riceVegStew
  },

  // === TRADITIONAL MEALS ===
  {
    id: 5, category: 'Traditional', available: false,
    name: 'Ga Kenkey & Fried Fish',
    desc: 'Authentic Ga kenkey served with crispy seasoned fried fish and fiery pepper sauce. A true Ghanaian classic.',
    price: 30, oldPrice: 38, hot: false,
    img: IMG.gaKenkey
  },
  {
    id: 6, category: 'Traditional', available: false,
    name: 'Waakye',
    desc: 'Iconic Ghanaian waakye (rice & beans) loaded with stew, spaghetti, egg, gari, and plantain. The full experience.',
    price: 35, oldPrice: 40, hot: false,
    img: IMG.waakye
  },
  {
    id: 7, category: 'Traditional', available: false,
    name: 'Spaghetti',
    desc: 'Ghanaian-style spaghetti cooked with rich tomato and pepper sauce. Served as a standalone or side.',
    price: 25, oldPrice: 30, hot: false,
    img: IMG.spaghetti
  },

  // === GARI SPECIALS ===
  {
    id: 8, category: 'Gari Specials', available: false,
    name: 'Gari & Beans with Fried Plantain & Pear',
    desc: 'Creamy gari and beans served with sweet fried plantain and ripe avocado pear. A power combo.',
    price: 40, oldPrice: 48, hot: false,
    img: IMG.gariBeans
  },
  {
    id: 9, category: 'Gari Specials', available: false,
    name: 'Gari & Beans with Fried Plantain',
    desc: 'Classic gari soakings paired with seasoned beans and golden fried plantain. Simple and satisfying.',
    price: 45, oldPrice: 48, hot: false,
    img: IMG.gariBeansPlantain
  },

  // === AYKEKE ===
  {
    id: 13, category: 'Akyeke', available: false,
    name: 'Akyeke (Attiéké)',
    desc: 'Traditional Ivorian cassava couscous served with grilled fish, spicy pepper sauce, and fresh vegetables.',
    price: 45, oldPrice: 55, hot: false,
    img: IMG.akyeke
  },

  // === SNACKS ===
  {
    id: 10, category: 'Snacks', available: true,
    name: 'Spring Rolls',
    desc: 'Crispy golden spring rolls stuffed with spiced vegetables. Perfect as a starter or street-style snack.',
    price: 10, oldPrice: 15, hot: false,
    img: IMG.springRolls
  },
  {
    id: 16, category: 'Snacks', available: true,
    name: 'Chips',
    desc: 'Crispy golden potato chips, perfectly salted and served hot.',
    price: 5, oldPrice: null, hot: false,
    img: IMG.chips
  },
  {
    id: 17, category: 'Snacks', available: true,
    name: 'Pastries',
    desc: 'Freshly baked assorted pastries — meat pie, sausage rolls, and more.',
    price: 20, oldPrice: null, hot: true,
    img: IMG.pastries
  },
  {
    id: 18, category: 'Snacks', available: true,
    name: 'Plantain Chips',
    desc: 'Crunchy fried plantain chips, sweet and savory — a Ghanaian favorite.',
    price: 5, oldPrice: null, hot: false,
    img: IMG.plantainChips
  },

  // === DRINKS ===
  {
    id: 11, category: 'Drinks', available: false,
    name: 'Hibiscus Juice (Sobolo)',
    desc: 'Refreshing chilled hibiscus flower drink blended with ginger and citrus — bold, tangy, and authentic.',
    price: 7, oldPrice: 10, hot: false,
    img: IMG.hibiscus
  },
  {
    id: 12, category: 'Drinks', available: false,
    name: 'Vico Strawberry',
    desc: 'Sweet and creamy Vico strawberry flavoured drink — a beloved Ghanaian treat for all ages.',
    price: 4, oldPrice: 10, hot: false,
    img: IMG.vicoStrawberry
  },
  {
    id: 15, category: 'Drinks', available: false,
    name: 'Chilled Soft Drinks',
    desc: 'Coke, Fanta, Sprite, or Malta — always ice-cold and served right.',
    price: 10, oldPrice: null, hot: false,
    img: IMG.softDrink
  }
];

// ============================================================
//  DEALS DATA
// ============================================================
const deals = [
  {
    name: 'Waakye Family Box',
    desc: 'Waakye with all toppings for 4 — stew, spaghetti, egg, plantain, and drinks.',
    price: 100, original: 120, badge: '17% OFF',
    img: IMG.waakye
  },
  {
    name: 'Kenkey Combo Deal',
    desc: 'Ga Kenkey + fried fish + Sobolo drink — the ultimate classic Ghanaian meal deal.',
    price: 70, original: 100, badge: '30% OFF',
    img: IMG.gaKenkey
  },
  {
    name: 'Gari Power Plate',
    desc: 'Gari & beans with plantain, pear, and a chilled Vico Strawberry drink.',
    price: 50, original: 80, badge: '38% OFF',
    img: IMG.gariBeans
  },
  {
    name: 'Spring Rolls Party Pack',
    desc: '10 crispy spring rolls with dipping sauce — perfect for sharing or snacking.',
    price: 10, original: 12, badge: '17% OFF',
    img: IMG.springRolls
  }
];

// ============================================================
//  PROMO MESSAGES
// ============================================================
const promoMessages = [
  'Free delivery on orders of GH₵100 or more',
  'Kenkey Combo Deal — GH₵70',
  'Pickup and delivery in Elmina & Cape Coast',
  'Order simply through CHOP WhatsApp checkout'
];

// ============================================================
//  CART STATE
// ============================================================
let cart = [];
let currentCategory = 'All';
let currentCartTab = 'order';
let currentOrderMode = (() => {
  const requestedMode = new URLSearchParams(window.location.search).get('mode');
  return ['pickup', 'delivery'].includes(requestedMode) ? requestedMode : 'delivery';
})();
let menuSearchQuery = '';

// ============================================================
//  BUILD PROMO STRIP
// ============================================================
function buildPromoStrip() {
  const track = document.getElementById('promoTrack');
  const items = promoMessages.map(msg => `
    <div class="promo-item"><span>${msg}</span></div>
  `).join('');
  track.innerHTML = items + items;
}

// ============================================================
//  BUILD DEALS
// ============================================================
function buildDeals() {
  const grid = document.getElementById('dealsGrid');
  const scriptLines = ['made for sharing', 'a Ghanaian classic', 'comfort in every bite', 'made to pass around'];
  grid.innerHTML = deals.map((d, index) => {
    const saving = Math.max(0, Number(d.original) - Number(d.price));
    return `
      <article class="deal-card card-reveal" style="--deal-order:${index}">
        <div class="deal-img-wrap">
          <img src="${d.img}" alt="${d.name}" loading="lazy" />
          <div class="deal-photo-shade"></div>
          <span class="deal-badge">${d.badge}</span>
          <span class="deal-photo-caption">CHOP SPECIAL</span>
        </div>
        <div class="deal-info">
          <span class="deal-script-line">${scriptLines[index] || 'a little extra goodness'}</span>
          <h3 class="deal-name">${d.name}</h3>
          <p class="deal-desc">${d.desc}</p>
          <div class="deal-action-row">
            <div>
              <div class="deal-price">GH₵${d.price} <span>GH₵${d.original}</span></div>
              <span class="deal-saving">You save GH₵${saving}</span>
            </div>
            <button class="deal-add-btn" type="button" aria-label="Add ${d.name} to order" onclick="addDealToCart(${index})"><span>Add to order</span><i class="fas fa-arrow-right"></i></button>
          </div>
        </div>
      </article>
    `;
  }).join('');
  initCardAnimations();
}

function addDealToCart(index) {
  const deal = deals[index];
  if (!deal) return;
  const id = 1000 + index;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...deal, id, category: 'Deals', available: true, qty: 1 });
  updateCart();
  buildMenuGrid();
  showToast(`${deal.name} added to your order!`);
  animateCartCount();
}

// ============================================================
//  CATEGORIES & TABS
// ============================================================
function getCategories() {
  return ['All', ...new Set(menuItems.map(i => i.category))];
}

const categoryIcons = {
  'All':           'fas fa-th',
  'Rice Dishes':   'fas fa-bowl-food',
  'Traditional':   'fas fa-drumstick-bite',
  'Gari Specials': 'fas fa-pepper-hot',
  'Snacks':        'fas fa-cookie-bite',
  'Drinks':        'fas fa-cup-straw'
};

function buildCategoryTabs() {
  const tabs = document.getElementById('categoryTabs');
  tabs.innerHTML = getCategories().map(cat => `
    <button class="tab-btn ${cat === currentCategory ? 'active' : ''}" onclick="filterCategory('${cat}')">
      <i class="${categoryIcons[cat] || 'fas fa-star'}"></i>${cat}
    </button>
  `).join('');
}

function filterCategory(cat) {
  currentCategory = cat;
  buildCategoryTabs();
  buildMenuGrid();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
//  BUILD MENU GRID
// ============================================================
function buildMenuGrid() {
  const grid = document.getElementById('menuGrid');
  const filtered = menuItems.filter(item => {
    const categoryMatch = currentCategory === 'All' || item.category === currentCategory;
    const query = menuSearchQuery.trim().toLowerCase();
    const searchMatch = !query || [item.name, item.desc, item.category].some(value => value.toLowerCase().includes(query));
    return categoryMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="menu-empty-state"><i class="fas fa-search"></i><h3>No matching items</h3><p>Try another search term or choose a different category.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const cartItem = cart.find(c => c.id === item.id);
    const qty = cartItem ? cartItem.qty : 0;
    const isAvail = item.available !== false;
    return `
      <article class="food-card card-reveal${!isAvail ? ' unavailable' : ''}" id="card-${item.id}">
        <div class="food-card-img-wrap">
          <img src="${item.img}" alt="${item.name}" style="${!isAvail ? 'filter: grayscale(0.6) brightness(0.65);' : ''}" />
          <span class="food-category-badge">${item.category}</span>
          ${item.hot ? '<span class="food-hot-badge">HOT</span>' : ''}
          ${!isAvail ? '<span class="food-unavailable-badge">Coming Soon</span>' : ''}
        </div>
        <div class="food-card-body" style="${!isAvail ? 'opacity:0.7' : ''}">
          <div class="food-name">${item.name}</div>
          <div class="food-desc">${item.desc}</div>
          <div class="food-card-footer">
            <div class="food-price">
              <span class="currency">GH₵</span>${item.price}
              ${item.oldPrice ? `<span class="old-price">GH₵${item.oldPrice}</span>` : ''}
            </div>
            ${!isAvail
              ? `<button class="btn-unavailable" disabled><i class="fas fa-clock"></i></button>`
              : qty === 0
                ? `<button class="btn-add-cart" onclick="addToCart(${item.id})"><i class="fas fa-plus"></i></button>`
                : `<div class="quantity-controls">
                     <button class="qty-btn minus" onclick="updateCardQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                     <span class="qty-num">${qty}</span>
                     <button class="qty-btn plus" onclick="updateCardQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                   </div>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');
  initCardAnimations();
}

// ============================================================
//  CART LOGIC
// ============================================================
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item || item.available === false) {
    showToast('This item is currently unavailable');
    return;
  }
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ ...item, qty: 1 }); }
  updateCart();
  buildMenuGrid();
  showToast(`${item.name} added to cart!`);
  animateCartCount();
}

function updateCardQty(id, delta) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += delta;
    if (existing.qty <= 0) cart = cart.filter(c => c.id !== id);
  }
  updateCart();
  buildMenuGrid();
}

function updateCartItemQty(id, delta) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += delta;
    if (existing.qty <= 0) cart = cart.filter(c => c.id !== id);
  }
  updateCart();
  buildMenuGrid();
  renderCartBody();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
  buildMenuGrid();
  renderCartBody();
}

function getCartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
function getCartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

// Delivery currently follows the existing CHOP website rule: GH₵5 below GH₵100,
// free at GH₵100 and above. Pickup has no delivery charge.
function getDeliveryFee() {
  if (currentOrderMode === 'pickup') return 0;
  return getCartTotal() >= chopFreeDeliveryThreshold ? 0 : chopDeliveryFee;
}

function setOrderMode(mode) {
  if (!['pickup', 'delivery'].includes(mode)) return;
  currentOrderMode = mode;
  const pickup = document.getElementById('modePickup');
  const delivery = document.getElementById('modeDelivery');
  if (pickup && delivery) {
    pickup.classList.toggle('active', mode === 'pickup');
    delivery.classList.toggle('active', mode === 'delivery');
    pickup.setAttribute('aria-pressed', String(mode === 'pickup'));
    delivery.setAttribute('aria-pressed', String(mode === 'delivery'));
  }
  const note = document.getElementById('menuToolsNote');
  if (note) note.textContent = mode === 'pickup' ? 'Pickup selected · no delivery fee' : 'Delivery selected · fee confirmed with CHOP';
  updateCart();
  if (document.getElementById('cart-sidebar').classList.contains('open')) renderCartBody();
}

function setMenuSearch(value) {
  menuSearchQuery = value || '';
  buildMenuGrid();
}

function updateCart() {
  const count = getCartCount();
  const total = getCartTotal();
  document.getElementById('navCartCount').textContent = count;
  document.getElementById('cartBarCount').textContent = `${count} item${count !== 1 ? 's' : ''} in cart`;
  document.getElementById('cartBarTotal').textContent = total.toFixed(2);
  const bar = document.getElementById('cart-bar');
  count > 0 ? bar.classList.add('visible') : bar.classList.remove('visible');
  if (document.getElementById('cart-sidebar').classList.contains('open')) renderCartBody();
}

function animateCartCount() {
  const el = document.getElementById('navCartCount');
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

// ============================================================
//  CART SIDEBAR
// ============================================================
function setChopChatOrderState(inOrderFlow) {
  const active = Boolean(inOrderFlow);
  const chat = document.getElementById('chopChat');
  document.body.classList.toggle('chop-order-open', active);
  if (!chat) return;
  chat.classList.toggle('order-flow', active);
  if (active) toggleChopChat(false);
}

function openCart() {
  setChopChatOrderState(true);
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
  switchCartTab('order');
  renderCartBody();
}

function closeCart() {
  const receiptOpen = document.getElementById('receiptModal')?.classList.contains('show');
  if (!receiptOpen) setChopChatOrderState(false);
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function switchCartTab(tab) {
  currentCartTab = tab;
  document.querySelectorAll('.cart-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
  renderCartBody();
}

function renderCartBody() {
  const body = document.getElementById('cartBody');
  const btn = document.getElementById('whatsappBtn');

  if (currentCartTab === 'order') {
    btn.innerHTML = '<i class="fas fa-arrow-right"></i> Continue to Details';
    if (cart.length === 0) {
      btn.disabled = true;
      btn.style.display = 'none';
      body.innerHTML = `
        <div class="cart-empty">
          <i class="fas fa-shopping-bag"></i>
          <p>Your cart is empty</p>
          <small>Choose something delicious from the CHOP menu to get started.</small>
          <button type="button" class="cart-browse-btn" onclick="closeCart();document.getElementById('menu').scrollIntoView({behavior:'smooth'})">Browse the menu <i class="fas fa-arrow-right"></i></button>
        </div>`;
      return;
    }
    btn.disabled = false;
    btn.style.display = '';
    const delivery = getDeliveryFee();
    const total = getCartTotal() + delivery;
    btn.disabled = false;
    btn.style.display = '';
    body.innerHTML = `
      <div class="order-stepper" aria-label="Order progress">
        <div class="order-step active"><span>1</span><div><strong>Your order</strong><small>Check your items</small></div></div>
        <div class="order-step-line"></div>
        <div class="order-step"><span>2</span><div><strong>Your details</strong><small>Delivery or pickup</small></div></div>
      </div>
      ${cart.map(item => `
        <div class="cart-item">
          <img class="cart-item-img" src="${item.img}" alt="${item.name}" />
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">GH₵${(item.price * item.qty).toFixed(2)}</div>
          </div>
          <div class="cart-item-controls">
            <button class="cart-qty-btn minus" onclick="updateCartItemQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
            <span class="cart-qty-num">${item.qty}</span>
            <button class="cart-qty-btn plus" onclick="updateCartItemQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
        </div>
      `).join('')}
      <div class="cart-summary-box">
        <div class="cart-summary-row"><span>Subtotal</span><span>GH₵${getCartTotal().toFixed(2)}</span></div>
        <div class="cart-summary-row"><span>${currentOrderMode === 'pickup' ? 'Order type' : 'Delivery'}</span><span>${currentOrderMode === 'pickup' ? 'PICKUP' : delivery === 0 ? '<span style="color:#25D366;font-weight:700">FREE</span>' : 'GH₵' + delivery.toFixed(2)}</span></div>
        <div class="cart-summary-row total"><span>Total</span><span>GH₵${total.toFixed(2)}</span></div>
        ${currentOrderMode === 'delivery' && getCartTotal() < chopFreeDeliveryThreshold ? `<p style="font-size:0.72rem;color:var(--amber);margin-top:6px;text-align:center">Add GH₵${(chopFreeDeliveryThreshold-getCartTotal()).toFixed(2)} more for free delivery!</p>` : ''}
      </div>
    `;
  } else if (currentCartTab === 'checkout') {
    btn.innerHTML = '<i class="fas fa-arrow-right"></i> Choose how to send';
    btn.disabled = true;
    btn.style.display = 'none';
    body.innerHTML = `
      <div class="order-stepper" aria-label="Order progress">
        <div class="order-step complete"><span><i class="fas fa-check"></i></span><div><strong>Your order</strong><small>Items selected</small></div></div>
        <div class="order-step-line active"></div>
        <div class="order-step active"><span>2</span><div><strong>Your details</strong><small>Almost there</small></div></div>
      </div>
      <div class="checkout-form">
        <p class="checkout-intro">Add any details that may help us prepare your order. Every field is optional.</p>
        <div class="form-section-title"><i class="fas fa-user"></i>Your Information</div>
        <div class="form-group">
          <label>Full Name (optional)</label>
          <input type="text" id="custName" placeholder="Kwame Mensah" value="${escapeManagedHTML(localStorage.getItem('custName')||'')}" />
        </div>
        <div class="form-group">
          <label>Phone / WhatsApp (optional)</label>
          <input type="tel" id="custPhone" placeholder="055 123 4567" value="${escapeManagedHTML(localStorage.getItem('custPhone')||'')}" />
        </div>
        <div class="form-group">
          <label>Email Address (for order confirmation)</label>
          <input type="email" id="custEmail" placeholder="yourname@gmail.com" value="${localStorage.getItem('custEmail')||''}" />
        </div>
        <div class="form-section-title"><i class="fas fa-map-marker-alt"></i>${currentOrderMode === 'pickup' ? 'Pickup' : 'Delivery'} Details</div>
        ${currentOrderMode === 'delivery' ? `
        <div class="form-group">
          <label>Delivery location (optional)</label>
          <textarea id="custAddress" rows="2" placeholder="Type any location, landmark, street, school, shop or directions.">${escapeManagedHTML(localStorage.getItem('custAddress')||'')}</textarea>
          <small class="field-hint">Enter any location in your own words. No GPS or dropdown required.</small>
        </div>
        </div>` : `
        <div style="padding:12px 14px;background:rgba(255,176,0,.08);border-radius:12px;margin-bottom:.8rem;font-size:.78rem;color:rgba(39,4,4,.7)">
          <i class="fas fa-store" style="color:var(--amber);margin-right:6px"></i>
          Pickup selected. The CHOP team will confirm the collection time with you.
        </div>`}
        <div class="form-section-title"><i class="fas fa-receipt"></i>Payment</div>
        <div style="background:rgba(255,176,0,0.08);border:1px solid rgba(255,176,0,0.25);border-radius:12px;padding:10px 14px;margin-bottom:0.8rem;font-size:0.75rem;color:rgba(39,4,4,0.65);line-height:1.6">
          <i class="fas fa-info-circle" style="color:var(--amber);margin-right:6px"></i>
          Place your order now. The Chop team will contact you to confirm payment and delivery.
        </div>
        <div class="form-section-title"><i class="fas fa-sticky-note"></i>Order Notes</div>
        <div class="form-group">
          <label>Special Instructions</label>
          <textarea id="custNotes" placeholder="e.g. Extra pepper sauce, no onions, ring bell on arrival...">${escapeManagedHTML(localStorage.getItem('custNotes')||'')}</textarea>
        </div>
      </div>
      <div class="message-choice-heading"><strong>Choose how to send your order</strong><span>Your message will be prepared for you to review before sending.</span></div>
      <div class="order-send-options">
        <button type="button" class="send-option send-option-whatsapp" onclick="handleCartAction('whatsapp')"><i class="fab fa-whatsapp"></i><span><strong>Send with WhatsApp</strong><small>Open a chat with CHOP</small></span><i class="fas fa-arrow-right option-arrow"></i></button>
        <button type="button" class="send-option send-option-sms" onclick="handleCartAction('sms')"><i class="fas fa-comment-sms"></i><span><strong>Send with SMS</strong><small>Open your messaging app</small></span><i class="fas fa-arrow-right option-arrow"></i></button>
      </div>
      <p class="message-send-note"><i class="fas fa-info-circle"></i> Nothing is sent automatically. Review the prepared message and press Send in your app.</p>
    `;
  } else if (currentCartTab === 'confirm') {
    const name = localStorage.getItem('custName') || '';
    const phone = localStorage.getItem('custPhone') || '';
    const address = localStorage.getItem('custAddress') || '';
    const city = currentOrderMode === 'pickup' ? 'Pickup' : (localStorage.getItem('custCity') || 'Elmina');
    const notes = localStorage.getItem('custNotes') || '';
    const email = localStorage.getItem('custEmail') || '';
    const delivery = getDeliveryFee();
    const total = getCartTotal() + delivery;
    btn.innerHTML = '<i class="fas fa-whatsapp"></i> Send Order on WhatsApp';
    body.innerHTML = `
      <div style="padding:0.5rem 0">
        <div style="background:linear-gradient(135deg,rgba(37,211,102,0.08),rgba(37,211,102,0.03));border:1px solid rgba(37,211,102,0.2);border-radius:14px;padding:1rem;margin-bottom:1.2rem;display:flex;align-items:center;gap:10px">
          <i class="fas fa-check-circle" style="color:#25D366;font-size:1.2rem"></i>
          <div>
            <div style="font-weight:800;font-size:0.88rem;color:var(--dark)">Ready to order!</div>
            <div style="font-size:0.75rem;color:rgba(39,4,4,0.5)">Review your details below</div>
          </div>
        </div>
        <div style="background:rgba(255,176,0,0.08);border:1px solid rgba(255,176,0,0.25);border-radius:12px;padding:10px 14px;margin-bottom:1rem;font-size:0.75rem;color:rgba(39,4,4,0.65);line-height:1.6">
          <i class="fas fa-info-circle" style="color:var(--amber);margin-right:6px"></i>
          No online payment is required here. Submit the order and the Chop team will confirm payment and delivery with you.
        </div>

        <div class="cart-summary-box" style="margin-bottom:1rem">
          <div style="font-weight:800;font-size:0.82rem;color:var(--dark);margin-bottom:0.7rem;text-transform:uppercase;letter-spacing:0.5px">Order Summary</div>
          ${cart.map(i => `
            <div class="cart-summary-row">
              <span>${i.name} x${i.qty}</span>
              <span style="color:var(--dark);font-weight:700">GH₵${(i.price * i.qty).toFixed(2)}</span>
            </div>`).join('')}
          <div class="cart-summary-row"><span>${currentOrderMode === 'pickup' ? 'Order type' : 'Delivery'}</span><span>${currentOrderMode === 'pickup' ? 'PICKUP' : delivery === 0 ? '<span style="color:#25D366;font-weight:700">FREE</span>' : 'GH₵' + delivery.toFixed(2)}</span></div>
          <div class="cart-summary-row total"><span>TOTAL</span><span>GH₵${total.toFixed(2)}</span></div>
        </div>
        <div style="background:rgba(39,4,4,0.04);border-radius:14px;padding:1rem">
          <div style="font-weight:800;font-size:0.82rem;color:var(--dark);margin-bottom:0.7rem;text-transform:uppercase;letter-spacing:0.5px">Your Details</div>
          ${name ? `<div style="font-size:0.82rem;color:rgba(39,4,4,0.65);margin-bottom:4px"><i class="fas fa-user" style="color:var(--red);margin-right:6px;width:14px"></i>${name}</div>` : ''}
          ${phone ? `<div style="font-size:0.82rem;color:rgba(39,4,4,0.65);margin-bottom:4px"><i class="fas fa-phone" style="color:var(--red);margin-right:6px;width:14px"></i>${phone}</div>` : ''}
          ${email ? `<div style="font-size:0.82rem;color:rgba(39,4,4,0.65);margin-bottom:4px"><i class="fas fa-envelope" style="color:var(--red);margin-right:6px;width:14px"></i>${email}</div>` : ''}
          ${currentOrderMode === 'pickup' ? '<div style="font-size:0.82rem;color:rgba(39,4,4,0.65);margin-bottom:4px"><i class="fas fa-store" style="color:var(--red);margin-right:6px;width:14px"></i>Customer pickup</div>' : address ? `<div style="font-size:0.82rem;color:rgba(39,4,4,0.65);margin-bottom:4px"><i class="fas fa-map-marker-alt" style="color:var(--red);margin-right:6px;width:14px"></i>${address}, ${city}</div>` : ''}
          ${notes ? `<div style="font-size:0.82rem;color:rgba(39,4,4,0.65)"><i class="fas fa-sticky-note" style="color:var(--red);margin-right:6px;width:14px"></i>${notes}</div>` : ''}
        </div>
      </div>
    `;
  }
}

function handleCartAction(channel) {
  if (currentCartTab === 'order') {
    if (cart.length === 0) { showToast('Add items to your cart first!'); return; }
    switchCartTab('checkout');
  } else if (currentCartTab === 'checkout') {
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = currentOrderMode === 'pickup' ? '' : document.getElementById('custAddress').value.trim();
    const city = currentOrderMode === 'pickup' ? 'Pickup' : '';
    const notes = document.getElementById('custNotes').value.trim();
    const email = document.getElementById('custEmail').value.trim();
    const payMethodEl = document.querySelector('input[name="payMethod"]:checked');
    const payMethod = payMethodEl ? payMethodEl.value : '';
    if (!cart.length) { showToast('Add at least one item to your cart first.'); return; }
    if (!['whatsapp','sms'].includes(channel)) { showToast('Choose WhatsApp or SMS to continue.'); return; }
    localStorage.setItem('custName', name);
    localStorage.setItem('custPhone', phone);
    localStorage.setItem('custEmail', email);
    localStorage.setItem('custAddress', address);
    localStorage.setItem('custCity', city);
    localStorage.setItem('custNotes', notes);
    localStorage.setItem('custPayMethod', 'To be confirmed');
    localStorage.setItem('custOrderMode', currentOrderMode);
    submitOrder(channel);
  } else if (currentCartTab === 'confirm') {
    submitOrder();
  }
}

// ============================================================
//  CONFIG — Set your keys here
// ============================================================
// CLOUDFLARE WORKER: paste the deployed Worker URL here after deployment.
let SHOP_WHATSAPP = '233554611569';
let chopDeliveryFee = 5;
let chopFreeDeliveryThreshold = 100;

// BUSINESS NUMBERS (for confirmations)


// ============================================================
//  ORDER SUBMISSION
// ============================================================
async function submitOrder(channel = 'whatsapp') {
  const name = localStorage.getItem('custName') || '';
  const phone = localStorage.getItem('custPhone') || '';
  const email = localStorage.getItem('custEmail') || '';
  const delivery = getDeliveryFee();
  const total = getCartTotal() + delivery;
  let orderId = 'CHOP-' + Date.now().toString().slice(-6);
  const address = localStorage.getItem('custAddress') || '';
  const city = localStorage.getItem('custCity') || '';
  const notes = localStorage.getItem('custNotes') || '';
  const itemsList = cart.map(i => i.name + ' x' + i.qty + ' - GH₵' + (i.price * i.qty).toFixed(2)).join('\\n');
  const messageLines = ['CHOP FOOD ORDER', '', 'Items:', ...cart.map((item,i)=>`${i+1}. ${item.name} x ${item.qty} — GH₵${(item.price*item.qty).toFixed(2)}`), '', `Subtotal: GH₵${getCartTotal().toFixed(2)}`, `Delivery fee: ${currentOrderMode==='pickup'?'GH₵0.00 (Pickup)':delivery===0?'FREE':'GH₵'+delivery.toFixed(2)}`, `Total: GH₵${total.toFixed(2)}`, '', `Order type: ${currentOrderMode.toUpperCase()}`];
  if(address && currentOrderMode==='delivery') messageLines.push('Location: '+address);
  if(name) messageLines.push('Customer name: '+name);
  if(phone) messageLines.push('Phone: '+phone);
  if(notes) messageLines.push('Instructions: '+notes);
  messageLines.push('', 'Thank you for choosing CHOP!');
  const message = messageLines.join(String.fromCharCode(10));
  const targetUrl = channel==='sms' ? 'sms:+233538325214?body='+encodeURIComponent(message) : 'https://wa.me/'+SHOP_WHATSAPP+'?text='+encodeURIComponent(message);
  const messageTab = window.open('about:blank','_blank');
  if(messageTab) messageTab.location.href=targetUrl; else window.location.href=targetUrl;
  showGlobalLoading('Preparing your order...');
  let databaseSaved = false;
  try {
    if (window.chopSupabase) {
      const { data, error } = await window.chopSupabase.rpc('create_public_order', {
        p_order: {
          customer_name: name,
          customer_phone: phone,
          customer_email: email || null,
          order_mode: currentOrderMode,
          delivery_address: address || null,
          delivery_area: city || null,
          customer_notes: notes || null,
          items: cart.map(item => ({
            name: item.name,
            unit_price: Number(item.price),
            quantity: Number(item.qty)
          }))
        }
      });
      if (error) throw error;
      if (data && data.order_number) orderId = data.order_number;
      databaseSaved = true;
    }
    hideGlobalLoading();
    showToast((channel==='sms'?'SMS':'WhatsApp')+' message prepared. Review it and press Send.');
    closeCart();
  } catch (error) {
    console.error('CHOP order database/WhatsApp handoff:', error);
    hideGlobalLoading();
    showToast((channel==='sms'?'SMS':'WhatsApp')+' message is prepared. Review it and press Send.');
    closeCart();
  }
}

function sendWhatsAppOrder(orderId, total, name, phone, email, address, city, notes, itemsList, targetWindow = null) {
  const delivery = getDeliveryFee();
  const smsBody = `CHOP ORDER #${orderId}\nCustomer: ${name}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nOrder type: ${currentOrderMode.toUpperCase()}\nAddress: ${currentOrderMode === 'pickup' ? 'Customer pickup at CHOP' : address + ', ' + city}\nItems:\n${itemsList}\nDelivery: ${delivery === 0 ? (currentOrderMode === 'pickup' ? 'PICKUP' : 'FREE') : 'GH₵' + delivery.toFixed(2)}\nTotal: GH₵${total.toFixed(2)}\nNotes: ${notes || 'None'}\nPayment: To be confirmed`;
  const whatsappUrl = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(smsBody)}`;
  const opened = targetWindow || window.open(whatsappUrl, '_blank');
  if (opened) opened.location.href = whatsappUrl;
  else window.location.href = whatsappUrl;
}

// ============================================================
//  RECEIPT MODAL
// ============================================================
function showReceipt(orderId, total, name, phone, email, address, city, notes, payMethod) {
  const delivery = getDeliveryFee();
  document.getElementById('receiptOrderId').textContent = '#' + orderId;
  document.getElementById('receiptItems').innerHTML = cart.map(i => `
    <div class="receipt-item">
      <span>${i.name} ×${i.qty}</span>
      <span>GH₵${(i.price * i.qty).toFixed(2)}</span>
    </div>
  `).join('') + `
    <div class="receipt-item">
      <span>${currentOrderMode === 'pickup' ? 'Order type' : 'Delivery'}</span>
      <span>${currentOrderMode === 'pickup' ? 'PICKUP' : delivery === 0 ? 'FREE' : 'GH₵' + delivery.toFixed(2)}</span>
    </div>
  `;
  document.getElementById('receiptTotal').textContent = `GH₵${total.toFixed(2)}`;
  document.getElementById('receiptCustomer').innerHTML = `
    <div class="receipt-customer-row"><strong>Name:</strong> ${name}</div>
    <div class="receipt-customer-row"><strong>Phone:</strong> ${phone}</div>
    ${email ? `<div class="receipt-customer-row"><strong>Email:</strong> ${email}</div>` : ''}
    <div class="receipt-customer-row"><strong>${currentOrderMode === 'pickup' ? 'Order type' : 'Address'}:</strong> ${currentOrderMode === 'pickup' ? 'Customer pickup at CHOP' : address + ', ' + city}</div>
    ${notes ? `<div class="receipt-customer-row"><strong>Notes:</strong> ${notes}</div>` : ''}
    <div style="margin-top:0.8rem;padding-top:0.8rem;border-top:1px dashed rgba(39,4,4,0.12)">
      <div style="font-size:0.75rem;font-weight:800;color:var(--dark);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:0.5rem">Payment</div>
      <div style="font-size:0.8rem;color:rgba(39,4,4,0.65)">To be confirmed by the Chop team.</div>
    </div>
    <div style="margin-top:0.8rem;padding-top:0.8rem;border-top:1px dashed rgba(39,4,4,0.12)">
      <div style="font-size:0.72rem;font-weight:800;color:var(--dark);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px">📬 Confirmation Status</div>
      <div style="font-size:0.78rem;color:rgba(39,4,4,0.6);line-height:1.9">
        <div><i class="fas fa-check-circle" style="color:#25D366;font-size:0.7rem;margin-right:4px"></i> Order details ready to send to CHOP</div>
        <div><i class="fas fa-whatsapp" style="color:var(--amber);font-size:0.7rem;margin-right:4px"></i> WhatsApp message prepared — tap Send to place your order</div>
      </div>
    </div>
      <div style="margin-top:0.5rem;background:linear-gradient(135deg,rgba(37,211,102,0.08),rgba(37,211,102,0.03));border:1px solid rgba(37,211,102,0.2);border-radius:10px;padding:10px 14px;font-size:0.73rem;color:rgba(39,4,4,0.65);line-height:1.6">
        <i class="fas fa-info-circle" style="color:#25D366;margin-right:6px"></i>
        <strong style="color:var(--dark)">What happens next:</strong> The Chop team will confirm your payment and delivery time with you.
      </div>
      </div>
    </div>
  `;
  document.getElementById('receiptModal').classList.add('show');
  closeCart();
}

function selectPayMethod(method) {
  localStorage.setItem('custPayMethod', method);
  const mtnLabel = document.getElementById('mtnLabel');
  const telcelLabel = document.getElementById('telcelLabel');
  const mtnCheck = document.getElementById('mtnCheck');
  const telcelCheck = document.getElementById('telcelCheck');
  if (mtnLabel && telcelLabel) {
    if (method === 'MTN') {
      mtnLabel.style.borderColor = '#FFCC00';
      mtnLabel.style.boxShadow = '0 0 0 3px rgba(255,204,0,0.15)';
      telcelLabel.style.borderColor = 'rgba(39,4,4,0.1)';
      telcelLabel.style.boxShadow = 'none';
      if (mtnCheck) mtnCheck.innerHTML = '<i class="fas fa-check-circle" style="color:#FFCC00"></i>';
      if (telcelCheck) telcelCheck.innerHTML = '';
    } else {
      telcelLabel.style.borderColor = '#E31235';
      telcelLabel.style.boxShadow = '0 0 0 3px rgba(227,18,53,0.1)';
      mtnLabel.style.borderColor = 'rgba(39,4,4,0.1)';
      mtnLabel.style.boxShadow = 'none';
      if (telcelCheck) telcelCheck.innerHTML = '<i class="fas fa-check-circle" style="color:#E31235"></i>';
      if (mtnCheck) mtnCheck.innerHTML = '';
    }
  }
}

function closeReceipt() {
  document.getElementById('receiptModal').classList.remove('show');
  setChopChatOrderState(false);
  cart = [];
  updateCart();
  buildMenuGrid();
  // Clear stored customer data for fresh next order
  ['custName','custPhone','custEmail','custAddress','custCity','custNotes','custPayMethod','custOrderMode'].forEach(k => localStorage.removeItem(k));
}

// ============================================================
//  DRAWER
// ============================================================
function toggleDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const ham = document.getElementById('hamburger');
  drawer.classList.toggle('open');
  overlay.classList.toggle('show');
  ham.classList.toggle('active');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
}
function closeDrawer() {
  document.getElementById('mobileDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('show');
  document.getElementById('hamburger').classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
//  TOAST
// ============================================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================================
//  NAVBAR SCROLL
// ============================================================
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ============================================================
//  SCROLL ANIMATIONS
// ============================================================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.slide-up').forEach(el => observer.observe(el));
}


// ============================================================
//  HERO SLIDESHOW — automatic, pauseable and touch friendly
// ============================================================
let heroSlideIndex = 0;
let heroAutoplayTimer = null;
let heroAutoplayPaused = false;
const HERO_SLIDE_DURATION = 6500;

function renderHeroSlide(index, restartTimer = true) {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  if (!slides.length) return;
  heroSlideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === heroSlideIndex;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', active ? 'false' : 'true');
  });
  dots.forEach((dot, i) => {
    const active = i === heroSlideIndex;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const count = document.getElementById('heroCurrent');
  if (count) count.textContent = String(heroSlideIndex + 1).padStart(2, '0');
  const progress = document.getElementById('heroProgress');
  if (progress) {
    progress.classList.remove('run');
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = '';
    if (!heroAutoplayPaused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) progress.classList.add('run');
  }
  if (restartTimer) startHeroAutoplay();
}

function goHeroSlide(index) {
  renderHeroSlide(index);
}

function startHeroAutoplay() {
  if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  heroAutoplayTimer = null;
  if (heroAutoplayPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const progress = document.getElementById('heroProgress');
  if (progress) {
    progress.classList.remove('run');
    void progress.offsetWidth;
    progress.classList.add('run');
  }
  heroAutoplayTimer = setInterval(() => renderHeroSlide(heroSlideIndex + 1, false), HERO_SLIDE_DURATION);
}

function toggleHeroAutoplay() {
  heroAutoplayPaused = !heroAutoplayPaused;
  const button = document.getElementById('heroPause');
  if (button) {
    button.innerHTML = heroAutoplayPaused ? '<i class="fas fa-play"></i>' : '<i class="fas fa-pause"></i>';
    button.setAttribute('aria-label', heroAutoplayPaused ? 'Resume slideshow' : 'Pause slideshow');
  }
  if (heroAutoplayPaused) {
    if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
    heroAutoplayTimer = null;
    const progress = document.getElementById('heroProgress');
    if (progress) progress.classList.remove('run');
  } else startHeroAutoplay();
}

function initHeroSlider() {
  const slider = document.getElementById('hero');
  if (!slider) return;
  slider.addEventListener('mouseenter', () => {
    if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
    heroAutoplayTimer = null;
  });
  slider.addEventListener('mouseleave', () => {
    if (!heroAutoplayPaused) startHeroAutoplay();
  });
  slider.addEventListener('focusin', () => {
    if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
    heroAutoplayTimer = null;
  });
  slider.addEventListener('focusout', () => {
    if (!heroAutoplayPaused) startHeroAutoplay();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
      heroAutoplayTimer = null;
    } else if (!heroAutoplayPaused) startHeroAutoplay();
  });
  renderHeroSlide(0, false);
  startHeroAutoplay();
}

// ============================================================
//  BUILT-IN CHOP ASSISTANT — menu-aware, honest and helpful
// ============================================================
let chatRequestMode = false;
let postOrderFlow = null;

function startPostOrderChat(title, excerpt) {
  postOrderFlow = {step:'quantity',title:String(title||'CHOP special'),excerpt:String(excerpt||''),quantity:'',name:'',phone:'',fulfilment:'',location:''};
  toggleChopChat(true);
  addChatMessage('I would like to order: '+postOrderFlow.title,'user');
  window.setTimeout(()=>addChatMessage('Lovely choice! 😊 How many portions of “'+postOrderFlow.title+'” would you like? Please enter a number.','bot'),180);
}

function handlePostOrderReply(raw) {
  const value=String(raw||'').trim();
  const digits=value.replace(/[^0-9]/g,'');
  if(postOrderFlow.step==='quantity'){
    const qty=Number(digits);
    if(!Number.isInteger(qty)||qty<1||qty>99)return {text:'Please enter a quantity from 1 to 99.'};
    postOrderFlow.quantity=String(qty);postOrderFlow.step='name';
    return {text:'Great — '+qty+' portion(s). What name should we put on this order?'};
  }
  if(postOrderFlow.step==='name'){
    if(value.length<2||value.length>80)return {text:'Please enter a name (at least 2 characters).'};
    postOrderFlow.name=value;postOrderFlow.step='phone';
    return {text:'Thanks, '+value+'! What phone number can our team reach you on?'};
  }
  if(postOrderFlow.step==='phone'){
    if(digits.length<9||digits.length>15)return {text:'Please enter a valid phone number, including your Ghana number if possible.'};
    postOrderFlow.phone=value;postOrderFlow.step='fulfilment';
    return {text:'Would you prefer Delivery or Pickup?'};
  }
  if(postOrderFlow.step==='fulfilment'){
    if(/deliver/i.test(value)){postOrderFlow.fulfilment='Delivery';postOrderFlow.step='location';return {text:'What is your delivery location or address in Elmina or Cape Coast?'};}
    if(/pick|collect/i.test(value)){postOrderFlow.fulfilment='Pickup';postOrderFlow.step='confirm';}
    else return {text:'Please reply Delivery or Pickup.'};
  }
  if(postOrderFlow.step==='location'){
    if(value.length<3)return {text:'Please provide a little more detail for the delivery location.'};
    postOrderFlow.location=value;postOrderFlow.step='confirm';
  }
  if(postOrderFlow.step==='confirm'){
    const order=postOrderFlow;
    const message='Hello CHOP! I would like to order from your website post.\\n\\nFood / post: '+order.title+
      (order.excerpt?'\\nDetails: '+order.excerpt:'')+'\\nQuantity: '+order.quantity+'\\nName: '+order.name+
      '\\nPhone: '+order.phone+'\\nOrder type: '+order.fulfilment+
      (order.location?'\\nDelivery location: '+order.location:'')+
      '\\nPlease confirm availability, price and the next steps. Thank you!';
    postOrderFlow=null;
    return {text:'Your order details are ready! Tap below to send them to the CHOP team on WhatsApp. They will confirm the price and availability.',link:chopWhatsAppLink(message)};
  }
  postOrderFlow=null;
  return {text:'Let’s start that order again. Please tap “Order this” on the food post.'};
}

function toggleChopChat(forceOpen) {
  if (document.body.classList.contains('chop-order-open') && forceOpen !== false) return;
  const wrap = document.getElementById('chopChat');
  const launcher = document.getElementById('chatLauncher');
  const panel = document.getElementById('chatPanel');
  if (!wrap || !launcher || !panel) return;
  const open = typeof forceOpen === 'boolean' ? forceOpen : !wrap.classList.contains('open');
  wrap.classList.toggle('open', open);
  launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
  panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (open) setTimeout(() => document.getElementById('chatInput')?.focus(), 120);
}

function openChopChat(prefill = '') {
  toggleChopChat(true);
  if (prefill) window.setTimeout(() => sendChopChat(prefill), 180);
}

function addChatMessage(message, who = 'bot', link = '') {
  const messages = document.getElementById('chatMessages');
  if (!messages) return;
  const bubble = document.createElement('div');
  bubble.className = 'chat-message ' + who;
  bubble.textContent = message;
  if (link) {
    const anchor = document.createElement('a');
    anchor.href = link;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = 'Message the CHOP team on WhatsApp';
    anchor.style.display = 'block';
    anchor.style.marginTop = '8px';
    bubble.appendChild(document.createElement('br'));
    bubble.appendChild(anchor);
  }
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function chopWhatsAppLink(message) {
  return 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(message);
}

function getChopChatReply(raw) {
  const q = raw.toLowerCase().trim();
  if (!q) return { text: 'Send me a question and I will do my best to help.' };

  if (postOrderFlow) return handlePostOrderReply(raw);

  if (chatRequestMode) {
    chatRequestMode = false;
    return {
      text: 'Thanks! I have prepared your request. Send it to our team on WhatsApp so they can let you know if they can make it.',
      link: chopWhatsAppLink('Hello CHOP! I would like to request this item: ' + raw.trim() + '. Please let me know if you can prepare it and the price.')
    };
  }

  if (/request|not on (the )?menu|can.t find|cannot find|something else|special dish/.test(q)) {
    chatRequestMode = true;
    return { text: 'No problem! What food or item are you looking for? Tell me its name and I will prepare a request for the CHOP team.' };
  }

  if (/delivery|deliver|fee|charge|shipping/.test(q)) {
    return { text: 'We deliver within Elmina and Cape Coast. Delivery is GH₵5 for orders below GH₵100, and free for orders of GH₵100 or more. Pickup has no delivery fee.' };
  }

  if (/pickup|pick up|collect|collection/.test(q)) {
    return { text: 'Pickup is available with no delivery fee. Choose Pickup above the menu before adding your items, then complete your order in the cart.' };
  }

  if (/hour|open|close|time|when/.test(q)) {
    return { text: 'Our listed hours are Monday–Saturday, 8AM–11PM, and Sunday, 10AM–9PM.' };
  }

  if (/where|location|address|elmina|cape coast/.test(q)) {
    return { text: 'CHOP is in Elmina, Ghana, with delivery across Elmina and Cape Coast. For a specific delivery area, please confirm with our team on WhatsApp.' };
  }

  if (/whatsapp|phone|call|contact|number|speak to|human|person/.test(q)) {
    return { text: 'You can WhatsApp us on 055 461 1569 or call 053 832 5214. Tap the link below to start a WhatsApp chat.', link: chopWhatsAppLink('Hello CHOP, I need some help please.') };
  }

  if (/order|how do i|how to/.test(q)) {
    return { text: 'Choose Pickup or Delivery in the menu, add the items you want, open your cart and complete your details. CHOP will open a WhatsApp order message; please tap Send in WhatsApp to place it.' };
  }

  if (/deal|special|combo|offer/.test(q)) {
    const lines = deals.map(d => d.name + ' — GH₵' + d.price).join('\n');
    return { text: 'Here are the specials listed on the site:\n' + lines + '\nTap “View specials” to see what each deal includes.' };
  }

  const matched = menuItems.find(item => q.includes(item.name.toLowerCase()) || item.name.toLowerCase().split(/[ &()]+/).filter(w => w.length > 3).some(w => q.includes(w)));
  if (matched) {
    return {
      text: matched.name + ' is listed at GH₵' + matched.price + (matched.available === false ? '. It is currently marked “Coming Soon” on the menu.' : '. It is listed as available on the menu.') + ' Would you like help finding something else?',
      link: matched.available === false ? chopWhatsAppLink('Hello CHOP, please let me know when ' + matched.name + ' will be available.') : ''
    };
  }

  if (/menu|food|eat|hungry|what do you sell/.test(q)) {
    const available = menuItems.filter(item => item.available !== false);
    const comingSoon = menuItems.filter(item => item.available === false);
    return { text: 'Browse rice dishes, traditional meals, gari specials, Akyeke, snacks and drinks. The menu currently marks ' + available.length + ' items as available and ' + comingSoon.length + ' as coming soon. Open the Menu section to browse prices and details.' };
  }

  return { text: 'I can help with the menu, item prices, deals, delivery, pickup, opening hours and ordering. If you cannot find what you want, ask me to request it or message our team on WhatsApp.', link: chopWhatsAppLink('Hello CHOP, I have a question about your menu.') };
}

function sendChopChat(message) {
  const textMessage = String(message || '').trim();
  if (!textMessage) return;
  addChatMessage(textMessage, 'user');
  const input = document.getElementById('chatInput');
  if (input) input.value = '';
  const reply = getChopChatReply(textMessage);
  window.setTimeout(() => addChatMessage(reply.text, 'bot', reply.link || ''), 240);
}

function submitChopChat(event) {
  event.preventDefault();
  const input = document.getElementById('chatInput');
  if (!input) return;
  sendChopChat(input.value);
}

// ============================================================
//  FEEDBACK FORM
// ============================================================
function submitFeedback(e) {
  e.preventDefault();
  const name = document.getElementById('feedbackName').value;
  const phone = document.getElementById('feedbackPhone').value;
  const msg = document.getElementById('feedbackMsg').value;
  showGlobalLoading('Sending feedback...');
  const waMsg = `💬 *Feedback for CHOP*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n\n📝 Message:\n${msg}\n\n_Sent via Chop Website_`;
  setTimeout(() => { window.open(`https://wa.me/233554611569?text=${encodeURIComponent(waMsg)}`, '_blank'); hideGlobalLoading(); }, 600);
  showToast('Thanks for your feedback, ' + name + '! 🙏');
  document.getElementById('feedbackForm').reset();
}


// ============================================================
//  FOOD CARD REVEALS — subtle, staggered and scroll-aware
// ============================================================
let chopCardObserver = null;
function initCardAnimations() {
  const cards = document.querySelectorAll('.card-reveal:not(.is-revealed)');
  if (!cards.length) return;
  if (!('IntersectionObserver' in window)) {
    cards.forEach(card => card.classList.add('is-revealed'));
    return;
  }
  if (!chopCardObserver) {
    chopCardObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        chopCardObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  }
  cards.forEach(card => chopCardObserver.observe(card));
}


function escapeManagedHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function safeManagedUrl(value) {
  const url = String(value || '#menu').trim();
  return /^(https?:\/\/|\/|#)/i.test(url) ? url : '#menu';
}
function safeManagedImage(value) {
  const url=String(value||'').trim();
  return /^(https?:\/\/|\/)/i.test(url)||/^[\w./% -]+\.(?:jpe?g|png|webp)$/i.test(url)?url:'';
}

function formatChopPhone(value) {
  const digits=String(value||'').replace(/\D/g,'');
  if(digits.startsWith('233'))return '0'+digits.slice(3,5)+' '+digits.slice(5,8)+' '+digits.slice(8);
  return digits;
}
function applyBusinessSettings(settings) {
  if(!settings)return;
  let wa=String(settings.whatsapp_number||SHOP_WHATSAPP).replace(/\D/g,'');
  let phone=String(settings.phone_number||'0538325214').replace(/\D/g,'');
  if(wa.startsWith('0'))wa='233'+wa.slice(1);
  if(phone.startsWith('0'))phone='233'+phone.slice(1);
  const waText=formatChopPhone(wa),phoneText=formatChopPhone(phone);
  document.querySelectorAll('[data-chop-whatsapp-text]').forEach(el=>el.textContent=waText);
  document.querySelectorAll('[data-chop-phone-text]').forEach(el=>el.textContent=phoneText);
  document.querySelectorAll('[data-chop-whatsapp]').forEach(el=>el.href='https://wa.me/'+wa);
  document.querySelectorAll('[data-chop-phone]').forEach(el=>el.href='tel:+'+(phone.startsWith('233')?phone:'233'+phone.replace(/^0/,'')));
  document.querySelectorAll('[data-chop-whatsapp-card]').forEach(el=>el.setAttribute('onclick',"window.open('https://wa.me/"+wa+"','_blank')"));
  document.querySelectorAll('[data-chop-phone-card]').forEach(el=>el.setAttribute('onclick',"window.open('tel:+"+(phone.startsWith('233')?phone:'233'+phone.replace(/^0/,''))+"','_self')"));
  const locationText='📍 '+(settings.location||'Elmina, Ghana');
  document.querySelectorAll('[data-chop-location-text]').forEach(el=>el.textContent=locationText);
  document.querySelectorAll('[data-chop-location]').forEach(el=>{const icon=el.querySelector('i');el.textContent='';if(icon)el.appendChild(icon);el.append(' '+(settings.location||'Elmina, Ghana'));});
  const hours=settings.opening_hours||{};
  const hoursLabel='Mon–Sat '+(hours.monday_saturday||'08:00-23:00')+' · Sun '+(hours.sunday||'10:00-21:00');
  document.querySelectorAll('[data-chop-hours-text]').forEach(el=>{const icon=el.querySelector('i');el.textContent='';if(icon)el.appendChild(icon);el.append(' '+hoursLabel);});
  const areas=Array.isArray(settings.delivery_areas)?settings.delivery_areas.join(' & '):'Elmina & Cape Coast';
  const deliveryLabel='Delivery in '+areas+' · GH₵'+Number(settings.delivery_fee??5)+' under GH₵'+Number(settings.free_delivery_threshold??100)+' · Free from GH₵'+Number(settings.free_delivery_threshold??100)+' · Pickup is free';
  document.querySelectorAll('[data-chop-delivery-note]').forEach(el=>el.textContent=deliveryLabel);
}

async function loadPublicSiteContent() {
  const db = window.chopSupabase;
  if (!db) return;
  const jobs = await Promise.allSettled([
    db.from('site_settings').select('*').eq('id',1).maybeSingle(),
    db.from('menu_items').select('*,menu_categories(name)').in('state',['approved','published']).order('sort_order'),
    db.from('deals').select('*').in('state',['approved','published']).order('sort_order'),
    db.from('hero_slides').select('*').in('state',['approved','published']).order('sort_order'),
    db.from('posts').select('*').eq('state','published').order('published_at',{ascending:false}).limit(6),
    db.from('site_sections').select('*').in('state',['approved','published']).order('sort_order')
  ]);
  const result = i => jobs[i].status === 'fulfilled' && !jobs[i].value.error ? jobs[i].value.data : null;
  const settings = result(0);
  if (settings) {
    applyBusinessSettings(settings);
    SHOP_WHATSAPP = String(settings.whatsapp_number || SHOP_WHATSAPP).replace(/\D/g,'');
    if(SHOP_WHATSAPP.startsWith('0'))SHOP_WHATSAPP='233'+SHOP_WHATSAPP.slice(1);
    chopDeliveryFee = Number(settings.delivery_fee ?? chopDeliveryFee);
    chopFreeDeliveryThreshold = Number(settings.free_delivery_threshold ?? chopFreeDeliveryThreshold);
    if (Array.isArray(settings.delivery_areas)) {
      const note = document.getElementById('menuToolsNote');
      if (note) note.textContent = currentOrderMode === 'pickup' ? 'Pickup selected · no delivery fee' : 'Delivery available in ' + settings.delivery_areas.join(' & ');
    }
    if (settings.announcement) { promoMessages.unshift(settings.announcement); promoMessages.splice(4); }
  }
  const menuRows = result(1);
  if (menuRows?.length) {
    menuItems.splice(0,menuItems.length,...menuRows.map((row,index) => ({
      id:10000+index,dbId:row.id,category:row.category_name||row.menu_categories?.name||'Menu',available:row.is_available,
      name:row.name,desc:row.description||'',price:Number(row.price),oldPrice:null,hot:Boolean(row.is_featured),
      img:safeManagedImage(row.image_url)||FOOD_IMAGE_FALLBACK
    })));
  }
  const dealRows = result(2);
  if (dealRows?.length) {
    deals.splice(0,deals.length,...dealRows.filter(row=>row.is_active && (!row.starts_at || new Date(row.starts_at)<=new Date()) && (!row.ends_at || new Date(row.ends_at)>=new Date())).map(row => ({
      dbId:row.id,name:row.name,desc:row.description||row.tagline||'',price:Number(row.price),
      original:Number(row.original_price||row.price),
      badge:row.original_price&&row.original_price>row.price?Math.round((1-row.price/row.original_price)*100)+'% OFF':'CHOP SPECIAL',
      img:safeManagedImage(row.image_url)||FOOD_IMAGE_FALLBACK
    })));
  }
  const heroRows = result(3);
  if (heroRows?.length) {
    const activeHeroRows=heroRows.filter(row=>row.is_active);
    if(activeHeroRows.length) renderManagedHero(activeHeroRows);
    else document.getElementById('hero').hidden=true;
  }
  renderManagedPosts(result(4)||[]);
  applyManagedSections(result(5)||[]);
}
function renderManagedHero(rows) {
  const host=document.getElementById('heroSlides'),dots=document.querySelector('.hero-dots');
  const count=document.querySelector('.hero-slide-count span:last-child');
  if(!host||!dots)return;
  host.innerHTML=rows.map((row,index)=>{
    const image=escapeManagedHTML(safeManagedImage(row.image_url)||FOOD_IMAGE_FALLBACK);
    const title=escapeManagedHTML(row.title),eyebrow=escapeManagedHTML(row.eyebrow||'ELMINA, GHANA');
    const description=escapeManagedHTML(row.description),cta=escapeManagedHTML(row.cta_label||'Explore the menu');
    const href=escapeManagedHTML(safeManagedUrl(row.cta_url));
    return '<article class="hero-slide '+(index===0?'is-active':'')+'" data-slide="'+index+'" aria-hidden="'+(index?'true':'false')+'">'+
      '<img class="hero-slide-image" src="'+image+'" alt="'+title+'" '+(index?'loading="lazy"':'fetchpriority="high"')+'><div class="hero-slide-shade"></div>'+
      '<div class="hero-slide-content"><p class="hero-eyebrow">'+eyebrow+'</p><h1 class="hero-title">'+title+'</h1><p class="hero-desc">'+description+'</p>'+
      '<div class="hero-cta"><a class="btn-hero-primary" href="'+href+'">'+cta+' <i class="fas fa-arrow-right"></i></a></div></div></article>';
  }).join('');
  dots.innerHTML=rows.map((row,index)=>'<button class="hero-dot '+(index===0?'active':'')+'" type="button" aria-label="Show slide '+(index+1)+'" aria-pressed="'+(index===0?'true':'false')+'" onclick="goHeroSlide('+index+')"></button>').join('');
  if(count)count.textContent=String(rows.length).padStart(2,'0');
  heroSlideIndex=0;
}
function renderManagedPosts(rows) {
  const section=document.getElementById('chop-posts'),grid=document.getElementById('chopPostsGrid');
  if(!section||!grid||!rows.length)return;
  section.hidden=false;
  grid.innerHTML=rows.map((row,index)=>{
    const title=escapeManagedHTML(row.title||'CHOP special');
    const excerpt=escapeManagedHTML(row.excerpt||'Fresh flavour, made with love in Elmina.');
    const image=escapeManagedHTML(safeManagedImage(row.image_url)||FOOD_IMAGE_FALLBACK);
    const payload=encodeURIComponent(JSON.stringify({title:row.title||'CHOP special',excerpt:row.excerpt||''}));
    return '<article class="managed-post-card" style="--post-index:'+index+'">'+
      '<div class="managed-post-image-wrap"><img src="'+image+'" alt="'+title+'" loading="lazy"><span class="managed-post-kicker"><i class="fas fa-fire"></i> CHOP FRESH</span></div>'+
      '<div class="managed-post-body"><p class="section-tag">FROM CHOP · MADE FOR YOU</p><h3>'+title+'</h3><p>'+excerpt+'</p>'+
      '<button type="button" class="managed-post-order" data-post-order="'+payload+'">Order this <i class="fas fa-arrow-right"></i></button></div></article>';
  }).join('');
  grid.querySelectorAll('[data-post-order]').forEach(button=>button.addEventListener('click',()=>{
    try{const post=JSON.parse(decodeURIComponent(button.dataset.postOrder));startPostOrderChat(post.title,post.excerpt);}
    catch(_){startPostOrderChat('CHOP special','');}
  }));
}
function applyManagedSections(rows) {
  const host=document.getElementById('managedSections');
  rows.forEach(row=>{
    const existing=document.getElementById(row.section_key);
    if(existing){existing.hidden=!row.is_enabled;return;}
    if(!row.is_enabled||!host)return;
    let content={};try{content=typeof row.content==='string'?JSON.parse(row.content||'{}'):(row.content||{});}catch(_){content={};}
    const section=document.createElement('section');section.className='managed-custom-section';section.id='managed-'+row.section_key;
    const title=document.createElement('h2');title.textContent=row.title;section.appendChild(title);
    if(content.body){const p=document.createElement('p');p.textContent=content.body;section.appendChild(p);}
    const imageUrl=safeManagedImage(content.image_url);
    if(imageUrl){const img=document.createElement('img');img.src=imageUrl;img.alt=row.title;section.appendChild(img);}
    if(content.cta_label){const a=document.createElement('a');a.href=safeManagedUrl(content.cta_url);a.textContent=content.cta_label;section.appendChild(a);}
    host.appendChild(section);
  });
}

// Use the CHOP logo whenever a food or content image is missing or fails to load.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.chopFallback === 'true') return;
  img.dataset.chopFallback = 'true';
  img.src = FOOD_IMAGE_FALLBACK;
}, true);

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', async () => {
  try { await loadPublicSiteContent(); } catch (error) { console.warn('CHOP content sync unavailable:', error); }
  buildPromoStrip();
  buildDeals();
  buildCategoryTabs();
  buildMenuGrid();
  setOrderMode(currentOrderMode);
  initScrollAnimations();
  initHeroSlider();

  // Hide preloader after page loads
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('hidden');
  }, 850);
});

// Fallback: hide preloader after 4s max (prevents stuck loader)
setTimeout(() => {
  const preloader = document.getElementById('preloader');
  if (preloader && !preloader.classList.contains('hidden')) {
    preloader.classList.add('hidden');
  }
}, 2500);

// ============================================================
//  GLOBAL LOADING HELPER
// ============================================================
function showGlobalLoading(msg) {
  const overlay = document.getElementById('globalLoadingOverlay');
  const text = document.getElementById('globalLoadingText');
  if (text && msg) text.textContent = msg;
  if (overlay) overlay.classList.add('show');
}
function hideGlobalLoading() {
  const overlay = document.getElementById('globalLoadingOverlay');
  if (overlay) overlay.classList.remove('show');
}
