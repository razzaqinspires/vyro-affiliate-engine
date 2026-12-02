# Operations

## Current deployment

The Next.js dashboard is deployed on Vercel:

- Project: vyro-affiliate-engine
- Production URL: https://vyro-affiliate-engine.vercel.app
- Git source: main branch
- Dashboard root: apps/dashboard

Pushes to main trigger a Vercel deployment. GitHub Actions separately runs workspace typecheck, tests, and build.

## Local development

Requirements: Node.js 22+, npm 10+, Docker.

1. Copy .env.example to .env.
2. Start PostgreSQL and Redis with docker compose up -d.
3. Install dependencies using npm install.
4. Run the dashboard with npm run dev.
5. Run the API separately with npm run dev --workspace @vyro/api.

The API defaults to port 4000. Set APP_URL to the dashboard origin used by the browser.

## Production status and boundaries

Only the dashboard is deployed. The API, managed PostgreSQL, Redis/BullMQ workers, object storage, and scheduled jobs are not provisioned as production services. Dashboard values are static foundation indicators, not live telemetry.

Before production API rollout:

- Provision a persistent Node.js host and set environment variables.
- Provision managed PostgreSQL and Redis.
- Configure Prisma generation and reviewed database migrations.
- Add authentication, authorization, rate limits, monitoring, and backups.
- Store media in private object storage and use signed access URLs.
- Run an end-to-end validation and rollback test.
- Keep Shopee publishing disabled until its integration gate is cleared.

Do not use Vercel request functions for long-running video renders. Rendering and queue workers need a persistent job-processing environment.
