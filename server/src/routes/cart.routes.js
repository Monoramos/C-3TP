import { Router } from 'express';
import requireLogin from '../middleware/requireLogin.js';
import { getCart, addToCart, setQuantity, removeFromCart } from '../models/cart.js';

const router = Router();
router.use(requireLogin); // every route below needs a logged-in user

const SLUG = /^[a-z0-9-]+$/; // looks like "boba-buddy"

function readQuantity(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 20 ? n : null;
}

const QTY_ERROR = 'Quantity must be a whole number from 1 to 20.';
const MISSING = 'That pin is not in your cart.';

// GET /api/cart
router.get('/', (req, res) => {
  res.json({ items: getCart(req.session.userId) });
});

// POST /api/cart/items   { slug, quantity }
router.post('/items', (req, res) => {
  const slug = String(req.body.slug ?? '');
  const quantity = readQuantity(req.body.quantity ?? 1);

  const errors = [];
  if (!SLUG.test(slug)) errors.push('Unknown product.');
  if (quantity === null) errors.push(QTY_ERROR);
  if (errors.length) return res.status(400).json({ errors });

  addToCart(req.session.userId, slug, quantity);
  res.json({ items: getCart(req.session.userId) });
});

// PATCH /api/cart/items/:slug   { quantity }
router.patch('/items/:slug', (req, res) => {
  const quantity = readQuantity(req.body.quantity);
  if (quantity === null) return res.status(400).json({ errors: [QTY_ERROR] });

  if (!setQuantity(req.session.userId, req.params.slug, quantity)) {
    return res.status(404).json({ errors: [MISSING] });
  }
  res.json({ items: getCart(req.session.userId) });
});

// DELETE /api/cart/items/:slug
router.delete('/items/:slug', (req, res) => {
  if (!removeFromCart(req.session.userId, req.params.slug)) {
    return res.status(404).json({ errors: [MISSING] });
  }
  res.json({ items: getCart(req.session.userId) });
});

export default router;