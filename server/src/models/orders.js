/**
 * @file server/src/models/orders.js
 * @brief Places orders from the cart in one transaction and reads order history.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import db from '../../db/database.js';

// The cart, with today's name and price from products
const selectCheckoutLines = db.prepare(`
  SELECT c.slug, c.quantity, p.name, p.price_cents
  FROM cart_items c
  JOIN products p ON p.slug = c.slug
  WHERE c.user_id = ?
  ORDER BY c.rowid
`);

const countCart = db.prepare(`SELECT COUNT(*) AS n FROM cart_items WHERE user_id = ?`);

const insertOrder = db.prepare(`
  INSERT INTO orders (user_id, total_cents) VALUES (?, ?)
`);

const insertOrderItem = db.prepare(`
  INSERT INTO order_items (order_id, slug, name, price_cents, quantity)
  VALUES (?, ?, ?, ?, ?)
`);

const clearCart = db.prepare(`DELETE FROM cart_items WHERE user_id = ?`);

// One row per order item, newest order first
const selectOrderRows = db.prepare(`
  SELECT o.order_id, o.total_cents, o.status, o.created_at,
         i.slug, i.name, i.price_cents, i.quantity
  FROM orders o
  JOIN order_items i ON i.order_id = o.order_id
  WHERE o.user_id = ?
  ORDER BY o.order_id DESC, i.rowid
`);

// db.transaction: every statement inside succeeds together or none do.
// Without it, a crash halfway could create an order AND keep the cart.
export const placeOrder = db.transaction((userId) => {
    const lines = selectCheckoutLines.all(userId);
    if (lines.length === 0) return { error: 'empty' };

    // JOIN drops cart rows whose slug isn't in products: refuse instead of skipping
    if (lines.length !== countCart.get(userId).n) return { error: 'unknown' };

    const subtotal = lines.reduce((sum, l) => sum + l.price_cents * l.quantity, 0);
    const shipping = subtotal >= 3500 ? 0 : 400;   // same rule as client/src/data/cart.js, in cents
    const total = subtotal + shipping;
    const orderId = insertOrder.run(userId, total).lastInsertRowid;

    for (const l of lines) {
        insertOrderItem.run(orderId, l.slug, l.name, l.price_cents, l.quantity);
    }
    clearCart.run(userId);
    return { orderId };
});

// Turns the flat rows into [{ orderId, ..., items: [...] }]
export function getOrders(userId) {
    const orders = [];
    for (const r of selectOrderRows.all(userId)) {
        let order = orders.at(-1);
        if (!order || order.orderId !== r.order_id) {
            order = {
                orderId: r.order_id,
                createdAt: r.created_at,
                status: r.status,
                totalCents: r.total_cents,
                items: [],
            };
            orders.push(order);
        }
        order.items.push({ slug: r.slug, name: r.name, priceCents: r.price_cents, quantity: r.quantity });
    }
    return orders;
}