import { Link } from 'react-router-dom';
import { cartItems, freeShippingThreshold, flatShipping } from '../data/cart.js';
import { findProduct } from '../data/products.js';
import { productImage } from '../data/images.js';
import '../css/cart.css';

const money = (n) => `$${n.toFixed(2)}`;

export default function Cart() {
  // Join each cart line to its product, then compute totals.
  const lines = cartItems
    .map((item) => ({ ...item, product: findProduct(item.slug) }))
    .filter((line) => line.product);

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
          {lines.map(({ product, quantity }) => {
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
                  <button type="button" className="cart-line__remove">Remove</button>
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
                  defaultValue={quantity}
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
          <button type="button" className="btn cart__checkout">Checkout</button>
          <Link to="/shop" className="cart__continue">Continue shopping</Link>
        </aside>
      </div>
    </main>
  );
}
