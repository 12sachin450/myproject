import React from 'react'
import './Shop.css'
import { useCart } from '../Context/CartContext';
const Shop = () => {
  const { addToCart } = useCart();
  const sizes = ["M", "S", "X", "XL"];
  
  return (
    <div>
      <div>
        <h1 className="top">Shop</h1>
       </div>
       <div className="s-list">
        <h3>Categories</h3>
      <p>Castus Fiesta</p>
      <p>Men's</p>
      <p>Women's</p>
      <p>Daniel Wellington</p>
      <p>Fossil</p>
      <p>Maserati</p>
      <p>Half Dannal</p>
      <p>TAG Heuer</p>
      <p>Tommy Hilfiger</p>
      <form>
        <label className="from-label">PRICE</label>
        <input type="range" className="form-range" />
        <p>range:$19-$150</p>
      </form>
      <h4>Color</h4>
      <p>Black</p>
      <p>Red</p>
      <p>yellow</p>
      <p>green</p>
      <p>brown</p>
      <div className="sidebar">
      {/* Size Section */}
      <div className="sidebar-section">
        <h3>SIZE</h3>
        <div className="sizes">
          {sizes.map((size, index) => (
            <button key={index} className="size-btn">{size}</button>
          ))}
        </div>
      </div>

    </div>
       </div>
       <div className="s-product_list">
        <div>
            <img src="images/shop-img1.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Aurora Collection</h6>
            <p><del>$90.00</del> $75.00.</p>
            <button onClick={() => addToCart({
  name: "Bering Aurora Collection",
  brand: "Fossil",
  price: 75,
  image: "images/shop-img1.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img2.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Rose Gold Steel Mesh</h6>
            <p>$100.00 – $350.00</p>
             <button onClick={() => addToCart({
  name: "Bering Rose Gold Steel Mesh",
  brand: "Fossil",
  price: 350,
  image: "images/shop-img2.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img3.jpg" alt="" height="300px" /><br /><br />
            <p>Maserati</p>
            <h6>Bering Titanium Sunray Orange</h6>
            <p>$200.00</p>
             <button onClick={() => addToCart({
  name: "Bering Titanium Sunray Orange",
  brand: "Maserati",
  price: 200,
  image: "images/shop-img3.jpg"
})}>
  Add to cart
</button>
        </div>
       
       </div>
        <div className="s-product_list">
        <div>
            <img src="images/shop-img4.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Aurora Collection</h6>
            <p><del>$90.00</del> $75.00.</p>
             <button onClick={() => addToCart({
  name: "Bering Aurora Collection",
  brand: "Fossil",
  price: 75,
  image: "images/shop-img4.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img5.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Rose Gold Steel Mesh</h6>
            <p>$100.00 – $350.00</p>
              <button onClick={() => addToCart({
  name: "Bering Rose Gold Steel Mesh",
  brand: "Fossil",
  price: 200,
  image: "images/shop-img5.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img6.jpg" alt="" height="300px" /><br /><br />
            <p>Maserati</p>
            <h6>Bering Titanium Sunray Orange</h6>
            <p>$200.00</p>
             <button onClick={() => addToCart({
  name: "Bering Titanium Sunray Orange",
  brand: "Maserati",
  price: 200,
  image: "images/shop-img6.jpg"
})}>
  Add to cart
</button>
        </div>
       
       </div>
        <div className="s-product_list">
        <div>
            <img src="images/shop-img7.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Aurora Collection</h6>
            <p><del>$90.00</del> $75.00.</p>
             <button onClick={() => addToCart({
  name: "Bering Aurora Collection",
  brand: "Fossil",
  price: 75,
  image: "images/shop-img7.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img8.jpg" alt="" height="300px" /><br /><br />
            <p>Fossil</p>
            <h6>Bering Rose Gold Steel Mesh</h6>
            <p>$100.00 – $350.00</p>
              <button onClick={() => addToCart({
  name: "Bering Rose Gold Steel Mesh",
  brand: "Fossil",
  price: 100,
  image: "images/shop-img8.jpg"
})}>
  Add to cart
</button>
        </div>
         <div>
            <img src="images/shop-img9.jpg" alt="" height="300px" /><br /><br />
            <p>Maserati</p>
            <h6>Bering Titanium Sunray Orange</h6>
            <p>$200.00</p>
             <button onClick={() => addToCart({
  name: "Bering Titanium Sunray Orange",
  brand: "Maserati",
  price: 200,
  image: "images/shop-img9.jpg"
})}>
  Add to cart
</button>
        </div>
       </div>
    </div>
  )
}

export default Shop