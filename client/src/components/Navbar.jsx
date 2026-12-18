/**
 * @file client/src/components/Navbar.jsx
 * @brief Provides the responsive navigation, account controls, and cart count.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import '../css/navbar.css';
// The mobile menu is a CSS-only checkbox toggle so no state or JS logic of its own added (though subject to change)
/**
 * @brief Renders navigation and updates the account controls and cart count from context.
 * @return The storefront header and navigation.
 */
export default function Navbar() {
    const { user, logout } = useAuth();
    const { count } = useCart();
    const navigate = useNavigate();

    /**
     * @brief Ends the current session and opens the login page.
     * @return A promise that resolves after sign-out and navigation.
     */
    async function handleLogout() {
        await logout();
        navigate('/login');

    }

    return (
        <header className="navbar">
            <Link to="/" className="navbar__brand">
                PinsR'us
            </Link>

            <input type="checkbox" id="nav-toggle" className="navbar__toggle" />
            <label htmlFor="nav-toggle" className="navbar__burger" aria-label="Toggle menu">
                <span></span>
                <span></span>
                <span></span>
            </label>

            <nav className="navbar__links" aria-label="Main">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/shop">Shop</NavLink>
                <NavLink to="/profile">{user ? `Hi, ${user.firstName}` : 'Profile'}</NavLink>
                {user ? (
                    <button type="button" className="navbar__logout" onClick={handleLogout}>Log out</button>
                ) : (
                    <NavLink to="/login">Login</NavLink>
                )}
                <NavLink to="/cart" className="navbar__cart">
                    Cart{count > 0 && ` (${count})`}
                </NavLink>
            </nav>
        </header>
    );
}