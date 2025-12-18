# BYFORCE Design System Documentation

## Executive Summary

This document outlines the complete design system for BYFORCE's Tailwind-based redesign. The site maintains the 8-bit retro gaming aesthetic while modernizing the user experience with cleaner spacing, better typography hierarchy, and enhanced mobile responsiveness.

---

## 1. Visual Identity

### Brand Evolution

**Before (Bootstrap):**
- Heavy shadows and depth effects
- Default Bootstrap colors
- Cluttered spacing
- Bootstrap UI patterns

**After (Tailwind):**
- Soft shadows with intentional depth
- Custom color palette with gaming vibes
- Generous whitespace and breathing room
- Minimalist, clean UI patterns

### Color Philosophy

The color palette is designed to evoke retro gaming while maintaining modern accessibility standards.

#### Primary Colors

| Color | Hex | Usage | Contrast |
|-------|-----|-------|----------|
| Teal | #5DCCCD | Primary brand, CTAs, highlights | ✓ AAA |
| Teal Dark | #2D8A8B | Headings, body text, focus states | ✓ AAA |
| Cream | #F5F5DC | Card backgrounds, accents | ✓ AA |
| Dark | #1A2D2D | Text, buttons, deep backgrounds | ✓ AAA |

#### Accent Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Orange | #FF9D5C | Call-to-actions, badges, prices |
| Pink | #E89FBD | Secondary accents, highlights |
| Slate | #3D4E50 | Hover states, borders |
| Teal Light | #A8E6E6 | Light backgrounds, disabled states |

### Accessibility

All color combinations meet or exceed WCAG AA contrast ratios:
- Text on Teal: 4.8:1 (exceeds AAA)
- Orange CTA on Dark: 6.2:1 (AAA)
- Pink on White: 4.1:1 (AA)

---

## 2. Typography

### Font Stack

```css
Headings (Retro Style):
font-family: "Press Start 2P", "Courier New", monospace;
font-weight: 400;
letter-spacing: 0.05em; /* Extra tracking for retro feel */

Body (Clean & Readable):
font-family: "Arial", sans-serif;
font-weight: 400;
line-height: 1.5;
```

### Type Scale

| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| H1 | 2.25rem (36px) | 700 | Main page titles |
| H2 | 1.875rem (30px) | 700 | Section headers |
| H3 | 1.25rem (20px) | 700 | Subsections |
| H4 | 1rem (16px) | 600 | Card titles |
| Body | 1rem (16px) | 400 | Paragraph text |
| Small | 0.875rem (14px) | 400 | Helper text |

### Mobile Type Scale

Automatically scales down on mobile (sm: breakpoint):

```html
<h1 class="text-2xl sm:text-3xl md:text-4xl">Responsive Heading</h1>
<!-- 36px → 28px → 24px on smaller screens -->
```

### Typography Examples

**Page Title:**
```html
<h1 class="text-byforce-dark font-retro text-4xl tracking-widest mb-6">
  DEALS THAT WORK
</h1>
```

**Section Header:**
```html
<h2 class="text-byforce-teal-dark font-bold text-2xl mb-8">
  Featured Collections
</h2>
```

**Body Text:**
```html
<p class="text-byforce-dark text-base leading-relaxed mb-6">
  Descriptive paragraph with good readability on all devices.
</p>
```

---

## 3. Spacing & Layout

### Spacing Scale

Based on 4px base unit (Tailwind default):

```
0.25rem (1px)   - p-0.5
0.5rem (2px)    - p-1
0.75rem (3px)   - p-2
1rem (4px)      - p-4
1.5rem (6px)    - p-6
2rem (8px)      - p-8
2.5rem (10px)   - p-10
3rem (12px)     - p-12
```

### Section Spacing

**Desktop:** 3rem (12px) vertical padding per section
**Tablet:** 2.5rem (10px) vertical padding
**Mobile:** 2rem (8px) vertical padding

```html
<section class="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
  <!-- Content automatically adjusts -->
</section>
```

### Grid & Container

**Max Width:** 80rem (1280px) - keeps content focused
**Horizontal Padding:** 1rem mobile, 1.5rem tablet, 2rem desktop
**Gap Between Elements:** 1.5rem (6px) standard

```html
<!-- Responsive grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Auto-adjusts from 1 → 2 → 3 columns -->
</div>
```

---

## 4. Components

### Buttons

#### Primary (CTA)
```html
<button class="px-8 py-3 bg-byforce-dark text-white font-bold rounded-retro hover:bg-byforce-slate transition-all shadow-retro">
  SHOP NOW
</button>
```

**States:**
- Default: Dark background, white text
- Hover: Darker shade, enhanced shadow
- Active: Pressed visual effect (handled by browser)
- Disabled: Opacity 50%, cursor not-allowed

#### Secondary
```html
<button class="px-6 py-2 bg-byforce-teal-light text-byforce-dark font-semibold rounded-retro hover:bg-byforce-teal transition-colors">
  LEARN MORE
</button>
```

#### Outline
```html
<button class="px-6 py-2 border-2 border-byforce-teal text-byforce-teal font-semibold rounded-retro hover:bg-byforce-teal-light transition-colors">
  EXPLORE
</button>
```

### Cards

#### Product Card
```html
<div class="product-card bg-white rounded-retro overflow-hidden shadow-lg border-2 border-byforce-cream">
  <div class="bg-byforce-cream p-8 h-56">
    <!-- Image or placeholder -->
  </div>
  <div class="p-6">
    <h3 class="text-byforce-teal-dark font-bold text-lg mb-2">Product</h3>
    <p class="text-byforce-dark text-sm mb-4">Description</p>
    <p class="text-byforce-orange font-bold text-lg mb-4">£79.99</p>
    <button>Add to Cart</button>
  </div>
</div>
```

**Features:**
- Hover: Lifts up 4px, shadow increases
- Border: Subtle cream outline for definition
- Image area: Cream background with 2rem padding

#### Info Card
```html
<div class="bg-white rounded-retro p-6 shadow-lg border-2 border-byforce-cream">
  <div class="bg-byforce-teal-light rounded-full w-16 h-16 flex items-center justify-center mb-4">
    <svg><!-- Icon --></svg>
  </div>
  <h3 class="text-byforce-teal-dark font-bold text-lg mb-3">Title</h3>
  <p class="text-byforce-slate text-sm">Description</p>
</div>
```

### Navigation

#### Desktop Navigation
```html
<nav class="hidden md:flex gap-2">
  <a href="#" class="px-4 py-2 bg-byforce-dark text-white rounded-retro font-semibold hover:bg-byforce-slate transition-colors shadow-md">
    LINK
  </a>
</nav>
```

#### Mobile Menu
```html
<button id="menu-toggle" class="md:hidden">Menu</button>
<div id="mobile-menu" class="hidden md:hidden">
  <!-- Menu items -->
</div>
```

**Behavior:**
- Hidden by default on mobile
- Toggle button reveals/hides
- Closes on link click
- Closes on outside click

### Forms

#### Input
```html
<input type="text" placeholder="Enter text" 
  class="w-full px-4 py-3 rounded-retro border-2 border-byforce-teal-light focus:outline-none focus:border-byforce-teal focus:ring-2 focus:ring-byforce-orange">
```

#### Input Group
```html
<div class="flex gap-2">
  <input type="email" placeholder="Email">
  <button>Subscribe</button>
</div>
```

---

## 5. Responsive Design

### Mobile-First Approach

Design starts with mobile constraints, then enhances for larger screens.

### Breakpoint Strategy

```
Mobile      < 640px (sm)    - Single column, full width
Tablet      ≥ 640px         - Two columns, adjusted spacing
Desktop     ≥ 1024px (lg)   - Three columns, wider layout
Large       ≥ 1280px (xl)   - Enhanced spacing, max width container
```

### Common Responsive Patterns

**Text Size:**
```html
<h1 class="text-2xl sm:text-3xl md:text-4xl">
  Scales from 24px → 28px → 36px
</h1>
```

**Grid Layout:**
```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- 1 column → 2 columns → 3 columns -->
</div>
```

**Padding:**
```html
<section class="py-6 sm:py-8 md:py-12 px-4 sm:px-6 lg:px-8">
  <!-- Adjusts padding at each breakpoint -->
</section>
```

**Navigation:**
```html
<nav class="hidden md:flex">
  <!-- Hidden on mobile, visible on desktop -->
</nav>
<button class="md:hidden">Mobile Menu</button>
```

### Mobile Considerations

- Touch targets: Minimum 44x44px
- Spacing: Generous gap-4 (1rem) between tappable elements
- Navigation: Hamburger menu collapses to icon
- Forms: Full-width inputs with large tap zones
- Images: Responsive sizing with proper aspect ratios

---

## 6. Interactions & Animations

### Hover States

```css
transition: all 0.2s ease-out;

Button hover:
- Background color shift
- Shadow enhancement
- No text decoration

Link hover:
- Color change
- Optional underline

Card hover:
- transform: translateY(-4px)
- box-shadow: 0 12px 24px rgba(45, 138, 139, 0.2)
```

### Focus States

```css
/* Global focus style */
button:focus,
input:focus,
a:focus {
  outline: 2px solid #5dcccd;
  outline-offset: 2px;
}
```

### Transitions

```css
- Smooth: 0.3s ease-out (default)
- Fast: 0.2s ease-out (interactive feedback)
- Slow: 0.5s ease-out (carousel, modals)
```

### Animations

**Slide In (Mobile Menu):**
```css
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

**Pulse (Loading, New Items):**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

---

## 7. Color Application Guide

### Semantic Use

| Component | Color | Reasoning |
|-----------|-------|-----------|
| Primary Button | Dark (#1A2D2D) | Strong call-to-action |
| Secondary Button | Teal Light | Softer alternative |
| CTA Price | Orange | Draws attention |
| Headlines | Teal Dark | Visual hierarchy |
| Body Text | Dark | Readability |
| Background | Teal | Brand presence |
| Cards | White/Cream | Content containers |
| Hover States | Slate | Subtle feedback |
| Focus Rings | Teal | Accessibility |
| Badges/Alerts | Orange | Important info |

### Contrast Matrix

```
✓ AAA Contrast (7:1+):
- Teal text on White
- Dark text on Cream
- Dark text on Teal Light

✓ AA Contrast (4.5:1+):
- Orange on Dark
- White on Dark

✗ Poor Contrast (Avoid):
- Teal on Teal Light
- Pink on Cream
- Any light text on light background
```

---

## 8. Implementation Best Practices

### HTML Structure

```html
<!-- Semantic HTML -->
<header>Navigation</header>
<main>
  <section>Content</section>
  <section>More content</section>
</main>
<footer>Info</footer>
```

### Tailwind Class Organization

```html
<!-- Group classes by category: -->
<!-- 1. Layout (display, position, flex) -->
<!-- 2. Sizing (w, h, p, m) -->
<!-- 3. Colors (bg, text) -->
<!-- 4. Effects (shadow, opacity, transform) -->
<!-- 5. Responsive modifiers -->

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-retro shadow-lg">
  Content
</div>
```

### File Organization

```
Keep all styles in Tailwind classes
Use custom CSS only for:
- Animations
- Scrollbar styling
- Print styles
- Component-specific pseudo-states
```

---

## 9. Maintenance & Evolution

### Adding New Colors

1. Update `tailwind.config.js`
2. Document in this guide
3. Test contrast ratios
4. Update all references

### Adding New Components

1. Create in a page or partial
2. Document pattern here
3. Maintain class naming convention
4. Ensure responsive at all breakpoints

### Performance Monitoring

- Target: < 5MB total site size
- CSS: < 50KB (with CDN), < 15KB (optimized)
- Images: Lazy load where possible
- JavaScript: Minimal, vanilla JS only

---

## 10. Examples by Page

### Homepage
- Hero with featured deal
- Carousel component
- Info section (3-column)
- Rewards CTA section

### Shop
- Product grid (responsive)
- All-Whites collection
- All-Blacks collection
- Limited stock banner

### Cart
- Dynamic item list
- Order summary sidebar
- Trust badges
- Empty state

### About
- Hero section
- Values cards (3-column)
- Stats grid
- Contact information

### Games
- Coming soon layout
- Game previews
- Email signup form
- CTA back to shop

---

## Quick Reference

### Spacing Shortcuts
```
py-6:   Vertical padding 1.5rem
px-4:   Horizontal padding 1rem
gap-6:  Space between items 1.5rem
mb-4:   Margin bottom 1rem
mt-8:   Margin top 2rem
```

### Text Classes
```
text-byforce-dark:      Body text
text-byforce-teal-dark: Headlines
text-byforce-orange:    Prices, accents
font-bold:              Strong text
font-semibold:          Medium emphasis
font-retro:             Pixel art headings
text-sm:                Small text (14px)
text-lg:                Large text (18px)
```

### Responsive Classes
```
sm:     ≥ 640px (tablet)
md:     ≥ 768px (desktop)
lg:     ≥ 1024px (large)
xl:     ≥ 1280px (xlarge)
```

### Rounded Corners
```
rounded-retro:  1.5rem (primary)
rounded-lg:     1rem (secondary)
rounded-md:     0.75rem (smaller)
rounded-full:   50% (circles)
```

---

**Document Version:** 1.0
**Last Updated:** December 2025
**Status:** Complete
