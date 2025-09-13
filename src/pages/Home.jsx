
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css'
import { height } from '@fortawesome/free-solid-svg-icons/fa0';

const TABS = ['Latest Products', 'Top Rating', 'Best Sellers'];

const productsData = {
  'Latest Products': [
    { id: 1, img: 'images/watch-latest-1.webp', alt: 'Latest Watch 1' },
    { id: 2, img: 'images/watch-latest-2.webp', alt: 'Latest Watch 2' },
    { id: 3, img: 'images/watch-latest-3.webp', alt: 'Latest Watch 3' },
  ],
  'Top Rating': [
    { id: 4, img: 'images/watch-toprated-1.webp', alt: 'Top Rated Watch 1' },
    { id: 5, img: 'images/watch-toprated-2.webp', alt: 'Top Rated Watch 2' },
    { id: 6, img: 'images/watch-toprated-3.webp', alt: 'Top Rated Watch 3' },
  ],
  'Best Sellers': [
    { id: 7, img: 'images/watch-bestseller-1.webp', alt: 'Best Seller Watch 1' },
    { id: 8, img: 'images/watch-bestseller-2.webp', alt: 'Best Seller Watch 2' },
    { id: 9, img: 'images/watch-bestseller-3.webp', alt: 'Best Seller Watch 3' },
  ],
};
const Home = () => {
    const [activeTab, setActiveTab] = useState(TABS[0]);
  return (
   <div>
      {/* Carousel */}
      <div className="boot">
        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
                aria-current={i === 0 ? "true" : undefined}
                aria-label={`Slide ${i + 1}`}
              ></button>
            ))}
          </div>
          <div className="carousel-inner">
            {[
              { src: "images/slider2-1.jpg", title: "NEW ARRIVALS" },
              { src: "images/slider2-2.jpg", title: "Stylish External Wrist Watch" },
              { src: "images/slider2-3.jpg", title: "THE CLASSIC" }
            ].map((item, index) => (
              <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                <img src={item.src} className="d-block w-100" alt={`Slide ${index + 1}`} height="600px" />
                <div className="topic">
                  <p>TIMELESS & ELEGENT</p>
                  <h1>{item.title}</h1>
                  <h4>Your specialist watch store</h4>
                  <br />
                  <button>Explore Now</button>
                </div>
              </div>
            ))}
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <section class="shop-by-brand">
  <h3 className="section-title">SHOP BY BRAND</h3>
  <div className="brand-grid">
    <div className="brand-item">
      <img src="images/banner-1.png" alt="CASTUS FIESTA" />
      
    </div>
    <div className="brand-item">
      <img src="images/banner-2.jpg" alt="DANIEL WELLINGTON" />
      
    </div>
    <div className="brand-item">
      <img src="images/banner-3.png" alt="FOSSIL" />
      
    </div>
    <div className="brand-item">
      <img src="images/banner-4.png" alt="MASERATI" />
    </div>
  </div>
  
</section>
 <section className="top-collection autoshow">
      <h2>Top Collection</h2>

      <div className="tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={tab === activeTab ? 'tab active' : 'tab'}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {productsData[activeTab].map(product => (
          <div key={product.id} className="product-card">
            <Link to="/next" className="detail"><img src={product.img} alt={product.alt} /></Link>
          </div>
        ))}
      </div>
    </section>
    <div className="top">
          <h5>A VARIETY OF 300+ COLLECTION</h5>
          <h1><span>CHOOSE A</span> DIAL</h1>
         
        </div>

        <div className="client-grid imageReveal">
          <img className="cli-img" src="images/client-1.avif" alt="" />
          <img  className="cli-img" src="images/client-2.png" alt="" />
          <img  className="cli-img" src="images/client-6.avif" alt="" />
          <img  className="cli-img" src="images/client-4.avif" alt="" />
          <img  className="cli-img" src="images/client-5.avif" alt="" />
        </div>

      <div className="hero-1">
    <div className="hero-image-1">
      <img src="images/new-1.webp" alt="" height="400px" width="100px" />
    </div>
    <div className="hero-content-1">
      <div className="label">New Arrival</div>
      <h1>Heures Créatives Romantique.</h1>
      <p>
        Inspired by a piece from 1916 created during the Belle Époque and
        Art Nouveau period
      </p>
      <button>Shop Now</button>
    </div>
  </div>
  <div>
          <div className="top">
            <h1>TESTIMONIALS</h1>
          </div>
          <div className="tesm-grid">
          <div>
          
            <h4>"Amezing piece of history"</h4>
            <p>Lorem ipsum dolor sit amet, consectetur <br /> adipisicing elit. Excepturi, </p>
            <img src="images/tesm-1.jpg" alt="" />
            <p>ANN SMITH</p>
          </div>
          <div>
            
             <h4>"Fabulous Ground"</h4>
            <p>Lorem ipsum dolor sit amet, consectetur  <br />adipisicing elit. Excepturi, </p>
            <img src="images/tesm-2.jpg" alt="" />
            <p>SAITAMA ONE</p>
          </div>
          <div>
            
            <h4>"Stunning Design"</h4>
            <p>Lorem ipsum dolor sit amet, consectetur  <br />adipisicing elit. Excepturi,  </p>
            <img src="images/tesm-3.jpg" alt="" />
            <p>SARA CLINTON</p>
          </div>
        </div>
        </div>
  
    </div>
  )
}

export default Home
