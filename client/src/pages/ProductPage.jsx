/**
 * @file client/src/pages/ProductPage.jsx
 * @brief Displays a pin by its URL slug, with related pins and an add-to-cart form.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import PinCard from '../components/PinCard.jsx';
import { categories } from '../data/categories.js';
import {
  products,
  findProduct,
  productsInCategory,
  defaultDescription,
  defaultDetails,
} from '../data/products.js';
import { productImage } from '../data/images.js';
import '../css/product.css';

// One template for every product. /product/mushroom-moth looks the pin up by
// its slug and fills in the page. Adding a pin to data/products.js is enough
// to give it a page.
/**
 * @brief Looks up the current pin and renders its details, cart form, and related pins.
 * @return The product detail view or the missing-pin view.
 */
export default function ProductPage() {
  const { slug } = useParams();
  const product = findProduct(slug);
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState('');

  useEffect(/** @brief Clears the previous cart message when the product slug changes. */ () => setStatus(''), [slug]);

  /**
   * @brief Opens the login page with the current product URL as the return destination.
   */
  function goToLogin() {
    navigate('/login', { state: { from: location.pathname } });
  }

  /**
   * @brief Adds the requested quantity to the cart or redirects to login when authentication is required.
   * @param e Add-to-cart form submission event.
   * @return A promise that resolves after handling the submission.
   */
  async function handleAdd(e) {
    e.preventDefault();
    if (!user) return goToLogin();

    const quantity = Number(new FormData(e.currentTarget).get('quantity'));
    try {
      await addItem(product.slug, quantity);
      setStatus(`Added ${quantity} to your cart.`);
    } catch (err) {
      if (err.status === 401) return goToLogin(); // session expired
      setStatus(err.errors[0]);
    }
  }
  if (!product) {
    return (
      <main className="page">
        <h1 className="section-title">Pin not found</h1>
        <p className="product__missing">
          We couldn't find that pin. <Link to="/shop">Browse all pins</Link>.
        </p>
      </main>
    );
  }

  /** @brief Looks up the displayed pin’s category for the breadcrumb. */
  const category = categories.find((c) => c.slug === product.category);
  const src = productImage(product.image);

  // Same-category pins first, topped up with others, never the current one.
  const related = [
    ...productsInCategory(product.category),
    ...products,
  ]
    .filter(
      /** @brief Keeps unique suggestions and excludes the displayed pin. */
      (p, i, all) => p.slug !== product.slug && all.findIndex(
        /** @brief Matches the candidate slug to locate its first occurrence. */
        (q) => q.slug === p.slug
      ) === i
    )
    .slice(0, 4);

  return (
    <main className="page product">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/shop">Shop</Link>
        {category && (
          <>
            {' '}/ <Link to={`/shop/${category.slug}`}>{category.name}</Link>
          </>
        )}{' '}
        / {product.name}
      </nav>

      <div className="product__layout">
        <div className="product__art" style={{ background: product.tint }}>
          {src && <img src={src} alt={product.name} />}
        </div>

        <div className="product__info">
          <h1>{product.name}</h1>
          <p className="product__rating" aria-label="5 out of 5 stars">
            <span>★★★★★</span> (sample rating)
          </p>
          <p className="product__price">${product.price}.00</p>
          <p>{product.description ?? defaultDescription}</p>

          {/* Submits the selected quantity through the cart context. */}
          <form className="product__form" onSubmit={handleAdd}>
            <label htmlFor="quantity">Quantity</label>
            <input id="quantity" type="number" name="quantity" min="1" max="20" defaultValue="1" />
            <button type="submit" className="btn">Add to cart</button>
          </form>
          {status && <p className="product__status" role="status">{status}</p>}

          <dl className="product__details">
            {(product.details ?? defaultDetails).map(/** @brief Renders one product detail. */ ([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="product__related">
        <h2 className="section-title">You may also like</h2>
        <ul className="product__related-grid">
          {related.map(/** @brief Renders a related pin as a catalog card. */ (p) => (
            <li key={p.slug}>
              <PinCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
