# 👑 Web App Architecture & Replication Blueprint
> **Project:** Chef Royale Caterers — Mobile-First Luxury Catering & Hospitality Web App  
> **Author:** Antigravity AI  
> **Status:** Complete & Production-Ready  

---

## 📖 Executive Summary

This project is a high-conversion, mobile-first, single-page marketing and order management web application. It elegantly bridges two distinct business verticals:
1. **Upscale Event & Catering Clients** (Weddings, corporate functions, private showers).
2. **Daily Restaurant Diners & Takeaway Customers** (Dine-in, pickup, and WhatsApp delivery).

Built with **pure HTML5, Vanilla CSS3, and Vanilla JavaScript (ES6+)**, the application requires **zero frameworks, zero build tools, and zero node dependencies** to run, making it blazingly fast, SEO-optimized, and easy to deploy on any static host (Vercel, GitHub Pages, Netlify).

---

## 🌟 Key Features & Architectural Highlights

### 1. 🍔 18-Category Interactive Menu System
- **130+ Real Menu Items**: Structured JavaScript data array containing items, descriptions, KES prices, category tags, and high-res image paths.
- **Dynamic Category Sidebar / Horizontal Mobile Tabs**: On desktop, a sticky vertical category sidebar allows seamless browsing. On mobile screens ($\le 1024\text{px}$), it automatically transforms into a horizontal scrollable tab row with `-webkit-overflow-scrolling: touch` and hidden scrollbars.
- **Category Filter Chips**: Horizontal pill buttons (`All`, `Breakfast`, `Burgers & Pizza`, `Rice & Coastal`, `Curries & Seafood`, `Mains & Grills`, `Vegetarian`, `Desserts`, `Beverages`, `Kids Menu`) placed above the menu section for instant filtering.

### 2. 🛒 Interactive Bottom-Sheet Cart Modal Drawer
- **Reactive State Management**: Simple JS `cart` object tracks items and quantities reactively without third-party frameworks.
- **Sticky Trigger Bar**: Off-screen by default using `transform: translateY(120%)`, `opacity: 0`, `visibility: hidden`. Smoothly slides up when items are added to cart, showing badge count (`4`), total amount (`KES 550`), and `View Order >` button.
- **Bottom-Sheet Modal Drawer**:
  - **Spacious 2-Row Item Cards**: Top row for item thumbnail (`44px`), full item title, unit price, and trash delete button. Bottom row for quantity controls (`-` `qty` `+`) and item subtotal (`KES XXX`). Prevents text clipping and overlaps on 360px mobile screens.
  - **Special Instructions Input**: Textarea for custom notes (*e.g., "Extra chilli, pickup at 2pm"*).
  - **WhatsApp Order Formatter**: One-click checkout button generates a clean, itemized WhatsApp message sent directly to delivery lines (`+254 718 900 400`).

### 3. 📅 WhatsApp Event Inquiry Generator
- Dedicated booking form for catering inquiries.
- Captures Customer Name, Occasion Type (Wedding, Corporate, Shower, etc.), Guest Count, and Preferred Date.
- Automatically formats and opens WhatsApp pre-filled message to the catering manager (`+254 722 736 345`).

### 4. 📄 Custom Python PDF Menu Generator (`create_pdf.py`)
- Python script using `reportlab` library to programmatically generate a multi-page, high-resolution PDF menu (`assets/menu/menu.pdf`).
- Features brand header ribbons, logo titles, location & hours meta text, category headings, gold rule dividers, 2-column itemized price tables, and dynamic `Page X of Y` footers.

### 5. 📖 Heyzine Digital Flipbook Integration
- Direct link button to external Heyzine Flipbook (`heyzine.com/flip-book/a2e925120f.html`) opening in a clean new tab without delays.

### 6. 🖼️ Touch & Keyboard-Enabled Lightbox Gallery
- Grid gallery displaying high-resolution food & decor photography.
- Fullscreen modal lightbox supporting touch swipe gestures (`touchstart`/`touchend`) on mobile and keyboard arrow keys (`Left`/`Right`/`Escape`) on desktop.

### 7. 💬 Automated Testimonial Carousel
- Auto-advancing review cards with 5-second interval timer and clickable indicator dots.

---

## 🎨 Mobile-First Design System & Aesthetics

### Color Palette (CSS Custom Properties)
```css
:root {
  --bg-primary: #faf6ee;       /* Soft warm ivory base */
  --bg-dark: #1e140b;          /* Deep rich charcoal brown */
  --bg-card: #ffffff;          /* Pure white card faces */
  
  --gold-light: #f5e29b;
  --gold-med: #d4af37;
  --gold-dark: #b8860b;
  --gold-gradient: linear-gradient(135deg, #d4af37 0%, #f5e29b 50%, #b8860b 100%);
  
  --text-main: #2b1d10;        /* Deep charcoal-brown */
  --text-muted: #6e5e50;       /* Lighter bronze-grey */
  --border-subtle: rgba(212, 175, 55, 0.2);
  --border-gold: rgba(212, 175, 55, 0.4);
}
```

### Typography Setup
- **Headings & Branding**: `Playfair Display`, `Cinzel` (Google Fonts)
- **Body & Controls**: `Plus Jakarta Sans`, `Inter`
- **iOS Safari Zoom Fix**: All form inputs (`input`, `select`, `textarea`) have `font-size: 16px !important` on mobile screens to prevent auto-zooming.

### Mobile Navigation Bar Rules
- Fixed header height (`62px` default / `56px` scrolled).
- On screens $\le 580\text{px}$, the top header "Book Now" CTA is hidden to keep the mobile header clean, single-line, and non-resizing (`[Logo] --------- [Hamburger]`).
- Desktop menu hidden with `header nav { display: none; }`, while `.mobile-nav-drawer .nav-menu` explicitly retains `display: flex; flex-direction: column;`.

---

## 🚀 Step-by-Step Blueprint to Build Another Site Like This

To build a similar website for another restaurant or catering brand, follow these 5 steps:

### Step 1: Swap Design Tokens & Branding (`css/styles.css`)
1. Open `:root` in `css/styles.css` and update `--bg-primary`, `--bg-dark`, and `--gold-gradient` to match the new brand palette.
2. Replace Google Font imports in line 1 with desired brand fonts.
3. Replace `assets/images/logo.svg` and `assets/images/hero-bg.jpg` with new brand graphics.

### Step 2: Update HTML Structure (`index.html`)
1. Change `<title>`, `<meta name="description">`, and Open Graph tags.
2. Update business details in Header, Story, Location, and Footer:
   - Operating Hours
   - Location Address
   - Delivery & Catering Phone Numbers
   - Social Media Handles

### Step 3: Populate Menu Data (`js/main.js`)
1. Edit the `categories` array in `js/main.js` with the new categories and emojis.
2. Replace the `menuData` array with the new brand's items, prices, descriptions, and categories:
   ```javascript
   { id: 'item-1', category: 'category-id', name: 'Item Name', price: 500, desc: 'Item description.', image: 'assets/images/item.jpg' }
   ```
3. Update phone numbers in `generateWhatsAppUrl()` and form submit handlers.

### Step 4: Generate Printable PDF Menu (`create_pdf.py`)
1. Update `menu_sections` data list in `create_pdf.py`.
2. Update title, location, and phone numbers in the script's header banner.
3. Run `python create_pdf.py` to regenerate `assets/menu/menu.pdf`.

### Step 5: Test & Host
1. Test locally using `python -m http.server 8000`.
2. Verify mobile layout on 360px, 414px, and 768px viewports.
3. Deploy to Vercel, Netlify, or GitHub Pages.

---

## 📁 Repository Structure
```
chef-royale/
├── index.html               # Main single-page HTML structure
├── css/
│   └── styles.css           # Full design system, tokens & mobile media queries
├── js/
│   └── main.js              # Menu data, cart state, modal drawer & WhatsApp generators
├── assets/
│   ├── images/              # Logos, hero backgrounds, gallery images
│   └── menu/
│       └── menu.pdf         # Printable PDF menu compiled via ReportLab
├── create_pdf.py            # Python PDF generation script
├── README.md                # Public repository documentation
└── SITE_BUILD_BLUEPRINT.md  # Internal build & replication guide (this file)
```
