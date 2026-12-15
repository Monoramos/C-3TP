import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'pinsrus-cart';

// Read the saved cart from the browser, or start empty
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  // Save to the browser every time the cart changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(slug, quantity = 1) {
    setItems((current) => {
      const existing = current.find((i) => i.slug === slug);
      if (existing) {
        // Already in the cart: bump the quantity (max 20)
        return current.map((i) =>
          i.slug === slug ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
        );
      }
      return [...current, { slug, quantity }];
    });
  }

  function updateQuantity(slug, quantity) {
    setItems((current) =>
      current.map((i) => (i.slug === slug ? { ...i, quantity } : i))
    );
  }

  function removeItem(slug) {
    setItems((current) => current.filter((i) => i.slug !== slug));
  }

  // Total number of pins, for the navbar
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, addItem, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

// Any component calls useCart() to get the cart and its functions
export function useCart() {
  return useContext(CartContext);
}