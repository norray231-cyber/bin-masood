/**
 * Product Detail Page Renderer
 */

function renderProductPage(params) {
  const productId = params[0];
  const product = PRODUCTS.find(p => p.id === productId);
  
  if (!product) {
    router.navigate('collections');
    return;
  }

  const relatedProducts = PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const mainContent = document.getElementById('mainContent');
  mainContent.innerHTML = `
    <section class="product-detail section">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home">Home</a> / 
          <a href="#collection/${product.category}">${product.category}</a> / 
          <span>${product.name}</span>
        </nav>

        <div class="product-detail-grid">
          <!-- Product Gallery -->
          <div class="product-gallery">
            <div class="product-main-image">
              <img src="${product.images[0]}" alt="${product.name}" id="mainProductImage">
              ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase()}">${product.badge}</span>` : ''}
              <button class="zoom-btn" onclick="openLightbox()">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                  <path d="M11 8v6"></path>
                  <path d="M8 11h6"></path>
                </svg>
              </button>
            </div>
            <div class="product-thumbnails">
              ${product.images.map((img, i) => `
                <button class="thumbnail ${i === 0 ? 'active' : ''}" onclick="changeImage('${img}', this)">
                  <img src="${img}" alt="View ${i + 1}">
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Product Info -->
          <div class="product-info-detail">
            <div class="product-meta">
              <span class="product-category-tag">${product.category}</span>
              <div class="product-rating-detail">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
              </div>
            </div>

            <h1 class="product-title">${product.name}</h1>
            
            <div class="product-price-detail">
              ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
              <span class="current-price">${formatPrice(product.price)}</span>
              ${product.oldPrice ? `<span class="save-badge">Save ${formatPrice(product.oldPrice - product.price)}</span>` : ''}
            </div>

            <p class="product-description">${product.description}</p>

            <!-- Color Selection -->
            ${product.colors.length > 0 ? `
              <div class="product-option">
                <label>Color: <span id="selectedColor">${product.colors[0]}</span></label>
                <div class="color-options">
                  ${product.colors.map((color, i) => `
                    <button class="color-btn ${i === 0 ? 'active' : ''}" 
                            data-color="${color}" 
                            onclick="selectColor('${color}', this)"
                            style="background: ${getColorCode(color)}">
                      <span class="sr-only">${color}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Quantity -->
            <div class="product-option">
              <label>Quantity:</label>
              <div class="quantity-selector">
                <button class="qty-btn" onclick="changeQty(-1)">−</button>
                <input type="number" id="productQty" value="1" min="1" max="10" readonly>
                <button class="qty-btn" onclick="changeQty(1)">+</button>
              </div>
            </div>

            <!-- Add to Cart -->
            <div class="product-actions-detail">
              <button class="btn btn-primary btn-lg add-to-cart-btn" onclick="addToCartFromDetail('${product.id}')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                Add to Cart
              </button>
              <button class="btn btn-secondary btn-lg" onclick="buyNow('${product.id}')">
                Buy Now
              </button>
            </div>

            <!-- WhatsApp Order -->
            <a href="https://wa.me/923001234567?text=Hi! I'm interested in ${encodeURIComponent(product.name)} (${formatPrice(product.price)})" 
               class="whatsapp-order" target="_blank" rel="noopener">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order via WhatsApp
            </a>

            <!-- Product Details Accordion -->
            <div class="product-details-accordion">
              <div class="accordion-item active">
                <button class="accordion-header" onclick="toggleAccordion(this)">
                  <span>Product Details</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <div class="accordion-content">
                  <table class="details-table">
                    ${Object.entries(product.details).map(([key, value]) => `
                      <tr>
                        <td>${key.charAt(0).toUpperCase() + key.slice(1)}</td>
                        <td>${value}</td>
                      </tr>
                    `).join('')}
                  </table>
                </div>
              </div>
              <div class="accordion-item">
                <button class="accordion-header" onclick="toggleAccordion(this)">
                  <span>Shipping & Returns</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <div class="accordion-content">
                  <ul>
                    <li>Free shipping on orders over PKR 5,000</li>
                    <li>Standard delivery: 3-5 business days</li>
                    <li>Express delivery available in major cities</li>
                    <li>Easy 7-day return policy</li>
                    <li>Cash on Delivery available</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products -->
        ${relatedProducts.length > 0 ? `
          <div class="related-products">
            <h2>You May Also Like</h2>
            <div class="grid grid-4">
              ${relatedProducts.map(p => renderProductCard(p)).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </section>
  `;

  initProductCards();
  initScrollAnimations();
}

// Helper functions
let selectedColor = null;

function changeImage(src, btn) {
  document.getElementById('mainProductImage').src = src;
  document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

function selectColor(color, btn) {
  selectedColor = color;
  document.getElementById('selectedColor').textContent = color;
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function changeQty(delta) {
  const input = document.getElementById('productQty');
  const newVal = Math.max(1, Math.min(10, parseInt(input.value) + delta));
  input.value = newVal;
}

function toggleAccordion(btn) {
  const item = btn.parentElement;
  item.classList.toggle('active');
}

function getColorCode(colorName) {
  const colors = {
    'Pink': '#E8B4B8', 'Blue': '#6B8E9F', 'Green': '#7D9F6B',
    'White': '#FFFFFF', 'Peach': '#FFDAB9', 'Sky Blue': '#87CEEB',
    'Mint': '#98FF98', 'Lavender': '#E6E6FA', 'Multi': 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #ffe66d)',
    'Beige': '#F5F5DC', 'Grey': '#808080', 'Maroon': '#800000',
    'Navy': '#000080', 'Black': '#000000', 'Burgundy': '#800020',
    'Forest Green': '#228B22', 'Mustard': '#FFDB58', 'Ivory': '#FFFFF0',
    'Blush Pink': '#FFB6C1', 'Gold': '#FFD700', 'Royal Blue': '#4169E1',
    'Emerald': '#50C878', 'Ruby': '#E0115F'
  };
  return colors[colorName] || '#CCCCCC';
}

function addToCartFromDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const qty = parseInt(document.getElementById('productQty').value);
  const color = selectedColor || product.colors[0];
  
  cart.addItem(product, qty, color);
  showNotification(`${product.name} added to cart!`);
}

function buyNow(productId) {
  addToCartFromDetail(productId);
  router.navigate('cart');
}

// Register route
router.register('product', renderProductPage);
