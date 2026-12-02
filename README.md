# VYRO AFFILIATE ENGINE

AI-assisted affiliate content operations for VYRO MEDIA. This repository is a monorepo foundation for product intake, content production, review, scheduling, and (only after explicit authorization) affiliate publishing.

## Release status

**Version:** 0.2.0  
**Dashboard:** https://vyro-affiliate-engine.vercel.app  
**Production deployment:** Vercel · READY  
**Primary branch:** main  
**Timezone:** Asia/Jakarta  
**Planned production capacity:** 15 videos/day

The dashboard is deployed. The API, PostgreSQL, Redis workers, and media storage are not yet deployed as production services. Dashboard counters are planning placeholders, not live database metrics.

## What is implemented

- Redesigned responsive Next.js dashboard deployed on Vercel.
- Node.js + Express API foundation.
- Request ID middleware, JSON body size limit, fixed-origin CORS, security headers, 404/error responses.
- Strict content and Shopee request validation; content validation does not persist data.
- Fail-closed Shopee publisher that always returns HTTP 423 (Locked).
- Prisma data model for products, content jobs, assets, and audit events.
- Docker Compose for local PostgreSQL 16 and Redis 7.
- GitHub Actions CI for typecheck, tests, and builds.
- Dependabot weekly dependency update checks.
- Shared content lifecycle contracts and project documentation.
- Root dependency override for Rollup 4.69.2 after CI encountered a 404 for the 4.69.3 tarball.

## Not implemented yet

- Production API hosting, database provisioning, Redis/BullMQ workers, and object storage.
- User authentication, authorization, team roles, and persistent content CRUD.
- AI provider adapters, actual media generation/rendering, and content calendar.
- Live Shopee integration or automated posting.
- Live analytics and dashboard metrics.

## Project structure

- apps/dashboard — Next.js dashboard.
- apps/api — Express API and safety-gated publisher.
- apps/api/prisma — Prisma data model.
- packages/contracts — shared pipeline constants and types.
- docs — architecture, operations, security, integration gate, and roadmap.
- .github/workflows — CI.
- .github/dependabot.yml — dependency update automation.
- docker-compose.yml — local PostgreSQL and Redis services.

## Run locally

Requirements: Node.js 22+, npm 10+, and Docker.

1. Copy .env.example to .env and set local values.
2. Start local infrastructure:

   docker compose up -d

3. Install dependencies:

   npm install

4. Start the dashboard:

   npm run dev

The dashboard runs on http://localhost:3000. The API can be started in another terminal with:

   npm run dev --workspace @vyro/api

The API defaults to http://localhost:4000.

## API endpoints

- GET /health — process liveness.
- GET /api/v1/status — service version and capability flags.
- POST /api/v1/content/validate — validate a content-job payload; response explicitly states persisted=false.
- POST /api/v1/publishing/shopee — always blocked with HTTP 423 until the official integration gate is cleared.

## Verification

GitHub Actions runs dependency installation, Rollup resolution checks, workspace typecheck, tests, and builds.

The first Vercel dependency installation reported 13 vulnerabilities (4 moderate, 7 high, 2 critical). That report has not yet been remediated or re-audited. Review with npm audit, update affected dependencies deliberately, then commit the generated package lockfile before treating dependency health and reproducibility as resolved.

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
- Vercel Preview builds are skipped for `dependabot/*` branches to protect the Hobby build quota. GitHub Actions remains responsible for typecheck, tests, and production build verification on those pull requests.
- Main-branch pushes continue to trigger Production deployments.
