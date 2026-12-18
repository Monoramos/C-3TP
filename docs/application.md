# PinsR’Us Enamel Pin Shop (C-3TP) — Application Architecture Report

React client, Express REST API, and SQLite database

- **Team members** — Ramon Ramos, Michael White, Durand Dyer-Branch
- **Deployed site** — [PinsR’Us](https://c3tp-production.up.railway.app/)
- **GitHub repository** — [Monoramos/C-3TP](https://github.com/Monoramos/C-3TP)

## Architecture overview

```mermaid
flowchart LR
    client["Browser · React client<br/>Pages, AuthContext, and CartContext<br/>services/api.js calls fetch"]
    server["Express server<br/>app.js configures middleware and sessions<br/>Routes use requireLogin where needed<br/>Models contain prepared SQL"]
    database[("SQLite · server/db/app.db<br/>users, cart_items, sessions")]

    client -->|"/api/* requests with connect.sid when present"| server
    server -->|"JSON responses and session cookie on login"| client
    server -->|"Prepared SQL and session storage"| database
```

## 1. API endpoints

### Auth routes under `/api/auth`

| Method and path | Access | Request body | Responses |
| --- | --- | --- | --- |
| `POST /register` | Public | `firstName`, `lastName`, `email`, `password` | `201 { user }`, `400` validation error, or `409` email already in use |
| `POST /login` | Public | `email`, `password` | `200 { user }` with a session cookie, or `401` with a generic credential error |
| `GET /me` | Uses the session cookie | None | `200 { user }` or `401 { user: null }` |
| `PATCH /me` | Logged in | `firstName`, `lastName`, `email`, `address` | `200 { user }`, `400` validation error, `409` email already in use, or `401` |
| `POST /logout` | Uses the session cookie | None | `204` after destroying the session and clearing `connect.sid` |

### Cart routes under `/api/cart`

The cart router applies `requireLogin` to every route and returns `401` when the session has no user ID.

| Method and path | Request body | Responses |
| --- | --- | --- |
| `GET /` | None | `200 { items: [{ slug, quantity }] }` |
| `POST /items` | `slug`, `quantity` (defaults to `1`) | `200 { items }` or `400` for an invalid slug format or a quantity outside the whole-number range of 1 to 20 |
| `PATCH /items/:slug` | `quantity` | `200 { items }`, `400` for an invalid quantity, or `404` if the item is absent from the cart |
| `DELETE /items/:slug` | None | `200 { items }` or `404` if the item is absent from the cart |

### API conventions

- Every successful cart response contains the complete cart. `CartContext` replaces its items with the returned rows.
- API errors use `{ errors: ["message"] }`, including the JSON `404` for unknown API paths that reach the fallback and the JSON `500` for unexpected server errors. `GET /api/auth/me` uses `401 { user: null }` when it cannot resolve a session user.
- `publicUser()` sends the account ID, name, email, address, and membership date. It keeps the password hash server-side.
- After registration, the client redirects to the login page. The session starts on successful login.

## 2. Database structure

The default SQLite file is `server/db/app.db`. `DB_PATH` overrides the location. At startup, `server/db/database.js` enables foreign keys on the connection and runs `schema.sql`.

### `users`

| Column | Definition | Use |
| --- | --- | --- |
| `user_id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | Account ID stored in the session during login |
| `first_name`, `last_name` | `TEXT NOT NULL` | Name displayed in the client |
| `email` | `TEXT NOT NULL UNIQUE` | Trimmed and lowercased before storage |
| `password_hash` | `TEXT NOT NULL` | Bcrypt hash with a cost factor of 10 |
| `address` | Nullable `TEXT` | Editable on the profile page |
| `created_at` | `TEXT DEFAULT CURRENT_TIMESTAMP` | Exposed as `memberSince` and shown on the profile page |

### `cart_items`

| Column or constraint | Definition | Use |
| --- | --- | --- |
| `user_id` | `INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE` | Associates each row with an account and removes its cart rows when the account is deleted |
| `slug` | `TEXT NOT NULL` | Product identifier such as `boba-buddy` |
| `quantity` | `INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20)` | Enforces the same quantity range as the API |
| Composite primary key | `PRIMARY KEY (user_id, slug)` | Allows one row per product in each user's cart |

### `sessions` and catalog data

- `better-sqlite3-session-store` creates and manages the `sessions` table in the same file. It stores session data and expiry information.
- Each user can have multiple cart rows. Each row belongs to one user.
- The 13 products live in `client/src/data/products.js`. `cart_items.slug` refers to this catalog by convention. The browser uses the slug to look up product names and prices. The cart API checks the slug's format.

## 3. How the API uses the database

The application models use prepared SQL statements with bound parameters. Every cart query uses the user ID from `req.session.userId`, which scopes reads and writes to the signed-in user's cart.

### Auth operations

| Endpoint | Model or store operation | Database work |
| --- | --- | --- |
| `POST /api/auth/register` | `findUserByEmail`, `createUser` | `SELECT` by email to check for duplicates, `INSERT` the account with the bcrypt hash, then `SELECT` the new row by ID |
| `POST /api/auth/login` | `findUserByEmail`, `checkPassword`, session store | `SELECT` by email, compare the password with bcrypt, then save the user ID in a regenerated session |
| `GET /api/auth/me` | `findUserById` | `SELECT` the account by the user ID in the session |
| `PATCH /api/auth/me` | `findUserByEmail`, `updateProfile` | `SELECT` by email to check whether another account owns it, `UPDATE` the profile, then `SELECT` the updated row |
| `POST /api/auth/logout` | Session store | Delete the session row |

### Cart operations

| Endpoint | Model functions | Database work |
| --- | --- | --- |
| `GET /api/cart` | `getCart` | `SELECT slug, quantity FROM cart_items WHERE user_id = ? ORDER BY rowid` |
| `POST /api/cart/items` | `addToCart`, `getCart` | `INSERT` a row or use `ON CONFLICT (user_id, slug) DO UPDATE SET quantity = MIN(20, quantity + excluded.quantity)`, then read the cart |
| `PATCH /api/cart/items/:slug` | `setQuantity`, `getCart` | `UPDATE` by user ID and slug, then read the cart. Zero changed rows produces a `404` |
| `DELETE /api/cart/items/:slug` | `removeFromCart`, `getCart` | `DELETE` by user ID and slug, then read the cart. Zero deleted rows produces a `404` |

## 4. Project structure

The root `package.json` defines the `client` and `server` npm workspaces. `npm run dev` runs both workspaces together, `npm run build` builds the client, and `npm start` starts Express. `docs/` holds the architecture report and layout notes.

### `client/` — React single-page application built with Vite

| Path within `client/` | Responsibility |
| --- | --- |
| `vite.config.js` | Proxies `/api` to Express on port `3000` in development |
| `src/main.jsx`, `src/App.jsx` | Mount the router and the Auth and Cart providers, then define the page routes |
| `src/pages/` | Home, Shop, ProductPage, Cart, Login, Register, and Profile |
| `src/components/` | Shared UI, including Navbar, Footer, PromoBanner, and PinCard |
| `src/context/` | `AuthContext` manages the current user. `CartContext` manages cart items and actions |
| `src/services/api.js` | Centralizes `fetch` calls and throws an `Error` with the HTTP status and error messages on non-2xx responses |
| `src/data/` | Products, categories, image lookup, and sample data |

### `server/` — Express REST API

| Path within `server/` | Responsibility |
| --- | --- |
| `server.js` | Loads environment configuration and starts listening |
| `db/database.js`, `db/schema.sql` | Open the shared SQLite connection, enable foreign keys, and create application tables |
| `src/app.js` | Configures middleware and sessions, mounts routes, serves the built client, and handles API `404` and `500` responses |
| `src/routes/` | `auth.routes.js` and `cart.routes.js` define the endpoints |
| `src/middleware/requireLogin.js` | Checks for a logged-in session on all cart routes and `PATCH /api/auth/me` |
| `src/models/` | `users.js` handles account queries and bcrypt operations. `cart.js` handles cart queries |

The request flows from the route to the model to the database. Routes read requests, validate input, and choose HTTP responses. Models accept application data and run SQL through the single shared connection owned by `db/database.js`.
