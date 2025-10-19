import React from 'react';
import Sidebar from '../components/Sidebar';
import { useWishlist } from '../context/WishlistContext';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleBuyNow = (item) => {
    addToCart(item); // Add item directly to cart
    navigate('/checkout'); // Go to checkout
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2.5rem 3rem', maxWidth: 700, margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2.5rem' }}>Wishlist</h1>
        {wishlist.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#777' }}>
            Your wishlist is empty.
          </p>
        ) : (
          wishlist.map(item => (
            <div
              key={item.id}
              style={{
                background: '#fff',
                borderRadius: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                padding: '1rem 1.2rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 90, height: 90, borderRadius: 12, objectFit: 'contain' }}
                />
                <div>
                  <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.2rem', fontWeight: 600 }}>
                    {item.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: '1rem', color: '#555' }}>
                    <span style={{ fontWeight: 600, marginRight: 12, color: '#007aff' }}>
                      {item.selectedSite}
                    </span>
                    <span style={{ textDecoration: 'line-through', color: '#999', marginRight: 8 }}>
                      {item.price !== item.discountPrice && <>₹{item.price}</>}
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#33d17a' }}>
                      ₹{item.discountPrice}
                    </span>
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: '#28a745',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 10,
                    padding: '0.5rem 1.2rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 3px 8px rgba(40,167,69,0.6)',
                    fontSize: 15,
                    textDecoration: 'none'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#218838')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#28a745')}
                >
                  Buy Now
                </a>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  style={{
                    background: '#ff3b3b',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 10,
                    padding: '0.5rem 1.2rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 3px 8px rgba(255,59,59,0.6)',
                    transition: 'background-color 0.3s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d83030')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ff3b3b')}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
