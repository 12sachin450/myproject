import React from 'react';
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faInstagram,
  faFacebook,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => (
  <footer className="footer">
    <div className="footer-columns">
      <div className="footer-col">
        <h4>Information</h4>
        <ul>
          <li><a href="#">Search</a></li>
          <li><a href="#">Help</a></li>
          <li><a href="#">Shipping Details</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Information</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>My Account</h4>
        <ul>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Return Centre</a></li>
          <li><a href="#">Deliveries</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Help</h4>
        <ul>
          <li><a href="#">Search Terms</a></li>
          <li><a href="#">Advanced Search</a></li>
          <li><a href="#">Help & FAQs</a></li>
          <li><a href="#">Store Locations</a></li>
          <li><a href="#">Orders and Returns</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Watches</h4>
        <ul>
          <li><a href="#">Hizone Watch</a></li>
          <li><a href="#">Giordano Watch</a></li>
          <li><a href="#">Romex Watch</a></li>
          <li><a href="#">Smart Watches</a></li>
          <li><a href="#">Philippe Watches</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4>Support</h4>
        <ul>
          <li><a href="#">Chat Support</a></li>
          <li><a href="#">E‑Mail Support</a></li>
          <li><a href="#">24/7 Support</a></li>
          <li><a href="#">Customer Stories</a></li>
          <li><a href="#">Terms of Use</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="logo"><img src="images/2017-10-31.webp" alt="" /></div>
      <div className="social-icons">
        {/* Replace with actual icons */}
         <span>
      <FontAwesomeIcon icon={faInstagram}  />
    </span>
    <span>
      <FontAwesomeIcon icon={faFacebook}  />
    </span>
    <span>
      <FontAwesomeIcon icon={faTwitter}  />
    </span>
      </div>
      <div className="payments">
        <span>Visa</span><span>MasterCard</span><span>PayPal</span><span>Discover</span>
      </div>
      <div className="copyright">
        © 2025 Chrono Dial
      </div>
    </div>
  </footer>
);

export default Footer;
