import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faSearch, faHeart, faBagShopping } from '@fortawesome/free-solid-svg-icons';
import './navbar.css';
import { useCart } from '../../Context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState('');

  const toggleSearch = () => {
    setShowSearch((prev) => !prev);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          <span className="logo-icon"><img src="images/2017-10-31.webp" alt="" /></span>
        </Link>
      </div>

      <div className="navbar">
        <Link to="/" className="nav-link">HOME</Link>
        <Link to="/shops" className="nav-link">SHOPS</Link>
        <Link to="/products" className="nav-link">PRODUCTS</Link>
        <Link to="/blog" className="nav-link">CONTACT</Link>
      </div>

      <div className="navbar-right">
        <FontAwesomeIcon icon={faSearch} className="icon" onClick={toggleSearch} style={{ cursor: 'pointer' }} />
        
        <Link to="/Login" className="login-icon">
          <FontAwesomeIcon icon={faUser} className="icon" />
        </Link>

        <FontAwesomeIcon icon={faHeart} className="icon" />

        <Link to="/cart" className="cart-icon">
          <FontAwesomeIcon icon={faBagShopping} className="icon" />
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>

      {/* Search Input Field */}
      {showSearch && (
  <div className="search-overlay">
    <button className="close-btn" onClick={toggleSearch}>×</button>
    <div className="search-container">
      <p className="search-title">WHAT ARE YOU LOOKING FOR?</p>
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder=""
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input-line"
        />
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
      </div>
    </div>
  </div>
)}

    </nav>
  );
};

export default Navbar;
