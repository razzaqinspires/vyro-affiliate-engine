# Architecture

Next.js dashboard on Vercel; Node.js API; PostgreSQL via Prisma; planned persistent BullMQ workers on Redis; provider adapters for text, image, video, voice, storage, and publishing.

Lifecycle: DISCOVERED -> SELECTED -> BRIEFED -> GENERATING -> RENDERED -> QC_PENDING -> APPROVED -> SCHEDULED -> PUBLISH_PENDING.

Production requirements: idempotency keys, deduplicated jobs, exponential retries, dead-letter queues, immutable audit events, account rate limits, timezone-aware daily quotas, signed media uploads, structured logs, metrics, and alerts.
