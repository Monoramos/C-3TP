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

export function getCart(userId) {
  return selectCart.all(userId);
}

export function addToCart(userId, slug, quantity) {
  upsertItem.run(userId, slug, quantity);
}

// .changes = how many rows were affected (0 means "not in the cart")
export function setQuantity(userId, slug, quantity) {
  return updateQuantity.run(quantity, userId, slug).changes;
}

export function removeFromCart(userId, slug) {
  return deleteItem.run(userId, slug).changes;
}