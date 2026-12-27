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
- Publish journal/insight content
- Collect contact/enquiry submissions
- Allow visitors to request/book a consultation

## High-Level Architecture

```text
Browser (React SPA)
   |
   |  HTTP (JSON)  -> /api/v1/*
   v
ASP.NET Core Web API (backend)
   |
   v
SQLite database (database/app.db)
```

- The **frontend** is a React + TypeScript single-page application built with Vite and styled with Tailwind CSS.
- The **backend** is an ASP.NET Core (.NET) Web API using Entity Framework Core with a SQLite database.
- The API exposes REST endpoints under `/api/v1/...` for services, testimonials, journal entries, contact messages, and consultation bookings.

## Repository Structure

```text
.
├── backend/    # ASP.NET Core API (+ some legacy Laravel scaffold files present)
├── react/      # React + Vite frontend
└── md/         # Project documentation (this folder)
```

## Current Integration Status (important)
- The backend provides working API endpoints and seeds sample data into SQLite on startup.
- The frontend currently renders most content as **static/in-component data** (hardcoded service lists, journal posts, etc.) and its forms (contact/booking) show local success states without posting to the backend API.
- The frontend Vite dev server is configured to proxy `/api` requests to `http://localhost:8000`, which matches the intended local backend integration point, but the UI fetch/submit wiring to those endpoints is not implemented yet.

## Tech Stack (at a glance)

| Area | Technology |
|---|---|
| Frontend | React 17, TypeScript, React Router v6, Vite, Tailwind CSS |
| Backend (active) | ASP.NET Core (.NET, net11.0), EF Core, SQLite |
| Data format | JSON (snake_case), UTC timestamps |
| Dev tooling | Vite dev server + proxy, dotnet CLI/EF migrations |

## How to Run (local)

### Backend (API)
From `backend/`:
```bash
dotnet restore
dotnet run
```
- Applies migrations and seeds sample data automatically on startup.
- Uses SQLite at `backend/database/app.db` (configured in `appsettings.json`).

### Frontend (web app)
From `react/`:
```bash
npm install
npm run dev
```
- Runs the Vite dev server (configured on port 5173).
- Proxies `/api` to `http://localhost:8000` for backend calls.

## Notes / Observations
- The `backend/` folder also contains Laravel/PHP scaffold files (e.g., `composer.json`, `artisan`, `app/`, `routes/api.php`) alongside the active .NET API. The active, runnable backend for this app is the **ASP.NET Core** project (`Program.cs`, `ViswaAgency.Api.csproj`, `Controllers/Api`).
- The React `README.md` and `backend/README.md` are default framework templates and do not describe this project specifically; this `md/` folder is the project-specific documentation.
- There is a built `react/dist/` and `backend/bin/obj` artifacts present in the workspace; source of truth is the `react/src` and backend source files.
