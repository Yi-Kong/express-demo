# Express + Drizzle (MySQL)

## Setup
- Install dependencies: `npm install`
- Copy `.env.example` to `.env` and set MySQL credentials.
- Generate migrations from schema: `npm run db:generate`
- Apply schema to database: `npm run db:push`
- Start dev server: `npm run dev` (or `npm start`)

## Project structure (MVC)
- `src/index.js` – entrypoint, loads env and starts server.
- `src/app.js` – Express app, middleware, and route mounting.
- `src/routes` – route definitions (`users` mounted at `/users`).
- `src/controllers` – request handlers.
- `src/services` – business/data layer using Drizzle.
- `src/db` – Drizzle schema and MySQL pool.

## Endpoints
- `GET /demo` – demo endpoint returning a simple JSON payload.
