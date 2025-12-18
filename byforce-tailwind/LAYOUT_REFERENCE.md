# BYFORCE Tailwind - Layout & Component Reference Guide

## Page Structure Template

Every page follows this structure:

```
┌─────────────────────────────────────────┐
│           HEADER & NAVIGATION           │
│  Logo  [HOME] [SHOP] [GAMES] [ABOUT]  🛒│
└─────────────────────────────────────────┘
        ↓ (Mobile: Hamburger ☰)

┌─────────────────────────────────────────┐
│              MAIN CONTENT               │
│  (Different for each page)              │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│              FOOTER                     │
│  BYFORCE  |  Links  |  Contact Info    │
└─────────────────────────────────────────┘
```

---

## Homepage Layout

```
┌─────────────────────────────────────────┐
│         HERO SECTION (White Box)        │
│  Headline + Features + CTA Button       │
│  [Responsive: Full width on mobile]     │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│    PRODUCT CAROUSEL SECTION             │
│  ← [PRODUCT 1] [PRODUCT 2] [PRODUCT 3] →│
│  [Responsive: 1→2→3 items]              │
└─────────────────────────────────────────┘
                    ↓
┌──────────┬──────────┬──────────┐
│  INFO 1  │  INFO 2  │  INFO 3  │
│ (3 Cards │ Grid on  │ desktop) │
└──────────┴──────────┴──────────┘
                    ↓
┌─────────────────────────────────────────┐
│    REWARDS SECTION (Colored Gradient)   │
│    Headline + Features + CTA Button     │
└─────────────────────────────────────────┘
```

---

## Shop Page Layout

```
┌─────────────────────────────────────────┐
│  PAGE HEADER: "DEALS THAT WORK"         │
│  Description text                       │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  ALL-WHITES SECTION                     │
│  ┌──────────┬──────────┬──────────┐    │
│  │ 12 PAIRS │ 7 PAIRS  │ 1 PAIR   │    │
│  │ $79.99   │ $49.99   │ $14.99   │    │
│  │ [ADD]    │ [ADD]    │ [ADD]    │    │
│  └──────────┴──────────┴──────────┘    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  ALL-BLACKS SECTION                     │
│  ┌──────────┬──────────┬──────────┐    │
│  │ 3 PAIRS  │ 1 PAIR   │ KIDS ED. │    │
│  │ $39.99   │ $13.99   │ $24.99   │    │
│  │ [ADD]    │ [ADD]    │ [ADD]    │    │
│  └──────────┴──────────┴──────────┘    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  LIMITED STOCK BANNER (Orange)          │
│  "Don't miss out!" + [VIEW CART]        │
└─────────────────────────────────────────┘
```

---

## Cart Page Layout (Desktop)

```
┌──────────────────────────────────────────────────┐
│                  SHOPPING CART                    │
└──────────────────────────────────────────────────┘

┌────────────────────────────┬──────────────────────┐
│                            │                      │
│      CART ITEMS            │   ORDER SUMMARY      │
│                            │  ┌────────────────┐  │
│ [PRODUCT 1]  Qty: 1 [$]   │  │ Subtotal: [$]  │  │
│ [−] 1 [+]  [REMOVE]        │  │ Shipping: FREE │  │
│                            │  │ Tax: [$]       │  │
│ [PRODUCT 2]  Qty: 2 [$]   │  ├────────────────┤  │
│ [−] 2 [+]  [REMOVE]        │  │ Total: [$$]    │  │
│                            │  ├────────────────┤  │
│ [PRODUCT 3]  Qty: 1 [$]   │  │ [CHECKOUT]     │  │
│ [−] 1 [+]  [REMOVE]        │  │ [CONTINUE]     │  │
│                            │  │                │  │
│                            │  │ ✓ Authentic    │  │
│ (Or empty state)           │  │ ✓ Free Delivery│  │
│ "Cart is empty"            │  │ ✓ Secure       │  │
│ [CONTINUE SHOPPING]        │  └────────────────┘  │
│                            │                      │
└────────────────────────────┴──────────────────────┘

Mobile: Single column (items, then summary)
```

---

## About Page Layout

```
┌─────────────────────────────────────────┐
│      HERO SECTION (About BYFORCE)       │
│  Company mission + values statement     │
└─────────────────────────────────────────┘
                    ↓
┌──────────┬──────────┬──────────┐
│ VALUE 1  │ VALUE 2  │ VALUE 3  │
│ 🏆       │ 💖       │ ⭐       │
│ Title    │ Title    │ Title    │
│ Description       │ Description │
└──────────┴──────────┴──────────┘
                    ↓
┌─────────────────────────────────────────┐
│      STATS SECTION (Colored Box)        │
│ 200+      1000+     50%      3-5        │
│Customers  Sold     Savings   Days       │
└─────────────────────────────────────────┘
                    ↓
┌──────────────────────┬──────────────────┐
│   CONTACT INFO       │   WORKING HOURS  │
│ 📧 Email             │ Mon-Fri: 9-6PM  │
│ 📞 Phone             │ Sat: 10-4PM     │
│ Hours               │ Sun: Closed      │
└──────────────────────┴──────────────────┘
```

---

## Component Layouts

### Product Card

```
┌──────────────────┐
│  (Cream BG Area) │
│   [Image Spot]   │
│                  │
└──────────────────┘
┌──────────────────┐
│ PRODUCT NAME     │
│ Description      │
│ $99.99 (Orange)  │
│ [ADD TO CART BTN]│
└──────────────────┘

On Hover:
- Lifts up 4px
- Shadow increases
```

### Navigation Structure

**Desktop:**
```
BYFORCE [HOME] [SHOP] [GAMES] [ABOUT]   🛒  ?
```

**Mobile:**
```
BYFORCE                                  🛒  ☰
        ↓ (Click ☰)
        
BYFORCE
[HOME]
[SHOP]
[GAMES]
[ABOUT]
```

### Carousel Structure

```
← [PRODUCT 1] [PRODUCT 2] [PRODUCT 3] →

Mobile (1 item):
← [PRODUCT 1] →

Tablet (2 items):
← [PROD 1] [PROD 2] →

Desktop (3 items):
← [PROD 1] [PROD 2] [PROD 3] →
```

---

## Responsive Grid Examples

### Product Grid
```
Mobile:   1 column
┌──────────┐
│Product 1 │
└──────────┘
┌──────────┐
│Product 2 │
└──────────┘
┌──────────┐
│Product 3 │
└──────────┘

Tablet:   2 columns
┌──────────┬──────────┐
│Product 1 │Product 2 │
└──────────┴──────────┘
┌──────────┐
│Product 3 │
└──────────┘

Desktop:  3 columns
┌──────────┬──────────┬──────────┐
│Product 1 │Product 2 │Product 3 │
└──────────┴──────────┴──────────┘
```

### Info Section
```
Mobile:   Stacked
┌────────────┐
│  INFO 1    │
└────────────┘
┌────────────┐
│  INFO 2    │
└────────────┘
┌────────────┐
│  INFO 3    │
└────────────┘

Desktop:  3 columns
┌────────────┬────────────┬────────────┐
│  INFO 1    │  INFO 2    │  INFO 3    │
└────────────┴────────────┴────────────┘
```

---

## Spacing Reference

### Section Spacing
```
Desktop:  py-12 (3rem / 48px)
Tablet:   py-12 (3rem)
Mobile:   py-8  (2rem / 32px)

Horizontal: px-4 (1rem) mobile
            px-6 (1.5rem) tablet
            px-8 (2rem) desktop
```

### Card Spacing
```
Padding:     p-6 mobile, p-8 desktop
Gap between: gap-6 (1.5rem)
Border:      border-2 (2px)
```

### Text Spacing
```
Line height: 1.5 (relaxed reading)
Letter spacing: 0.05em (on retro font)
Margins:     mb-4, mb-6, mb-8
```

---

## Color Application by Component

### Button
```
Default:   bg-byforce-dark text-white
Hover:     bg-byforce-slate (darker)
Focus:     outline-2 outline-byforce-teal
Disabled:  opacity-50 cursor-not-allowed
```

### Card
```
Background: bg-white
Border:     border-2 border-byforce-cream
Title:      text-byforce-teal-dark
Text:       text-byforce-dark
Price:      text-byforce-orange font-bold
```

### Navigation
```
Link:       bg-byforce-dark text-white
Hover:      bg-byforce-slate
Active:     Enhanced shadow
```

### Alert/Banner
```
Background: bg-byforce-orange or bg-byforce-teal
Text:       text-white or text-byforce-dark
```

---

## Typography Hierarchy

```
H1: 36px (2.25rem)  → Page titles
    ↓ (smaller on mobile)
    
H2: 30px (1.875rem) → Section headers
    ↓
    
H3: 20px (1.25rem)  → Card titles
    ↓
    
H4: 16px (1rem)     → Subsections
    ↓
    
Body: 16px (1rem)   → Regular text
    ↓
    
Small: 14px (0.875rem) → Helper text

Font: Press Start 2P (headers)
      Arial (body)
```

---

## Focus & Accessibility Flow

### Keyboard Navigation Order
```
1. Skip to main content (optional)
2. Navigation links
3. Search (if present)
4. Page content (top to bottom)
5. Buttons and links
6. Forms
7. Footer links
```

### Focus Indicators
```
All interactive elements show:
- 2px solid outline-byforce-teal
- 2px offset from element
- Visible at all times
```

---

## Mobile Menu Animation

```
Closed:  menu hidden (display: hidden)
Click:   .hidden removed (display: visible)
         Slide in from top (0.3s ease-out)
Exit:    Button disabled, menu hidden
         
Triggers:
- Click hamburger button
- Click any menu link
- Click outside menu area
```

---

## Carousel Animation

```
At Edge 1:  [←DISABLED] [Item 1] [Item 2] [Item 3] [→]
Click →:    [← FADE IN] [Item 2] [Item 3] [Item 4] [→]
At Edge:    [←] [Item N-2] [Item N-1] [Item N] [→DISABLED]

Transition: 0.5s ease-out smooth slide
```

---

## Button Variations

### Primary Button
```
Display:   bg-byforce-dark text-white
Padding:   px-8 py-3
Radius:    rounded-retro
Shadow:    shadow-retro
Hover:     bg-byforce-slate shadow-lg
Transition: 0.2s ease-out
```

### Secondary Button
```
Display:   bg-byforce-teal-light text-byforce-dark
Padding:   px-6 py-2
Radius:    rounded-retro
Hover:     bg-byforce-teal
```

### Small Button
```
Display:   bg-byforce-dark text-white
Padding:   px-4 py-2
Radius:    rounded-lg
Text:      text-sm
```

---

## Form Styling

### Input Field
```
Width:        w-full (mobile)
Height:       py-3 (larger touch target)
Padding:      px-4
Border:       border-2 border-byforce-teal-light
Radius:       rounded-retro
Focus:        border-byforce-teal ring-2 ring-byforce-orange
Font:         text-base (prevents zoom on iOS)
```

### Input Group (Email + Button)
```
Layout:  flex gap-2
Mobile:  Stacked (flex-col)
Desktop: Horizontal (flex-row)
```

---

## Page Width & Centering

```
Container Max-Width: 1280px (80rem)

Centering:
max-w-7xl mx-auto
= max 1280px, centered with equal margins

Horizontal Padding:
px-4 sm:px-6 lg:px-8
= 1rem mobile, 1.5rem tablet, 2rem desktop

Result:
- Optimal content width
- Proper side margins
- Responsive gutters
```

---

## Animation & Transition Guide

### Hover States
```
Duration:    0.2s
Easing:      ease-out
Properties:  color, background, shadow, transform
Example:     transition-all hover:bg-darker
```

### Carousel
```
Duration:    0.5s
Easing:      ease-out
Property:    transform (translateX)
Effect:      Smooth slide
```

### Mobile Menu
```
Duration:    0.3s
Easing:      ease-out
Properties:  opacity, transform
Effect:      Slide in from left
```

### Focus Ring
```
Duration:    Immediate (no transition)
Outline:     2px solid byforce-teal
Offset:      2px from element
```

---

## Testing Viewport Sizes

### Mobile Devices
- iPhone SE: 375px wide
- iPhone 12: 390px wide
- Galaxy S10: 360px wide

### Tablets
- iPad: 768px wide
- iPad Pro: 1024px wide

### Desktops
- Small desktop: 1024px wide
- Standard desktop: 1280px wide
- Large desktop: 1440px+ wide

### Test at Each Breakpoint
```
< 640px     → mobile styles
640-1023px  → tablet styles
≥ 1024px    → desktop styles
```

---

## Print Styles

```css
@media print {
  .no-print { display: none; }
  /* Navigation hidden */
  /* Buttons optimized */
  /* Colors simplified */
}
```

---

## Accessibility Checklist per Component

### Button
- [ ] Has visible text
- [ ] ≥44px touch target
- [ ] Clear focus indicator
- [ ] Color not only cue
- [ ] Works with keyboard (Enter/Space)

### Link
- [ ] Clear link text
- [ ] Underline or color change on hover
- [ ] Focus indicator visible
- [ ] No link in disabled state

### Form
- [ ] Label associated with input
- [ ] Error messages clear
- [ ] Success feedback given
- [ ] Required fields marked
- [ ] Instructions clear

### Image/Icon
- [ ] Alt text descriptive
- [ ] Decorative: alt=""
- [ ] SVG: aria-label if needed

### Navigation
- [ ] Logical tab order
- [ ] Clear current page indicator
- [ ] Keyboard accessible
- [ ] Mobile: touch-friendly

---

This visual guide makes it easy to understand the layout at a glance. Keep this alongside your code for reference!
