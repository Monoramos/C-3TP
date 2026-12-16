import express from 'express';
import session from 'express-session';
import SqliteStoreFactory from 'better-sqlite3-session-store';
import db from '../db/database.js';
import authRoutes from './routes/auth.routes.js';
import cartRoutes from './routes/cart.routes.js';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';


if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET is missing. Add it to server/.env');
}
const here = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(here, '../../client/dist');
const SqliteStore = SqliteStoreFactory(session);
const isProd = process.env.NODE_ENV === 'production';
const app = express();

// Hosts put HTTPS in front of Node; this lets secure cookies work there (deployment)
if (isProd) app.set('trust proxy', 1);

app.use(express.json());                          // React sends JSON
app.use(express.urlencoded({ extended: false })); // Pug forms (lesson 6)

app.use(session({
  store: new SqliteStore({
    client: db,                                    // same app.db; makes a "sessions" table
    expired: { clear: true, intervalMs: 15 * 60 * 1000 },
  }),
  secret: process.env.SESSION_SECRET,              // signs the cookie
  resave: false,
  saveUninitialized: false,                        // no session until someone logs in
  cookie: {
    httpOnly: true,                                // page JavaScript can't read it
    sameSite: 'lax',
    secure: isProd,                                // HTTPS only when deployed
    maxAge: 7 * 24 * 60 * 60 * 1000,               // one week
  },
}));

app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);

// deployment: serve client/dist + React fallback

// Unknown /api routes get JSON, not an HTML page
app.use('/api', (req, res) => res.status(404).json({ errors: ['Not found.'] }));
// Serve the built React app when it exists (after `npm run build`)
if (existsSync(clientDist)) {
  app.use(express.static(clientDist));

  // Any other GET is a React page (/shop, /cart, /product/...):
  // send index.html and let React Router pick the page
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}
// Express 5 sends errors from async routes here automatically
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ errors: ['Something went wrong on the server.'] });
});

export default app;