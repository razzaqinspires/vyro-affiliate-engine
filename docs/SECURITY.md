# Security baseline

Never commit env files, keys, access tokens, cookies, or account identifiers. Use a production secret manager and least-privilege scopes. Shopee publishing remains disabled. Encrypt tokens at rest, rotate credentials, validate inputs, add authentication/CSRF/secure cookies/rate limits before public exposure, keep media private, scan uploads, and audit actions without recording secrets. Do not automate with user passwords or session cookies.
