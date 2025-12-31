/**
 * Collection Page Renderer
 */

function renderCollectionPage(params) {
  const collectionId = params[0];
  const collection = COLLECTIONS.find(c => c.id === collectionId);
  const products = PRODUCTS.filter(p => p.category === collectionId);
  
  if (!collection) {
    router.navigate('collections');
    return;
  }

  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <!-- Collection Hero -->
    <section class="collection-hero">
      <div class="collection-hero-bg">
        <img src="${collection.image}" alt="${collection.name}">
        <div class="collection-hero-overlay"></div>
      </div>
      <div class="container">
        <div class="collection-hero-content">
          <nav class="breadcrumb">
            <a href="#home">Home</a> / <a href="#collections">Collections</a> / <span>${collection.name}</span>
          </nav>
          <span class="collection-tagline">${collection.tagline}</span>
          <h1>${collection.name}</h1>
          <p>${collection.description}</p>
          <div class="collection-stats">
            <span>${products.length} Products</span>
            <span>•</span>
            <span>Free Shipping over PKR 5,000</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="section">
      <div class="container">
        <div class="shop-toolbar">
          <div class="shop-results">
            Showing <strong>${products.length}</strong> products
          </div>
          <div class="shop-sort">
            <label>Sort by:</label>
            <select id="sortSelect" onchange="sortProducts('${collectionId}')">
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        <div class="grid grid-4" id="collectionProducts">
          ${products.map(p => renderProductCard(p)).join('')}
        </div>

        ${products.length === 0 ? '<p class="no-products">No products found in this collection.</p>' : ''}
      </div>
    </section>
  `;

  initProductCards();
  initScrollAnimations();
}

function renderProductCard(product) {
  const discount = product.oldPrice 
    ? Math.round((1 - product.price / product.oldPrice) * 100) 
    : 0;

  return `
    <div class="product-card fade-in" data-id="${product.id}">
      <div class="product-image">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
        ${discount > 0 ? `<span class="product-discount">-${discount}%</span>` : ''}
        <div class="product-actions">
          <button class="product-action-btn" onclick="quickView('${product.id}')" title="Quick View">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
          <button class="product-action-btn" onclick="addToCartQuick('${product.id}')" title="Add to Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
          <button class="product-action-btn wishlist-btn" onclick="toggleWishlist('${product.id}')" title="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h4 class="product-name">
          <a href="#product/${product.id}" data-route="product/${product.id}">${product.name}</a>
        </h4>
        <div class="product-rating">
          ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
          <span>(${product.reviews})</span>
        </div>
        <div class="product-price">
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          ${formatPrice(product.price)}
        </div>
      </div>
    </div>
  `;
}

function sortProducts(collectionId) {
  const sortBy = document.getElementById('sortSelect').value;
  let products = PRODUCTS.filter(p => p.category === collectionId);

  switch(sortBy) {
    case 'price-low':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      products.reverse();
      break;
  }

  document.getElementById('collectionProducts').innerHTML = 
    products.map(p => renderProductCard(p)).join('');
  initProductCards();
  initScrollAnimations();
}

function initProductCards() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.product-action-btn') && !e.target.closest('a')) {
        const id = card.dataset.id;
        router.navigate(`product/${id}`);
      }
    });
  });
}

// Register route
router.register('collection', renderCollectionPage);
