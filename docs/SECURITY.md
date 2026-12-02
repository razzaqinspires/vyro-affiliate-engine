# Security baseline

## Active controls in release 0.2.0

- Helmet security headers and disabled Express powered-by header.
- CORS is restricted to the configured dashboard origin; credentials are not enabled.
- JSON request bodies are limited to 256 KB.
- Content and publishing requests are validated with strict Zod schemas.
- Every request receives a server-generated X-Request-ID.
- API responses are marked no-store.
- Unexpected server errors do not expose stack traces or internal error details.
- Shopee publisher remains fail-closed and returns HTTP 423.

## Required before production API exposure

Authentication and authorization, CSRF protection where cookie sessions are used, rate limiting, abuse monitoring, structured audit logging, secret-manager integration, encrypted credentials, signed private media URLs, upload scanning, backup/restore tests, and operational alerts are not yet implemented.

Never commit env files, keys, access tokens, cookies, or account identifiers. Use least-privilege credentials, rotate secrets, and avoid logging request bodies or secrets. Do not automate with user passwords or session cookies.

CORS is a browser policy, not authentication. The API must not be exposed as a trusted multi-user service until identity, authorization, and rate limits are implemented.
