/**
 * @file client/src/components/Footer.jsx
 * @brief Provides the shared storefront footer and its shop and account links.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { Link } from 'react-router-dom';
import '../css/footer.css';

/**
 * @brief Renders the brand description, shop and account links, and copyright notice.
 * @return The storefront footer.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <h3 className="footer__brand">PinsR'us</h3>
          <p>Small-batch enamel pins, designed by hand.</p>
        </div>
        <nav aria-label="Footer">
          <h4>Shop</h4>
          <Link to="/shop">All pins</Link>
          <Link to="/shop/character-mascot">Characters</Link>
          <Link to="/shop/nature-botanical">Nature</Link>
        </nav>
        <nav aria-label="Account">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </div>
      <p className="footer__copy">&copy; 2026 PinsR'us. All rights reserved.</p>
    </footer>
  );
}
