# HireFlow AI — Intelligent Hiring, Connected

A modern, motion-driven landing page for **HireFlow AI**, an AI-powered recruitment and career-matching platform built with **Next.js 16 (App Router)**, **React 19**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

## Tech Stack

- **Framework:** Next.js 16.3.1 (App Router, Turbopack)
- **UI & Styling:** React 19, CSS Modules, Editorial Design System (Teal `#114B53` & Cream `#F4F0E6` with Signal Coral `#F28C7D`)
- **Typography:** `Geist`, `Geist_Mono`, and `Instrument_Serif` via `next/font/google`
- **Motion & Scrolling:** GSAP (`@gsap/react`, `ScrollTrigger`) synchronized with Lenis (`lenis/react`) and `prefers-reduced-motion` support
- **Icons:** `lucide-react`

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint
npm run lint

# Create production build
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Architecture

```text
src/
├── app/
│   ├── globals.css          # Design tokens, dark/light theme overrides, a11y utilities
│   ├── layout.tsx           # Root layout, fonts, SEO metadata, JSON-LD schema, providers
│   ├── page.tsx             # Landing page section composition
│   ├── error.tsx            # Branded runtime error boundary
│   ├── not-found.tsx        # Branded 404 page
│   ├── manifest.ts          # Web app manifest
│   ├── robots.ts            # Robots crawl rules
│   └── sitemap.ts           # Dynamic XML sitemap
├── components/
│   ├── providers/
│   │   ├── SmoothScrollProvider.tsx   # Lenis + GSAP ScrollTrigger sync & reduced-motion
│   │   └── EarlyAccessProvider.tsx    # Global early-access invitation modal & context
│   ├── sections/
│   │   ├── Navbar.tsx                 # Dynamic theme-aware header + mobile drawer
│   │   ├── Hero.tsx                   # Split editorial hero with scroll parallax
│   │   ├── ProblemSection.tsx         # Floating signal convergence narrative
│   │   ├── TheFlow.tsx                # Vertical progress flow timeline
│   │   ├── CandidateSection.tsx       # Orbiting candidate context graph
│   │   ├── OpportunitiesSection.tsx   # Sticky stacked role cards + early access trigger
│   │   ├── RecruiterSection.tsx       # 3D-tilted recruiting pipeline board
│   │   ├── IntelligenceSection.tsx    # Noise-to-signal node grid animation
│   │   ├── ProcessSection.tsx         # Pinned horizontal process timeline
│   │   ├── HumanMachineSection.tsx    # Human judgment + machine assistance split
│   │   ├── ProductExperience.tsx      # Interactive 5-stage product workflow preview
│   │   ├── TrustSection.tsx           # Audience showcase
│   │   ├── FAQSection.tsx             # Accessible disclosure accordion
│   │   ├── FinalCTA.tsx               # Candidate & Recruiter conversion actions
│   │   └── Footer.tsx                 # Navigation & brand metadata
│   └── ui/
│       ├── CustomCursor.tsx           # Event-delegated GSAP cursor for fine pointers
│       ├── ScrollProgress.tsx         # Circular scroll progress & back-to-top button
│       └── EarlyAccessModal.module.css
└── lib/
    └── routes.ts            # Centralized route & section anchor constants
```

## Key Features

- **SEO & Discoverability:** Metadata base configuration, OpenGraph & Twitter cards, JSON-LD `Organization` and `SoftwareApplication` structured data, dynamic `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.
- **Accessibility:** Skip-to-content link, keyboard focus outlines, semantic ARIA roles on navigation drawers, modals, tabs, and FAQ accordions, plus `prefers-reduced-motion` support across CSS and Lenis.
- **Interactive Flows:** Scroll-synchronized product stage previews (`01 DISCOVER` through `05 DECISION`), FAQ disclosures, and role-specific early access signup modal.
