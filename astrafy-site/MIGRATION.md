# Framer to Astro Migration Guide

## Project Overview

- **Source**: Framer website (mirrored at `/astrafy/astrafy.io/`)
- **Target**: Astro + Tailwind CSS + Vercel
- **Status**: In Progress

## Tech Stack

- Astro 5.x
- Tailwind CSS 4.x
- Vercel adapter (for deployment)
- astro-icon (for SVG handling)

## Migration Progress

### Completed ✅

| Component | File | Notes |
|-----------|------|-------|
| Project setup | `astro.config.mjs` | Astro + Tailwind + Vercel configured |
| Base layout | `src/layouts/Layout.astro` | HTML structure, meta tags, fonts |
| Global styles | `src/styles/global.css` | Color tokens, Poppins font |
| Header | `src/components/Header.astro` | Navigation, logo, mobile menu button |
| Footer | `src/components/Footer.astro` | Links, logo, copyright |
| Hero section | `src/components/sections/Hero.astro` | Minimal version |
| Value Proposition | `src/components/sections/ValueProposition.astro` | 3-column layout with placeholder icons |
| Services | `src/components/sections/Services.astro` | Data Journey + Undercurrents cards |
| CTA | `src/components/sections/CTA.astro` | Contact call-to-action |
| Logo SVG | `public/logo.svg` | Astrafy logo |

### Missing - Homepage Sections 🔲

| Section | Priority | Complexity | Notes |
|---------|----------|------------|-------|
| Client logos carousel | High | Medium | "Trusted by" section with logo slider |
| Customer Stories | High | High | Case studies cards by industry |
| What Makes Us Different | Medium | Low | Differentiators/features grid |
| Our Playground | Low | Medium | Interactive/showcase section |
| Detailed service cards | Medium | Medium | Expand current cards with more info |
| Animations | Low | High | Framer motion effects |

### Missing - Pages 🔲

| Page | Priority | Source File |
|------|----------|-------------|
| Data Engineering | High | `data-journey/data-engineering.html` |
| Analytics Engineering | High | `data-journey/analytics-engineering.html` |
| Business Intelligence | High | `data-journey/business-intelligence.html` |
| Machine Learning & MLOps | Medium | `data-journey/machine-learning-and-mlops.html` |
| Gen AI & LLMOps | Medium | `data-journey/gen-ai-and-llmops.html` |
| Reverse ETL | Medium | `data-journey/reverse-etl-api-data-products.html` |
| Data Quality | Medium | `data-undercurrents/data-quality.html` |
| Data Architecture | Medium | `data-undercurrents/data-architecture.html` |
| Platform Engineering | Medium | `data-undercurrents/platform-engineering.html` |
| DataOps | Medium | `data-undercurrents/dataops.html` |
| Security | Medium | `data-undercurrents/security.html` |
| Data Strategy | High | `data-strategy.html` |
| About Us | High | `about/about-us.html` |
| Careers | Medium | `about/careers.html` |
| Methodology | Medium | `about/methodology.html` |
| Contact Us | High | `contact-us.html` |
| Blog listing | High | `the-hub/blog.html` |
| Blog posts | Medium | `the-hub/blog/technical/*.html` (many) |
| Accelerators | Low | `the-hub/accelerators.html` |
| Google Cloud | Medium | `google-cloud/our-expertise.html` |
| Privacy Policy | Low | `privacy-policy.html` |
| Terms of Use | Low | `terms-of-use.html` |

### Missing - Features 🔲

| Feature | Priority | Notes |
|---------|----------|-------|
| i18n (en/es) | High | Structure ready, needs implementation |
| Blog content collections | High | Set up Astro content collections for MDX |
| Mobile menu | Medium | Hamburger menu functionality |
| Contact form | High | Form submission handling |
| SEO optimization | Medium | Structured data, sitemap |
| Analytics | Low | Google Analytics or similar |

## Design Tokens

```css
/* Colors */
--color-primary: #397ded;
--color-primary-dark: #2563eb;
--color-dark: #0a0a0a;
--color-dark-lighter: #141414;
--color-off-white: #f5f5f5;
--color-gray-light: #a3a3a3;

/* Font */
--font-family: "Poppins", sans-serif;
```

## Assets

### Downloaded SVGs (in `src/icons/`)
- `logo.svg` - Astrafy logo
- `chevron-right.svg` - Arrow icon
- Various small icons (40x40)

### Missing Assets
- Homepage illustrations (cart, crane, houses) - Need to recreate in design tool
- Client logos for "Trusted by" section
- Case study images
- Team photos (if any)

## How to Continue Migration

### 1. Run the dev server
```bash
cd /Users/revelo/workspace/ahueteg/aritek-webpage/astrafy-site
npm run dev
```

### 2. To add a new section
1. Create component in `src/components/sections/SectionName.astro`
2. Reference original HTML: `/astrafy/astrafy.io/index.html`
3. Extract content and convert to Tailwind classes
4. Import and add to `src/pages/index.astro`

### 3. To add a new page
1. Create file in `src/pages/` (e.g., `src/pages/about.astro`)
2. Reference original: `/astrafy/astrafy.io/about/about-us.html`
3. Use the Layout component
4. Extract and convert content

### 4. To extract content from original HTML
```bash
# Search for specific text
grep -i "search term" /path/to/astrafy.io/index.html

# Find image URLs
grep -oE 'https://framerusercontent\.com/images/[^"]+' /path/to/file.html
```

### 5. To add blog posts
1. Set up content collections in `src/content/config.ts`
2. Create `src/content/blog/` directory
3. Convert HTML posts to MDX files
4. Create blog listing page and post template

## File Structure

```
astrafy-site/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── sections/
│   │       ├── Hero.astro
│   │       ├── ValueProposition.astro
│   │       ├── Services.astro
│   │       └── CTA.astro
│   ├── icons/
│   │   └── *.svg
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── public/
│   ├── logo.svg
│   └── images/
├── astro.config.mjs
├── package.json
└── MIGRATION.md (this file)
```

## Commands

```bash
# Development
npm run dev

# Build
npm run build

# Preview production build
npm run preview

# Deploy (Vercel)
vercel
```

## Notes

- Original Framer site uses complex layered DOM elements for illustrations - not extractable as single SVGs
- HTTrack was used to mirror the site, some paths may have encoding issues
- Framer CSS uses custom properties and generated class names - convert to Tailwind utilities
- The site has responsive variants (mobile/tablet/desktop) - check original for breakpoints
