# AGENTS.md — Summer (Movie Tracker)

## Project Overview
Full-stack movie tracking app. Users browse/search movies via TMDB, save them
to a personal watchlist, and get an AI-generated summary via Gemini.

## Stack
- Frontend: React + Vite, Tailwind CSS, React Router, Axios
- Backend: Node.js + Express, Mongoose (MongoDB)
- Auth: JWT + Google OAuth (Passport)
- External APIs: TMDB (movie data), Google Gemini (AI summaries)

## Setup
```bash

cd backend && npm install
npm run dev     


cd frontend && npm install
npm run dev      
```
Requires `.env` files in both `backend/` and `frontend/` (see `.env` for required keys — never commit these).

## Folder Structure
- `backend/src/Controller` — route handlers
- `backend/src/Models` — Mongoose schemas
- `backend/src/Routes` — Express routers
- `backend/src/middlewares` — auth middleware (VerifyToken, VerifyAdmin)
- `backend/src/services` — external API wrappers (GeminiService, tmdbService)
- `frontend/src/pages` — route-level components
- `frontend/src/components` — reusable UI components
- `frontend/src/context` — React Context (Auth, Movie, UI state)
- `frontend/src/services` — API call wrappers (tmdb.js)

## Conventions
- Backend controllers export named async functions (`exports.functionName`).
- Routes use `verifyToken` middleware for protected endpoints.
- Movie identity is keyed by `tmdbId`, not Mongo `_id`.
- Frontend state for movies lives in `MovieContext`, not local component state.
- Never hardcode API keys — always read from `.env` via `process.env` (backend)
  or `import.meta.env` (frontend, prefixed `VITE_`).
- Keep controller logic thin; put reusable API logic in `services/`.

## Testing
No automated test suite currently. Verify changes manually by running both
servers and checking the affected flow in the browser.

## What NOT to do
- Don't modify `.env` files or commit secrets.
- Don't introduce new state management libraries (Context API only).
- Don't change the `Movie` schema without checking `movieController.js` usage.
- Don't add features beyond what's explicitly requested in a given task.