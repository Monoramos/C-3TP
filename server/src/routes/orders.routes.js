/**
 * @file server/src/routes/orders.routes.js
 * @brief Defines the checkout and order history endpoints under /api/orders.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Router } from 'express';
import requireLogin from '../middleware/requireLogin.js';
import { placeOrder, getOrders } from '../models/orders.js';

const router = Router();
router.use(requireLogin);

// GET /api/orders   purchase history for the profile page
router.get('/', (req, res) => {
  res.json({ orders: getOrders(req.session.userId) });
});

// POST /api/orders   checkout: turns the whole cart into an order
router.post('/', (req, res) => {
  const result = placeOrder(req.session.userId);

  if (result.error === 'empty') {
    return res.status(400).json({ errors: ['Your cart is empty.'] });
  }
  if (result.error === 'unknown') {
    return res.status(400).json({ errors: ['A pin in your cart is no longer sold. Remove it and try again.'] });
  }

  const order = getOrders(req.session.userId).find((o) => o.orderId === result.orderId);
  res.status(201).json({ order });
});

export default router;