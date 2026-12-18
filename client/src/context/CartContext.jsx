/**
 * @file client/src/context/CartContext.jsx
 * @brief Keeps the signed-in cart in sync with the API and exposes cart actions.
 * @author Ramon Ramos
 * @author Michael White
 * @author Durand Dyer-Branch
 */

import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

/**
 * @brief Loads the current account’s cart and shares cart state and actions.
 * @param children React descendants that use the cart context.
 * @return The cart provider wrapping its children.
 */
export function CartProvider({ children }) {
  const { user, checking, sessionExpired } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  /**
   * @brief Sends a cart request and replaces local items with the complete cart returned by the server.
   * @param path Cart API path relative to /api.
   * @param options Request method and body, when needed.
   * @return A promise that resolves after the local items are updated.
   * @throws Error If the request fails. A 401 also clears the current account in context.
   */

  async function send(path, options) {
    try {
      const data = await api(path, options);
      setItems(data.items);
    } catch (err) {
      if (err.status === 401) sessionExpired(); // cookie no longer valid
      throw err;                                // let the page decide what to show
    }
  }

  /** @brief Clears or reloads the cart when authentication state changes. */
  useEffect(() => {
    if (checking) return;            // don't know who's logged in yet
    if (!user) {
      setItems([]);                  // logged out: nothing to show
      setLoading(false);
      return;
    }
    setLoading(true);
    send('/cart')
      .catch(/** @brief Consumes a cart load error after send handles any 401. */() => { })
      .finally(/** @brief Ends the loading state after the cart request settles. */() => setLoading(false));
  }, [user, checking]);

  /**
   * @brief Adds a pin or increases its existing cart quantity.
   * @param slug Product slug.
   * @param quantity Number of pins to add, defaulting to one.
   * @return A promise that resolves after the local cart is refreshed.
   */
  function addItem(slug, quantity = 1) {
    return send('/cart/items', { method: 'POST', body: { slug, quantity } });
  }

  /**
   * @brief Sets the quantity of an existing cart item.
   * @param slug Product slug.
   * @param quantity New quantity from 1 to 20.
   * @return A promise that resolves after the local cart is refreshed.
   */
  function updateQuantity(slug, quantity) {
    return send(`/cart/items/${slug}`, { method: 'PATCH', body: { quantity } });
  }

  /**
   * @brief Removes a pin from the cart.
   * @param slug Product slug.
   * @return A promise that resolves after the local cart is refreshed.
   */
  function removeItem(slug) {
    return send(`/cart/items/${slug}`, { method: 'DELETE' });
  }
  /** @brief Places an order from the whole cart and clears the local cart. */
  async function checkout() {
    try {
      const data = await api('/orders', { method: 'POST' });
      setItems([]);            // the server emptied the cart; mirror it
      return data.order;
    } catch (err) {
      if (err.status === 401) sessionExpired();
      throw err;
    }
  }
  /** @brief Adds each cart line’s quantity to the total pin count for the navbar. */
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, loading, addItem, updateQuantity, removeItem, checkout }}>
      {children}
    </CartContext.Provider>
  );
}

/**
 * @brief Reads the items, counts, loading state, and cart actions from context.
 * @return The current cart context value.
 */
export function useCart() {
  return useContext(CartContext);
}
