# Viswa Agency – Project Overview

## Summary
This repository contains the web application for **Viswa Agency**, a digital marketing agency website. The project is split into two main parts:

- **`react/`** – the frontend (customer-facing website)
- **`backend/`** – the backend API and data layer

A separate documentation set is kept in this `md/` folder:

- `README.md` (this file) – high-level project overview
- `frontend.md` – frontend details
- `backend.md` – backend details

## What the Application Is
Viswa Agency’s site presents the agency’s brand, services, and thought-leadership content, and provides ways for potential clients to get in touch or book a consultation.

### Core user-facing goals
- Introduce the agency and its founder/mission
- Showcase marketing services
- Publish journal/insight content with article detail pages
- Collect contact/enquiry submissions
- Allow visitors to request/book a consultation

## High-Level Architecture

```text
Browser (React SPA)
   |
   |  HTTP (JSON)  -> /api/v1/* (Vite proxy in dev)
   v
ASP.NET Core Web API (backend)
   |   Controllers -> Services -> AppDbContext
   v
SQLite database (database/app.db)
```

- The **frontend** is a React + TypeScript single-page application built with Vite and styled with Tailwind CSS. It uses typed API client functions, shared constants, and feature-based folders.
- The **backend** is an ASP.NET Core (.NET) Web API using Entity Framework Core with a SQLite database, a service layer, request/response DTOs, API-key authentication for admin reads, CORS restrictions, and rate limiting on form submissions.
- The API exposes REST endpoints under `/api/v1/...` for services, testimonials, journal entries, contact messages, and consultation bookings. `GET /up` and `GET /health` are health checks.

## Repository Structure

```text
.
├── backend/    # ASP.NET Core API
├── react/      # React + Vite frontend
└── md/         # Project documentation (this folder)
```

## Integration Status
- The backend provides working API endpoints and seeds sample catalog data into SQLite on startup.
- The frontend fetches services and journal entries from `/api/v1/services` and `/api/v1/journal`, renders article details via `/api/v1/journal/{id}`, and submits contact/consultation forms to `/api/v1/contact` and `/api/v1/consultation`.
- API request and response types are shared in `react/src/types/api.ts` and aligned with backend DTOs in `backend/Dtos/`.
- Contact and consultation submissions are stored in SQLite; reading submitted messages requires the `X-Api-Key` header.

## Tech Stack (at a glance)

| Area | Technology |
|---|---|
| Frontend | React 17, TypeScript (strict), React Router v6, Vite, Tailwind CSS |
| Backend (active) | ASP.NET Core (.NET, net11.0), EF Core, SQLite |
| Data format | JSON (snake_case), UTC timestamps, `id` field |
| Dev tooling | Vite dev server + proxy, dotnet CLI/EF migrations |

## How to Run (local)

### Backend (API)
From `backend/`:
```bash
dotnet restore
dotnet run
```
- Applies migrations (including `AlignFrontendContract`) and seeds/refreshes sample catalog data automatically on startup.
- Uses SQLite at `backend/database/app.db` (configured in `appsettings.json`).
- Development API key for admin reads: `viswa-local-dev-key` (from `appsettings.Development.json`; override `Auth:ApiKey` in production).

### Frontend (web app)
From `react/`:
```bash
npm install
npm run dev
```
- Runs the Vite dev server (configured on port 5173).
- Proxies `/api` to `http://localhost:8000` for backend calls.

## Notes / Observations
- The frontend `README.md` now describes this project specifically; `md/` holds the full documentation set.
- Build artifacts (`react/dist/`, `backend/bin/`, `backend/obj/`) are ignored by git; the source of truth is `react/src/` and the backend `.cs` files.
