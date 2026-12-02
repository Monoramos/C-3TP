import { NavLink, Link } from 'react-router-dom';
import '../css/navbar.css';

// The mobile menu is a CSS-only checkbox toggle so no state or JS logic of its own added (though subject to change)
export default function Navbar() {
    return (
        <header className="navbar">
            <Link to="/" className="navbar__brand">
                STORENAME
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
                <NavLink to="/profile">Profile</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/cart" className="navbar__cart">Cart</NavLink>
            </nav>
        </header>
    );
}