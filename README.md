# VYRO AFFILIATE ENGINE

AI-assisted affiliate content operations for VYRO MEDIA. This monorepo is the control-plane foundation for product intake, content production, review, scheduling, and (only after explicit authorization) affiliate publishing.

## Release status

**Version:** 0.3.0  
**Dashboard:** https://vyro-affiliate-engine.vercel.app  
**Production deployment:** Vercel · previously confirmed READY  
**Primary branch:** main  
**Timezone:** Asia/Jakarta  
**Planned production capacity:** 15 videos/day

The dashboard is deployed. The API, PostgreSQL, Redis workers, authentication, and media storage are not yet deployed as production services. Dashboard counters remain planning placeholders, not live database metrics.

## What's implemented

- Responsive Next.js dashboard deployed on Vercel.
- Node.js + Express API with request IDs, JSON body limits, fixed-origin CORS, security headers, and structured error responses.
- Separate liveness and readiness endpoints. Liveness confirms the HTTP process responds; readiness deliberately returns HTTP 503 until database, queue, object storage, and authentication are provisioned and verified.
- Strict content and Shopee request validation. Content validation does not persist data.
- Fail-closed Shopee publisher that always returns HTTP 423 (Locked).
- Prisma data model for products, content jobs, assets, and audit events.
- Docker Compose for local PostgreSQL 16 and Redis 7.
- GitHub Actions CI for typecheck, tests, and builds.
- HTTP-level health endpoint tests.
- Dependabot weekly dependency update checks.
- Shared content lifecycle contracts and operational/security documentation.

## Not implemented yet

- Production API hosting, database provisioning, Redis/BullMQ workers, and object storage.
- User authentication, authorization, team roles, and persistent content CRUD.
- AI provider adapters, actual media generation/rendering, and content calendar.
- Live Shopee integration or automated posting.
- Live analytics and dashboard metrics.

## Project structure

- apps/dashboard — Next.js dashboard.
- apps/api — Express API, health checks, validation, and safety-gated publisher.
- apps/api/prisma — Prisma data model.
- packages/contracts — shared pipeline constants and types.
- docs — architecture, operations, security, integration gate, and roadmap.
- .github/workflows — CI.
- .github/dependabot.yml — dependency update automation.
- docker-compose.yml — local PostgreSQL and Redis services.

## Run locally

Requirements: Node.js 22+, npm 10+, and Docker.

1. Copy .env.example to .env and set local values.
2. Start local infrastructure: docker compose up -d
3. Install dependencies: npm install
4. Start the dashboard: npm run dev

The dashboard runs on http://localhost:3000. Start the API in another terminal with:

    npm run dev --workspace @vyro/api

The API defaults to http://localhost:4000.

## API endpoints

- GET /health — process liveness (HTTP 200).
- GET /health/ready — dependency readiness (HTTP 503 until required production dependencies are implemented and verified).
- GET /api/v1/status — service version and capability flags.
- POST /api/v1/content/validate — validate a content-job payload; response explicitly states persisted=false.
- POST /api/v1/publishing/shopee — always blocked with HTTP 423 until the official integration gate is cleared.

## Verification

GitHub Actions runs dependency installation, Rollup resolution checks, workspace typecheck, tests, and builds. API health tests exercise the live HTTP server and assert readiness remains fail-closed.

The previous Vercel dependency installation reported 13 vulnerabilities (4 moderate, 7 high, 2 critical). This report has not yet been remediated or re-audited. Review with npm audit, update affected dependencies deliberately, then commit a generated package lockfile before treating dependency health and reproducibility as resolved.

## Security and publishing policy

Shopee publishing is OFF by default and remains blocked in code. Do not use scraping, private endpoints, reverse engineering, browser automation, passwords, or session cookies. Credentials alone do not grant authorization. Any future connector must be based on written approval, current official documentation, explicitly authorized scopes, test evidence, quotas, and a kill switch.

Never commit .env files, API keys, cookies, access tokens, or account identifiers. See docs/SECURITY.md and docs/SHOPEE_INTEGRATION_GATE.md.

## Documentation

- docs/ARCHITECTURE.md
- docs/OPERATIONS.md
- docs/ROADMAP.md
- docs/SECURITY.md
- docs/SHOPEE_INTEGRATION_GATE.md

## Automation notes

- Dependabot opens dependency update pull requests; major-version updates require compatibility review and are not auto-merged.
- Vercel Preview builds are skipped for Dependabot branches to protect the Hobby build quota. GitHub Actions remains responsible for typecheck, tests, and production build verification on those pull requests.
- Main-branch pushes continue to trigger Production deployments.
