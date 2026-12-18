/**
 * @file client/src/data/products.js
 * @brief Defines the pin catalog, product detail defaults, and catalog lookup helpers.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// Each slug identifies a product at /product/<slug>. Cards use the image file
// from src/images/products/ when available and use the tint for the background.
export const products = [
  { slug: 'sleepy-fox', name: 'Sleepy Fox Pin', price: 8, category: 'character-mascot', tint: 'var(--pastel-peach)', image: 'sleepy-fox.png', featured: false },
  { slug: 'blob-ghost', name: 'Blob Ghost Pin', price: 7, category: 'character-mascot', tint: 'var(--pastel-pink)', image: 'blob-ghost.png', featured: false },
  { slug: 'pixel-hero', name: 'Pixel Hero Pin', price: 9, category: 'pop-culture-fandom', tint: 'var(--pastel-blue)', image: 'pixel-hero.png', featured: false },
  { slug: 'sarcastic-cat', name: 'Sarcastic Cat Pin', price: 8, category: 'text-humor', tint: 'var(--pastel-blue)', image: 'sarcastic-cat.png', featured: true },
  { slug: 'pun-intended', name: 'Pun Intended Pin', price: 7, category: 'text-humor', tint: 'var(--pastel-peach)', image: 'pun-intended.png', featured: false },
  { slug: 'mushroom-moth', name: 'Mushroom Moth Pin', price: 8, category: 'nature-botanical', tint: 'var(--pastel-sage)', image: 'mushroom-moth.png', featured: true },
  { slug: 'fern-crystal', name: 'Fern & Crystal Pin', price: 9, category: 'nature-botanical', tint: 'var(--pastel-mint)', image: 'fern-crystal.png', featured: false },
  { slug: 'golden-gate-badge', name: 'Golden Gate Badge Pin', price: 9, category: 'travel-places', tint: 'var(--pastel-peach)', image: 'golden-gate-badge.png', featured: false },
  { slug: 'boba-buddy', name: 'Boba Buddy Pin', price: 7, category: 'food-drink', tint: 'var(--pastel-pink)', image: 'boba-buddy.png', featured: true },
  { slug: 'tiny-astronaut', name: 'Tiny Astronaut Pin', price: 9, category: 'space-cosmic', tint: 'var(--pastel-lilac)', image: 'tiny-astronaut.png', featured: true },
  { slug: 'tarot-moon', name: 'Tarot Moon Pin', price: 10, category: 'dark-occult', tint: 'var(--pastel-lilac)', image: 'tarot-moon.png', featured: false },
  { slug: 'retro-camera', name: 'Retro Camera Pin', price: 8, category: 'hobby-profession', tint: 'var(--pastel-blue)', image: 'retro-camera.png', featured: false },
  { slug: 'be-kind-ribbon', name: 'Be Kind Ribbon Pin', price: 7, category: 'cause-identity', tint: 'var(--pastel-mint)', image: 'be-kind-ribbon.png', featured: false },
];

// Shared by every pin until real per-pin details exist.
export const defaultDescription =
  'A hand-designed enamel pin made to be worn on bags, jackets and hats. Placeholder description: replace with the real story behind this design.';

export const defaultDetails = [
  ['Size', '1.25 in (placeholder)'],
  ['Finish', 'Hard enamel, gold plating'],
  ['Backing', 'Double rubber clutch'],
];

/**
 * @brief Finds a catalog entry by its URL slug.
 * @param slug Product slug.
 * @return The matching pin or undefined when the slug is unknown.
 */
export const findProduct = (slug) => products.find(/** @brief Matches the product slug. */ (p) => p.slug === slug);

export const featuredProducts =products.filter(/** @brief Keeps pins marked as featured. */ (p) => p.featured);

/**
 * @brief Collects the pins in one catalog category.
 * @param slug Category slug.
 * @return An array of matching pins, possibly empty.
 */
export const productsInCategory = (slug) => products.filter(
  /** @brief Matches pins in the requested category. */
  (p) => p.category === slug
);
