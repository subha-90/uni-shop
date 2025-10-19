import React from 'react';
import Sidebar from '../components/Sidebar';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#f6f6f6',
      alignItems: 'center',       // center vertically
      justifyContent: 'center',   // center horizontally
      gap: '2rem',
      padding: '2rem',
      boxSizing: 'border-box'
    }}>
      <Sidebar />
      <main style={{
        maxWidth: 700,
        flex: '1 1 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fff',
        padding: '3rem',
        borderRadius: 12,
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#33d17a', fontSize: '2.5rem', marginBottom: '1rem' }}>
          🎉 Order placed successfully!
        </h1>

        {order ? (
          <>
            <p style={{ fontSize: '1.1rem', marginBottom: 8 }}>
              <strong>Order Number:</strong> {order.id}
            </p>
            <p style={{ fontSize: '1.1rem', marginBottom: 8 }}>
              <strong>Date:</strong> {order.date}
            </p>
            <p style={{ fontSize: '1.1rem', marginBottom: 16 }}>
              <strong>Status:</strong> {order.status}
            </p>

            <div style={{ width: '100%', marginBottom: 20 }}>
              <h3>Order Items:</h3>
              {order.items.map(item => (
                <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #eee' }}>
                  <div>{item.name} x {item.qty}</div>
                  <div>${item.price}</div>
                </div>
              ))}
            </div>

            <h2 style={{ color: '#33d17a' }}>Total: ${order.total}</h2>
          </>
        ) : (
          <p style={{ fontSize: '1.2rem', color: '#555', textAlign: 'center' }}>
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
        )}

        <button
          style={{
            marginTop: '2rem',
            padding: '1rem 2rem',
            backgroundColor: '#33d17a',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontWeight: '700',
            fontSize: '1.1rem',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(51,209,122,0.6)'
          }}
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </button>
      </main>
    </div>
  );
}
