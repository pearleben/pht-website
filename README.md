# Precision Heat Treaters — Company Website

A single-page industrial B2B website for **Precision Heat Treaters and Engineers India Private Limited**, a manufacturer of self-drilling screws and provider of in-house mesh belt furnace heat treatment services.

---

## About the Project

This website serves as the primary digital presence for PHT, showcasing their integrated manufacturing and heat treatment capabilities. It is built as a zero-dependency single HTML file — no build step, no framework installation — just open `index.html` in a browser.

---

## Features

### Animations & Interactions
- **WebGL chromatic aberration shader** — full-screen animated background on the hero section, rendered via raw WebGL with no external libraries
- **Staggered word reveal** — hero headline animates word-by-word on load with spring easing
- **Scroll reveal** — all sections fade and slide in as they enter the viewport using `IntersectionObserver`
- **Counter animations** — stat numbers count up from zero when scrolled into view
- **Process flow stagger** — manufacturing steps (Wire Selection → Dispatch) animate in sequentially
- **Parallax showcase** — the hero product card moves at a slower scroll rate for depth
- **Noise texture overlay** — subtle SVG grain applied site-wide for visual depth
- **Heat shimmer background** — animated radial gradient pulses behind the Heat Treatment section
- **Furnace zone glow pulse** — active zone in the furnace visualizer breathes with a keyframe animation
- **Card hover lift + glow** — all cards lift and emit a directional box-shadow on hover

### Sections
| Section | Description |
|---|---|
| **Hero** | Headline, CTA buttons, interactive screw showcase with 4 product variants and live spec readout |
| **Marquee** | Continuous scrolling ticker of capabilities |
| **Stats** | Animated counters — manufacturing coverage, product series, furnace temperature |
| **About** | Company overview and 3 core capability cards |
| **Products** | 8-step process flow + 6 product cards with specs |
| **Heat Treatment** | 6 process cards + interactive mesh belt furnace visualizer with zone selector |
| **Quality** | 6 QC method cards |
| **Industries** | 8 image cards for sectors served |
| **Why Us** | 4-item value proposition grid + accent blocks + pull quote |
| **Contact** | RFQ form + company details panel |
| **Footer** | Links, product list, operating hours |

### Design Details
- Light / dark theme toggle with `localStorage` persistence
- Custom animated cursor with hover state expansion
- Frosted glass navbar on scroll with active section tracking
- Liquid glass CTA buttons with inset highlight sheen
- `clip-path` parallelogram buttons for industrial aesthetic
- Fully responsive — mobile nav, single-column stacking on small screens

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styles | CSS3 (custom properties, keyframes, `clip-path`, `mask-composite`) |
| UI | React 18 via CDN (no bundler) |
| JSX transform | Babel Standalone |
| Graphics | Raw WebGL (chromatic aberration fragment shader) |
| Fonts | Syne, Inter, JetBrains Mono (Google Fonts) |

---

## Running Locally

No build step needed. Just open the file:

```
index.html
```

Or serve it with any static server:

```bash
npx serve .
# or
python -m http.server 8080
```

---

## File Structure

```
/
├── index.html                  # Full site (styles + React components)
├── styles.css                  # Standalone CSS (mirrors inline styles)
├── nav-hero.jsx                # Nav + Hero components (reference)
├── about-products-heat.jsx     # About, Products, Heat Treatment components
├── quality-contact-footer.jsx  # Quality, Industries, WhyUs, Contact, Footer
└── app.jsx                     # Root App component (reference)
```

---

## License

All rights reserved — Precision Heat Treaters and Engineers India Private Limited.
