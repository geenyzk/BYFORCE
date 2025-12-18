# BYFORCE Tailwind Redesign

A complete redesign of the BYFORCE e-commerce site using **TailwindCSS** instead of Bootstrap. Maintains the 8-bit retro gaming aesthetic with a modern, responsive, and mobile-first approach.

## Project Structure

```
byforce-tailwind/
├── index.html                 # Homepage
├── pages/
│   ├── shop.html             # Product listing page
│   ├── cart.html             # Shopping cart
│   ├── about.html            # About us
│   └── games.html            # Games (coming soon)
├── assets/
│   ├── css/
│   │   └── style.css         # Custom CSS complementary to Tailwind
│   └── js/
│       ├── menu.js           # Mobile menu toggle
│       ├── carousel.js       # Product carousel functionality
│       └── cart.js           # Shopping cart management
├── tailwind.config.js        # Tailwind configuration
└── README.md                 # This file
```

## Setup Instructions

### Option 1: Quick Start with CDN (Demo/Development)

All HTML files use the Tailwind CSS CDN, so they work immediately:

1. Open any `.html` file in your browser
2. The site will work without any build process
3. Perfect for quick demos or development

```bash
# Simply open in browser
start index.html  # Windows
open index.html   # macOS
```

### Option 2: Build with Tailwind CLI (Production)

For production builds and optimized output:

1. **Install dependencies:**
```bash
npm install -D tailwindcss
```

2. **Build CSS:**
```bash
npx tailwindcss -i ./assets/css/input.css -o ./assets/css/output.css --watch
```

3. **Update HTML** to use the built CSS instead of CDN:
```html
<link rel="stylesheet" href="assets/css/output.css">
```

### Option 3: Deploy with Tailwind CLI Output

1. Build production CSS
2. Upload all files to hosting
3. Update `<script src="https://cdn.tailwindcss.com"></script>` to local CSS file

## Design System

### Color Palette

```css
--byforce-teal: #5DCCCD          /* Primary brand color */
--byforce-teal-dark: #2D8A8B     /* Headings, dark accents */
--byforce-teal-light: #A8E6E6    /* Light backgrounds */
--byforce-cream: #F5F5DC         /* Off-white, cards */
--byforce-dark: #1A2D2D          /* Deep background, text */
--byforce-slate: #3D4E50         /* Hover states */
--byforce-orange: #FF9D5C        /* Accent, CTAs */
--byforce-pink: #E89FBD          /* Secondary accent */
```

### Typography

- **Retro Headers:** `Press Start 2P` (Google Font - pixel art style)
- **Body Text:** `Arial, sans-serif`
- **Font Weights:** 400 (regular), 600 (semibold), 700 (bold), 900 (black)

### Spacing Scale

Follows standard Tailwind spacing (4px base unit):
- `gap-2`: 0.5rem
- `gap-4`: 1rem
- `gap-6`: 1.5rem
- `p-8`: 2rem padding

### Border Radius

- `.rounded-retro`: 1.5rem (primary rounded corners)
- `.rounded-lg`: 1rem (secondary)
- `.rounded-md`: 0.75rem (smaller elements)

### Shadows

- Standard Tailwind shadows + custom `.shadow-retro`: 8px offset shadow for depth

## Component Library

### Buttons

**Primary CTA Button:**
```html
<button class="px-8 py-3 bg-byforce-dark text-white font-bold rounded-retro hover:bg-byforce-slate transition-all shadow-retro">
  ACTION TEXT
</button>
```

**Secondary Button:**
```html
<button class="px-8 py-3 bg-byforce-teal-light text-byforce-dark font-bold rounded-retro hover:bg-byforce-teal transition-colors">
  ACTION TEXT
</button>
```

### Product Cards

```html
<div class="product-card bg-white rounded-retro overflow-hidden shadow-lg border-2 border-byforce-cream">
  <div class="bg-byforce-cream p-8 h-56 flex items-center justify-center">
    <!-- Image or illustration -->
  </div>
  <div class="p-6">
    <h3 class="text-byforce-teal-dark font-bold text-lg mb-2">Product Name</h3>
    <p class="text-byforce-dark text-sm mb-4">Description</p>
    <p class="text-byforce-orange font-bold text-lg mb-4">£XX.XX</p>
    <button class="w-full px-4 py-3 bg-byforce-dark text-white font-bold rounded-retro">
      ADD TO CART
    </button>
  </div>
</div>
```

### Hero Section

```html
<section class="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
  <div class="bg-white rounded-retro p-8 sm:p-12 shadow-lg border-4 border-byforce-teal-light">
    <!-- Content -->
  </div>
</section>
```

## Responsive Breakpoints

Mobile-first approach:

- **Mobile (default):** 320px+
- **Tablet (sm:):** 640px+
- **Desktop (md:):** 768px+
- **Large (lg:):** 1024px+
- **XL (xl:):** 1280px+

### Responsive Example

```html
<!-- Single column mobile, 2 columns tablet, 3 columns desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Cards -->
</div>

<!-- Text sizing -->
<h1 class="text-2xl sm:text-3xl md:text-4xl">Heading</h1>

<!-- Padding -->
<div class="p-4 sm:p-6 lg:p-8">Content</div>
```

## JavaScript Features

### Mobile Menu Toggle (`assets/js/menu.js`)
- Opens/closes navigation on mobile
- Closes when link is clicked
- Closes when clicking outside menu

**Usage:**
```html
<button id="menu-toggle">Toggle</button>
<div id="mobile-menu">Menu items</div>
```

### Product Carousel (`assets/js/carousel.js`)
- Responsive items per view (1 mobile, 2 tablet, 3 desktop)
- Prev/next navigation
- Auto-disables buttons at carousel bounds

**Usage:**
```html
<div id="carousel" data-carousel class="carousel-container">
  <button data-carousel-prev>Prev</button>
  <div class="carousel-inner">
    <div class="carousel-item">Item</div>
  </div>
  <button data-carousel-next>Next</button>
</div>
```

### Shopping Cart (`assets/js/cart.js`)
- LocalStorage persistence
- Add/remove/update quantities
- Cart badge updates
- Toast notifications

**Usage:**
```html
<button data-add-to-cart data-product-id="id" data-product-name="Name" data-product-price="9.99">
  Add to Cart
</button>

<span id="cart-badge">0</span>
<span id="cart-total">£0.00</span>
```

## Pages Overview

### Homepage (`index.html`)
- Hero section with featured deals
- Carousel of featured collections
- Info section (trust badges)
- Rewards signup section
- Responsive header & footer

### Shop (`pages/shop.html`)
- Product grid with All-Whites and All-Blacks collections
- Individual product cards
- Add to cart functionality
- Limited stock banner
- Filter-ready structure

### Cart (`pages/cart.html`)
- Dynamic cart display (empty state handled)
- Quantity adjustment (+/- buttons)
- Item removal
- Order summary (subtotal, tax, total)
- Trust badges in sidebar

### About (`pages/about.html`)
- Mission statement
- Core values (3 cards)
- Stats section
- Contact information
- Working hours

### Games (`pages/games.html`)
- Coming soon page
- Game previews
- Email signup
- Link back to shop

## Customization Guide

### Change Brand Colors

Edit `tailwind.config.js`:

```js
colors: {
  byforce: {
    'teal': '#YOUR-COLOR',
    // ... other colors
  }
}
```

### Add New Pages

1. Copy template from existing page
2. Update page title and content
3. Keep header/footer markup consistent
4. Include all JS files

### Modify Spacing

Edit HTML class names or global config in `tailwind.config.js`

### Add New Components

Add to `assets/css/style.css` for custom CSS beyond Tailwind:

```css
.my-custom-component {
  /* styles */
}
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## Performance Optimization

### For Production:
1. Use Tailwind CLI to purge unused styles
2. Minify HTML/CSS/JS
3. Optimize images
4. Enable gzip compression
5. Cache assets for 30 days+

### Generated CSS Size:
- **With CDN:** ~60KB (not optimized)
- **With Tailwind CLI:** ~15KB (production build)

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Focus states on all buttons/links
- Color contrast meets WCAG AA
- Keyboard navigation support
- Mobile menu accessibility

## Testing Checklist

- [ ] Mobile responsiveness (320px, 768px, 1024px)
- [ ] Touch interactions (buttons, inputs)
- [ ] Keyboard navigation (Tab, Enter)
- [ ] Cart persistence (add item, refresh page)
- [ ] Menu toggle on mobile
- [ ] Carousel navigation
- [ ] Cross-browser compatibility
- [ ] Image loading
- [ ] Link functionality

## File Sizes

```
index.html           ~25 KB
pages/shop.html      ~20 KB
pages/cart.html      ~18 KB
pages/about.html     ~15 KB
pages/games.html     ~14 KB
assets/css/style.css ~8 KB
assets/js/*.js       ~12 KB total
```

## Future Enhancements

- [ ] Add product filters (color, size, price)
- [ ] Implement checkout flow
- [ ] Add product search
- [ ] Dark mode toggle
- [ ] Wishlist functionality
- [ ] Customer reviews
- [ ] Live inventory system
- [ ] Stripe/PayPal integration

## Support

For questions or issues:
- Email: info@byforce.uk
- Phone: +44 7500 324 868

---

**Built with:** HTML5 | TailwindCSS | Vanilla JavaScript
**Last Updated:** December 2025
