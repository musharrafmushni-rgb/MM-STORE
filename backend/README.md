# MM STORE — Backend API (Phase 02, Step 01)

Standalone Node.js and Express.js backend foundation for **MM STORE**.

## Scope (Step 01)

- Express.js application with ES Modules (`"type": "module"`)
- Environment validation via `dotenv`
- Security headers (`helmet`), explicit origin allowlist (`cors`), JSON/URL-encoded parsing, request logging (`morgan`)
- Centralized 404 and error handling middleware
- Versioned base path: `/api/v1`
- Automated tests using Node.js built-in test runner and Supertest

Database connectivity (PostgreSQL/Prisma), authentication, and catalog endpoints are intentionally deferred to upcoming steps.

## Environment Variables

Copy `.env.example` to `.env` and adjust values if needed:

- `PORT` — HTTP server port (default: `5000`)
- `NODE_ENV` — `development`, `test`, or `production`
- `CLIENT_URL` — Allowed frontend origin(s), comma-separated (default: `http://localhost:5173`)

## Scripts

```bash
npm run dev    # Start development server with nodemon
npm start      # Start server with node
npm test       # Run automated tests via node --test
```

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Basic API running confirmation |
| `GET` | `/api/v1/health` | API server health check (dynamic ISO timestamp) |
