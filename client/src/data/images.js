// // Loads every file in public/images/ automatically, so adding a new photo
// // needs no code change. Vite includes these files in `npm run build`, which a
// // plain <img src="/images/..."> would not.
// const files = import.meta.glob('/images/**/*.{png,jpg,jpeg,webp,svg,gif}', {
//   eager: true,
//   query: '?url',
//   import: 'default',
// });

// // siteImage('hero') -> URL of /images/hero.(jpg|jpeg|png|webp|svg), or null.
// // Used for the home page hero, category circles ('categories/<slug>') and the
// // stickers banner, so you never have to think about file extensions there.
// export function siteImage(name) {
//   for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'svg']) {
//     const url = files[`/images/${name}.${ext}`];
//     if (url) return url;
//   }
//   return null;
// }

// // productImage('mushroom-moth.png') -> URL, or null if the file isn't there yet
// export function productImage(fileName) {
//   return files[`/images/products/${fileName}`] ?? null;
// }
const BASE = '/src/images';

const files = import.meta.glob('/src/images/**/*.{png,jpg,jpeg,webp,svg,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function siteImage(name) {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp', 'svg']) {
    const url = files[`${BASE}/${name}.${ext}`];
    if (url) return url;
  }
  return null;
}

export function productImage(fileName) {
  return files[`${BASE}/products/${fileName}`] ?? null;
}