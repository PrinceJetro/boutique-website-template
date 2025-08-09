import React from 'react';
import { FaInstagram, FaTwitter, FaFacebookF, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import styles from '../styles//Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.footerContainer}>
      <div className={styles.footerSection}>
        <h3 className={styles.footerHeading}>About Us</h3>
        <p className={styles.footerText}>
          Boutique Luxe offers carefully curated fashion pieces that combine quality, 
          comfort, and timeless style for the modern individual.
        </p>
      </div>

      <div className={styles.footerSection}>
        <h3 className={styles.footerHeading}>Quick Links</h3>
        <ul className={styles.footerLinks}>
          <li><a href="/">Home</a></li>
          <li><a href="/shop">Shop</a></li>
          <li><a href="/shop?category=Female">Women's Collection</a></li>
          <li><a href="/shop?category=Male">Men's Collection</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
      </div>

      <div className={styles.footerSection}>
        <h3 className={styles.footerHeading}>Contact Info</h3>
        <ul className={styles.contactInfo}>
          <li>
            <FaMapMarkerAlt className={styles.contactIcon} />
            <span>123 Fashion Avenue, Style City</span>
          </li>
          <li>
            <FaPhone className={styles.contactIcon} />
            <span>+1 (234) 567-8900</span>
          </li>
          <li>
            <FaEnvelope className={styles.contactIcon} />
            <span>info@boutiqueluxe.com</span>
          </li>
        </ul>
      </div>

      <div className={styles.footerSection}>
        <h3 className={styles.footerHeading}>Follow Us</h3>
        <div className={styles.socialIcons}>
          <a href="https://instagram.com" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://twitter.com" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="https://facebook.com" aria-label="Facebook">
            <FaFacebookF />
          </a>
        </div>
        <div className={styles.newsletter}>
          <p>Subscribe to our newsletter</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </div>

    <div className={styles.footerBottom}>
      <p>&copy; {new Date().getFullYear()} Boutique Luxe. All rights reserved.</p>
      <div className={styles.legalLinks}>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="/shipping">Shipping Policy</a>
      </div>
    </div>
  </footer>
);

export default Footer;