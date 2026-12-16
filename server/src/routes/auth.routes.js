import { Router } from 'express';
import requireLogin from '../middleware/requireLogin.js';
import {
    createUser, findUserByEmail, findUserById, checkPassword, publicUser,updateProfile
} from '../models/users.js';

const router = Router();
const clean = (v) => String(v ?? '').trim();


// PATCH /api/auth/me   { firstName, lastName, email, address }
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
    req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.userId = user.user_id;
        res.json({ user: publicUser(user) });
    });
});

// GET /api/auth/me  → who is logged in right now?
router.get('/me', (req, res) => {
    const user = req.session.userId && findUserById(req.session.userId);
    if (!user) return res.status(401).json({ user: null });
    res.json({ user: publicUser(user) });
});

// POST /api/auth/logout
router.post('/logout', (req, res, next) => {
    req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie('connect.sid');
        res.status(204).end();
    });
});

export default router;