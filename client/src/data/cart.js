/**
 * @file client/src/data/cart.js
 * @brief Defines sample cart rows and the shipping constants used by the cart summary.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// Placeholder cart contents. Slugs match data/products.js.
export const cartItems = [
  { slug: 'boba-buddy', quantity: 2 },
  { slug: 'tiny-astronaut', quantity: 1 },
  { slug: 'mushroom-moth', quantity: 1 },
];

// Spend this much for free shipping (placeholder rule)
export const freeShippingThreshold = 35;
export const flatShipping = 4;
