/**
 * Collections Overview Page
 */

function renderCollectionsPage() {
  const mainContent = document.getElementById('mainContent');
  
  mainContent.innerHTML = `
    <!-- Collections Hero -->
    <section class="collections-hero">
      <div class="container">
        <nav class="breadcrumb">
          <a href="#home">Home</a> / <span>Collections</span>
        </nav>
        <h1>Our Collections</h1>
        <p>Discover premium unstitched fabrics crafted for the modern Pakistani woman</p>
      </div>
    </section>

    <!-- Collections Grid -->
    <section class="section">
      <div class="container">
        <div class="collections-grid">
          ${COLLECTIONS.map((col, i) => `
            <a href="#collection/${col.id}" class="collection-card fade-in ${i === 0 ? 'featured' : ''}" data-route="collection/${col.id}">
              <div class="collection-card-image">
                <img src="${col.image}" alt="${col.name}" loading="lazy">
                <div class="collection-card-overlay"></div>
              </div>
              <div class="collection-card-content">
                <span class="collection-tagline">${col.tagline}</span>
                <h2>${col.name}</h2>
                <p>${col.description}</p>
                <div class="collection-card-footer">
                  <span>${col.productCount}+ Products</span>
                  <span class="explore-link">
                    Explore Collection
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section bg-alt">
      <div class="container">
        <div class="section-header">
          <h2>Bestsellers</h2>
          <p>Our most loved pieces across all collections</p>
        </div>
        <div class="grid grid-4">
          ${PRODUCTS.filter(p => p.badge).slice(0, 4).map(p => renderProductCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- Why Shop With Us -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>The BIN-MASOOD Promise</h2>
          <p>Why thousands of women trust us for their fabric needs</p>
        </div>
        <div class="features-grid">
          <div class="feature-card fade-in">
            <div class="feature-icon">🎨</div>
            <h4>Exclusive Designs</h4>
            <p>Unique patterns inspired by Pakistani heritage and modern trends</p>
          </div>
          <div class="feature-card fade-in">
            <div class="feature-icon">✨</div>
            <h4>Premium Quality</h4>
            <p>Hand-selected fabrics from the finest mills in Pakistan</p>
          </div>
          <div class="feature-card fade-in">
            <div class="feature-icon">🚚</div>
            <h4>Nationwide Delivery</h4>
            <p>Free shipping on orders over PKR 5,000 across Pakistan</p>
          </div>
          <div class="feature-card fade-in">
            <div class="feature-icon">💯</div>
            <h4>Satisfaction Guaranteed</h4>
            <p>Easy 7-day returns if you're not completely satisfied</p>
          </div>
        </div>
      </div>
    </section>
  `;

  initProductCards();
  initScrollAnimations();
}

// Register route
router.register('collections', renderCollectionsPage);
