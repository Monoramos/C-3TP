import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user, checking, sessionExpired } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Every cart request goes through here. The reply IS the cart.
  async function send(path, options) {
    try {
      const data = await api(path, options);
      setItems(data.items);
    } catch (err) {
      if (err.status === 401) sessionExpired(); // cookie no longer valid
      throw err;                                // let the page decide what to show
    }
  }

  // Load the cart whenever the logged-in user changes (login, logout, refresh)
  useEffect(() => {
    if (checking) return;            // don't know who's logged in yet
    if (!user) {
      setItems([]);                  // logged out: nothing to show
      setLoading(false);
      return;
    }
    setLoading(true);
    send('/cart')
      .catch(() => {})               // 401 already handled inside send
      .finally(() => setLoading(false));
  }, [user, checking]);

  function addItem(slug, quantity = 1) {
    return send('/cart/items', { method: 'POST', body: { slug, quantity } });
  }

  function updateQuantity(slug, quantity) {
    return send(`/cart/items/${slug}`, { method: 'PATCH', body: { quantity } });
  }

  function removeItem(slug) {
    return send(`/cart/items/${slug}`, { method: 'DELETE' });
  }

  // Total number of pins, for the navbar
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, loading, addItem, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}