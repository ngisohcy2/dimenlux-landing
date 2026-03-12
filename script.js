/* =============================================
   DIMENLUX & CO — STORE SCRIPT
   ============================================= */
(function () {
  'use strict';

  /* ---- DATA ---- */
  var products = [
    { id: 1, name: 'Gradient Graphic Tee', category: 'new', price: 145, originalPrice: null, discount: null, rating: 3.5, reviews: 145, emoji: '👕', tag: 'new' },
    { id: 2, name: 'Polo with Tipping Details', category: 'new', price: 180, originalPrice: null, discount: null, rating: 4.5, reviews: 88, emoji: '👔', tag: null },
    { id: 3, name: 'Black Striped T-shirt', category: 'new', price: 120, originalPrice: 160, discount: 30, rating: 5.0, reviews: 134, emoji: '🖤', tag: 'sale' },
    { id: 4, name: 'Skinny Fit Jeans', category: 'new', price: 240, originalPrice: 260, discount: 20, rating: 3.5, reviews: 67, emoji: '👖', tag: 'new' },
    { id: 5, name: 'Checkered Shirt', category: 'top', price: 180, originalPrice: null, discount: null, rating: 4.5, reviews: 99, emoji: '🟦', tag: null },
    { id: 6, name: 'Sleeve Striped Tee', category: 'top', price: 130, originalPrice: 160, discount: 30, rating: 4.5, reviews: 112, emoji: '🌀', tag: 'sale' },
    { id: 7, name: 'Vertical Stripe Shirt', category: 'top', price: 212, originalPrice: null, discount: null, rating: 5.0, reviews: 76, emoji: '📐', tag: 'new' },
    { id: 8, name: 'Courage Graphic Tee', category: 'top', price: 145, originalPrice: null, discount: null, rating: 4.0, reviews: 150, emoji: '⚡', tag: null },
  ];

  var reviews = [
    { name: 'Sarah M.', rating: 5, text: '"I\'m blown away by the quality and style of the clothes I received from Dimenlux. From casual wear to elegant pieces, every item I\'ve bought has exceeded my expectations."', verified: true },
    { name: 'Alex K.', rating: 5, text: '"Finding clothes that align with my personal style used to be a challenge until I discovered Dimenlux & Co. The range of options they offer is truly remarkable."', verified: true },
    { name: 'James L.', rating: 5, text: '"As someone who is always on the lookout for unique fashion pieces, I\'m thrilled to have found Dimenlux. The selection is incredible and the quality is top notch."', verified: true },
  ];

  /* ---- CART STATE ---- */
  var cart = [];
  try {
    var saved = localStorage.getItem('dlx_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (_) { /* ignore */ }

  function saveCart() {
    try { localStorage.setItem('dlx_cart', JSON.stringify(cart)); } catch (_) {}
  }

  function addToCart(id) {
    var product = products.find(function (p) { return p.id === id; });
    if (!product) return;
    var existing = cart.find(function (c) { return c.id === id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: id, qty: 1 });
    }
    saveCart();
    renderCart();
    openCart();
  }

  function changeQty(id, delta) {
    var idx = cart.findIndex(function (c) { return c.id === id; });
    if (idx === -1) return;
    cart[idx].qty = Math.max(0, cart[idx].qty + delta);
    if (cart[idx].qty === 0) cart.splice(idx, 1);
    saveCart();
    renderCart();
  }

  function renderCart() {
    var badge = document.getElementById('cartBadge');
    var itemsEl = document.getElementById('cartItems');
    var footer = document.getElementById('cartFooter');
    var subtotalEl = document.getElementById('cartSubtotal');

    var total = cart.reduce(function (s, c) { return s + c.qty; }, 0);
    if (badge) badge.textContent = String(total);

    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    var subtotal = 0;
    itemsEl.innerHTML = cart.map(function (c) {
      var p = products.find(function (p) { return p.id === c.id; });
      if (!p) return '';
      var lineTotal = p.price * c.qty;
      subtotal += lineTotal;
      return '<div class="cart-item">'
        + '<div class="cart-item-img">' + p.emoji + '</div>'
        + '<div class="cart-item-info">'
        + '<div class="cart-item-name">' + escHtml(p.name) + '</div>'
        + '<div class="cart-item-meta">Size: M &nbsp;|&nbsp; Colour: Default</div>'
        + '<div class="cart-item-price">£' + p.price.toFixed(2) + '</div>'
        + '<div class="cart-item-qty">'
        + '<button onclick="window.__dlx.changeQty(' + p.id + ',-1)" aria-label="Decrease">−</button>'
        + '<span>' + c.qty + '</span>'
        + '<button onclick="window.__dlx.changeQty(' + p.id + ',1)" aria-label="Increase">+</button>'
        + '</div>'
        + '</div>'
        + '</div>';
    }).join('');

    if (subtotalEl) subtotalEl.textContent = '£' + subtotal.toFixed(2);
  }

  function openCart() {
    var drawer = document.getElementById('cartDrawer');
    var overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    var drawer = document.getElementById('cartDrawer');
    var overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---- RENDER PRODUCTS ---- */
  function renderStars(rating) {
    var full = Math.floor(rating);
    var half = (rating % 1) >= 0.5;
    var empty = 5 - full - (half ? 1 : 0);
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
  }

  function productCardHTML(p) {
    var tagHTML = '';
    if (p.tag === 'new') tagHTML = '<div class="product-tag new-tag">New</div>';
    if (p.tag === 'sale') tagHTML = '<div class="product-tag sale-tag">-' + p.discount + '%</div>';

    var priceHTML = '<span class="price-current">£' + p.price.toFixed(2) + '</span>';
    if (p.originalPrice) {
      priceHTML += ' <span class="price-original">£' + p.originalPrice.toFixed(2) + '</span>'
        + ' <span class="price-discount">-' + p.discount + '%</span>';
    }

    return '<div class="product-card">'
      + '<div class="product-img">'
      + tagHTML
      + '<div class="product-img-inner">'
      + '<span style="font-size:52px">' + p.emoji + '</span>'
      + '</div>'
      + '</div>'
      + '<div class="product-info">'
      + '<div class="product-name">' + escHtml(p.name) + '</div>'
      + '<div class="product-rating"><span class="stars">' + renderStars(p.rating) + '</span> ' + p.rating.toFixed(1) + '/5 <span style="color:#aaa">(' + p.reviews + ')</span></div>'
      + '<div class="product-price">' + priceHTML + '</div>'
      + '<button class="add-to-cart" onclick="window.__dlx.addToCart(' + p.id + ')">Add to cart</button>'
      + '</div>'
      + '</div>';
  }

  function renderProducts() {
    var newGrid = document.getElementById('newArrivalsGrid');
    var topGrid = document.getElementById('topSellingGrid');
    if (newGrid) {
      newGrid.innerHTML = products.filter(function (p) { return p.category === 'new'; }).map(productCardHTML).join('');
    }
    if (topGrid) {
      topGrid.innerHTML = products.filter(function (p) { return p.category === 'top'; }).map(productCardHTML).join('');
    }
  }

  /* ---- RENDER REVIEWS ---- */
  function renderReviews() {
    var grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    grid.innerHTML = reviews.map(function (r) {
      return '<div class="review-card">'
        + '<div class="review-stars">' + '★'.repeat(r.rating) + '</div>'
        + '<div class="review-author">' + escHtml(r.name) + (r.verified ? ' <span class="review-verified">✔</span>' : '') + '</div>'
        + '<p class="review-text">' + escHtml(r.text) + '</p>'
        + '</div>';
    }).join('');
  }

  /* ---- YEAR ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---- SEARCH ---- */
  var searchBtn = document.getElementById('searchBtn');
  var searchClose = document.getElementById('searchClose');
  var searchBar = document.getElementById('searchBar');

  function openSearch() {
    if (searchBar) {
      searchBar.classList.add('open');
      var inp = document.getElementById('searchInput');
      if (inp) setTimeout(function () { inp.focus(); }, 50);
    }
  }
  function closeSearch() {
    if (searchBar) searchBar.classList.remove('open');
  }
  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  /* ---- MOBILE NAV ---- */
  var menuBtn = document.getElementById('menuBtn');
  var closeNavBtn = document.getElementById('closeNavBtn');
  var mainNav = document.getElementById('mainNav');
  var navOverlay = document.getElementById('navOverlay');

  function openNav() {
    if (mainNav) mainNav.classList.add('open');
    if (navOverlay) navOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    if (mainNav) mainNav.classList.remove('open');
    if (navOverlay) navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (menuBtn) menuBtn.addEventListener('click', openNav);
  if (closeNavBtn) closeNavBtn.addEventListener('click', closeNav);
  if (navOverlay) navOverlay.addEventListener('click', closeNav);

  /* Mobile dropdown toggles */
  document.querySelectorAll('.nav-link.has-dropdown').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 680) {
        e.preventDefault();
        link.classList.toggle('dd-open');
      }
    });
  });

  /* ---- CART EVENTS ---- */
  var cartBtn = document.getElementById('cartBtn');
  var cartClose = document.getElementById('cartClose');
  var cartOverlay = document.getElementById('cartOverlay');
  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  /* ---- NEWSLETTER ---- */
  var nlForm = document.getElementById('newsletterForm');
  var nlNotice = document.getElementById('nlNotice');
  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = String((document.getElementById('nlEmail') || {}).value || '').trim();
      if (!val.includes('@')) {
        if (nlNotice) nlNotice.textContent = 'Please enter a valid email address.';
        return;
      }
      try {
        var key = 'dlx_newsletter';
        var list = JSON.parse(localStorage.getItem(key) || '[]');
        if (!list.includes(val)) list.push(val);
        localStorage.setItem(key, JSON.stringify(list));
      } catch (_) {}
      if (nlNotice) nlNotice.textContent = '✓ You\'re subscribed. Thanks!';
      nlForm.reset();
    });
  }

  /* ---- HELPERS ---- */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- EXPOSE GLOBALS for inline onclick ---- */
  window.__dlx = { addToCart: addToCart, changeQty: changeQty };

  /* ---- INIT ---- */
  renderProducts();
  renderReviews();
  renderCart();

})();
