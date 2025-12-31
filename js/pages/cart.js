/**
 * Shopping Cart Page Renderer
 */

function renderCartPage() {
  const items = cart.getItems();
  const mainContent = document.getElementById('mainContent');

  if (items.length === 0) {
    mainContent.innerHTML = `
      <section class="cart-empty section">
        <div class="container text-center">
          <div class="empty-cart-icon">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="1">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <h1>Your Cart is Empty</h1>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <a href="#collections" class="btn btn-primary">Start Shopping</a>
        </div>
      </section>
    `;
    return;
  }

  mainContent.innerHTML = `
    <section class="cart-page section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home">Home</a> / <span>Shopping Cart</span>
        </nav>

        <h1 class="page-title">Shopping Cart</h1>

        <div class="cart-layout">
          <!-- Cart Items -->
          <div class="cart-items">
            <div class="cart-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span></span>
            </div>

            ${items.map(item => `
              <div class="cart-item" data-id="${item.id}" data-color="${item.color}">
                <div class="cart-item-product">
                  <img src="${item.image}" alt="${item.name}">
                  <div class="cart-item-info">
                    <h4><a href="#product/${item.id}">${item.name}</a></h4>
                    <span class="cart-item-category">${item.category}</span>
                    ${item.color ? `<span class="cart-item-color">Color: ${item.color}</span>` : ''}
                  </div>
                </div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-quantity">
                  <div class="quantity-selector small">
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', '${item.color}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', '${item.color}', 1)">+</button>
                  </div>
                </div>
                <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
                <button class="cart-item-remove" onclick="removeCartItem('${item.id}', '${item.color}')">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            `).join('')}

            <div class="cart-actions">
              <a href="#collections" class="btn btn-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Continue Shopping
              </a>
              <button class="btn btn-outline" onclick="clearCartConfirm()">Clear Cart</button>
            </div>
          </div>

          <!-- Cart Summary -->
          <div class="cart-summary">
            <h3>Order Summary</h3>
            
            <div class="summary-row">
              <span>Subtotal (${cart.getItemCount()} items)</span>
              <span>${formatPrice(cart.getSubtotal())}</span>
            </div>
            
            <div class="summary-row">
              <span>Shipping</span>
              <span>${cart.getShipping() === 0 ? '<span class="free-shipping">FREE</span>' : formatPrice(cart.getShipping())}</span>
            </div>

            ${cart.getSubtotal() < 5000 && cart.getSubtotal() > 0 ? `
              <div class="shipping-progress">
                <p>Add <strong>${formatPrice(5000 - cart.getSubtotal())}</strong> more for FREE shipping!</p>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${(cart.getSubtotal() / 5000) * 100}%"></div>
                </div>
              </div>
            ` : ''}

            <div class="summary-divider"></div>

            <div class="summary-row total">
              <span>Total</span>
              <span>${formatPrice(cart.getTotal())}</span>
            </div>

            <button class="btn btn-primary btn-lg btn-block" onclick="proceedToCheckout()">
              Proceed to Checkout
            </button>

            <a href="https://wa.me/923001234567?text=${encodeURIComponent(generateWhatsAppOrder())}" 
               class="whatsapp-checkout" target="_blank" rel="noopener">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Complete Order via WhatsApp
            </a>

            <div class="trust-icons">
              <span>🔒 Secure Checkout</span>
              <span>📦 Fast Delivery</span>
              <span>↩️ Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function updateCartQty(id, color, delta) {
  const item = cart.getItems().find(i => i.id === id && i.color === color);
  if (item) {
    const newQty = item.quantity + delta;
    if (newQty < 1) {
      removeCartItem(id, color);
    } else {
      cart.updateQuantity(id, color, newQty);
      renderCartPage();
    }
  }
}

function removeCartItem(id, color) {
  cart.removeItem(id, color);
  renderCartPage();
  showNotification('Item removed from cart');
}

function clearCartConfirm() {
  if (confirm('Are you sure you want to clear your cart?')) {
    cart.clearCart();
    renderCartPage();
    showNotification('Cart cleared');
  }
}

function generateWhatsAppOrder() {
  const items = cart.getItems();
  let message = '🛒 *BIN-MASOOD Order*\n\n';
  
  items.forEach(item => {
    message += `• ${item.name}`;
    if (item.color) message += ` (${item.color})`;
    message += ` x${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
  });
  
  message += `\n📦 Subtotal: ${formatPrice(cart.getSubtotal())}`;
  message += `\n🚚 Shipping: ${cart.getShipping() === 0 ? 'FREE' : formatPrice(cart.getShipping())}`;
  message += `\n💰 *Total: ${formatPrice(cart.getTotal())}*`;
  message += '\n\nPlease confirm my order!';
  
  return message;
}

function proceedToCheckout() {
  router.navigate('checkout');
}

// Register route
router.register('cart', renderCartPage);

// Re-render cart when items change
cart.subscribe(() => {
  if (window.location.hash === '#cart') {
    renderCartPage();
  }
});
