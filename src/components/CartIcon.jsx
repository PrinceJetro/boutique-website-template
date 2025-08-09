import React from 'react';
import { FaShoppingBag } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CartIcon = ({ cartCount = 0 }) => (
  <div style={{ position: 'relative' }}>
    <Link to="/cart" aria-label="Shopping cart">
      <FaShoppingBag size={22} />
      {cartCount > 0 && (
        <span style={{
          position: 'absolute',
          top: -8,
          right: -8,
          background: '#b88b58',
          color: 'white',
          borderRadius: '50%',
          width: 20,
          height: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.7rem',
          fontWeight: 'bold',
        }}>{cartCount}</span>
      )}
    </Link>
  </div>
);

export default CartIcon;
