# ShieldLife Kenya — React Insurance Website

A premium React insurance website featuring ICEA LION plans for the Kenyan market.

## Features
- ✅ 4 Insurance Plans: Endowment With Profits, Whole of Life, InvestSure, Usomi Bora Education
- ✅ Light / Dark mode toggle (saves to localStorage)
- ✅ Floating WhatsApp button → +254 704 858 069
- ✅ Per-plan WhatsApp inquiry buttons with pre-filled messages
- ✅ Interactive FAQ accordion
- ✅ Side-by-side plan comparison table
- ✅ Scroll-reveal animations throughout
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ No payment integration

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The optimized build will be in the `/build` folder.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx + .module.css
│   ├── Hero.jsx + .module.css
│   ├── Plans.jsx + .module.css
│   ├── PlanCard.jsx + .module.css
│   ├── WhyUs.jsx + .module.css
│   ├── HowItWorks.jsx + .module.css
│   ├── CompareTable.jsx + .module.css
│   ├── Testimonials.jsx + .module.css
│   ├── FAQ.jsx + .module.css
│   ├── CTABanner.jsx + .module.css
│   ├── Footer.jsx + .module.css
│   └── FloatingWhatsApp.jsx + .module.css
├── App.js
├── ThemeContext.js
├── useScrollReveal.js
├── data.js            ← All plan content lives here
└── index.css          ← Global styles & CSS variables
```

## Customization

- **WhatsApp number**: Update `WA_NUMBER` in each component (currently `254704858069`)
- **Plan details**: Edit `src/data.js` to update any plan features, pricing, or content
- **Branding**: Update logo text and colors in `src/index.css` CSS variables

## Tech Stack
- React 18
- CSS Modules (no Tailwind or UI library — all custom)
- Google Fonts: Cormorant Garamond + Outfit
- Intersection Observer API for scroll animations
# shield-life--kenya
