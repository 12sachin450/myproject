import React, { createContext, useContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
  setCartItems((prevItems) => [...prevItems, product]);
  alert(`${product.name} added to cart!`);
};


  const cartCount = cartItems.length;

  return (
  <CartContext.Provider value={{ cartItems, addToCart, cartCount, setCartItems }}>
    {children}
  </CartContext.Provider>
);

};

export const useCart = () => useContext(CartContext);
