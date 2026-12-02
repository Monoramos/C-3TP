import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';

// Modify once we select an actual name for the ecommerce store
function Placeholder({ title }) {
    return (
        <main className="page">
            <h1>{title}</h1>
            <p>Comming soon.</p>
        </main>
    );
}

export default function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Placeholder title="Home" />} />
                <Route path="/shop" element={<Placeholder title="Shop" />} />
                <Route path="/profile" element={<Placeholder title="Profile" />} />
                <Route path="/login" element={<Placeholder title="Login" />} />
                <Route path="/cart" element={<Placeholder title="Cart" />} />
            </Routes>
        </>
    );
}