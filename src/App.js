import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Footer from './pages/Footer';
import Product from './pages/Product';
import ContactInfo from './pages/Contact';
import { CartProvider } from './Context/CartContext';
import Cart from './pages/Cart';
import Login from './pages/Login';
import ProductDetails from './pages/ProductDetails';
import Order from './pages/Order';

const App = () => {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shops" element={<Shop />} />
          <Route path="/products" element={<Product />} />
          <Route path="/blog" element={<ContactInfo />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/next" element={<ProductDetails />} />
          <Route path="/Checkout" element={<Order />} />

        </Routes>
        
        <Footer />
      </Router>
    </CartProvider>
  );
};

export default App;
