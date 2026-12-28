# Viswa Agency – Frontend (`react/`)

React + TypeScript + Vite + Tailwind CSS SPA for the Viswa Agency website.

## Structure
- `src/api/client.ts` – typed fetch client for `/api/v1` (throws `ApiError` with snake_case field errors)
- `src/types/api.ts` – API contract types
- `src/hooks/useApiData.ts` – data fetching hook with loading/error state
- `src/constants/site.ts` – shared site details, links, and static lists
- `src/components/` – shared layout & UI components (`ui/` holds form primitives and alerts)
- `src/features/` – feature modules (`home`, `about`, `services`, `journal`, `contact`, `booking`)

## Scripts
- `npm run dev` – start dev server on port 5173 (proxies `/api` to `http://localhost:8000`)
- `npm run build` – strict type-check and production build
- `npm run lint` – oxlint
- `npm run preview` – preview production build

See [`../md/frontend.md`](../md/frontend.md) for full documentation.
