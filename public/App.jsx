import { Routes, Route } from 'react-router-dom';
import PromoBanner from './components/PromoBanner.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Login from './pages/Login.jsx';
import Profile from './pages/Profile.jsx';
import ProductPage from './product/ProductPage.jsx';

// Stand-in until each real page is built, one at a time.
function Placeholder({ title }) {
  return (
    <main className="page">
      <h1>{title}</h1>
      <p>Coming soon.</p>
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
        <Route path="/register" element={<Placeholder title="Create account" />} />
        <Route path="/cart" element={<Placeholder title="Cart" />} />
      </Routes>
      <Footer />
    </>
  );
}
