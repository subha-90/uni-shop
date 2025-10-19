import React from 'react';
import Sidebar from '../components/Sidebar';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleQtyChange = (id, e) => {
    let qty = parseInt(e.target.value, 10);
    if (isNaN(qty) || qty < 1) qty = 1;
    updateQuantity(id, qty);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2.5rem 3rem', maxWidth: 700, margin: '0 auto', position: 'relative', paddingBottom: 140 }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2.5rem' }}>Your Cart</h1>

        {cart.length === 0 ? (
          <p style={{ fontSize: '1.2rem', textAlign: 'center', marginTop: 100, color: '#777' }}>
            Your cart is empty.
          </p>
        ) : (
          cart.map(item => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff',
                padding: '1rem 1.2rem',
                borderRadius: 12,
                marginBottom: '1rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                gap: 20
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: 90, height: 90, borderRadius: 12, objectFit: 'contain', flexShrink: 0 }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.4rem 0', fontWeight: 600, fontSize: '1.25rem', color: '#222' }}>
                  {item.name}
                </h3>
                <p style={{ margin: '0 0 0.4rem 0', fontSize: '1rem', color: '#888', fontWeight: 500 }}>
                  <span style={{
                    background: '#f0f8ff',
                    borderRadius: 7,
                    padding: '0.2em 0.7em',
                    fontWeight: 700,
                    color: '#007aff',
                    letterSpacing: '0.02em',
                    marginRight: 10
                  }}>
                    {item.site}
                  </span>
                </p>
                <p style={{ margin: '0 0 0.8rem 0', fontSize: '1.1rem', color: '#555' }}>
                  ₹{item.price.toFixed(2)}
                </p>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleQtyChange(item.id, e)}
                  style={{
                    width: 70,
                    padding: '0.5rem',
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    fontSize: '1rem',
                    fontWeight: '500'
                  }}
                />
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: '#ff3b3b',
                  border: 'none',
                  color: '#fff',
                  borderRadius: 12,
                  padding: '0.6rem 1.4rem',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '1rem',
                  boxShadow: '0 3px 8px rgba(255,59,59,0.6)',
                  transition: 'background-color 0.2s',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d83030'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ff3b3b'}
              >
                Remove
              </button>
            </div>
          ))
        )}

        {cart.length > 0 && (
          <footer
            style={{
              position: 'fixed',
              bottom: 80,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'calc(100% - 60px)',
              maxWidth: 700,
              background: '#fff',
              boxShadow: '0 -4px 15px rgba(0,0,0,0.1)',
              padding: '18px 30px',
              borderRadius: '12px 12px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 700,
              fontSize: '1.3rem',
              color: '#222',
              zIndex: 100,
            }}
          >
            <div>Total: ₹{total.toFixed(2)}</div>
            <button
              style={{
                background: '#33d17a',
                color: '#fff',
                border: 'none',
                borderRadius: 12,
                padding: '0.75rem 2rem',
                fontWeight: 700,
                fontSize: '1.15rem',
                cursor: 'pointer',
                boxShadow: '0 6px 15px rgba(51,209,122,0.6)',
                transition: 'background-color 0.3s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#28b36b'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#33d17a'}
              onClick={() => navigate('/checkout')}
            >
              Checkout
            </button>
          </footer>
        )}
      </main>
    </div>
  );
}
