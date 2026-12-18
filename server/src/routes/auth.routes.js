/**
 * @file server/src/routes/auth.routes.js
 * @brief Handles registration, login, logout, session lookup, and profile updates.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Router } from 'express';
import requireLogin from '../middleware/requireLogin.js';
import {
    createUser, findUserByEmail, findUserById, checkPassword, publicUser,updateProfile
} from '../models/users.js';

const router = Router();
/**
 * @brief Coerces input to a trimmed string and treats null or undefined as empty.
 * @param v Incoming request value.
 * @return The normalized string.
 */
const clean = (v) => String(v ?? '').trim();


// PATCH /api/auth/me   { firstName, lastName, email, address }
/**
 * @brief Validates and saves changes to the signed-in account’s profile.
 * @param req Express request with session user ID and profile fields.
 * @param res Express response for the public account or validation errors.
 */
router.patch('/me', requireLogin, (req, res) => {
  const firstName = clean(req.body.firstName);
  const lastName = clean(req.body.lastName);
  const email = clean(req.body.email).toLowerCase();
  const address = clean(req.body.address);

  const errors = [];
  if (!firstName) errors.push('First name is required.');
  if (!lastName) errors.push('Last name is required.');
  if (!email.includes('@')) errors.push('Enter a valid email.');
  if (address.length > 200) errors.push('Address must be 200 characters or fewer.');
  if (errors.length) return res.status(400).json({ errors });

  // Taken by someone ELSE? Keeping your own email is fine.
  const owner = findUserByEmail(email);
  if (owner && owner.user_id !== req.session.userId) {
    return res.status(409).json({ errors: ['Another account already uses that email.'] });
  }

  const user = updateProfile(req.session.userId, { firstName, lastName, email, address });
  res.json({ user: publicUser(user) });
});
// POST /api/auth/register
/**
 * @brief Validates registration fields, checks for a duplicate email, and creates the account.
 * @param req Express request containing registration fields.
 * @param res Express response for the created account or registration errors.
 */
router.post('/register', async (req, res) => {
    const firstName = clean(req.body.firstName);
    const lastName = clean(req.body.lastName);
    const email = clean(req.body.email).toLowerCase();
    const password = String(req.body.password ?? '');

    const errors = [];
    if (!firstName) errors.push('First name is required.');
    if (!lastName) errors.push('Last name is required.');
    if (!email.includes('@')) errors.push('Enter a valid email.');
    if (password.length < 8) errors.push('Password must be at least 8 characters.');
    if (errors.length) return res.status(400).json({ errors });

    if (findUserByEmail(email)) {
        return res.status(409).json({ errors: ['An account with that email already exists.'] });
    }

    const user = await createUser({ firstName, lastName, email, password });
    res.status(201).json({ user: publicUser(user) });
});

// POST /api/auth/login
/**
 * @brief Verifies credentials and starts a fresh session for the account.
 * @param req Express request with email and password.
 * @param res Express response for the public account or invalid credentials.
 * @param next Express continuation for session errors.
 */
router.post('/login', async (req, res, next) => {
    const email = clean(req.body.email).toLowerCase();
    const password = String(req.body.password ?? '');

    const user = findUserByEmail(email);
    const ok = user && (await checkPassword(user, password));
    if (!ok) {
        // Same message either way, so nobody can probe which emails exist
        return res.status(401).json({ errors: ['Email or password is incorrect.'] });
    }

    // New session id at login, so an id issued before login can't be reused
    /**
     * @brief Stores the user ID in the regenerated session and returns the public account.
     * @param err Session regeneration error, if any.
     */
    req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.userId = user.user_id;
        res.json({ user: publicUser(user) });
    });
});

// GET /api/auth/me  → who is logged in right now?
/**
 * @brief Returns the current session’s public account or a 401 with a null user.
 * @param req Express request containing the current session.
 * @param res Express response for the session lookup.
 */
router.get('/me', (req, res) => {
    const user = req.session.userId && findUserById(req.session.userId);
    if (!user) return res.status(401).json({ user: null });
    res.json({ user: publicUser(user) });
});

// POST /api/auth/logout
/**
 * @brief Destroys the current session and clears the browser session cookie.
 * @param req Express request containing the current session.
 * @param res Express response that clears the cookie and ends with 204.
 * @param next Express continuation for session errors.
 */
router.post('/logout', (req, res, next) => {
    /**
     * @brief Clears the cookie and ends the response after session destruction succeeds.
     * @param err Session destruction error, if any.
     */
    req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie('connect.sid');
        res.status(204).end();
    });
});

export default router;