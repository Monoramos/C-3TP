/**
 * @file client/src/pages/Cart.jsx
 * @brief Displays cart items and totals and lets signed-in customers change quantities or remove items.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Link ,useNavigate} from 'react-router-dom';
import {useState} from 'react';
import { freeShippingThreshold, flatShipping } from '../data/cart.js'; // cartItems no longer imported
import { findProduct } from '../data/products.js';
import { productImage } from '../data/images.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import '../css/cart.css';

/**
 * @brief Formats a dollar amount with two decimal places.
 * @param n Amount in dollars.
 * @return The formatted price string.
 */
const money = (n) => `$${n.toFixed(2)}`;

/**
 * @brief Renders the customer’s cart, quantity controls, and order summary.
 * @return The loading, signed-out, empty, or populated cart view.
 */
export default function Cart() {
  const { user, checking } = useAuth();
  const { items, loading, updateQuantity, removeItem, checkout } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);
/** @brief Places the order, then sends the customer to their order history. */
  async function handleCheckout() {
    setError('');
    setPlacing(true);
    try {
      await checkout();
      navigate('/profile#orders');
    } catch (err) {
      setError(err.message);
      setPlacing(false);
    }
  }
  if (checking || loading) {
    return (
      <main className="page cart">
        <h1 className="section-title">Your cart</h1>
        <p className="cart__empty">Loading your cart…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="page cart">
        <h1 className="section-title">Your cart</h1>
        <p className="cart__empty">
          <Link to="/login" state={{ from: '/cart' }}>Log in</Link> to see your cart.
        </p>
      </main>
    );
  }
  // Join each cart line to its product, then compute totals.
  // Same join as before, but from the real cart
  const lines = items
    .map(/** @brief Looks up the product for a cart item. */ (item) => ({ ...item, product: findProduct(item.slug) }))
    .filter(/** @brief Keeps cart items with a matching catalog entry. */ (line) => line.product);

  /** @brief Adds each cart line’s price times quantity to the subtotal. */
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : flatShipping;
  const total = subtotal + shipping;
  const remaining = freeShippingThreshold - subtotal;

  if (lines.length === 0) {
    return (
      <main className="page cart">
        <h1 className="section-title">Your cart</h1>
        <p className="cart__empty">
          Your cart is empty. <Link to="/shop">Find a pin you love</Link>.
        </p>
      </main>
    );
  }

  return (
    <main className="page cart">
      <h1 className="section-title">Your cart</h1>

      <div className="cart__layout">
        <ul className="cart__lines">
          {lines.map(/** @brief Renders a cart line and its controls. */ ({ product, quantity }) => {
            const src = productImage(product.image);
            return (
              <li key={product.slug} className="cart-line">
                <Link
                  to={`/product/${product.slug}`}
                  className="cart-line__art"
                  style={{ background: product.tint }}
                >
                  {src && <img src={src} alt={product.name} />}
                </Link>

                <div className="cart-line__info">
                  <Link to={`/product/${product.slug}`} className="cart-line__name">
                    {product.name}
                  </Link>
                  <span className="cart-line__each">{money(product.price)} each</span>
                  <button
                    type="button"
                    className="cart-line__remove"
                    onClick={
                      /** @brief Removes the displayed product from the cart. */
                      () => removeItem(product.slug).catch(/** @brief Consumes a removal error. */ () => { })
                    }
                  >
                    Remove
                  </button>
                </div>

                <label className="sr-only" htmlFor={`qty-${product.slug}`}>
                  Quantity for {product.name}
                </label>
                <input
                  id={`qty-${product.slug}`}
                  className="cart-line__qty"
                  type="number"
                  min="1"
                  max="20"
                  value={quantity}
                  onChange={/** @brief Saves a new quantity when the input contains an integer from 1 to 20. */ (e) => {
                    const q = Number(e.target.value);
                    if (Number.isInteger(q) && q >= 1 && q <= 20) {
                      updateQuantity(product.slug, q).catch(/** @brief Consumes a quantity update error. */ () => { });
                    }
                  }}
                />

                <span className="cart-line__total">{money(product.price * quantity)}</span>
              </li>
            );
          })}
        </ul>

        <aside className="cart__summary">
          <h2>Order summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : money(shipping)}</dd>
            </div>
            <div className="cart__total">
              <dt>Total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
          {remaining > 0 && (
            <p className="cart__note">Add {money(remaining)} more for free shipping.</p>
          )}
          <button type="button" className="btn cart__checkout" onClick={handleCheckout} disabled={placing}>
            {placing ? 'Placing Order...' : 'Checkout'}
          </button>
          {error && <p className="cart__error" role="alert">{error}</p>}
          <Link to="/shop" className="cart__continue">Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}
