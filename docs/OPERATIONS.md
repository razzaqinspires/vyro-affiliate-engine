# Operations

## Runtime

- Node.js 22 or newer.
- npm 10 or newer.
- Local PostgreSQL 16 and Redis 7 through Docker Compose.
- Dashboard: Next.js on Vercel.
- API: Express, default port 4000.

## Health checks

- GET /health is a liveness probe. HTTP 200 means the API process is responding; it does not prove dependencies are available.
- GET /health/ready is a readiness probe. It currently returns HTTP 503 with explicit not_configured checks for database, queue, object storage, and authentication. This is intentional until real dependency connections and verification are implemented.
- Do not configure an orchestrator to treat /health as a readiness check.

## Local startup

1. Copy .env.example to .env and provide local-only values.
2. Run docker compose up -d.
3. Run npm install.
4. Run npm run dev for the dashboard.
5. In another terminal, run npm run dev --workspace @vyro/api.

## Verification

Run npm run typecheck, npm test, and npm run build from the repository root. GitHub Actions executes these checks on pushes to main and pull requests.

## Production guardrails

- Dashboard deployment does not mean the API or database is deployed.
- Keep Shopee publishing disabled until written authorization and official API scope verification are complete.
- Never store credentials in source control or logs.
- Dashboard metrics are placeholders until backed by persisted, timestamped records.
