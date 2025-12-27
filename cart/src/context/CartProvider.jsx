// src/context/CartProvider.jsx

import React, { useReducer } from "react";
import { CartContext } from "./CartContext";
import { cartReducer, initialState } from "../components/cartReducer";

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
