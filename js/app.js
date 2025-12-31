/**
 * BIN-MASOOD Main Application
 * Initializes all components and handles global functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initHeader();
  initMobileMenu();
  initHeroSlider();
  initScrollAnimations();
  initScrollTop();
  initProductFilter();
  initContactForm();
  initQuickView();
  initNotifications();
  initHomePage();
});

// Page Loader
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 300);
  });
}

// Header Scroll Effect
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const handleScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// Mobile Menu
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;
  
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });
  
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
}

// Hero Slider
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  
  let current = 0;
  let interval;
  
  const showSlide = (index) => {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    current = index;
  };
  
  const nextSlide = () => showSlide((current + 1) % slides.length);
  const startAutoplay = () => { interval = setInterval(nextSlide, 5000); };
  
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(interval);
      showSlide(i);
      startAutoplay();
    });
  });
  
  startAutoplay();
}

// Scroll Animations
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  elements.forEach(el => observer.observe(el));
}

// Scroll to Top
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Product Category Filter (Home Page)
function initProductFilter() {
  const buttons = document.querySelectorAll('#products .category-btn');
  const products = document.querySelectorAll('#productsGrid .product-card');
  if (!buttons.length || !products.length) return;
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      products.forEach(product => {
        const match = category === 'all' || product.dataset.category === category;
        product.style.display = match ? 'block' : 'none';
      });
    });
  });
}

// Contact Form
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Thank you! We will get back to you soon.');
    form.reset();
  });
}

// Quick View Modal
function initQuickView() {
  // Modal will be created dynamically
}

function quickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal quick-view-modal">
      <button class="modal-close" onclick="closeModal(this)">&times;</button>
      <div class="quick-view-content">
        <div class="quick-view-image">
          <img src="${product.images[0]}" alt="${product.name}">
        </div>
        <div class="quick-view-info">
          <span class="product-category">${product.category}</span>
          <h2>${product.name}</h2>
          <div class="product-rating">
            ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
            <span>(${product.reviews} reviews)</span>
          </div>
          <div class="product-price-detail">
            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
            <span class="current-price">${formatPrice(product.price)}</span>
          </div>
          <p>${product.description}</p>
          <div class="quick-view-actions">
            <a href="#product/${product.id}" class="btn btn-primary" onclick="closeModal(this.closest('.modal-overlay'))">View Details</a>
            <button class="btn btn-secondary" onclick="addToCartQuick('${product.id}'); closeModal(this.closest('.modal-overlay'))">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

function closeModal(el) {
  const modal = el.closest ? el.closest('.modal-overlay') : el;
  if (modal) {
    modal.remove();
    document.body.style.overflow = '';
  }
}

// Add to Cart Quick
function addToCartQuick(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    cart.addItem(product, 1, product.colors[0]);
    showNotification(`${product.name} added to cart!`);
  }
}

// Wishlist Toggle
function toggleWishlist(productId) {
  showNotification('Added to wishlist!');
}

// Notifications
function initNotifications() {
  // Container created on demand
}

function showNotification(message, type = 'success') {
  let container = document.querySelector('.notifications-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'notifications-container';
    document.body.appendChild(container);
  }
  
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <p>${message}</p>
  `;
  
  container.appendChild(notification);
  
  setTimeout(() => notification.classList.add('show'), 10);
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Home Page Route
function initHomePage() {
  router.register('home', () => {
    const mainContent = document.getElementById('mainContent');
    if (mainContent && mainContent.dataset.page !== 'home') {
      window.location.reload();
    }
  });
  
  // Render home page products
  renderHomeProducts();
}

// Render products on home page
function renderHomeProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid || typeof PRODUCTS === 'undefined') return;
  
  const featuredProducts = PRODUCTS.slice(0, 8);
  grid.innerHTML = featuredProducts.map(product => `
    <div class="product-card fade-in" data-id="${product.id}" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
        <div class="product-actions">
          <button class="product-action-btn" onclick="quickView('${product.id}')" title="Quick View">👁</button>
          <button class="product-action-btn" onclick="addToCartQuick('${product.id}')" title="Add to Cart">🛒</button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h4 class="product-name"><a href="#product/${product.id}">${product.name}</a></h4>
        <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))} <span>(${product.reviews})</span></div>
        <div class="product-price">
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          ${formatPrice(product.price)}
        </div>
      </div>
    </div>
  `).join('');
  
  // Make cards clickable
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.product-action-btn') && !e.target.closest('a')) {
        router.navigate(`product/${card.dataset.id}`);
      }
    });
  });
  
  initScrollAnimations();
}

// Active Nav on Scroll
window.addEventListener('scroll', () => {
  if (window.location.hash === '' || window.location.hash === '#home') {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = 'home';
    
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.id;
    });
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  }
}, { passive: true });
