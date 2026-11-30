# Snip

Snip is a full-stack URL shortener. It provides a React interface for creating,
listing, copying, deleting, and opening short links, backed by an Express API
and PostgreSQL database.

The repository is split into npm workspaces:

- `apps/web` - React and Vite frontend
- `apps/api` - Express API
- `packages/shared` - Shared Zod schemas

## Features

- Create short links from long URLs
- List links in reverse creation order
- Copy short links to the clipboard
- Delete links
- Redirect short codes to their original URLs
- Validate API requests and responses with Zod

## Requirements

- Node.js 20.6 or newer
- npm
- PostgreSQL

## Local setup

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Create the API environment file:

   ```bash
   cp apps/api/.env.example apps/api/.env
   ```

   Set `DATABASE_URL` in `apps/api/.env` to a PostgreSQL database you control:

   ```dotenv
   DATABASE_URL=postgres://user:password@localhost:5432/snip
   PUBLIC_BASE_URL=http://localhost:3000
   PORT=3000
   ```

3. Apply the database migration and add the local development user:

   ```bash
   psql "$DATABASE_URL" -f apps/api/migrations/001_initial.sql
   psql "$DATABASE_URL" -f apps/api/seeds/dev.sql
   ```

   The migration commands may need to run from the repository root. If
   `DATABASE_URL` is not exported as a shell variable, pass its connection
   string directly in place of `"$DATABASE_URL"`.

4. Start the API:

   ```bash
   npm run dev:api
   ```

   The API listens on `http://localhost:3000`.

5. In a second terminal, start the web app:

   ```bash
   npm run dev:web
   ```

   Open `http://localhost:5173`. Vite proxies `/api` requests to the API on port
   3000.

## Available commands

Run commands from the repository root.

| Command | Description |
| --- | --- |
| `npm run dev:api` | Start the API with Node watch mode |
| `npm run dev:web` | Start the Vite development server |
| `npm run build` | Build all workspaces |
| `npm test --workspace=@repo/web` | Run frontend and API client tests |
| `npm run lint --workspace=@repo/web` | Lint the web workspace |

## API routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API health |
| `GET` | `/api/links` | List links for the development user |
| `POST` | `/api/links` | Create a short link |
| `DELETE` | `/api/links/:linkId` | Delete a link |
| `GET` | `/:code` | Redirect to the original URL |
