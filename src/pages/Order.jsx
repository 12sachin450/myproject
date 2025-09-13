import React from "react"

const Order = () => {
  return (
    <div className="checkout-container">
      {/* Left - Delivery form */}
      <div className="checkout-left">
        <h2>Delivery</h2>
        <form>
          <label>Email</label>
          <input type="email" value="sandy123@gmail.com" readOnly />

          <div className="checkbox">
            <input type="checkbox" id="news" />
            <label htmlFor="news">Email me with news and offers</label>
          </div>

          <label>Country/Region</label>
          <select>
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
          </select>

          <div className="name-fields">
            <input type="text" placeholder="First name" value="sandy" />
            <input type="text" placeholder="Last name" value="master" />
          </div>

          <input type="text" placeholder="Address" />
          <input type="text" placeholder="Apartment, suite, etc. (optional)" />

          <div className="location-fields">
            <input type="text" placeholder="City" />
            <select>
              <option>State</option>
              <option>Tamil Nadu</option>
              <option>Karnataka</option>
            </select>
            <input type="text" placeholder="PIN Code" />
          </div>
        </form>
      </div>

      {/* Right - Order summary */}
      <div className="checkout-right">
        <div className="order-item">
          <img
            src="images/watch-latest-1.webp"
            alt="Golden Black Automatic"
          />
          <div>
            <p><strong>Golden Black Automatic</strong></p>
            <span>Black / Steel / 40 mm</span>
          </div>
          <p className="price">$13.78</p>
        </div>

        <div className="summary">
          <div className="line">
            <span>Subtotal</span>
            <span>$13.78</span>
          </div>
          <div className="line">
            <span>Shipping</span>
            <span>Enter shipping address</span>
          </div>
          <div className="line">
            <span>Estimated taxes</span>
            <span>$1.24</span>
          </div>
          <div className="total">
            <span>Total</span>
            <span>USD <strong>$15.02</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
