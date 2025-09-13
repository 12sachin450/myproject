import React, { useState } from "react";
import "./Product.css"; // import the CSS file
import { useCart } from "../Context/CartContext";
import { FaEye, FaHeart, FaShoppingCart } from "react-icons/fa";


const Product = () => {
  const { addToCart } = useCart();

  // Related products data
  const relatedProducts = [
    {
      id: 1,
      name: "Lorus Youth Time Teacher",
      price: "$120.00",
      img: "/images/related-img1.jpg",
      review: "(1 review)",
      rating: 4,
    },
    {
      id: 2,
      name: "Xorus Youth Black Red",
      price: "$100.00",
      img: "/images/related-img2.jpg",
      review: "(1 review)",
      rating: 5,
    },
    {
      id: 3,
      name: "Paul Hewitt Breakwater Blue Lagoon",
      price: "$49.00",
      oldPrice: "$60.00",
      discount: "-18%",
      img: "/images/related-img3.jpg",
      review: "(1 review)",
      rating: 5,
    },
    {
      id: 4,
      name: "Lorus Youth Coloured Numbers",
      price: "$150.00",
      img: "/images/related-img4.jpg",
      review: "(0 review)",
      rating: 0,
    },
  ];

  // Product gallery images
  const images = [
    "images/gold-1.jpg",
    "images/gold-2.jpg",
    "images/gold-3.jpg",
    "images/gold-4.jpg",
  ];
  const BestSeller = [
  {
    id: 1,
    brand: "Fossil",
    name: "BERING AURORA COLLECTION",
    oldPrice: 90,
    newPrice: 75,
    discount: "-17%",
    img1: "/images/best-img1.jpg",
    img2: "/images/best-img02-1.jpg",
  },
  {
    id: 2,
    brand: "Maserati",
    name: "XORUS YOUTH BLACK RED",
    oldPrice: null,
    newPrice: 100,
    discount: null,
    img1: "/images/best-img2.jpg",
    img2: "/images/best-img02-2.jpg",
  },
  {
    id: 3,
    brand: "Daniel Wellington",
    name: "CLUSE LA BOHEME",
    oldPrice: null,
    newPrice: 80,
    discount: null,
    img1: "/images/best-img3.jpg",
    img2: "/images/best-img02-3.jpg",
  },
  {
    id: 4,
    brand: "Fossil",
    name: "TIMBERLAND HERITAGE REIMAGINED",
    oldPrice: 199,
    newPrice: 59,
    discount: "-70%",
    img1: "/images/best-img4.jpg",
    img2: "/images/best-img02-4.jpg",
  },
];

  const [selectedImg, setSelectedImg] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    
    <div className="product-page">
      <div className="top"> 
        <h1>Product</h1>
      </div>
      {/* Product Details Section */}
      <div className="product-details">
        {/* Left Side Images */}
        <div className="product-gallery">
          <div className="thumbnail-list">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="watch"
                className={selectedImg === img ? "active" : ""}
                onClick={() => setSelectedImg(img)}
              />
            ))}
          </div>
          <div className="main-image">
            <img src={selectedImg} alt="selected watch" />
          </div>
        </div>

        {/* Right Side Info */}
        <div className="product-info">
          <p className="breadcrumb">
            Home &gt; Shop &gt; Fossil &gt; Sara Miller Peony
          </p>
          <h2>Sara Miller Peony</h2>
          <div className="price">
            <span className="old-price">$80.00</span>
            <span className="new-price">$79.00</span>
            <span className="discount">-1%</span>
          </div>
          <p className="description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam.
          </p>

          {/* Quantity & Buttons */}
          <div className="actions">
            <div className="quantity">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button
              className="add-cart"
              onClick={() =>
                addToCart({
                  name: "Bering Titanium Sunray Orange",
                  brand: "Maserati",
                  price: 200,
                  image: "images/gold-1.jpg",
                })
              }
            >
              Add to cart
            </button>
          </div>

          <button className="buy-now">Buy Now</button>

          <p className="sku">SKU: D2300-3-2-3</p>
        </div>
      </div>

      {/* Related Products */}
      <div className="related-products">
        <h2>Related Products</h2>
        <div className="product-list">
          {relatedProducts.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-img">
                {item.discount && (
                  <span className="discount">{item.discount}</span>
                )}
                <img src={item.img} alt={item.name} />
                <div className="icons">
                  <FaEye />
                  <FaHeart />
                  <FaShoppingCart />
                </div>
              </div>
              <div className="product-info">
                <p className="name">{item.name}</p>
                <p className="price">
                  {item.oldPrice && (
                    <span className="old-price">{item.oldPrice}</span>
                  )}
                  {item.price}
                </p>
                <p className="review">{item.review}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
       <div className="bestseller">
      <h2 className="title">BEST SELLER</h2>
      <div className="grid">
        {BestSeller.map((BestSeller) => (
          <div key={BestSeller.id} className="card">
            {BestSeller.discount && (
              <span className="discount">{BestSeller.discount}</span>
            )}

            <div className="img-box">
              <img src={BestSeller.img1} alt={BestSeller.name} className="main-img" />
              <img src={BestSeller.img2} alt={BestSeller.name} className="hover-img" />

              <div className="icons">
                <button><FaHeart /></button>
                <button><FaEye  /></button>
              </div>
            </div>

            <div className="info">
              <p className="brand">{BestSeller.brand}</p>
              <h3 className="name">{BestSeller.name}</h3>
              <p className="price">
                {BestSeller.oldPrice && (
                  <span className="old-price">${BestSeller.oldPrice.toFixed(2)}</span>
                )}
                <span className="new-price">${BestSeller.newPrice.toFixed(2)}</span>
              </p>
              <button className="add-btn">ADD TO CART</button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
    
  );
};

export default Product;
