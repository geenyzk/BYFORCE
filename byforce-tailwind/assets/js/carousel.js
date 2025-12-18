/**
 * BYFORCE - Carousel/Slider
 * Handles product carousel navigation with prev/next buttons
 */

class Carousel {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;
    
    this.inner = this.container.querySelector('.carousel-inner');
    this.items = this.container.querySelectorAll('.carousel-item');
    this.prevBtn = this.container.querySelector('[data-carousel-prev]');
    this.nextBtn = this.container.querySelector('[data-carousel-next]');
    
    this.currentIndex = 0;
    this.itemsPerView = this.getItemsPerView();
    
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }
    
    window.addEventListener('resize', () => {
      this.itemsPerView = this.getItemsPerView();
      this.updateCarousel();
    });
  }
  
  getItemsPerView() {
    if (window.innerWidth < 640) return 1;      // Mobile
    if (window.innerWidth < 1024) return 2;     // Tablet
    return 3;                                   // Desktop
  }
  
  next() {
    const maxIndex = Math.max(0, this.items.length - this.itemsPerView);
    this.currentIndex = Math.min(this.currentIndex + 1, maxIndex);
    this.updateCarousel();
  }
  
  prev() {
    this.currentIndex = Math.max(this.currentIndex - 1, 0);
    this.updateCarousel();
  }
  
  updateCarousel() {
    const itemWidth = 100 / this.itemsPerView;
    const offset = this.currentIndex * itemWidth;
    this.inner.style.transform = `translateX(-${offset}%)`;
    
    // Update button states
    if (this.prevBtn) {
      this.prevBtn.disabled = this.currentIndex === 0;
      this.prevBtn.classList.toggle('opacity-50', this.currentIndex === 0);
      this.prevBtn.classList.toggle('cursor-not-allowed', this.currentIndex === 0);
    }
    
    const maxIndex = Math.max(0, this.items.length - this.itemsPerView);
    if (this.nextBtn) {
      this.nextBtn.disabled = this.currentIndex >= maxIndex;
      this.nextBtn.classList.toggle('opacity-50', this.currentIndex >= maxIndex);
      this.nextBtn.classList.toggle('cursor-not-allowed', this.currentIndex >= maxIndex);
    }
  }
}

// Initialize carousels when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  const carousels = document.querySelectorAll('[data-carousel]');
  carousels.forEach(carousel => {
    new Carousel(carousel.id);
  });
});
