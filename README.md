# Elite Policy Hub — React

A React (Vite + React Router) conversion of the original static HTML/CSS/JS
"Elite Policy Hub" insurance website.

## Pages
- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Claims (`/claims`)
- Contact (`/contact`)
- FAQ (`/faq`)
- Privacy (`/privacy`)
- Terms (`/terms`)

## Features (ported from the original site)
- Shared responsive navbar with mobile hamburger menu
- Dark mode toggle, persisted to `localStorage`
- Login modal (demo only)
- Hero image slider with autoplay, dots, and prev/next controls
- Animated statistics counters (IntersectionObserver-based)
- Claims form with file selection + validation + success message
- Contact form with live character counter + validation + success message
- FAQ accordion
- Scroll-to-top button

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  assets/images/      Images copied from the original site
  components/         Shared UI: Navbar, Footer, LoginModal, ScrollTop,
                       Layout, HeroSlider, Counter
  context/             ThemeContext (dark mode)
  pages/               One component per route
  styles/              Original CSS files, imported via styles/main.css
  App.jsx              Route definitions
  main.jsx             App entry point
```
