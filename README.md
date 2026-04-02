# MSMP — Multi-tenant School Management Platform

## Subsystems
1. **School Management:** Multi-tenant school registration, onboarding, and institutional data management.
2. **Persona Management:** Role-based identity, access control, and persona-specific dashboards.

## Tech Stack
- **Frontend:** Next.js (TypeScript, Vanilla CSS)
- **Backend:** Spring Boot (Java 21, Maven)
- **Database:** PostgreSQL 16
- **Caching:** Redis 7
- **Search:** Apache Lucene (via Hibernate Search)
- **Security:** JWT Authentication

## Setup Instructions

### Prerequisites
- Docker & Docker Compose
- Java 21 (optional, if running locally)
- Node.js 22 (optional, if running locally)

### Running with Docker
```bash
docker-compose up --build
```

### Access
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/v1`
- Default Super Admin: `superadmin@msmp.com` / `superadmin123`

## Implementation Details
- **Multi-tenancy:** Shared database with `school_id` discriminator (ADR-001).
- **Security:** Stateless JWT authentication with role-based access control.
- **Search:** Full-text search implemented using Hibernate Search + Lucene.
- **Performance:** Redis caching implemented for schools and dashboard aggregates.
