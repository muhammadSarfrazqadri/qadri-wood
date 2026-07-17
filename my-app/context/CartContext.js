"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // LocalStorage se data load karne ke liye (Client-side safely)
  useEffect(() => {
    const savedCart = localStorage.getItem('qadri_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Jab bhi cart items change hon, localstorage update ho
  const saveCart = (newItems) => {
    setCartItems(newItems);
    localStorage.setItem('qadri_cart', JSON.stringify(newItems));
  };

  // 1. Add Item to Cart
  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      const updated = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      );
      saveCart(updated);
    } else {
      saveCart([...cartItems, { ...product, quantity }]);
    }
  };

  // 2. Remove Item from Cart
  const removeFromCart = (productId) => {
    const updated = cartItems.filter((item) => item.id !== productId);
    saveCart(updated);
  };

  // 3. Clear Complete Cart
  const clearCart = () => {
    saveCart([]);
  };

  // 4. Total Quantity Count
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  // 5. Total Price Amount
  const cartSubtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalQuantity, cartSubtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}