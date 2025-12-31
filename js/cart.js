/**
 * BIN-MASOOD Shopping Cart System
 * Handles cart operations with localStorage persistence
 */

class ShoppingCart {
  constructor() {
    this.items = this.loadCart();
    this.listeners = [];
  }

  loadCart() {
    try {
      return JSON.parse(localStorage.getItem('binmasood_cart')) || [];
    } catch {
      return [];
    }
  }

  saveCart() {
    localStorage.setItem('binmasood_cart', JSON.stringify(this.items));
    this.notifyListeners();
  }

  addItem(product, quantity = 1, color = null) {
    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.color === color
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity,
        color,
        category: product.category
      });
    }
    this.saveCart();
    return true;
  }

  removeItem(id, color = null) {
    this.items = this.items.filter(
      item => !(item.id === id && item.color === color)
    );
    this.saveCart();
  }

  updateQuantity(id, color, quantity) {
    const item = this.items.find(
      item => item.id === id && item.color === color
    );
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
    }
  }

  getItems() {
    return this.items;
  }

  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getShipping() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal >= 5000 ? 0 : 250;
  }

  getTotal() {
    return this.getSubtotal() + this.getShipping();
  }

  clearCart() {
    this.items = [];
    this.saveCart();
  }

  subscribe(callback) {
    this.listeners.push(callback);
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this));
  }
}

// Global cart instance
const cart = new ShoppingCart();

// Update cart badge
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = cart.getItemCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });
}

// Initialize cart UI
document.addEventListener('DOMContentLoaded', () => {
  cart.subscribe(updateCartBadge);
  updateCartBadge();
});

// Format price
function formatPrice(price) {
  return 'PKR ' + price.toLocaleString('en-PK');
}
