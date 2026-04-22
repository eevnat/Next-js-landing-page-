# Accredian Enterprise — Landing Page

> A pixel-faithful recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page built with **React + Vite + Tailwind CSS + GSAP**.

---

## 🚀 Live Preview

After running the dev server, visit: [http://localhost:5173](http://localhost:5173)

---

## 📁 Folder Structure

```
project-root/
│
├── public/                      # Static public assets
│
├── src/
│   ├── components/              # All reusable UI components
│   │   ├── Navbar.tsx           # Sticky responsive navbar with hamburger
│   │   ├── HeroSection.tsx      # Hero with headline, CTA & illustration
│   │   ├── StatsSection.tsx     # Animated track-record counters
│   │   ├── PartnersSection.tsx  # GSAP-powered scrolling company logos
│   │   ├── EdgeSection.tsx      # Accredian Edge feature cards
│   │   ├── DomainSection.tsx    # Domain expertise grid
│   │   ├── CourseSection.tsx    # Course segmentation cards
│   │   ├── SkillSection.tsx     # Strategic skill enhancement section
│   │   ├── CATSection.tsx       # CAT Framework (Concept → Application → Tools)
│   │   ├── HowItWorksSection.tsx# Three-step delivery methodology
│   │   ├── FAQSection.tsx       # Tabbed accordion FAQs
│   │   ├── TestimonialsSection.tsx # Auto-carousel testimonials
│   │   ├── CTASection.tsx       # Call-to-action banner
│   │   └── Footer.tsx           # Full footer with links & social icons
│   │
│   ├── App.tsx                  # Root component — imports all sections in order
│   ├── main.tsx                 # React DOM entry point
│   └── index.css                # Global styles (Tailwind + smooth scroll)
│
├── index.html                   # HTML shell with Google Fonts
├── vite.config.ts               # Vite configuration (unchanged)
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

---

## 🧩 Component Breakdown

| Component | Purpose |
|-----------|---------|
| `Navbar` | Fixed top navigation with logo, nav links, sticky shadow on scroll, and a fully animated mobile hamburger menu |
| `HeroSection` | Above-the-fold section with headline, sub-headline, feature highlights, CTA button, and a styled illustration card |
| `StatsSection` | Three animated counter stats (10K+, 200+, 6K+) that trigger on scroll via `IntersectionObserver` |
| `PartnersSection` | **GSAP-powered** infinite horizontal marquee of partner logos (Reliance, HCL, IBM, ADP, Bayer, DRF) — pauses on hover |
| `EdgeSection` | 7-card grid showing Accredian's key differentiators — animated in with GSAP `ScrollTrigger` stagger |
| `DomainSection` | 7-domain expertise grid (Product, GenAI, Leadership, etc.) with scale-in GSAP animation |
| `CourseSection` | 4-type course segmentation (Program / Industry / Topic / Level Specific) with colored cards |
| `SkillSection` | Blue banner section targeting 4 professional audience types |
| `CATSection` | Three circular badges for the CAT learning framework with arrow connectors and GSAP pop-in |
| `HowItWorksSection` | Three-step horizontal cards (Skill Gap Analysis → Customized Plan → Flexible Delivery) with animated progress bars |
| `FAQSection` | Tabbed (3 categories) accordion FAQ with smooth expand/collapse animation and an enquiry CTA |
| `TestimonialsSection` | Auto-rotating carousel + 2-card grid of partner testimonials with star ratings |
| `CTASection` | Full-width gradient banner with mail icon and "Contact Us" CTA |
| `Footer` | Multi-column footer with brand info, navigation links, social icons, and copyright |

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| Primary Blue | `#2563EB` (`blue-600`) | CTAs, headings, accents |
| Green Accent | `#22C55E` (`green-500`) | Hero highlight word |
| Yellow | `#FDE047` (`yellow-300`) | Skill section accent |
| Gray 900 | `#111827` | Footer background |
| Gray 50 | `#F9FAFB` | Alternate section backgrounds |

### Typography
- **Font Family:** Inter (via Google Fonts)
- **Heading weights:** `font-bold` (700) / `font-extrabold` (800)
- **Body:** `font-medium` (500) / `font-normal` (400)
- **Size scale:** `text-xs` → `text-5xl` via Tailwind utility classes

---

## 📐 Responsiveness Strategy

| Breakpoint | Strategy |
|------------|----------|
| Mobile (`< 640px`) | Single-column stacked layout, hamburger nav, hidden decorative elements |
| Tablet (`sm: 640px+`) | Two-column grids, side-by-side testimonials, horizontal FAQ tabs |
| Desktop (`lg: 1024px+`) | Full multi-column layouts, horizontal CAT framework, sidebar FAQ |

**Key responsive patterns used:**
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` — Progressive grid expansion
- `flex-col lg:flex-row` — Stack-then-side-by-side pattern
- `hidden lg:flex` — Desktop-only elements
- `overflow-x-auto lg:overflow-visible` — Scrollable tabs on mobile
- `text-2xl sm:text-3xl` — Fluid typography scaling

---

## ✨ Animations

All animations use **GSAP (GreenSock Animation Platform)** with **ScrollTrigger**:

| Section | Animation Type |
|---------|---------------|
| Partners Logos | Infinite horizontal marquee loop — `gsap.to` with `modifiers` |
| Accredian Edge Cards | Staggered fade-up on scroll (`opacity: 0 → 1`, `y: 40 → 0`) |
| Domain Cards | Staggered scale-in (`scale: 0.85 → 1`) |
| Course Cards | Slide-in from left (`x: -30 → 0`) |
| CAT Circles | Bounce pop-in (`back.out` ease + scale) |
| How It Works Steps | Slide-in from left with stagger |
| Stats Counters | CSS `IntersectionObserver` triggered opacity + translate-y |
| Testimonials | Auto-rotating every 5s with fade transition |

---

## 🛠️ Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19.x | UI Library |
| Vite | 7.x | Build tool & dev server |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first CSS framework |
| GSAP | 3.x | High-performance animations |
| Lucide React | Latest | Icon library |

---

## 🏁 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <project-folder>

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## ♿ Accessibility

- All images and icons have `alt` / `aria-label` attributes
- Buttons use `aria-label` and `aria-expanded` where appropriate
- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<footer>`, `<h1>`–`<h3>`
- Color contrast maintained for WCAG AA compliance
- Keyboard-navigable interactive elements

---

## 🔧 Suggested Improvements

### Performance
- [ ] Add **lazy loading** for below-the-fold sections using React `Suspense` + `lazy()`
- [ ] Use **WebP images** instead of emoji/CSS illustrations for richer visuals
- [ ] Implement **route-based code splitting** if extending to multi-page

### UX / Features
- [ ] Add a **"Back to Top"** floating button
- [ ] Implement a real **contact/enquiry form** with validation (React Hook Form + Zod)
- [ ] Add **loading skeleton screens** for data-fetched content
- [ ] Consider **framer-motion** as an alternative to GSAP for React-idiomatic animations
- [ ] Add **dark mode** support using Tailwind's `dark:` variant

### Next.js Migration (as per assignment spec)
Since this runs on Vite, to migrate to **Next.js App Router**:
1. Create `app/layout.js` with `<html>`, `<body>`, and font imports
2. Move each component to `components/` (same structure)
3. Replace `src/App.tsx` logic with `app/page.js`
4. Use `"use client"` directive on components with hooks/GSAP
5. Static assets go in `public/`
6. Replace Vite-specific config with `next.config.js`

### SEO
- [ ] Add `<meta>` description, OG tags in `layout.js`
- [ ] Use Next.js `Metadata` API for per-page SEO
- [ ] Add `robots.txt` and `sitemap.xml`

---

## 📸 Section Reference

| # | Section | Source Element |
|---|---------|---------------|
| 1 | Navbar | Fixed top, logo left, nav right, hamburger mobile |
| 2 | Hero | Blue gradient bg, headline, CTA, illustration |
| 3 | Track Record | 3 animated stats |
| 4 | Our Proven Partnerships | GSAP scrolling logos |
| 5 | The Accredian Edge | 7 feature cards |
| 6 | Domain Expertise | 7-domain grid |
| 7 | Course Segmentation | 4-type color cards |
| 8 | Strategic Skill Enhancement | Blue bg, 4 audience types |
| 9 | CAT Framework | 3 circular framework steps |
| 10 | How We Deliver Results | 3-step methodology |
| 11 | Frequently Asked Questions | Tabbed accordion |
| 12 | Testimonials | Auto-carousel + grid |
| 13 | CTA Banner | Gradient contact section |
| 14 | Footer | Links, socials, copyright |

---

*Built as a Full Stack Developer Intern assignment — recreating the Accredian Enterprise landing page.*
