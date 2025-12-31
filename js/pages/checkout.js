/**
 * Checkout Page Renderer
 */

function renderCheckoutPage() {
  const items = cart.getItems();
  
  if (items.length === 0) {
    router.navigate('cart');
    return;
  }

  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <section class="checkout-page section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home">Home</a> / <a href="#cart">Cart</a> / <span>Checkout</span>
        </nav>

        <h1 class="page-title">Checkout</h1>

        <div class="checkout-layout">
          <!-- Checkout Form -->
          <div class="checkout-form-wrapper">
            <form id="checkoutForm" onsubmit="submitOrder(event)">
              <!-- Contact Info -->
              <div class="checkout-section">
                <h3>Contact Information</h3>
                <div class="form-row">
                  <div class="form-group">
                    <label for="firstName">First Name *</label>
                    <input type="text" id="firstName" name="firstName" required>
                  </div>
                  <div class="form-group">
                    <label for="lastName">Last Name *</label>
                    <input type="text" id="lastName" name="lastName" required>
                  </div>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label for="email">Email Address *</label>
                    <input type="email" id="email" name="email" required>
                  </div>
                  <div class="form-group">
                    <label for="phone">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" placeholder="+92 300 1234567" required>
                  </div>
                </div>
              </div>

              <!-- Shipping Address -->
              <div class="checkout-section">
                <h3>Shipping Address</h3>
                <div class="form-group">
                  <label for="address">Street Address *</label>
                  <input type="text" id="address" name="address" placeholder="House/Flat No, Street Name" required>
                </div>
                <div class="form-row">
                  <div class="form-group">
                    <label for="city">City *</label>
                    <select id="city" name="city" required>
                      <option value="">Select City</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="postalCode">Postal Code</label>
                    <input type="text" id="postalCode" name="postalCode">
                  </div>
                </div>
                <div class="form-group">
                  <label for="notes">Order Notes (Optional)</label>
                  <textarea id="notes" name="notes" placeholder="Special instructions for delivery..."></textarea>
                </div>
              </div>

              <!-- Payment Method -->
              <div class="checkout-section">
                <h3>Payment Method</h3>
                <div class="payment-options">
                  <label class="payment-option active">
                    <input type="radio" name="payment" value="cod" checked>
                    <div class="payment-option-content">
                      <span class="payment-icon">💵</span>
                      <div>
                        <strong>Cash on Delivery</strong>
                        <p>Pay when you receive your order</p>
                      </div>
                    </div>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="bank">
                    <div class="payment-option-content">
                      <span class="payment-icon">🏦</span>
                      <div>
                        <strong>Bank Transfer</strong>
                        <p>Direct bank transfer (details will be shared)</p>
                      </div>
                    </div>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="easypaisa">
                    <div class="payment-option-content">
                      <span class="payment-icon">📱</span>
                      <div>
                        <strong>EasyPaisa / JazzCash</strong>
                        <p>Mobile wallet payment</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-lg btn-block">
                Place Order - ${formatPrice(cart.getTotal())}
              </button>
            </form>
          </div>

          <!-- Order Summary -->
          <div class="checkout-summary">
            <h3>Order Summary</h3>
            
            <div class="checkout-items">
              ${items.map(item => `
                <div class="checkout-item">
                  <div class="checkout-item-image">
                    <img src="${item.image}" alt="${item.name}">
                    <span class="checkout-item-qty">${item.quantity}</span>
                  </div>
                  <div class="checkout-item-info">
                    <h4>${item.name}</h4>
                    ${item.color ? `<span>${item.color}</span>` : ''}
                  </div>
                  <div class="checkout-item-price">
                    ${formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="summary-divider"></div>

            <div class="summary-row">
              <span>Subtotal</span>
              <span>${formatPrice(cart.getSubtotal())}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>${cart.getShipping() === 0 ? '<span class="free-shipping">FREE</span>' : formatPrice(cart.getShipping())}</span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row total">
              <span>Total</span>
              <span>${formatPrice(cart.getTotal())}</span>
            </div>

            <div class="checkout-guarantee">
              <div class="guarantee-item">
                <span>🔒</span>
                <p>Secure & Safe Checkout</p>
              </div>
              <div class="guarantee-item">
                <span>✅</span>
                <p>100% Authentic Products</p>
              </div>
              <div class="guarantee-item">
                <span>↩️</span>
                <p>7-Day Easy Returns</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Payment option toggle
  document.querySelectorAll('.payment-option input').forEach(input => {
    input.addEventListener('change', function() {
      document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
      this.closest('.payment-option').classList.add('active');
    });
  });
}

function submitOrder(e) {
  e.preventDefault();
  
  const form = document.getElementById('checkoutForm');
  const formData = new FormData(form);
  const orderData = Object.fromEntries(formData);
  
  // Generate order number
  const orderNumber = 'BM' + Date.now().toString().slice(-8);
  
  // Store order (in real app, this would go to a server)
  const order = {
    orderNumber,
    customer: orderData,
    items: cart.getItems(),
    subtotal: cart.getSubtotal(),
    shipping: cart.getShipping(),
    total: cart.getTotal(),
    date: new Date().toISOString()
  };
  
  // Save to localStorage for demo
  const orders = JSON.parse(localStorage.getItem('binmasood_orders') || '[]');
  orders.push(order);
  localStorage.setItem('binmasood_orders', JSON.stringify(orders));
  
  // Clear cart
  cart.clearCart();
  
  // Show success page
  renderOrderSuccess(order);
}

function renderOrderSuccess(order) {
  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <section class="order-success section">
      <div class="container text-center">
        <div class="success-icon">
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        
        <h1>Thank You for Your Order!</h1>
        <p class="order-number">Order Number: <strong>${order.orderNumber}</strong></p>
        <p>We've received your order and will process it shortly.</p>
        <p>A confirmation has been sent to <strong>${order.customer.email}</strong></p>

        <div class="order-summary-box">
          <h3>Order Details</h3>
          <div class="order-items-list">
            ${order.items.map(item => `
              <div class="order-item-row">
                <span>${item.name} ${item.color ? `(${item.color})` : ''} × ${item.quantity}</span>
                <span>${formatPrice(item.price * item.quantity)}</span>
              </div>
            `).join('')}
          </div>
          <div class="order-total-row">
            <span>Total Paid</span>
            <span>${formatPrice(order.total)}</span>
          </div>
        </div>

        <div class="success-actions">
          <a href="#collections" class="btn btn-primary">Continue Shopping</a>
          <a href="https://wa.me/923001234567?text=Hi! I just placed order ${order.orderNumber}. Please confirm." 
             class="btn btn-secondary" target="_blank" rel="noopener">
            Track via WhatsApp
          </a>
        </div>
      </div>
    </section>
  `;
  
  window.scrollTo(0, 0);
}

// Register route
router.register('checkout', renderCheckoutPage);
