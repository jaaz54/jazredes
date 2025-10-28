import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";
import Checkout from "./components/Checkout";
import NotFound from "./components/NotFound";

export default function App() {
  const [cart, setCart] = useState([]);
  const [userLogged, setUserLogged] = useState(false);

  const addToCart = (product) => {
    // agregar una copia con id único por instancia
    setCart(prev => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  return (
    <>
      <Navbar cartCount={cart.length} userLogged={userLogged} setUserLogged={setUserLogged} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} clearCart={clearCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} userLogged={userLogged} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
