// src/context/CartContext.tsx
import React, { createContext, useState, ReactNode, useMemo } from "react";

// CartItem interface
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  selectedSide?: string;
  selectedDrink?: string;
  extras?: string[];           // For display
  selectedExtras?: string[];   // Actual extras selection
}

interface CartContextProps {
  cart: CartItem[];
  cartCount: number;           // Total items in cart (for tab badge)
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextProps>({
  cart: [],
  cartCount: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
});

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Compute total number of items in cart
  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Add item to cart
  const addToCart = (item: CartItem) => {
    const existingIndex = cart.findIndex(
      i =>
        i.id === item.id &&
        i.selectedSide === item.selectedSide &&
        i.selectedDrink === item.selectedDrink &&
        JSON.stringify(i.selectedExtras || []) === JSON.stringify(item.selectedExtras || [])
    );

    if (existingIndex >= 0) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += item.quantity;
      setCart(updatedCart);
    } else {
      setCart([...cart, item]);
    }
  };

  // Remove item by id
  const removeFromCart = (id: string) => {
    setCart(cart.filter(i => i.id !== id));
  };

  // Update quantity of a specific item
  const updateQuantity = (id: string, quantity: number) => {
    setCart(cart.map(i => (i.id === id ? { ...i, quantity } : i)));
  };

  // Clear cart
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, cartCount, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};