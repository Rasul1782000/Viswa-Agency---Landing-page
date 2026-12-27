# Frontend Documentation (`react/`)

## Overview
The frontend is a **React + TypeScript single-page application (SPA)** for the Viswa Agency marketing website. It uses **Vite** for development/build tooling, **React Router** for client-side routing, and **Tailwind CSS** for styling. The visual style is a dark, "starfield"/glassmorphism aesthetic with branded typography.

## Tech Stack
- **React:** 17.0.2 (`react`, `react-dom`) with `ReactDOM.render` entry
- **Language:** TypeScript (~6.0.2)
- **Routing:** `react-router-dom` v6
- **Build tool:** Vite (v8) with `@vitejs/plugin-react`
- **Styling:** Tailwind CSS v3 (+ PostCSS/Autoprefixer), custom CSS in `src/index.css`
- **Linting:** oxlint (`npm run lint`)
- **Fonts (loaded in `index.html`):** Dancing Script, Instrument Serif, Inter (Google Fonts)

## Project Structure (key files)

```text
react/
├── index.html                 # HTML shell, fonts, page title
├── package.json               # scripts & dependencies
├── vite.config.ts             # Vite config + /api proxy to backend
├── tailwind.config.cjs        # theme colors (ink/ocean palette)
├── postcss.config.cjs
└── src/
    ├── main.tsx               # App bootstrap (BrowserRouter)
    ├── App.tsx                # Route definitions
    ├── index.css              # Tailwind directives + custom theme/effects
    ├── assets/                # local images/icons
    ├── components/            # Reusable UI/layout components
    │   ├── Layout.tsx         # Page shell (starfield, navbar, outlet, footer)
    │   ├── Navbar.tsx         # Responsive nav + mobile menu
    │   ├── Hero.tsx           # Home hero with background video
    │   ├── QuoteSection.tsx   # Animated founder quote section
    │   ├── PageHeader.tsx     # Reusable page hero/header block
    │   ├── BookingModal.tsx   # Consultation booking modal form
    │   ├── Button.tsx         # Shared button styles
    │   ├── Footer.tsx         # Site footer with links/contact info
    │   ├── ScrollToTop.tsx    # Scroll restoration on route change
    │   └── Starfield.tsx      # Animated star background
    └── pages/
        ├── Home.tsx           # Hero + quote section
        ├── About.tsx          # Founder story, mission, values, location
        ├── Services.tsx       # Service offerings + process strip
        ├── Journal.tsx        # Insight/blog-style cards (static)
        ├── Contact.tsx        # Contact details + enquiry form
        └── Book.tsx           # Consultation booking page (opens modal)
```

## Routing
Defined in `src/App.tsx` (wrapped by `Layout`):

| Path | Page | Notes |
|---|---|---|
| `/` | → redirects to `/home` | index redirect |
| `/home` | Home | Hero + founder quote |
| `/about` | About | Story, mission, values, location |
| `/services` | Services | 6 service cards + "how we work" |
| `/journal` | Journal | 6 static article/project cards |
| `/contact` | Contact | Contact info + enquiry form |
| `/book` | Book | Consultation CTA + booking modal |
| `*` | → redirects to `/home` | fallback |

## Key UI/Feature Behavior

### Layout & branding
- `Layout` composes a fixed starfield background, `Navbar`, routed page content (`Outlet`), and `Footer`.
- Branding: "Viswa Agency" wordmark, dark theme, ocean-accent palette (`ocean-*` colors in Tailwind config), glass-like cards (`liquid-glass`), glow effects.

### Home
- Full-screen hero with an autoplay looping background video and headline: *"Strategy. Execution. Impact."*
- Founder quote section with scroll-based animated cloud/parallax effect.

### Services
- Renders 6 hardcoded service offerings (SEO, Paid Media, Social Media, Content, Email & Lifecycle, Web Design & Conversion) with images, descriptions, and bullet points.
- Includes a 3-step process strip (Listen / Strategize / Execute).

### Journal
- Renders 6 hardcoded journal/project cards (category, title, excerpt, project name, date/read time). "Read article" is present as text (no detail route/data fetch).

### Contact
- Displays contact details (email, phone, Ramanathapuram, Tamil Nadu office address).
- Enquiry form (name, email, company, budget range, message). On submit it **prevents default and shows a local thank-you state only** (no API call).

### Book a consultation / Booking modal
- `/book` page presents consultation focus areas and opens `BookingModal`.
- `BookingModal` collects name, company, work email, phone, preferred date, focus areas, and message. On submit it **shows a local confirmation state only** (no API call).
- Modal handles Escape-to-close and body scroll locking.

## Data & Backend Integration
- **Current state:** page content and forms are static/local-state only; there are no `fetch`/API client calls to the backend in `src/`.
- **Configured integration point:** `vite.config.ts` proxies `/api` to `http://localhost:8000` (changeOrigin, non-secure), which aligns with the backend's `/api/v1/...` routes.
- To fully integrate, the frontend would need to call endpoints such as `/api/v1/services`, `/api/v1/journal`, `/api/v1/contact`, and `/api/v1/consultation` and handle validation/loading/error states.

## Styling Notes
- Tailwind is used for most layout/utility styling.
- `src/index.css` defines global base styles, custom fonts, component-like utility classes (`.liquid-glass`, `.text-glow`, `.button-glow`), and starfield/animation keyframes.
- Design is responsive (mobile menu, responsive grids/typography).

## Scripts
From `react/package.json`:
- `npm run dev` – start Vite dev server
- `npm run build` – type-check (`tsc -b`) and build for production
- `npm run preview` – preview production build
- `npm run lint` – run oxlint

## Build/Runtime Notes
- `index.html` title: "Viswa Agency | Digital Marketing".
- A production build output exists in `react/dist/` (artifact); source lives in `react/src/`.
- The app uses React 17's legacy render API (`ReactDOM.render`) rather than React 18's `createRoot`.
