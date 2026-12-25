
# Ritik Panjwani — Developer Portfolio & 3D Interactive Showcase

> "Curious mind. Creative builds. Real impact."

A bespoke, minimal, editorial-style personal portfolio website built with **React**, **TypeScript**, **Three.js**, **React Three Fiber**, and **Vite**.

Designed for software engineering placements, internships, personal branding, and freelance opportunities.

---

## ✦ Key Highlights & Features

- **Custom Interactive 3D Hero Sculpture**: Procedural metallic torus knot rendered via Three.js with Neon-Lime (`#B4FF63`) rim lighting, physics damping, pointer responsiveness, and scroll tilting.
- **Performance-First 3D Architecture**: Lazy-loaded 3D chunk with instant fallback, automatic DPR capping (`Math.min(devicePixelRatio, 2)`), `prefers-reduced-motion` compliance, and non-blocking touch interaction (`touch-action: pan-y`).
- **Editorial Aesthetic & Design System**: Dark, minimal surfaces (`#090B0A`, `#141814`, `#1B211B`), subtle `#292F29` borders, responsive typography (Inter & JetBrains Mono), and selective neon-lime accents.
- **Deep-Dive Case Studies**:
  - **CoRoomies** (`/projects/co-roomies`): Full-stack collaborative roommate management application (React, FastAPI, PostgreSQL, SQLAlchemy, Alembic).
  - **Jarvis / S Vision** (`/projects/jarvis-s-vision`): Voice assistant and accessibility utility exploring speech recognition, TTS synthesis, and OS automation.
- **Transparent Skills Matrix**: Interactive domain filtering distinguishing verified applied technologies from active learning areas without fabricated proficiency percentages.
- **Academic Journey**: Clean vertical timeline featuring Ritik's Master of Computer Applications (MCA) at VESIT Mumbai (2025–2027) and Bachelor of Computer Applications (BCA) at G H Raisoni University (2021–2024).
- **Accessible & SEO Optimized**: Semantic HTML5, accessible keyboard navigation, visible focus indicators, Open Graph tags, and custom SVG monogram favicon.

---

## ✦ Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite 8 + Rolldown
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Routing**: `react-router-dom`
- **Icons**: Lucide React + Custom SVG Brand Icons
- **Linting**: Oxlint

---

## ✦ Design Tokens

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg-primary` | `#090B0A` | Primary deep canvas background |
| `--surface-elevated` | `#141814` | Card & container surfaces |
| `--surface-secondary` | `#1B211B` | Secondary elevated chips & pills |
| `--accent-primary` | `#B4FF63` | Neon-lime signature interactive accent |
| `--text-primary` | `#E8ECE6` | High-contrast body & header typography |
| `--text-secondary` | `#A1AAA0` | Secondary descriptive text |
| `--text-muted` | `#747D73` | Metadata, tags, and timestamps |
| `--border-subtle` | `#292F29` | Hairline container borders |

---

## ✦ Project Structure

```
Myportfolio/
├── index.html               # Main entry, SEO tags, typography links, favicon
├── public/
│   └── favicon.svg          # Custom neon-lime RP monogram SVG
├── src/
│   ├── assets/              # Static assets
│   ├── components/
│   │   ├── Navbar.tsx       # Sticky blurred navbar with mobile drawer & resume modal
│   │   ├── Hero.tsx         # Hero section with headline, CTAs, and lazy 3D container
│   │   ├── Hero3D.tsx       # Three.js canvas, procedural sculpture & fallback
│   │   ├── About.tsx        # Asymmetric editorial story and 4 core pillars
│   │   ├── ProjectCard.tsx  # Interactive CSS mockup previews and card layout
│   │   ├── ProjectShowcase.tsx # Featured work section grid
│   │   ├── Skills.tsx       # Categorized skills matrix with filter pills
│   │   ├── Journey.tsx      # Vertical timeline for MCA & BCA degrees
│   │   ├── Contact.tsx      # Contact cards, LinkedIn & GitHub quick links
│   │   ├── Footer.tsx       # Minimal footer with dynamic year & back-to-top
│   │   └── Icons.tsx        # Scalable SVG brand icons (GitHub, LinkedIn)
│   ├── data/
│   │   ├── projects.ts      # Structured case studies data
│   │   ├── skills.ts        # Skills categorized with applied vs exploring tags
│   │   └── education.ts     # Academic degrees and coursework milestones
│   ├── pages/
│   │   ├── Home.tsx         # Complete single-page portfolio layout
│   │   └── ProjectDetail.tsx # Deep-dive case study route (/projects/:slug)
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   ├── App.tsx              # Router setup with SPA fallback
│   ├── index.css            # Design tokens, resets, typography, and utility classes
│   └── main.tsx             # React entry point
├── vite.config.ts           # Code splitting & chunk configuration
└── tsconfig.json            # Strict TypeScript configuration
```

---

## ✦ Getting Started

### 1. Installation

```bash
npm install
```

### 2. Development Server

Start the local development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Visit `http://localhost:5173/` in your browser.

### 3. Production Build & Preview

Compile and minify for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### 4. Code Quality & Linting

```bash
npm run lint
```

---

## ✦ Verified Profiles & Links

- **GitHub**: [github.com/ritikpanjwani](https://github.com/ritikpanjwani)
- **LinkedIn**: [linkedin.com/in/ritik-panjwani-b539b5430/](https://www.linkedin.com/in/ritik-panjwani-b539b5430/)
- **Education**: Master of Computer Applications (MCA) @ VESIT Mumbai (2025–2027)
