/**
 * @file server/db/database.js
 * @brief Opens the shared SQLite connection, enables foreign keys, and initializes the schema.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Folder this file lives in, so paths work no matter where node is started
const here = path.dirname(fileURLToPath(import.meta.url));

// Locally: server/db/app.db. When deployed, the host sets DB_PATH
// to a file on its persistent disk so data survives redeploys.
const dbPath = process.env.DB_PATH ?? path.join(here, 'app.db');

// Opens the database, creating the file the first time
const db = new Database(dbPath);

// SQLite ignores REFERENCES / ON DELETE CASCADE unless this is on,
// and it has to be set on every new connection
db.pragma('foreign_keys = ON');

// Create the tables if they don't exist yet
db.exec(readFileSync(path.join(here, 'schema.sql'), 'utf8'));

export default db;