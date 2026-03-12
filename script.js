/* =============================================
   DIMENLUX & CO — STORE SCRIPT
   ============================================= */
(function () {
  'use strict';

  /* ---- PRODUCTS (keep small — low friction) ---- */
  var PRODUCTS = [
    {
      id: 1,
      name: 'Gradient Graphic Tee',
      price: 145,
      originalPrice: null,
      discount: null,
      rating: 3.5,
      reviews: 145,
      emoji: '👕',
      tag: 'new',
    },
    {
      id: 2,
      name: 'Black Striped T-shirt',
      price: 120,
      originalPrice: 160,
      discount: 30,
      rating: 5.0,
      reviews: 134,
      emoji: '🖤',
      tag: 'sale',
    },
    {
      id: 3,
      name: 'Skinny Fit Jeans',
      price: 240,
      originalPrice: null,
      discount: null,
      rating: 4.5,
      reviews: 88,
      emoji: '👖',
      tag: 'new',
    },
  ];

  var REVIEWS = [
    {
      name: 'Sarah M.',
      rating: 5,
      text: '"I\'m blown away by the quality and style. From casual wear to elegant pieces, every item I\'ve bought has exceeded my expectations."',
      verified: true,
    },
    {
      name: 'Alex K.',
      rating: 5,
      text: '"Finding clothes that match my personal style used to be a challenge until I discovered Dimenlux & Co. Remarkable range, and so easy to order."',
      verified: true,
    },
    {
      name: 'James L.',
      rating: 5,
      text: '"The student checkout is brilliant — took me under a minute. Quality is top notch and delivery was super fast."',
      verified: true,
    },
  ];

  /* ---- CART ---- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('dlx_cart') || '[]'); } catch (_) {}

  function saveCart() {
    try { localStorage.setItem('dlx_cart', JSON.stringify(cart)); } catch (_) {}
  }

  function cartTotal() {
    return cart.reduce(function (s, c) {
      var p = findProduct(c.id);
      return s + (p ? p.price * c.qty : 0);
    }, 0);
  }

  function cartCount() {
    return cart.reduce(function (s, c) { return s + c.qty; }, 0);
  }

  function addToCart(id) {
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

  function findProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === id; }) || null;
  }

  /* ---- RENDER CART ---- */
  function renderCart() {
    var badge = document.getElementById('cartBadge');
    var itemsEl = document.getElementById('cartItems');
    var footer = document.getElementById('cartFooter');
    var subtotalEl = document.getElementById('cartSubtotal');
    var count = cartCount();

    if (badge) {
      badge.textContent = String(count);
      badge.style.display = count > 0 ? 'flex' : 'none';
    }

    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = 'block';

    itemsEl.innerHTML = cart.map(function (c) {
      var p = findProduct(c.id);
      if (!p) return '';
      return '<div class="cart-item">'
        + '<div class="cart-item-thumb">' + p.emoji + '</div>'
        + '<div class="cart-item-info">'
        + '<p class="cart-item-name">' + esc(p.name) + '</p>'
        + '<p class="cart-item-meta">Qty: ' + c.qty + '</p>'
        + '<p class="cart-item-price">£' + (p.price * c.qty).toFixed(2) + '</p>'
        + '<div class="qty-row">'
        + '<button onclick="dlx.changeQty(' + p.id + ',-1)" aria-label="Remove one">−</button>'
        + '<span>' + c.qty + '</span>'
        + '<button onclick="dlx.changeQty(' + p.id + ',1)" aria-label="Add one">+</button>'
        + '</div>'
        + '</div>'
        + '</div>';
    }).join('');

    if (subtotalEl) subtotalEl.textContent = '£' + cartTotal().toFixed(2);
  }

  /* ---- CART DRAWER ---- */
  function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---- CHECKOUT MODAL ---- */
  function buildOrderSummary() {
    if (cart.length === 0) return '';
    var rows = cart.map(function (c) {
      var p = findProduct(c.id);
      if (!p) return '';
      return '<div class="order-summary-item">'
        + '<span>' + esc(p.name) + ' × ' + c.qty + '</span>'
        + '<span>£' + (p.price * c.qty).toFixed(2) + '</span>'
        + '</div>';
    }).join('');
    return rows
      + '<div class="order-summary-item total">'
      + '<span>Total</span><span>£' + cartTotal().toFixed(2) + '</span>'
      + '</div>';
  }

  function openCheckout() {
    closeCart();
    var summary = document.getElementById('orderSummary');
    if (summary) summary.innerHTML = buildOrderSummary();
    document.getElementById('stepDetails').style.display = '';
    document.getElementById('stepConfirm').style.display = 'none';
    document.getElementById('formError').textContent = '';
    document.getElementById('checkoutOverlay').classList.add('open');
    document.getElementById('checkoutModal').classList.add('open');
    document.body.style.overflow = 'hidden';
    var nameField = document.getElementById('chkName');
    if (nameField) setTimeout(function () { nameField.focus(); }, 80);
  }

  function closeCheckout() {
    document.getElementById('checkoutOverlay').classList.remove('open');
    document.getElementById('checkoutModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---- RENDER PRODUCTS ---- */
  function starsHTML(rating) {
    var full = Math.floor(rating);
    var half = (rating % 1) >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  }

  function renderProducts() {
    var grid = document.getElementById('productGrid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(function (p) {
      var tagHTML = '';
      if (p.tag === 'new') tagHTML = '<div class="product-tag tag-new">New</div>';
      if (p.tag === 'sale') tagHTML = '<div class="product-tag tag-sale">−' + p.discount + '%</div>';
      var priceHTML = '<span class="price-now">£' + p.price.toFixed(2) + '</span>';
      if (p.originalPrice) {
        priceHTML += ' <span class="price-was">£' + p.originalPrice.toFixed(2) + '</span>'
          + ' <span class="price-badge">−' + p.discount + '%</span>';
      }
      return '<div class="product-card">'
        + '<div class="product-img">'
        + tagHTML
        + '<div class="product-img-emoji">' + p.emoji + '</div>'
        + '</div>'
        + '<div class="product-info">'
        + '<p class="product-name">' + esc(p.name) + '</p>'
        + '<div class="product-rating"><span class="stars">' + starsHTML(p.rating) + '</span>&nbsp;' + p.rating.toFixed(1) + '/5 <span style="color:#bbb">(' + p.reviews + ')</span></div>'
        + '<div class="product-price">' + priceHTML + '</div>'
        + '<button class="btn primary btn-buy" onclick="dlx.addToCart(' + p.id + ')">Add to Cart</button>'
        + '</div>'
        + '</div>';
    }).join('');
  }

  /* ---- RENDER REVIEWS ---- */
  function renderReviews() {
    var grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    grid.innerHTML = REVIEWS.map(function (r) {
      return '<div class="review-card">'
        + '<div class="review-stars">' + '★'.repeat(r.rating) + '</div>'
        + '<div class="review-name">' + esc(r.name) + (r.verified ? ' <span class="review-check">✔</span>' : '') + '</div>'
        + '<p class="review-text">' + esc(r.text) + '</p>'
        + '</div>';
    }).join('');
  }

  /* ---- LIVE EMAIL PREVIEW ---- */
  function updateEmailPreview() {
    var sid = (document.getElementById('chkStudentId') || {}).value || '';
    var dom = (document.getElementById('chkDomain') || {}).value || '';
    var preview = document.getElementById('emailPreview');
    if (preview) {
      preview.textContent = (sid || 'abc12345') + '@' + (dom || 'student.ac.uk');
    }
  }

  /* ---- CHECKOUT FORM ---- */
  function setupCheckoutForm() {
    var form = document.getElementById('checkoutForm');
    var sidInput = document.getElementById('chkStudentId');
    var domInput = document.getElementById('chkDomain');
    if (sidInput) sidInput.addEventListener('input', updateEmailPreview);
    if (domInput) domInput.addEventListener('input', updateEmailPreview);

    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = String((document.getElementById('chkName') || {}).value || '').trim();
      var sid = String((document.getElementById('chkStudentId') || {}).value || '').trim();
      var dom = String((document.getElementById('chkDomain') || {}).value || '').trim();
      var addr = String((document.getElementById('chkAddress') || {}).value || '').trim();
      var errEl = document.getElementById('formError');

      if (!name) { if (errEl) errEl.textContent = 'Please enter your name.'; return; }
      if (!sid) { if (errEl) errEl.textContent = 'Please enter your student ID.'; return; }
      if (!dom || !dom.includes('.')) { if (errEl) errEl.textContent = 'Please enter your email domain (e.g. student.bham.ac.uk).'; return; }
      if (!addr) { if (errEl) errEl.textContent = 'Please enter a delivery address.'; return; }
      if (errEl) errEl.textContent = '';

      var email = sid + '@' + dom;
      var order = {
        id: 'DLX-' + Date.now(),
        name: name,
        email: email,
        address: addr,
        items: cart.map(function (c) {
          var p = findProduct(c.id);
          return { name: p ? p.name : '?', qty: c.qty, price: p ? p.price : 0 };
        }),
        total: cartTotal(),
        date: new Date().toLocaleString('en-GB'),
      };

      /* Save order */
      try {
        var orders = JSON.parse(localStorage.getItem('dlx_orders') || '[]');
        orders.push(order);
        localStorage.setItem('dlx_orders', JSON.stringify(orders));
      } catch (_) {}

      /* Clear cart */
      cart = [];
      saveCart();
      renderCart();

      /* Show confirmation */
      document.getElementById('confirmName').textContent = name;
      document.getElementById('confirmEmail').textContent = email;
      document.getElementById('confirmDetails').innerHTML =
        order.items.map(function (i) {
          return '<div class="confirm-row"><span>' + esc(i.name) + ' × ' + i.qty + '</span><strong>£' + (i.price * i.qty).toFixed(2) + '</strong></div>';
        }).join('')
        + '<div class="confirm-row" style="margin-top:10px;border-top:1px solid #e0e0e0;padding-top:10px"><span>Order ref</span><strong>' + esc(order.id) + '</strong></div>';

      document.getElementById('stepDetails').style.display = 'none';
      document.getElementById('stepConfirm').style.display = '';
    });
  }

  /* ---- EVENTS ---- */
  function on(id, event, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(event, fn);
  }

  on('cartBtn', 'click', openCart);
  on('cartClose', 'click', closeCart);
  on('cartOverlay', 'click', closeCart);
  on('goCheckout', 'click', openCheckout);
  on('checkoutClose', 'click', closeCheckout);
  on('checkoutOverlay', 'click', closeCheckout);
  on('continueShopping', 'click', closeCheckout);

  /* Mobile nav */
  on('menuBtn', 'click', function () {
    document.getElementById('mainNav').classList.add('open');
    document.getElementById('navOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  function closeNav() {
    document.getElementById('mainNav').classList.remove('open');
    document.getElementById('navOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
  on('closeNavBtn', 'click', closeNav);
  on('navOverlay', 'click', closeNav);

  /* Year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- HELPER ---- */
  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---- EXPOSE for inline onclick ---- */
  window.dlx = { addToCart: addToCart, changeQty: changeQty };

  /* ---- INIT ---- */
  renderProducts();
  renderReviews();
  renderCart();
  setupCheckoutForm();

})();
