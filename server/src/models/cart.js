/**
 * @file server/src/models/cart.js
 * @brief Runs prepared SQL to read and change a user’s cart items.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import db from '../../db/database.js';

const selectCart = db.prepare(`
  SELECT slug, quantity FROM cart_items
  WHERE user_id = ?
  ORDER BY rowid
`);

// Adding Boba Buddy twice bumps the quantity on one row (max 20)
const upsertItem = db.prepare(`
  INSERT INTO cart_items (user_id, slug, quantity)
  VALUES (?, ?, ?)
  ON CONFLICT (user_id, slug)
  DO UPDATE SET quantity = MIN(20, quantity + excluded.quantity)
`);

const updateQuantity = db.prepare(`
  UPDATE cart_items SET quantity = ? WHERE user_id = ? AND slug = ?
`);

const deleteItem = db.prepare(`
  DELETE FROM cart_items WHERE user_id = ? AND slug = ?
`);

/**
 * @brief Reads a user’s cart in row insertion order.
 * @param userId ID of the cart owner.
 * @return An array of rows containing slug and quantity.
 */
export function getCart(userId) {
  return selectCart.all(userId);
}

/**
 * @brief Inserts a cart item or increases the existing quantity, capped at 20.
 * @param userId ID of the cart owner.
 * @param slug Product slug.
 * @param quantity Number of pins to add.
 */
export function addToCart(userId, slug, quantity) {
  upsertItem.run(userId, slug, quantity);
}

// .changes = how many rows were affected (0 means "not in the cart")
/**
 * @brief Replaces the quantity of a cart line belonging to the specified user.
 * @param userId ID of the cart owner.
 * @param slug Product slug.
 * @param quantity New quantity.
 * @return The number of rows changed. Zero means the line was absent.
 */
export function setQuantity(userId, slug, quantity) {
  return updateQuantity.run(quantity, userId, slug).changes;
}

/**
 * @brief Deletes a cart line belonging to the specified user.
 * @param userId ID of the cart owner.
 * @param slug Product slug.
 * @return The number of rows deleted. Zero means the line was absent.
 */
export function removeFromCart(userId, slug) {
  return deleteItem.run(userId, slug).changes;
}