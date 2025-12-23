import React from 'react';
import { AiOutlineInstagram, AiOutlineLinkedin } from 'react-icons/ai';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div className="newsletter">
        <h3>BE THE FIRST TO KNOW</h3>
        <p>Sign up for updates from mettā muse.</p>
        <div className="subscribe-box">
          <input type="email" placeholder="Enter your e-mail..." />
          <button>SUBSCRIBE</button>
        </div>
      </div>
      <div className="contact-us">
        <h3>CONTACT US</h3>
        <p>+44 221 133 5360</p>
        <p>customercare@mettamuse.com</p>
        <h3>CURRENCY</h3>
        <p>🇺🇸 USD</p>
      </div>
    </div>

    <hr className="footer-divider" />

    <div className="footer-bottom">
      <div className="footer-links">
        <h3>mettā muse</h3>
        <ul>
          <li>About Us</li>
          <li>Stories</li>
          <li>Artisans</li>
          <li>Boutiques</li>
        </ul>
      </div>
      <div className="footer-links">
        <h3>QUICK LINKS</h3>
        <ul>
          <li>Orders & Shipping</li>
          <li>Join/Login as a Seller</li>
          <li>Payment & Pricing</li>
          <li>Returns & Refunds</li>
        </ul>
      </div>
      <div className="social-links">
        <h3>FOLLOW US</h3>
        <div className="icons">
          <AiOutlineInstagram size={24} />
          <AiOutlineLinkedin size={24} />
        </div>
        <h3 className="payment-heading">mettā muse ACCEPTS</h3>
        <div className="payment-icons">
          {/* Add small gray boxes or SVGs for payment icons */}
          <div className="pay-box">GPay</div>
          <div className="pay-box">Visa</div>
          <div className="pay-box">PayPal</div>
        </div>
      </div>
    </div>
    <p className="copyright">Copyright © 2025 mettamuse. All rights reserved.</p>
  </footer>
);

export default Footer;
