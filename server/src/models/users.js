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
export function updateProfile(id, { firstName, lastName, email, address }) {
    updateUser.run(firstName, lastName, email, address, id);
    return selectById.get(id);
}

export async function createUser({ firstName, lastName, email, password }) {
    const hash = await bcrypt.hash(password, 10); // 10 = cost factor
    const info = insertUser.run(firstName, lastName, email, hash);
    return selectById.get(info.lastInsertRowid);
}

export function findUserByEmail(email) {
    return selectByEmail.get(email); // undefined if no match
}

export function findUserById(id) {
    return selectById.get(id);
}

export function checkPassword(user, password) {
    return bcrypt.compare(password, user.password_hash); // Promise<true|false>
}

// What the browser is allowed to see: never the hash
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