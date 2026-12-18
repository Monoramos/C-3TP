/**
 * @file client/src/data/categories.js
 * @brief Defines catalog categories, URL slugs, and display colors.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// The ten pin categories from the README. `slug` becomes the URL: /shop/<slug>
export const categories = [
  { slug: 'character-mascot', name: 'Character & Mascot', tint: 'var(--pastel-pink)' },
  { slug: 'pop-culture-fandom', name: 'Pop Culture & Fandom', tint: 'var(--pastel-blue)' },
  { slug: 'text-humor', name: 'Text & Humor', tint: 'var(--pastel-peach)' },
  { slug: 'nature-botanical', name: 'Nature & Botanical', tint: 'var(--pastel-sage)' },
  { slug: 'travel-places', name: 'Travel & Places', tint: 'var(--pastel-mint)' },
  { slug: 'food-drink', name: 'Food & Drink', tint: 'var(--pastel-peach)' },
  { slug: 'space-cosmic', name: 'Space & Cosmic', tint: 'var(--pastel-lilac)' },
  { slug: 'dark-occult', name: 'Dark & Occult', tint: 'var(--pastel-lilac)' },
  { slug: 'hobby-profession', name: 'Hobby & Profession', tint: 'var(--pastel-blue)' },
  { slug: 'cause-identity', name: 'Cause & Identity', tint: 'var(--pastel-mint)' },
];
