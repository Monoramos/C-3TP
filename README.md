# PinsR’us (C-3TP)

PinsR’us is a full-stack enamel pin storefront. Shoppers can browse pins by category, view product details, register and edit a profile, and manage a saved cart after signing in. Signed-in shoppers can place orders and view their order history.

[Visit the PinsR’us storefront](https://c3tp-production.up.railway.app/)

## Run locally

Use Node.js 26.x and npm. From the repository root, install the dependencies and copy the example environment file.

```sh
npm ci
cp server/.env.example server/.env
```

Replace the placeholder `SESSION_SECRET` in `server/.env` with a random value. Then start the client and server together.

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite forwards `/api` requests to Express on port `3000`. The server creates the SQLite database at `server/db/app.db` on startup.

To build the client and serve it through Express, run `npm run build` followed by `npm start`, then open [http://localhost:3000](http://localhost:3000).

## Project structure

- `client/` contains the React storefront, built with Vite, and the product catalog.
- `server/` contains the Express API and the SQLite database setup for accounts, sessions, and carts.
- `docs/` contains layout notes and the [application architecture report](docs/application.md), which covers API routes, database tables, and request flow.

## Contributors

- Ramon Ramos
- Durand Dyer-branch
- Michael White
