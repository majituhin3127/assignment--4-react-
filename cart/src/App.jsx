import React from "react";
import CartProvider from "./context/CartProvider";
import Navbar from "./components/Navbar";
import Product from "./components/Product";

const App = () => {
  return (
    <CartProvider>
      <Navbar />
      <Product />
    </CartProvider>
  );
};

export default App;
