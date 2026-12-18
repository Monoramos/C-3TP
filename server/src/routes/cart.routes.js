/**
 * @file server/src/routes/cart.routes.js
 * @brief Validates authenticated cart requests and returns cart contents after each successful operation.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Router } from 'express';
import requireLogin from '../middleware/requireLogin.js';
import { getCart, addToCart, setQuantity, removeFromCart } from '../models/cart.js';

const router = Router();
router.use(requireLogin); // every route below needs a logged-in user

const SLUG = /^[a-z0-9-]+$/; // looks like "boba-buddy"

/**
 * @brief Converts a cart quantity to a whole number within the accepted range.
 * @param value Quantity received from the client.
 * @return An integer from 1 to 20, or null for invalid input.
 */
function readQuantity(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 20 ? n : null;
}

const QTY_ERROR = 'Quantity must be a whole number from 1 to 20.';
const MISSING = 'That pin is not in your cart.';

// GET /api/cart
/**
 * @brief Returns all cart items for the current session user.
 * @param req Express request containing the session user ID.
 * @param res Express response for the cart contents.
 */
router.get('/', (req, res) => {
  res.json({ items: getCart(req.session.userId) });
});

// POST /api/cart/items   { slug, quantity }
/**
 * @brief Validates the slug format and quantity, adds the item, and returns the updated cart.
 * @param req Express request containing the product slug, optional quantity, and session user ID.
 * @param res Express response for the updated cart or validation errors.
 */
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
/**
 * @brief Changes the quantity of an existing cart line and returns the updated cart.
 * @param req Express request containing the product slug, quantity, and session user ID.
 * @param res Express response for the cart, an invalid quantity, or a missing line.
 */
router.patch('/items/:slug', (req, res) => {
  const quantity = readQuantity(req.body.quantity);
  if (quantity === null) return res.status(400).json({ errors: [QTY_ERROR] });

  if (!setQuantity(req.session.userId, req.params.slug, quantity)) {
    return res.status(404).json({ errors: [MISSING] });
  }
  res.json({ items: getCart(req.session.userId) });
});

// DELETE /api/cart/items/:slug
/**
 * @brief Removes an existing cart line and returns the updated cart.
 * @param req Express request containing the product slug and session user ID.
 * @param res Express response for the updated cart or a missing line.
 */
router.delete('/items/:slug', (req, res) => {
  if (!removeFromCart(req.session.userId, req.params.slug)) {
    return res.status(404).json({ errors: [MISSING] });
  }
  res.json({ items: getCart(req.session.userId) });
});

export default router;