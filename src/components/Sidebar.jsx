import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { icon: '🏠', label: 'Home', to: '/' },
  { icon: '🛒', label: 'Cart', to: '/cart' },
  { icon: '📦', label: 'Orders', to: '/orders' },
  { icon: '❤️', label: 'Wishlist', to: '/wishlist' },
  { icon: '🎟️', label: 'Coupons', to: '/coupons' },
  { icon: '⚙️', label: 'Settings', to: '/settings' }
];

export default function BottomNavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      background: '#fff',
      borderTop: '1px solid #eaeaea',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '8px 0',
      zIndex: 1000,
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {navItems.map(({ icon, label, to }) => {
        const isActive = location.pathname === to;
        
        return (
          <button
            key={to}
            onClick={() => navigate(to)}
            aria-label={label}
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: isActive ? '#ff3f6c' : '#777',
              fontWeight: isActive ? '700' : '500',
              fontSize: 12,
              minWidth: 50,
              padding: '6px 0',
              transition: 'color 0.2s ease'
            }}
          >
            <span
              style={{
                fontSize: 24,
                marginBottom: 4,
                userSelect: 'none'
              }}
            >
              {icon}
            </span>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
