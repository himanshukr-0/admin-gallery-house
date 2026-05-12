// ── Products Data Management ──

function getProducts() {
  const stored = localStorage.getItem('gh_products');
  if (!stored) {
    // Initialize with sample products if empty
    const defaults = [
      {
        id: 1, name: 'Samsung Galaxy S24', brand: 'Samsung', cat: 'mobile', emoji: '📱',
        price: 79999, mrp: 99999, discount: 20, emiMonths: 12, badge: 'Bestseller',
        stock: 45, photo: '', images: [], colors: [], storages: [],
        specs: { 'Display': '6.2" Dynamic AMOLED', 'RAM': '8GB', 'Storage': '128GB', 'Camera': '50MP' }, reviews: []
      },
      {
        id: 2, name: 'MacBook Air M3', brand: 'Apple', cat: 'laptop', emoji: '💻',
        price: 119999, mrp: 139999, discount: 14, emiMonths: 12, badge: 'New',
        stock: 20, photo: '', images: [], colors: [], storages: [],
        specs: { 'Display': '13.3" Liquid Retina', 'CPU': 'Apple M3', 'RAM': '8GB', 'SSD': '256GB' }, reviews: []
      },
      {
        id: 3, name: 'LG 55" 4K Smart TV', brand: 'LG', cat: 'tv', emoji: '📺',
        price: 49999, mrp: 79999, discount: 37, emiMonths: 12, badge: 'Hot Deal',
        stock: 15, photo: '', images: [], colors: [], storages: [],
        specs: { 'Size': '55 inches', 'Resolution': '4K UHD', 'Refresh Rate': '60Hz', 'Smart Features': 'WebOS' }, reviews: []
      }
    ];
    localStorage.setItem('gh_products', JSON.stringify(defaults));
    return defaults;
  }
  return JSON.parse(stored);
}

function getProduct(id) {
  return getProducts().find(p => p.id === id);
}

function updateProduct(product) {
  const products = getProducts();
  const idx = products.findIndex(p => p.id === product.id);
  
  if (idx >= 0) {
    // Update existing
    products[idx] = product;
  } else {
    // Add new
    products.push(product);
  }
  
  localStorage.setItem('gh_products', JSON.stringify(products));
}

function deleteProduct(id) {
  const products = getProducts().filter(p => p.id !== id);
  localStorage.setItem('gh_products', JSON.stringify(products));
}

// ── EMI Calculation ──
function calcEMI(price, months) {
  const monthlyRate = 0.08 / 12; // 8% annual interest
  if (months === 0) return 0;
  const emi = (price * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(emi);
}

// ── Deals ──
function getDeals() {
  return JSON.parse(localStorage.getItem('gh_deals') || '[]');
}

function saveDeal(deal) {
  const deals = getDeals();
  const idx = deals.findIndex(d => d.id === deal.id);
  if (idx >= 0) {
    deals[idx] = deal;
  } else {
    deals.push(deal);
  }
  localStorage.setItem('gh_deals', JSON.stringify(deals));
}

function deleteDeal(id) {
  const deals = getDeals().filter(d => d.id !== id);
  localStorage.setItem('gh_deals', JSON.stringify(deals));
}

// ── Initialize on load ──
document.addEventListener('DOMContentLoaded', () => {
  // Load default data if first time
  if (!localStorage.getItem('gh_products')) {
    getProducts();
  }
});
