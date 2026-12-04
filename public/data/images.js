// Loads every file in public/images/ automatically, so adding a new photo
// needs no code change. Vite includes these files in `npm run build`, which a
// plain <img src="/images/..."> would not.
const files = import.meta.glob('/images/**/*.{png,jpg,jpeg,webp,svg,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

// productImage('mushroom-moth.png') -> URL, or null if the file isn't there yet
export function productImage(fileName) {
  return files[`/images/products/${fileName}`] ?? null;
}
