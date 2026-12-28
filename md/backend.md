# Backend Documentation (`backend/`)

## Overview
The backend provides a REST JSON API for the Viswa Agency website. The **active backend** is an **ASP.NET Core Web API** (project name: `ViswaAgency.Api`) using **Entity Framework Core** with a **SQLite database**. It exposes endpoints for services, testimonials, journal entries, contact form submissions, and consultation bookings.

## Tech Stack (active API)
- **Framework:** ASP.NET Core Web API (`Microsoft.NET.Sdk.Web`, `net11.0`)
- **ORM:** Entity Framework Core 11 (Sqlite provider)
- **Database:** SQLite (file-based, `database/app.db` by default)
- **JSON:** System.Text.Json with `snake_case` property naming and a custom UTC `DateTime` converter
- **Routing:** Shared `api/v1` prefix via `ApiRoutePrefixConvention`, `{id:length(24)}` constraints
- **Auth:** `X-Api-Key` authentication scheme for admin read endpoints
- **CORS:** origin allowlist from `Cors:AllowedOrigins` (default `http://localhost:5173`)
- **Rate limiting:** fixed-window limiter (`submissions`, 5 requests/minute/IP) on POST form endpoints

## Project Structure (key files)

```text
backend/
├── Program.cs                       # App bootstrap, DI, CORS, auth, rate limiting, routing, migrate+seed
├── appsettings.json                 # Connection string, Auth:ApiKey, Cors:AllowedOrigins
├── appsettings.Development.json     # Local dev API key + EF SQL logging
├── ViswaAgency.Api.csproj
├── Controllers/Api/
│   ├── ServiceController.cs         # Services endpoints
│   ├── TestimonialController.cs     # Testimonials endpoint
│   ├── JournalController.cs         # Journal endpoints
│   ├── ContactController.cs         # Contact form submit/list
│   └── ConsultationController.cs    # Consultation booking submit/get
├── Services/                        # Application/service layer (per resource)
│   ├── ServiceCatalogService.cs
│   ├── JournalService.cs
│   ├── TestimonialService.cs
│   ├── ContactService.cs
│   └── ConsultationService.cs
├── Routing/
│   ├── ApiRoutePrefixConvention.cs  # Adds api/v1 prefix to API controller routes
│   └── ApiKeyAuthenticationHandler.cs
├── Data/
│   ├── AppDbContext.cs              # EF Core DbContext + table/column mapping
│   ├── DbSeeder.cs                  # Seeds/refreshes sample catalog content
│   └── IdGenerator.cs               # 12-byte hex (24-char) ID generator
├── Dtos/
│   ├── ServiceDto.cs, TestimonialDto.cs, JournalEntryDto.cs,
│   │   ContactMessageDto.cs, ConsultationDto.cs, ApiResponses.cs
│   ├── EntityMappings.cs            # Entity -> response DTO mapping
│   ├── ContactRequest.cs            # Contact POST validation model
│   ├── ConsultationRequest.cs       # Consultation POST validation model
│   └── ValidEmailAttribute.cs
├── Models/                          # Persistence entities + ITimestamped
├── Json/UtcDateTimeConverter.cs
├── Migrations/                      # EF Core migrations
└── database/app.db                  # SQLite database file (local)
```

## Application Startup Behavior (`Program.cs`)
1. Reads connection string `ConnectionStrings:Default` (defaults to `Data Source=database/app.db`) and resolves relative SQLite paths against the content root.
2. Registers controllers with `ApiRoutePrefixConvention` and JSON options:
   - `snake_case` property naming
   - custom `UtcDateTimeConverter`
3. Registers `AppDbContext` and scoped services for each resource.
4. Configures CORS policy `frontend` from `Cors:AllowedOrigins`.
5. Registers `ApiKey` authentication and authorization.
6. Configures rate limiting (`submissions`, 5 requests/minute/IP, HTTP 429 JSON response).
7. Customizes invalid-model-state responses to return **HTTP 422** with `{ "message": "...", "errors": { "field": ["..."] } }` (field names in snake_case).
8. Maps controllers, `GET /up`, and `GET /health` (both return `"OK"`).
9. On startup: applies pending EF Core migrations and runs `DbSeeder.SeedAsync` (refreshes sample catalog content only when needed; never modifies submitted messages/consultations).

## API Endpoints

Base prefix: `/api/v1` (applied by `ApiRoutePrefixConvention`). Public endpoints require no API key.

### Services
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/services` | List all services | `200` `ServiceDto[]` |
| GET | `/api/v1/services/featured` | List featured services | `200` `ServiceDto[]` |
| GET | `/api/v1/services/{id:length(24)}` | Get a service by id | `200` `ServiceDto` or `404` |

### Testimonials
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/testimonials` | List all testimonials | `200` `TestimonialDto[]` |

### Journal
| Method | Route | Description | Response |
|---|---|---|---|
| GET | `/api/v1/journal` | List all journal entries (newest first) | `200` `JournalEntryDto[]` |
| GET | `/api/v1/journal/{id:length(24)}` | Get a journal entry by id | `200` `JournalEntryDto` or `404` |

### Contact
| Method | Route | Auth | Description | Response |
|---|---|---|---|---|
| POST | `/api/v1/contact` | public, rate-limited | Submit a contact message | `201` `{ "message": "Message sent successfully", "data": { ... } }` with `Location` header |
| GET | `/api/v1/contact` | `X-Api-Key` | List contact messages | `200` `ContactMessageDto[]` |
| GET | `/api/v1/contact/{id:length(24)}` | `X-Api-Key` | Get a contact message | `200` `ContactMessageDto` or `404` |

**POST body (`ContactRequest`):**
- `name` (required, max 255)
- `email` (required, valid email, max 255)
- `phone` (optional, max 20)
- `company` (optional, max 255)
- `budget` (optional, max 100)
- `message` (required)
- `service_interest` (optional, max 255)

### Consultations
| Method | Route | Auth | Description | Response |
|---|---|---|---|---|
| POST | `/api/v1/consultation` | public, rate-limited | Book a consultation | `201` `{ "message": "Consultation booked successfully", "data": { ... } }` with `Location` header |
| GET | `/api/v1/consultation/{id:length(24)}` | `X-Api-Key` | Get a consultation | `200` `ConsultationDto` or `404` |

**POST body (`ConsultationRequest`):**
- `name` (required, max 255)
- `company` (optional, max 255)
- `email` (required, valid email, max 255)
- `phone` (optional, max 20)
- `preferred_date` (optional, datetime)
- `focus_areas` (optional, max 10 strings)
- `message` (optional, max 2000)

### Health
| Method | Route | Description |
|---|---|---|
| GET | `/up`, `/health` | Health check, returns `"OK"` |

## Data Model

All primary content entities use a string `Id` mapped to the DB `_id` column, generated as a 24-character lowercase hex value (`IdGenerator.NewId()`). API responses expose `id` via response DTOs (not raw entities), so persistence column names stay out of the JSON contract. Timestamped entities implement `ITimestamped` and are auto-stamped on save (UTC).

### Entities / tables
- **services** (`Service`): name, tagline, description, points (JSON TEXT list), price, duration, category, image, featured, timestamps.
- **testimonials** (`Testimonial`): name, quote, rating, image, service, date, timestamps.
- **journal_entries** (`JournalEntry`): title, excerpt, content, author, category, read_time, project, published_at, image, tags (JSON TEXT list), timestamps.
- **contact_messages** (`ContactMessage`): name, email, phone, company, budget, message, service_interest, read, timestamps.
- **consultations** (`Consultation`): name, company, email, phone, preferred_date, focus_areas (JSON TEXT list), message, timestamps.
- **users** (`User`): integer id, name, unique email, password, remember_token, email_verified_at, timestamps (no auth/user endpoints exposed).

## Seeding
On startup, `DbSeeder` refreshes sample catalog data when services are empty or still use the old schema:
- 6 services matching the frontend offerings (tagline, points, Unsplash image URLs, featured flags)
- 6 journal entries matching the frontend cards (category, read_time, project, content, tags)
- 2 testimonials

Submitted `contact_messages` and `consultations` are preserved.

## Validation, Auth & Error Handling
- DTOs use data annotations (`[Required]`, `[StringLength]`, `[MaxLength]`, custom `[ValidEmail]`).
- Invalid requests return `422 Unprocessable Entity` with `message` and per-field `errors` map (snake_case).
- Admin endpoints require header `X-Api-Key` matching `Auth:ApiKey`; missing/invalid keys return `401`.
- Form POST endpoints are limited to 5 requests/minute per IP; excess requests return `429` with `{ "message": "..." }`.
- Lookups for missing resources return `404 Not Found`.

## Configuration
`appsettings.json`:
- `ConnectionStrings:Default`: `Data Source=database/app.db`
- `Auth:ApiKey`: empty by default (denies all admin reads until configured)
- `Cors:AllowedOrigins`: `["http://localhost:5173"]` (can contain `"*"` for open dev CORS)
- Logging: default Information, ASP.NET/EF warnings reduced.

`appsettings.Development.json` sets `Auth:ApiKey` to `viswa-local-dev-key` for local development. In production, supply a strong key via environment variable `Auth__ApiKey` (or secrets manager) and set `Cors__AllowedOrigins__0` to the production origin.

## How to Run
From `backend/`:
```bash
dotnet restore
dotnet run
```
The API starts on `http://localhost:8000` (Development profile), applies migrations, seeds data, and serves endpoints.

## Notable Gaps / Observations
- No user accounts/roles yet (`ApiKey` protects admin reads only); `User` model/table exists but no auth/user endpoints.
- No pagination/filtering on list endpoints.
- Migrations run automatically on startup (convenient for local dev; use a dedicated migration step in production).
