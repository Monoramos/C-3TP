/**
 * @file server/db/schema.sql
 * @brief Defines the users and cart items tables and their SQLite constraints.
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