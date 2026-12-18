/**
 * @file client/src/data/user.js
 * @brief Provides sample customer, order, and saved-pin data for the account UI.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// Placeholder account data. Replaced by real data once there is a backend.
export const user = {
  name: 'Customer Name',
  email: 'customer@example.com',
  memberSince: 'December 2026',
  address: ['123 Placeholder St', 'San Francisco, CA 94132'],
};

export const orders = [
  { id: '1003', date: 'Dec 2, 2026', items: 'Boba Buddy Pin, Tiny Astronaut Pin', total: 16, status: 'Processing' },
  { id: '1002', date: 'Nov 20, 2026', items: 'Mushroom Moth Pin', total: 8, status: 'Shipped' },
  { id: '1001', date: 'Nov 5, 2026', items: 'Sarcastic Cat Pin, Tarot Moon Pin (x2)', total: 28, status: 'Delivered' },
];

// Slugs from data/products.js
export const savedSlugs = ['sleepy-fox', 'golden-gate-badge', 'retro-camera', 'be-kind-ribbon'];
