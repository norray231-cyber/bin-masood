/**
 * BIN-MASOOD Simple SPA Router
 * Client-side routing for GitHub Pages hosting
 */

class Router {
  constructor() {
    this.routes = {};
    this.currentPage = null;
    this.init();
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
    
    // Handle link clicks
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-route]');
      if (link) {
        e.preventDefault();
        this.navigate(link.dataset.route);
      }
    });
  }

  register(route, handler) {
    this.routes[route] = handler;
  }

  navigate(route) {
    window.location.hash = route;
  }

  handleRoute() {
    const hash = window.location.hash.slice(1) || 'home';
    const [page, ...params] = hash.split('/');
    
    // Scroll to top on page change
    if (this.currentPage !== page) {
      window.scrollTo(0, 0);
    }
    this.currentPage = page;

    // Find and execute route handler
    if (this.routes[page]) {
      this.routes[page](params);
    } else if (this.routes['404']) {
      this.routes['404']();
    }

    // Update active nav
    this.updateActiveNav(page);
  }

  updateActiveNav(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${page}` || 
        (page === 'home' && href === '#home') ||
        (page === 'collection' && href === '#collections');
      link.classList.toggle('active', isActive);
    });
  }
}

const router = new Router();
