# Viswa Agency – Landing Page & API

Official web application for **Viswa Agency**, a data-driven digital marketing agency founded by Kasi Viswanath.

The website presents the agency's story, services, and insights, and lets visitors send enquiries or request a free 30-minute consultation.

## Repository

- **Remote:** https://github.com/Rasul1782000/Viswa-Agency---Landing-page.git
- **Branch:** `main`

## Documentation

Project-specific documentation lives in the [`md/`](md/README.md) folder:

| Document | Description |
|---|---|
| [`md/README.md`](md/README.md) | Main project overview, architecture, and local setup |
| [`md/frontend.md`](md/frontend.md) | Frontend (`react/`) structure, pages, styling, and behavior |
| [`md/backend.md`](md/backend.md) | Backend (`backend/`) API endpoints, data model, and config |

## Project Structure

```text
.
├── react/     # React + TypeScript + Vite + Tailwind CSS frontend
├── backend/   # ASP.NET Core (.NET) REST API with EF Core + SQLite
└── md/        # Project documentation
```

## Quick Start

### Backend API
```bash
cd backend
dotnet restore
dotnet run
```
The API listens on `http://localhost:8000` (see `backend/Properties/launchSettings.json`), applies EF migrations, and seeds sample data on startup into `backend/database/app.db` (created automatically; ignored by git).

Endpoints are under `/api/v1/` (services, testimonials, journal, contact, consultation) plus `GET /up` for health.

### Frontend
```bash
cd react
npm install
npm run dev
```
The Vite dev server runs on port `5173` and proxies `/api` to `http://localhost:8000`.

> The frontend currently renders static content and uses local form success states; wiring the UI to the live backend endpoints is the next integration step. See [`md/README.md`](md/README.md) for details.

## Tech Stack

| Part | Stack |
|---|---|
| Frontend | React 17, TypeScript, React Router v6, Vite, Tailwind CSS |
| Backend | ASP.NET Core (.NET 11), Entity Framework Core, SQLite |
| Docs | Markdown (`md/`) |

> **Note:** `backend/` also contains legacy Laravel/PHP scaffold files from the initial commit. The active backend is the ASP.NET Core API described in [`md/backend.md`](md/backend.md).
