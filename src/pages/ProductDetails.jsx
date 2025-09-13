import React, { useState } from "react";
import "./ProductDetails.css";


const ProductDetails = () => {
  const [material, setMaterial] = useState("Steel");
  const [size, setSize] = useState("22 mm");
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };
  return (
    <div>
      <div className="product-detail-container">
      {/* Left side - image and thumbnails */}
      <div className="product-images">
        <img src="images/watch-latest-1.webp" alt="Main Watch" className="main-img" />
        <div className="thumbnails">
          {["1", "2", "3"].map((num) => (
            <img
              key={num}
              src={`images/watch-latest-${num}.webp`}
              alt={`Thumbnail ${num}`}
              className="thumb-img"
            />
          ))}
        </div>
      </div>

      {/* Right side - product details */}
      <div className="product-info-2">
        <h2>Stainless Steel</h2>
        <p className="description">
          Everyone must have a product in their wardrobe. Wear these watches and start admiring everyone
          who is staring at you. Everyone loves this fashionable, trendsetting design. It is a 100%...
        </p>

        {/* Ratings */}
        <div className="stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <i key={i} className="fa-solid fa-star" style={{ color: "orange" }}></i>
          ))}
          <span> 4 reviews</span>
        </div>

        <p className="price"><strong>Price:</strong> $22.54</p>

        <p><strong>Color:</strong> 🔵 ⚫</p>

        <p><strong>Material:</strong></p>
        <div className="options">
          {["Steel", "Rubber", "Silicone", "Leather"].map((opt) => (
            <button
              key={opt}
              className={material === opt ? "selected" : ""}
              onClick={() => setMaterial(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <p><strong>Size:</strong></p>
        <div className="options">
          {["22 mm", "25 mm", "44 mm", "40 mm"].map((s) => (
            <button
              key={s}
              className={size === s ? "selected" : ""}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <p><strong>Vendor:</strong> Ticking Timer</p>
        <p><strong>Type:</strong> Analog</p>

        <div className="quantity">
          <strong>Quantity:</strong>
          <button onClick={() => handleQuantityChange(-1)}>-</button>
          <span>{quantity}</span>
          <button onClick={() => handleQuantityChange(1)}>+</button>
        </div>

        <div className="action-buttons">
          <button className="cart-btn">ADD TO CART</button>
          <button className="wishlist-btn">ADD TO WISHLIST</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default ProductDetails

