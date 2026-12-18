/**
 * @file server/db/schema.sql
 * @brief Defines the users, cart items, products, orders, and order items tables and their SQLite constraints. 
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

CREATE TABLE IF NOT EXISTS users (
  user_id       INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  address       TEXT, 
  created_at    TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cart_items (
  user_id  INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  slug     TEXT    NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  PRIMARY KEY (user_id, slug)
);
CREATE TABLE IF NOT EXISTS products (
  slug        TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents > 0)
);

-- Runs on every startup. ON CONFLICT updates instead of failing,
-- so editing a price here and restarting changes it.
INSERT INTO products (slug, name, price_cents) VALUES
  ('sleepy-fox',        'Sleepy Fox Pin',        800),
  ('blob-ghost',        'Blob Ghost Pin',        700),
  ('pixel-hero',        'Pixel Hero Pin',        900),
  ('sarcastic-cat',     'Sarcastic Cat Pin',     800),
  ('pun-intended',      'Pun Intended Pin',      700),
  ('mushroom-moth',     'Mushroom Moth Pin',     800),
  ('fern-crystal',      'Fern & Crystal Pin',    900),
  ('golden-gate-badge', 'Golden Gate Badge Pin', 900),
  ('boba-buddy',        'Boba Buddy Pin',        700),
  ('tiny-astronaut',    'Tiny Astronaut Pin',    900),
  ('tarot-moon',        'Tarot Moon Pin',       1000),
  ('retro-camera',      'Retro Camera Pin',      800),
  ('be-kind-ribbon',    'Be Kind Ribbon Pin',    700)
ON CONFLICT (slug) DO UPDATE SET
  name = excluded.name,
  price_cents = excluded.price_cents;

CREATE TABLE IF NOT EXISTS orders (
  order_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  status      TEXT NOT NULL DEFAULT 'Processing',
  created_at  TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  order_id    INTEGER NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
  slug        TEXT    NOT NULL REFERENCES products(slug),
  name        TEXT    NOT NULL,
  price_cents INTEGER NOT NULL,
  quantity    INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  PRIMARY KEY (order_id, slug)
);