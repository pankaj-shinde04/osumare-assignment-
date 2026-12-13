# Osumare Real Estate Landing Page (Task 1)

Responsive landing page built from the provided Figma design using **React**, **Vite**, and **Tailwind CSS**.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Google Fonts (`Montserrat` and `Open Sans`)

## Project Structure

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    └── components/
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── DigitalMasterySection.jsx
        ├── ServicesSection.jsx
        ├── LandscapeSection.jsx
        ├── ConversionSection.jsx
        ├── ConversionFeaturesSection.jsx
        ├── ExpertiseActionSection.jsx
        ├── PeaceOfMindSection.jsx
        ├── TestimonialsSection.jsx
        ├── FaqSection.jsx
        ├── ContactSection.jsx
        └── Footer.jsx
```

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Approach & Implementation Choices

- **Modular Section Architecture:** Each landing page section is isolated in its own component inside `src/components/` and assembled in order inside `src/App.jsx`, making maintenance and review straightforward.
- **Responsive Design (Mobile, Tablet, Desktop):** Built mobile-first with Tailwind responsive breakpoints (`sm:`, `md:`, `lg:`) across grids (`1` → `2` → `4` columns in Services; stacked → 2-column layouts in Digital Mastery, Landscape, Conversion, Testimonials, Contact, and Footer) and fluid typography.
- **Accessibility:**
  - Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`).
  - Proper `<label htmlFor>` pairings in the contact form and descriptive `alt` text on informative images (`aria-hidden="true"` on decorative glows and icons).
  - Interactive FAQ accordion (`FaqSection.jsx`) using `<button>` triggers with `aria-expanded`, `aria-controls`, `role="region"`, and keyboard `focus-visible` outlines.
- **Image & Performance Optimization:**
  - Explicit `width` and `height` attributes on all `<img>` elements to prevent Cumulative Layout Shift (CLS).
  - Above-the-fold Hero assets use `loading="eager"` (`fetchPriority="high"` on the hero illustration), while below-the-fold images use `loading="lazy"` and `decoding="async"`.
