# 🛒 ShopZone eCommerce Project — Intern Guide

## Project Structure
```
ecommerce/
├── index.html          ← Main homepage (all sections)
├── css/
│   └── style.css       ← All styles (variables, layout, components)
├── js/
│   └── main.js         ← Interactivity (cart, wishlist, tabs, etc.)
└── assets/
    └── images/         ← Put your product images here
```

---

## What's Built (Week 1 Deliverables ✅)

### ✅ Header
- Top bar with phone/email + language/currency selectors
- Logo, search bar with category dropdown, cart/wishlist/account icons
- Sticky header (stays at top on scroll)

### ✅ Navbar
- "All Categories" mega dropdown
- Navigation links (Home, Products, Deals HOT, New Arrivals, Brands, Contact)
- Free shipping reminder strip

### ✅ Footer
- Brand column with social links + app store buttons
- Quick Links, Customer Service, Top Categories columns
- Contact info + payment icons
- Copyright bar with policy links

---

## How to Run the Project

1. Open the `ecommerce/` folder
2. Double-click `index.html` — it opens in your browser
3. No server needed! It's pure HTML/CSS/JS

---

## How to Push to GitHub

```bash
# Step 1: Initialize git in the project folder
cd ecommerce
git init

# Step 2: Add all files
git add .

# Step 3: First commit
git commit -m "Week 1: Add header, navbar, footer and homepage layout"

# Step 4: Create a repo on github.com, then connect it
git remote add origin https://github.com/YOUR_USERNAME/shopzone.git

# Step 5: Push
git branch -M main
git push -u origin main
```

---

## Week 2 Tips (Coming Next)
- Add individual product pages
- Build the product detail page (images, description, reviews)
- Add to cart sidebar/modal
- Connect categories to filtered product pages

---

## Key CSS Concepts Used
| Concept | Where Used |
|---|---|
| CSS Variables (`:root`) | Colors, shadows, spacing |
| CSS Grid | Product grid, footer, hero |
| Flexbox | Header, navbar, feature bar |
| CSS Transitions | Hover effects, animations |
| Position sticky | Header stays on scroll |
| `@keyframes` | Card fade-in animations |

---

## Color Palette
| Name | Value | Usage |
|---|---|---|
| Primary Blue | `#1a73e8` | Buttons, links, accents |
| Dark Navy | `#1c1c2e` | Dark backgrounds |
| Orange Accent | `#ff6f00` | Side banners |
| Teal | `#00897b` | Secondary banners |
| Light Gray | `#f4f6f9` | Page background |

Good luck! 🚀
