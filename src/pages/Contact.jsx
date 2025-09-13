import React from 'react';
import './Contact.css';

const ContactInfo = () => {
  return (
       <div>
        <div className='top'>
          <h1>contact</h1>
        </div>
        <div className="store-locator">
      <div className="locator-content">
        <div className="map">
          <img src="images/locator-1.jpg" alt="World Map" />
        </div>

        <div className="text-content">
          <small>STORE</small>
          <h1>LOCATOR</h1>
          <p>
            Inspired by the speed and precision of time,<br />
            this collection embodies the swift elegance of<br />
            modern watchmaking.
          </p>
          <button>Find the store</button>
        </div>
      </div>
    </div>

    <div className="contact-container">
      <div className="contact-left">
        <img src="images/contact-img_2.jpg" alt="Watch" />
      </div>
      <div className="contact-right">
        <h2>YOU CAN CONTACT US</h2>
        <form>
          <input type="text" placeholder="Enter Name" required />
          <input type="text" placeholder="Enter Address" required />
          <textarea placeholder="Enter Message" rows="5" required></textarea>
          <button type="submit">SUBMIT</button>
        </form>
      </div>
    </div>


    <footer className="footer">
      <div className="footer-top-logo">
        <img src="images/2017-10-31.webp" alt="Heritage Logo" />
      </div>

      <div className="footer-content">
        {/* Contact Us */}
        <div className="footer-section">
          <h4>CONTACT US</h4>
          <p> 520, West valey, Anim ad minim,</p>
          <p>+91 1234567890</p>
          <p> info@domainname.com</p>
        </div>

        {/* Share With Us */}
        <div className="footer-section">
          <h4>SHARE WITH US</h4>
          <p>Special offers on social networks</p>
          
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h4>NEWSLETTER</h4>
          <p>Subscribe our newsletter</p>
          <div className="newsletter">
            <input type="email" placeholder="Email Address" />
            
          </div>
        </div>

        {/* Instagram Gallery */}
        <div className="footer-section">
          <h4>#INSTAGRAM</h4>
          <p>Our Instagram Gallery</p>
          <div className="insta-gallery">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <img key={n} src={`/images/watch${n}.jpg`} alt={`watch${n}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Life is made up of two things Time and Love. Time is free but it is priceless. 
          You can’t own it but you can use it. You can’t keep it but you can spend it. 
          Once you have lost it you can never get it back. Love multiplies when you give it!
        </p>
      </div>
</footer>
   </div>
  );
};

export default ContactInfo;
