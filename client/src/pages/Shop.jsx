/**
 * @file client/src/pages/Shop.jsx
 * @brief Lists all pins or filters the catalog by the category in the URL.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { NavLink, Link, useParams } from 'react-router-dom';
import PinCard from '../components/PinCard.jsx';
import { categories } from '../data/categories.js';
import { products, productsInCategory } from '../data/products.js';
import '../css/shop.css';

// Serves both /shop (everything) and /shop/:category (one category).
// The filter is plain links, so the URL says which category you're viewing.
/**
 * @brief Renders the full catalog or a category view based on the current URL.
 * @return The shop page with filters and the matching pins or an empty state.
 */
export default function Shop() {
  const { category: slug } = useParams();
  const category = categories.find(/** @brief Matches the URL category slug. */ (c) => c.slug === slug);
  const items = slug ? productsInCategory(slug) : products;
  const title = slug ? (category ? category.name : 'Not found') : 'All pins';

  return (
    <main className="page shop">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link>
        {category && <> / {category.name}</>}
      </nav>

      <h1 className="section-title">{title}</h1>

      <div className="shop__layout">
        <nav className="filter" aria-label="Categories">
          <h2>Categories</h2>
          <ul>
            <li>
              <NavLink to="/shop" end>All pins ({products.length})</NavLink>
            </li>
            {categories.map(/** @brief Renders a category filter link with its product count. */ (c) => (
              <li key={c.slug}>
                <NavLink to={`/shop/${c.slug}`}>
                  {c.name} ({productsInCategory(c.slug).length})
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <section>
          <p className="shop__count">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
          {items.length > 0 ? (
            <ul className="shop__grid">
              {items.map(/** @brief Renders one matching product as a catalog card. */ (p) => (
                <li key={p.slug}>
                  <PinCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="shop__empty">
              No pins here yet. <Link to="/shop">Browse all pins</Link>.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
