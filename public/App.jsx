import { Routes, Route, Link } from 'react-router-dom';
import PromoBanner from './components/PromoBanner.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Cart from './pages/Cart.jsx';
import ProductPage from './product/ProductPage.jsx';

// Shown for any URL that doesn't match a route above
function NotFound() {
  return (
    <main className="page">
      <h1 className="section-title">Page not found</h1>
      <p style={{ textAlign: 'center' }}>
        That page doesn't exist. <Link to="/">Back to the home page</Link>.
      </p>
    </main>
  );
}

export default function App() {
  return (
    <>
      <PromoBanner />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:category" element={<Shop />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
