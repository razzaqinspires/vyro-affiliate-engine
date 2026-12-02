# Architecture

## Current components

- Next.js dashboard deployed on Vercel.
- Express API foundation with health, status, content validation, and a fail-closed publishing route.
- Prisma schema for products, content jobs, media assets, and audit events.
- PostgreSQL and Redis services for local development through Docker Compose.
- Shared contracts package for pipeline stages and defaults.
- GitHub Actions CI and Dependabot dependency update checks.

## Intended lifecycle

DISCOVERED -> SELECTED -> BRIEFED -> GENERATING -> RENDERED -> QC_PENDING -> APPROVED -> SCHEDULED -> PUBLISH_PENDING -> PUBLISHED.

A publish transition must never occur without explicit human approval and an authorized platform connector.

## Production architecture target

Dashboard -> authenticated API -> PostgreSQL and Redis/BullMQ -> provider adapters -> private object storage -> review and scheduling -> authorized publishing adapter -> analytics.

Long-running render tasks belong in persistent workers, not request-bound serverless functions.

Production requirements include idempotency keys, deduplicated jobs, exponential retries, dead-letter queues, immutable audit events, account rate limits, timezone-aware daily quotas, signed media uploads, structured logs, metrics, alerts, backups, and restore drills.

## Current limitations

The API does not yet persist content jobs or connect to Redis. The dashboard uses static release-state indicators. Authentication, multi-user authorization, workers, AI providers, media storage, and analytics are not yet implemented.
