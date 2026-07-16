/* ═══════════════════════════════════════════════════════════
   ErisGashi — Cart, Checkout & Orders (v3 — photos + SVG fallback)
   ═══════════════════════════════════════════════════════════ */

function formatPrice(p) { return '£' + p.toLocaleString('en-GB'); }

function addToCart(carId) {
  const existing = STATE.cart.find(item => item.car_id === carId);
  if (existing) { existing.quantity++; }
  else { STATE.cart.push({ car_id: carId, quantity: 1 }); }
  saveState(); updateCartBadge();
  showToast('Added to cart ✓');
}

function removeFromCart(carId) {
  STATE.cart = STATE.cart.filter(item => item.car_id !== carId);
  saveState(); updateCartBadge(); renderCart();
}

function updateCartBadge() {
  const badge = $('#cart-badge');
  const count = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (count > 0) { badge.textContent = count; badge.classList.remove('hidden'); }
  else { badge.classList.add('hidden'); }
}

// ── Render Cart ──────────────────────────────────────────
async function renderCart() {
  if (STATE.cart.length === 0) {
    $('#cart-items').innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    $('#cart-summary').classList.add('hidden');
    return;
  }
  
  let cartHtml = '';
  let total = 0;
  
  for (const item of STATE.cart) {
    try {
      const data = await api('GET', '/cars/' + item.car_id);
      const car = data.car;
      const lineTotal = car.price * item.quantity;
      total += lineTotal;
      const brandColor = car.brand_color || '#b8860b';
      const svg = getCarSVG(car.body, brandColor);
      const imgUrl = car.image;
      
      cartHtml += `
        <div class="cart-item">
          <div class="cart-item-image">
            ${imgUrl ? `<img src="${imgUrl}" alt="${car.brand}" loading="lazy" 
              onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : ''}
            <div class="svg-fallback" style="display:${imgUrl ? 'none' : 'flex'};width:100%;height:100%;align-items:center;justify-content:center">
              ${svg}
            </div>
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${car.brand} ${car.name}</div>
            <div class="cart-item-brand">${car.year} · ${car.fuel} · ${car.hp} HP</div>
          </div>
          <div style="text-align:center">
            <span style="color:var(--text-secondary);font-size:0.85rem">Qty: ${item.quantity}</span>
          </div>
          <div class="cart-item-price">${formatPrice(lineTotal)}</div>
          <button class="cart-item-remove" onclick="removeFromCart('${item.car_id}')" title="Remove">×</button>
        </div>`;
    } catch(e) {
      cartHtml += `<div class="cart-item" style="color:var(--red)">Failed to load ${item.car_id}</div>`;
    }
  }
  
  $('#cart-items').innerHTML = cartHtml;
  $('#cart-total-price').textContent = formatPrice(total);
  $('#cart-summary').classList.remove('hidden');
}

// ── Checkout ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  $('#btn-checkout').addEventListener('click', () => {
    if (STATE.cart.length === 0) { showToast('Cart is empty!', 'error'); return; }
    showScreen('checkout'); renderCheckoutSummary();
  });
  
  $('#form-checkout').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const order = await api('POST', '/orders', { items: STATE.cart });
      STATE.cart = []; saveState(); updateCartBadge();
      showScreen('orderConfirm'); renderConfirmation(order.order);
      showToast('Order placed! ✓');
    } catch(err) { showToast('Failed: ' + err.message, 'error'); }
  });
  
  $$('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      $$('.payment-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      opt.querySelector('input[type="radio"]').checked = true;
    });
  });
});

async function renderCheckoutSummary() {
  let html = '', total = 0;
  for (const item of STATE.cart) {
    try {
      const data = await api('GET', '/cars/' + item.car_id);
      const car = data.car;
      const lineTotal = car.price * item.quantity;
      total += lineTotal;
      html += `<div class="checkout-item"><span>${car.brand} ${car.name} ×${item.quantity}</span><span>${formatPrice(lineTotal)}</span></div>`;
    } catch(e) {}
  }
  html += `<div class="checkout-total-row"><span>Total</span><span>${formatPrice(total)}</span></div>`;
  $('#checkout-summary').innerHTML = html;
}

function renderConfirmation(order) {
  $('#order-details').innerHTML = `
    <p style="margin-bottom:6px"><strong>Order ID:</strong> <span style="font-family:monospace;color:var(--text-secondary)">#${order.id}</span></p>
    <p style="margin-bottom:6px"><strong>Date:</strong> ${order.date}</p>
    <p style="margin-bottom:12px"><strong>Status:</strong> <span style="color:var(--green);font-weight:600">Confirmed</span></p>
    <div style="margin-top:16px">
      ${order.items.map(i => `
        <div class="checkout-item"><span>${i.name} ×${i.quantity}</span><span>${formatPrice(i.total)}</span></div>
      `).join('')}
      <div class="checkout-total-row"><span>Total</span><span>${formatPrice(order.total)}</span></div>
    </div>`;
}

async function loadOrders() {
  const list = $('#orders-list');
  list.innerHTML = '<div class="loading-spinner">Loading orders...</div>';
  try {
    const data = await api('GET', '/orders');
    if (data.orders.length === 0) {
      list.innerHTML = '<p class="empty-cart">No orders yet.</p>'; return;
    }
    list.innerHTML = data.orders.reverse().map(order => `
      <div class="order-card">
        <div class="order-header">
          <div><span class="order-id">#${order.id}</span><span class="order-date"> · ${order.date}</span></div>
          <span class="order-status">${order.status}</span>
        </div>
        <div class="order-items">
          ${order.items.map(i => `<div class="order-item-row"><span>${i.name} ×${i.quantity}</span><span>${formatPrice(i.total)}</span></div>`).join('')}
        </div>
        <div class="order-total">Total: ${formatPrice(order.total)}</div>
      </div>`).join('');
  } catch(err) {
    list.innerHTML = `<p style="color:var(--red);text-align:center">Error: ${err.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', () => { updateCartBadge(); });
