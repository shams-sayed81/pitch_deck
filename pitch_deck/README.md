# VoltLuxe Market - Interactive Pitch Deck

This folder contains a premium, investor-ready interactive Pitch Deck built specifically for the **VoltLuxe Market** Flutter application. It features a modern minimal dark theme with subtle gradients, glassmorphism, responsive components, and custom micro-interactions.

---

## 🚀 How to Run the Presentation

The presentation requires **zero installation** or local server setup.

Simply open the main HTML entry file in any modern web browser:
```bash
# Double-click index.html or open via terminal:
open index.html
```

---

## 🎮 Navigation Controls

You can navigate the slides smoothly using any of the following methods:

- **Arrow Keys**: Press `Right Arrow` / `Space` / `PageDown` to go next; `Left Arrow` / `PageUp` to go previous.
- **Scroll Wheel**: Scroll up to go to the previous slide; scroll down to go to the next slide. (Includes throttle protection to prevent scrolling too quickly).
- **Touch Gestures**: On tablets or mobile screens, swipe left to go next, and swipe right to go previous.
- **HUD Buttons**: Click the floating `Prev` (←) or `Next` (→) buttons located in the bottom-right HUD panel.
- **Direct Jumps**: Press `Home` to instantly return to the cover page; press `End` to jump to the contact slide.

---

## ✨ Interactive Features & Micro-Interactions

This deck is designed like a high-performance landing page to show off the real application UI screenshots:

1. **Cover Entrance (Slide 1)**: Interactive neon spinners rotating in opposite directions.
2. **Onboarding & Auth Gates (Slide 4)**: Shows mobile screenshots side-by-side inside phone device mockups.
3. **AI Chat Shopping Assistant (Slide 7)**: Once you reach this slide, it runs a simulated typewriter chatbot matching client budget parameters to the **ASUS ROG Zephyrus G16** and injects an embedded product card.
4. **Physical Store Outlets (Slide 8)**: Click on the store rows in the sidebar to simulate highlighting that specific outlet on the map screenshot.
5. **Interactive Seller Console (Slide 9)**: Click the dashboard tabs on the sidebar (Sales KPIs, Inventory, Mobile View) to dynamically switch the viewport mockup between your real screenshots (`seller_dashboard_web.png`, `seller_inventory_catalog.png`, `seller dashboard.png`).
6. **Interactive Admin Operations Hub (Slide 10)**: Click the tabs (Marketplace Overview, Taxonomy, Revenue controls, User Audits, Mobile View) to swap viewport captures (`admin_dashboard_web.png`, `category_brand_management_web.png`, `financial_reports_admin_web.png`, `admin_staff_management.png`, `admin_dashboard.png`).
7. **Dynamic Revenue Statistics (Slide 12)**: The numbers (Commission percentages, verification rates, and platform vouchers) count up dynamically on arrival.
8. **Staggered Card Entries**: Bullet items, tech cards, and partner profiles slide up with staggered delay intervals once their slide becomes active.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic tags structure.
- **CSS3 Variables**: Visual tokens mapped directly to the Flutter app's `DesignSystem` (Outfit & Orbitron fonts, space grids, cyan/purple glows).
- **Vanilla JavaScript**: Pure throttle-wheel scrolling, gestures, typewriter effects, tab-state management, and numeric timers.
- **Vector Icons**: Clean inline SVG icons, avoiding external dependencies or breaking CDN links.
