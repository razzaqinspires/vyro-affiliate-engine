# VYRO AFFILIATE ENGINE

AI-assisted affiliate content production foundation.

## Current release

- Foundation v0.1.0
- Daily production target: 15 videos
- Timezone: Asia/Jakarta
- Dashboard: Next.js (Vercel)
- API: Node.js + TypeScript
- Database: PostgreSQL + Prisma
- Shopee publishing: DISABLED until written authorization and documented official API scopes are verified.

## Safety boundary

This repository does not implement Shopee scraping, private endpoints, browser automation, or automated account interactions. Official publishing must remain disabled until Shopee authorization and exact API scopes for showcase reading, video upload, product attachment, and status/analytics are verified.

## Project structure

- `apps/dashboard`: Next.js dashboard starter
- `apps/api`: API starter and fail-closed Shopee publisher boundary
- `packages/contracts`: shared pipeline contracts
- `docs`: architecture, security, operations, roadmap, integration gate
- `docker-compose.yml`: local PostgreSQL and Redis

See docs for setup and deployment guidance.
