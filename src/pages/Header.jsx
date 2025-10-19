import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ background: '#1976d2', color: 'white', padding: '1rem 0', marginBottom: '2rem' }}>
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <Link to="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart</Link>
        <Link to="/orders" style={{ color: 'white', textDecoration: 'none' }}>Orders</Link>
        <Link to="/wishlist" style={{ color: 'white', textDecoration: 'none' }}>Wishlist</Link>
        <Link to="/coupons" style={{ color: 'white', textDecoration: 'none' }}>Coupons</Link>
        <Link to="/settings" style={{ color: 'white', textDecoration: 'none' }}>Settings</Link>
      </nav>
    </header>
  );
}