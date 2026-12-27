# Backend Documentation (`backend/`)

## Overview
The backend provides a REST JSON API for the Viswa Agency website. The **active backend** is an **ASP.NET Core Web API** (project name: `ViswaAgency.Api`) using **Entity Framework Core** with a **SQLite** database. It exposes endpoints for services, testimonials, journal entries, contact form submissions, and consultation bookings.

> **Note:** The `backend/` folder also contains a Laravel/PHP scaffold (e.g., `artisan`, `composer.json`, `app/Http/Controllers/Api`, `routes/api.php`, `config/`). These appear to be legacy/template remnants and are not the active runtime for the .NET API described below. The source of truth for the running backend is `Program.cs`, `ViswaAgency.Api.csproj`, the C# `Controllers/`, `Data/`, `Models/`, and `Dtos/`.

## Tech Stack (active API)
- **Framework:** ASP.NET Core Web API (`Microsoft.NET.Sdk.Web`)
- **Target framework:** `net11.0` (per `ViswaAgency.Api.csproj`)
- **ORM:** Entity Framework Core 11 (Sqlite provider)
- **Database:** SQLite (file-based, `database/app.db` by default)
- **JSON:** System.Text.Json with `snake_case` property naming and a custom UTC `DateTime` converter
- **CORS:** permissive policy (`AllowAnyOrigin/AnyHeader/AnyMethod`) named `frontend`

## Project Structure (key files)

```text
backend/
├── Program.cs                       # App bootstrap, DI, CORS, JSON, routing, migrate+seed
├── appsettings.json                 # Connection string + logging
├── ViswaAgency.Api.csproj           # .NET project definition
├── Controllers/Api/
│   ├── ServiceController.cs         # Services endpoints
│   ├── TestimonialController.cs     # Testimonials endpoint
│   ├── JournalController.cs         # Journal endpoints
│   ├── ContactController.cs         # Contact form submit/list
│   └── ConsultationController.cs    # Consultation booking submit
├── Data/
│   ├── AppDbContext.cs              # EF Core DbContext + table/column mapping
│   ├── DbSeeder.cs                  # Seeds sample services/testimonials/journal
│   └── IdGenerator.cs               # 12-byte hex ID generator
├── Dtos/
│   ├── ContactRequest.cs            # Contact POST validation model
│   ├── ConsultationRequest.cs       # Consultation POST validation model
│   └── ValidEmailAttribute.cs       # Email validation attribute
├── Models/
│   ├── Service.cs
│   ├── Testimonial.cs
│   ├── JournalEntry.cs
│   ├── ContactMessage.cs
│   ├── Consultation.cs
│   ├── User.cs
│   └── ITimestamped.cs              # CreatedAt/UpdatedAt contract
├── Json/
│   └── UtcDateTimeConverter.cs      # Ensures DateTime serialized as UTC
├── Migrations/                      # EF Core migrations
├── database/app.db                  # SQLite database file (local)
└── routes/api.php                   # (Laravel remnant; not used by .NET API)
```

## Application Startup Behavior (`Program.cs`)
1. Reads connection string `ConnectionStrings:Default` (defaults to `Data Source=database/app.db`).
2. Resolves relative SQLite paths against the content root and ensures the database directory exists.
3. Registers controllers with JSON options:
   - `snake_case` property naming
   - custom `UtcDateTimeConverter`
4. Registers `AppDbContext` with SQLite.
5. Configures CORS policy `frontend` allowing any origin/header/method.
6. Customizes invalid-model-state responses to return **HTTP 422** with:
   ```json
   { "message": "...", "errors": { "field": ["..."] } }
   ```
7. Maps controllers and a health endpoint: `GET /up` → `"OK"`.
8. On startup: applies pending EF Core migrations (`MigrateAsync`) and runs `DbSeeder.SeedAsync`.

## API Endpoints

Base prefix: `/api/v1`

### Services
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/services` | List all services | `200` JSON array of services |
| GET | `/api/v1/services/featured` | List featured services | `200` JSON array |
| GET | `/api/v1/services/{id}` | Get a service by id | `200` service or `404` |

### Testimonials
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/testimonials` | List all testimonials | `200` JSON array |

### Journal
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/journal` | List all journal entries | `200` JSON array |
| GET | `/api/v1/journal/{id}` | Get a journal entry by id | `200` entry or `404` |

### Contact
| Method | Route | Description | Response |
|---|---|---|---|
| POST | `/api/v1/contact` | Submit a contact message | `201` `{ "message": "Message sent successfully", "data": { ... } }` |
| GET | `/api/v1/contact` | List contact messages | `200` JSON array |

**POST body (ContactRequest):**
- `name` (required, max 255)
- `email` (required, valid email, max 255)
- `phone` (optional, max 20)
- `message` (required)
- `service_interest` (optional, max 255) — note: JSON name follows snake_case

### Consultations
| Method | Route | Description | Response |
|---|---|---|---|
| POST | `/api/v1/consultation` | Book a consultation | `201` `{ "message": "Consultation booked successfully", "data": { ... } }` |

**POST body (ConsultationRequest):**
- `name` (required, max 255)
- `email` (required, valid email, max 255)
- `phone` (optional, max 20)
- `preferred_date` (optional, datetime)

### Health
| Method | Route | Description |
|---|---|---|
| GET | `/up` | Health check, returns `OK` |

## Data Model

All primary content entities use a string `_id` (JSON property) mapped to the DB `_id` column, generated as a 12-byte random hex value (`IdGenerator.NewId()`). Timestamped entities implement `ITimestamped` and are auto-stamped on save (`CreatedAt` on add, `UpdatedAt` on add/update, UTC).

### Entities / tables
- **services** (`Service`): name, description, price (real), duration (int), category, image, featured (bool), timestamps.
- **testimonials** (`Testimonial`): name, quote, rating (real), image, service, date, timestamps.
- **journal_entries** (`JournalEntry`): title, excerpt, content, author, published_at, image, tags (stored as JSON TEXT list), timestamps.
- **contact_messages** (`ContactMessage`): name, email, phone, message, service_interest, read (bool), timestamps.
- **consultations** (`Consultation`): name, email, phone, preferred_date, timestamps.
- **users** (`User`): integer id, name, unique email, password, remember_token, email_verified_at, timestamps (model/table exists; no auth controller/endpoints exposed).

## Seeding
On startup (when no services exist), the seeder inserts:
- 4 services (2 featured: "SEO & Content Strategy", "Paid Advertising"; plus Social Media Marketing, Email Marketing Automation)
- 2 testimonials
- 2 journal entries

## Validation & Error Handling
- DTOs use data annotations (`[Required]`, `[StringLength]`, custom `[ValidEmail]`).
- Invalid requests return `422 Unprocessable Entity` with a `message` and per-field `errors` map (field names serialized in snake_case).
- Lookups for missing resources return `404 Not Found`.

## Configuration
`appsettings.json`:
- `ConnectionStrings:Default`: `Data Source=database/app.db`
- Logging: default Information, ASP.NET/EF warnings reduced.

## How to Run
From `backend/`:
```bash
dotnet restore
dotnet run
```
The API starts (Kestrel; port depends on launch/profile/environment), applies migrations, seeds data, and serves endpoints. The frontend dev proxy is configured to target `http://localhost:8000`.

## Notable Gaps / Observations
- **No authentication/authorization** on endpoints (including `GET /api/v1/contact` which lists submitted messages, and POST endpoints).
- **CORS is fully open** (any origin). Fine for local dev; should be restricted for production.
- **No pagination/filtering** on list endpoints.
- **User model/table exists** but there are no auth/user endpoints.
- **Laravel files coexist** in the same folder (including a parallel `routes/api.php` defining similar routes) which can be confusing; the .NET API is the one wired to the React app's `/api` proxy.
- Build artifacts (`bin/`, `obj/`) and a local `database/app.db` are present in the workspace.
