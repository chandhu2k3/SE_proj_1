# ADR-001: Multi-Tenancy via Shared Database with Tenant-Scoped Queries

## Status
Proposed

## Context
The platform must support multiple schools with strict data isolation. We considered several options:
1. Separate Database per Tenant
2. Shared Database, Separate Schema per Tenant
3. Shared Database, Shared Schema with Discriminator Column (`school_id`)

## Decision
We decided to use **Option 3: Shared Database, Shared Schema with Discriminator Column**.
Every tenant-bound table will include a `school_id` foreign key.

## Rationale
- **Simplicity:** Easier to manage a single database schema and migrations.
- **Cost:** Lower operational costs compared to multiple databases.
- **Scalability:** Sufficient for the target number of schools and users.

## Consequences
- **Security:** Requires disciplined implementation to ensure `school_id` is always filtered in queries.
- **Complexity:** Repository layer must consistently enforce tenant isolation.
