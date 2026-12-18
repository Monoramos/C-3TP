/**
 * @file client/src/components/PinCard.jsx
 * @brief Renders reusable catalog cards that link to individual pin pages.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

// import '../css/promo.css';

// // Static flip-clock look. The numbers are placeholders: a live countdown would
// // need JavaScript, which this phase avoids.
// const tiles = [
//   { value: '02', label: 'Days' },
//   { value: '14', label: 'Hours' },
//   { value: '36', label: 'Mins' },
// ];

// export default function PromoBanner() {
//   return (
//     <aside className="promo">
//       <p className="promo__text">Eco-friendly packaging on every order. Sale ends soon!</p>
//       <div className="promo__clock" aria-label="Sale countdown">
//         {tiles.map((t) => (
//           <div className="promo__tile" key={t.label}>
//             <strong>{t.value}</strong>
//             <span>{t.label}</span>
//           </div>
//         ))}
//       </div>
//     </aside>
//   );
// }
import { Link } from 'react-router-dom';
import { productImage } from '../data/images.js';
import '../css/pincard.css';

// One product tile. The whole card links to that pin's product page.
/**
 * @brief Renders a catalog card that links to the pin detail page.
 * @param product Catalog entry with art, tint, name, price, and slug.
 * @return The linked product card.
 */
export default function PinCard({ product }) {
  const src = productImage(product.image);

  return (
    <Link to={`/product/${product.slug}`} className="pin-card">
      <span className="pin-card__art" style={{ background: product.tint }}>
        {src && <img src={src} alt={product.name} />}
      </span>
      <span className="pin-card__name">{product.name}</span>
      <span className="pin-card__price">${product.price}.00</span>
    </Link>
  );
}