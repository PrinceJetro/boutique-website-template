import React from 'react';
import styles from '../styles/Header.module.css';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItems] = useState(3); // This would normally come from your cart state

  return (
    <header className={styles.header}>
      <div className={styles['header-container']}>
        {/* Mobile menu button (hidden on desktop) */}
        <button
          className={styles['mobile-menu-btn']}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles['logo-main']}>Boutique</span>
          <span className={styles['logo-sub']}>Luxury Fashion</span>
        </Link>

        {/* Main Navigation (hidden on mobile when menu is closed) */}
        <nav className={`${styles['main-nav']} ${isMobileMenuOpen ? styles.open : ''}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            </li>
            <li>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Shopping Cart */}
        <div className={styles['cart-icon']}>
          <Link to="/cart" aria-label="Shopping cart">
            <FaShoppingBag />
            {cartItems > 0 && <span className={styles['cart-count']}>{cartItems}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;