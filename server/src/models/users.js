/**
 * @file server/src/models/users.js
 * @brief Manages account persistence, password hashing, and the public account representation.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import bcrypt from 'bcryptjs';
import db from '../../db/database.js';

const insertUser = db.prepare(`
  INSERT INTO users (first_name, last_name, email, password_hash)
  VALUES (?, ?, ?, ?)
`);
const selectByEmail = db.prepare('SELECT * FROM users WHERE email = ?');
const selectById = db.prepare('SELECT * FROM users WHERE user_id = ?');
const updateUser = db.prepare(`
  UPDATE users
  SET first_name = ?, last_name = ?, email = ?, address = ?
  WHERE user_id = ?
`);
/**
 * @brief Updates the account profile and reloads the row.
 * @param id Account ID.
 * @param firstName New first name.
 * @param lastName New last name.
 * @param email New normalized email address.
 * @param address New shipping address.
 * @return The updated database row or undefined if the account is absent.
 */
export function updateProfile(id, { firstName, lastName, email, address }) {
    updateUser.run(firstName, lastName, email, address, id);
    return selectById.get(id);
}

/**
 * @brief Hashes the password, inserts the account, and reloads the new row.
 * @param firstName Account holder’s first name.
 * @param lastName Account holder’s last name.
 * @param email Normalized account email address.
 * @param password Plaintext password to hash with bcrypt.
 * @return A promise resolving to the inserted database row.
 */
export async function createUser({ firstName, lastName, email, password }) {
    const hash = await bcrypt.hash(password, 10); // 10 = cost factor
    const info = insertUser.run(firstName, lastName, email, hash);
    return selectById.get(info.lastInsertRowid);
}

/**
 * @brief Looks up an account by its normalized email address.
 * @param email Normalized email address to look up.
 * @return The matching database row or undefined.
 */
export function findUserByEmail(email) {
    return selectByEmail.get(email); // undefined if no match
}

/**
 * @brief Looks up an account by its primary key.
 * @param id Account ID to look up.
 * @return The matching database row or undefined.
 */
export function findUserById(id) {
    return selectById.get(id);
}

/**
 * @brief Checks a supplied password against the stored bcrypt hash.
 * @param user Database account row containing password_hash.
 * @param password Plaintext password to verify.
 * @return A promise resolving to whether the password matches.
 */
export function checkPassword(user, password) {
    return bcrypt.compare(password, user.password_hash); // Promise<true|false>
}

// What the browser is allowed to see: never the hash
/**
 * @brief Builds the account object sent in API responses and keeps the password hash server-side.
 * @param u Database account row.
 * @return The public account with ID, name, email, address, and membership date.
 */
export function publicUser(u) {
    return {
        id: u.user_id,
        firstName: u.first_name,
        lastName: u.last_name,
        email: u.email,
        address: u.address ?? '',
        memberSince: u.created_at,
    };
}