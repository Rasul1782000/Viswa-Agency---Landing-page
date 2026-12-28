# Frontend Documentation (`react/`)

## Overview
The frontend is a **React + TypeScript single-page application (SPA)** for the Viswa Agency marketing website. It uses **Vite** for development/build tooling, **React Router** for client-side routing, and **Tailwind CSS** for styling. The visual style is a dark, "starfield"/glassmorphism aesthetic with branded typography.

## Tech Stack
- **React:** 17.0.2 (`react`, `react-dom`) with `ReactDOM.render` entry
- **Language:** TypeScript (strict mode enabled in `tsconfig.app.json`)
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
    ├── api/client.ts          # Typed fetch client for /api/v1 + ApiError
    ├── types/api.ts           # API request/response interfaces
    ├── hooks/useApiData.ts    # Fetch-on-mount hook (loading/error/data)
    ├── constants/site.ts      # Shared site details, nav links, focus areas, values
    ├── components/            # Shared layout & UI components
    │   ├── Layout.tsx         # Page shell (starfield, navbar, outlet, footer)
    │   ├── Navbar.tsx         # Responsive nav + mobile menu
    │   ├── Footer.tsx         # Site footer with links/contact info
    │   ├── Button.tsx         # Shared button styles + loading state
    │   ├── PageHeader.tsx     # Reusable page hero/header block
    │   ├── ScrollToTop.tsx    # Scroll restoration on route change
    │   ├── Starfield.tsx      # Animated star background
    │   └── ui/
    │       ├── FormField.tsx  # TextField, TextAreaField, SelectField
    │       └── ApiMessage.tsx # Error/info alert
    └── features/              # Feature-based modules (page + feature components)
        ├── home/              # Home.tsx, Hero.tsx, QuoteSection.tsx
        ├── about/             # About.tsx
        ├── services/          # Services.tsx (API-driven)
        ├── journal/           # Journal.tsx, JournalArticle.tsx (API-driven)
        ├── contact/           # Contact.tsx (API-driven form)
        └── booking/           # Book.tsx, BookingModal.tsx (API-driven form)
```

## Routing
Defined in `src/App.tsx` (wrapped by `Layout`):

| Path | Page | Notes |
|---|---|---|
| `/` | → redirects to `/home` | index redirect |
| `/home` | Home | Hero + founder quote |
| `/about` | About | Story, mission, values, location |
| `/services` | Services | Fetches `/api/v1/services` + "how we work" |
| `/journal` | Journal | Fetches `/api/v1/journal` |
| `/journal/:id` | JournalArticle | Fetches `/api/v1/journal/{id}` |
| `/contact` | Contact | Contact info + enquiry form (POST `/api/v1/contact`) |
| `/book` | Book | Consultation CTA + booking modal (POST `/api/v1/consultation`) |
| `*` | → redirects to `/home` | fallback |

## Key UI/Feature Behavior

### Layout & branding
- `Layout` composes a fixed starfield background, `Navbar`, routed page content (`Outlet`), and `Footer`.
- Shared brand details (name, founder, email, phone, address, hours, tagline) live in `constants/site.ts` and are reused across navbar, footer, about, contact, and booking modules.
- Branding: "Viswa Agency" wordmark, dark theme, ocean-accent palette (`ocean-*` colors in Tailwind config), glass-like cards (`liquid-glass`), glow effects.

### Home
- Full-screen hero with an autoplay looping background video and headline: *"Strategy. Execution. Impact."*
- Founder quote section with scroll-based animated cloud/parallax effect.

### Services
- Fetches services from `GET /api/v1/services` via `useApiData`, with loading/error states.
- Renders each service's image, tagline, description, and bullet points from the API.
- Includes a 3-step process strip (`processSteps` in `constants/site.ts`).

### Journal
- Fetches entries from `GET /api/v1/journal` via `useApiData`, with loading/error states.
- Cards display category, title, excerpt, project, month/year, read time, and cover image.
- "Read article" links to `/journal/:id`, which fetches `GET /api/v1/journal/{id}` and renders the article content safely as React text (no raw HTML injection).

### Contact
- Displays contact details from `constants/site.ts`.
- Controlled enquiry form (name, email, company, optional phone, optional monthly budget range, message) submits `POST /api/v1/contact`.
- Shows loading state, backend 422 field/validation errors, general API errors, and a success confirmation with "Send another message".

### Book a consultation / Booking modal
- `/book` presents consultation focus areas (`consultationFocus` in `constants/site.ts`) and opens `BookingModal`.
- `BookingModal` submits `POST /api/v1/consultation` with name, company, email, phone, preferred date, focus areas, and message.
- Handles loading, validation/field errors, API errors, and local confirmation state; Escape-to-close and body scroll locking are supported.
- Modal state resets each time it is opened.

## Data & Backend Integration
- **API client:** `src/api/client.ts` defines `api` methods for all public endpoints and throws `ApiError` (status + snake_case field errors) on non-2xx responses or network failures.
- **Types:** `src/types/api.ts` mirrors backend DTOs (`id`, snake_case fields).
- **Dev proxy:** `vite.config.ts` proxies `/api` to `http://localhost:8000`, matching the backend's `/api/v1/...` routes.
- Admin-only endpoints (`GET /api/v1/contact`, etc.) require `X-Api-Key` and are not called by the public UI.

## Styling Notes
- Tailwind is used for most layout/utility styling.
- Shared form input styling lives in `components/ui/FormField.tsx`; global utilities (`.liquid-glass`, `.text-glow`, `.button-glow`) live in `src/index.css`.
- Design is responsive (mobile menu, responsive grids/typography).

## Scripts
From `react/package.json`:
- `npm run dev` – start Vite dev server
- `npm run build` – type-check (`tsc -b`) and build for production
- `npm run preview` – preview production build
- `npm run lint` – run oxlint

## Build/Runtime Notes
- `index.html` title: "Viswa Agency | Digital Marketing".
- The app uses React 17's legacy render API (`ReactDOM.render`) rather than React 18's `createRoot`.
