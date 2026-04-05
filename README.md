# Swastik Metal Industries - Official Website

The official website for **Swastik Metal Industries**, a leading stockist and supplier of stainless steel, carbon steel, alloy steel, and non-ferrous metals based in Coimbatore, India. ISO 9001:2015 certified, serving industries across India since 2017.

**Live:** [swastikmetalindustries.com](https://www.swastikmetalindustries.com)

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static Export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** Radix UI + shadcn/ui
- **Animations:** Framer Motion + GSAP
- **Deployment:** Hostinger (auto-deployed via GitHub Actions + FTP)

## Features

### Pages
- **Home** - Hero section, trust bar, product categories, why us, industries, manufacturing process, client logos, certifications, and contact form
- **About** - Company history, mission, vision, and team overview
- **Products** - Full product catalog with dynamic category pages (SS pipes, flanges, fittings, valves, etc.)
- **Industries** - Industries served with dedicated pages per industry
- **Manufacturing** - Manufacturing process and capabilities
- **Quality** - Quality assurance and testing procedures
- **Certifications** - ISO 9001:2015, MSME, GST, and TAN certificates
- **Downloads** - Downloadable catalogs and certificates (PDF)
- **Blog** - Industry insights and company news
- **Contact** - Contact form, location map, and business details

### SEO & Performance
- Structured data (JSON-LD) for Organization and Local Business schemas
- Dynamic sitemap generation (`sitemap.xml`)
- Robots.txt configuration
- Open Graph and Twitter Card meta tags
- Lazy-loaded below-fold sections for fast initial page load
- Optimized fonts with `next/font` (Inter, Outfit, Geist Mono)

### UI/UX
- Responsive design across all breakpoints
- Floating CTA button for quick contact access
- Smooth scroll navigation
- Dark/Light theme support via `next-themes`
- GSAP and Framer Motion animations

### CI/CD
- GitHub Actions workflow for automated deployment
- On every push to `main`, the site is built, and deployed to Hostinger via FTP

## Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

The static export is generated in the `out/` directory.

## Deployment

Deployment is automated via GitHub Actions. Every push to `main` triggers:

1. Install dependencies
2. Build the static site
3. Deploy files to Hostinger via FTP

### Required GitHub Secrets

| Secret | Description |
|---|---|
| `FTP_HOST` | Hostinger FTP server hostname |
| `FTP_USERNAME` | FTP username |
| `FTP_PASSWORD` | FTP password |
| `FTP_PORT` | FTP port (optional, defaults to 21) |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── about/            # About page
│   ├── blog/             # Blog listing + dynamic posts
│   ├── certifications/   # Certifications page
│   ├── contact/          # Contact page
│   ├── downloads/        # Downloads page
│   ├── industries/       # Industries listing + dynamic pages
│   ├── manufacturing/    # Manufacturing page
│   ├── products/         # Products listing + dynamic category pages
│   ├── quality/          # Quality page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   ├── sitemap.ts        # Dynamic sitemap
│   └── robots.ts         # Robots.txt config
├── components/
│   ├── sections/         # Page sections (hero, contact, etc.)
│   ├── products/         # Product-specific components
│   ├── shared/           # Shared/reusable components
│   └── ui/               # UI primitives (buttons, dialogs, etc.)
├── data/                 # Static data (products, industries, blog, etc.)
└── lib/                  # Utilities, metadata helpers, schema definitions
```

## License

All rights reserved. Copyright Swastik Metal Industries.
