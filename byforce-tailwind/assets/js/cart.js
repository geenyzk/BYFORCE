/**
 * BYFORCE - Shopping Cart Manager
 * Handles cart operations: add, remove, update quantity
 */

class ShoppingCart {
  constructor() {
    this.storageKey = 'byforce_cart';
    this.cart = this.loadCart();
    this.init();
  }
  
  loadCart() {
    const saved = localStorage.getItem(this.storageKey);
    return saved ? JSON.parse(saved) : [];
  }
  
  saveCart() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.cart));
    this.updateCartUI();
  }
  
  addItem(product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += product.quantity || 1;
    } else {
      this.cart.push({
        ...product,
        quantity: product.quantity || 1
      });
    }
    
    this.saveCart();
    this.showNotification(`${product.name} added to cart!`);
  }
  
  removeItem(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }
  
  updateQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeItem(productId);
      } else {
        this.saveCart();
      }
    }
  }
  
  getTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
  
  getItemCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }
  
  updateCartUI() {
    // Update cart badge
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
      const count = this.getItemCount();
      cartBadge.textContent = count;
      cartBadge.classList.toggle('hidden', count === 0);
    }
    
    // Update cart total
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
      cartTotal.textContent = this.getTotal().toFixed(2);
    }
    
    // Dispatch custom event for other listeners
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: this.cart }));
  }
  
  showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-byforce-teal text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
  
  clear() {
    this.cart = [];
    this.saveCart();
  }
  
  init() {
    this.updateCartUI();
  }
}

// Global cart instance
window.cart = new ShoppingCart();

// Add to cart button handlers
document.addEventListener('DOMContentLoaded', function() {
  const addToCartButtons = document.querySelectorAll('[data-add-to-cart]');
  
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productId = this.dataset.productId;
      const productName = this.dataset.productName;
      const productPrice = parseFloat(this.dataset.productPrice);
      
      window.cart.addItem({
        id: productId,
        name: productName,
        price: productPrice,
        quantity: 1
      });
      
      // Visual feedback
      this.textContent = 'Added!';
      this.disabled = true;
      setTimeout(() => {
        this.textContent = 'Add to Cart';
        this.disabled = false;
      }, 1500);
    });
  });
});
