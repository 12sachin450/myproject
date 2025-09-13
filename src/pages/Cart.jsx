import React from 'react';
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cartItems, setCartItems } = useCart();

  const removeFromCart = (indexToRemove) => {
    setCartItems((prevItems) =>
      prevItems.filter((_, index) => index !== indexToRemove)
    );
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-msg">Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item fade-in">
              <img src={item.image} alt={item.name} className="cart-img" />
              <div className="cart-details">
                <h4>{item.name}</h4>
                <p>{item.brand}</p>
                <p>${item.price}</p>
                <div className='cart-btns'>
                <button onClick={() => removeFromCart(index)} className="remove-btn">
                  Remove
                </button>
                <Link to="/order"><button className='view-order'>Order now</button></Link>
                </div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default Cart;