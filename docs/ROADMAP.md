# Roadmap

## Phase 0 — Foundation (implemented, 0.3.0)

Monorepo, deployed Next.js dashboard, Express API baseline, separate liveness/readiness checks, HTTP health tests, strict request validation, request IDs, CORS/security headers, Prisma schema, local PostgreSQL/Redis Compose, fail-closed Shopee publisher, GitHub CI, Dependabot, and documentation.

## Phase 1 — Product intake

Build manual/CSV import first. Verify authorized affiliate data access. Add provenance, normalization, validation, duplicate detection, and product lifecycle persistence.

## Phase 2 — AI content factory

Add provider adapters for scripts, hooks, captions, image, video, Indonesian voice, subtitles, and FFmpeg rendering. Add content-claim checks, source references, asset metadata, and generation cost tracking.

## Phase 3 — Scheduling and review

Build an Asia/Jakarta content calendar, the 15/day planning target, approval states, asset QC, duplicate prevention, and manual publishing handoff.

## Phase 4 — Official publishing

Remain disabled until written Shopee approval and current official API documentation have been reviewed. Verify showcase read, upload, product attachment, status, and analytics scopes separately. Require OAuth lifecycle, quotas, a kill switch, human approval, and audit trail.

## Phase 5 — Analytics

Add authorized impressions, clicks, conversions, commissions, and creative cohort analysis. Display only sourced, timestamped metrics.

## Release 0.3.0 limitations

The content validation endpoint does not persist data. The API readiness endpoint intentionally remains HTTP 503 until database, queue, object storage, and authentication are implemented and verified. The API and database are not production-hosted. Authentication, background queues, media rendering, and live analytics remain future work.
