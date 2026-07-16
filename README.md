# IoTWonders — Premium Static Website

A modern, fully responsive, single-page corporate website for **IoTWonders** — *Transforming Ideas into Intelligent Products*.

Built as a **self-contained static site** (HTML5 + hand-written CSS3 + vanilla ES6 JavaScript). No build step, no framework, no runtime dependency to install. Just open it or drop it on any static host.

## Files

```
iotwonders/
├── index.html          Main one-page site (all sections)
├── 404.html            Custom not-found page
├── maintenance.html    Maintenance page
├── coming-soon.html    Coming-soon page with live countdown
├── robots.txt          SEO crawler rules
├── sitemap.xml         SEO sitemap
├── assets/
│   ├── css/style.css   Full design system (light + dark themes)
│   └── js/main.js      All interactions
└── README.md
```

## How to run

Just open `index.html` in a browser — that's it.

For clean relative-path behaviour (recommended), serve locally:

```bash
# Python (any OS)
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Upload the whole folder to any static host — **Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, or any shared hosting**. No configuration needed. Before going live, update:

- Domain in `sitemap.xml`, `robots.txt` and the `og:`/`canonical` meta tags in each HTML file.
- Contact details: email, phone, address, WhatsApp number (search `hello@iotwonders.com`, `+1 (000)`, `wa.me/10000000000`).
- Social links in the footer.
- The contact/newsletter forms are front-end only (they show a success message). Wire them to your backend, Formspree, Netlify Forms, or an email service.

## Features included

**Design**: clean white + optional dark mode (persisted), blue→purple gradients, glassmorphism cards, soft shadows, rounded corners, premium Inter typography, generous spacing.

**Sections**: sticky nav + mobile drawer, particle hero, animated stat counters, 9 service cards, turnkey solutions, 12 industries, technology chips, 12-step interactive process timeline, why-choose-us, filterable portfolio, case study, manufacturing flow, filterable product gallery, testimonials, trusted-by marquee, 20-item FAQ accordion, blog, careers, CTA band, contact form + map placeholder, rich footer with newsletter.

**Premium extras**: dark-mode toggle, loading animation, scroll progress bar, back-to-top, floating WhatsApp + quote buttons, cookie banner, in-page search, AI chat assistant UI, quote calculator, newsletter popup, modals (quote / consultation / apply / search), scroll-triggered reveals, scroll-spy nav, hover tilt effects, animated counters.

**Technical**: mobile-first responsive, SEO meta + Open Graph + Twitter cards + Schema.org Organization markup, `prefers-reduced-motion` support, keyboard-accessible controls, focus states, self-contained (no CDN JS, only a Google Fonts stylesheet you can self-host if desired), fast-loading.

## Notes

- Tailwind was intentionally **not** used via CDN: the Play CDN compiles at runtime in the browser, which hurts Lighthouse performance and breaks offline. The same utility-style design system is provided as compact hand-written CSS instead. If your workflow requires Tailwind's build pipeline, the markup can be ported straightforwardly.
- All icons are inline SVG and all illustrations are CSS/SVG — no external image requests, so the site works fully offline.
