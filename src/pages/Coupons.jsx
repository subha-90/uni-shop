import React from 'react';
import Sidebar from '../components/Sidebar';

const dummyCoupons = [
  {
    id: 1,
    title: 'Amazon 20% OFF',
    description: 'Valid on orders above $50',
    code: 'AMZ20',
    expires: '2025-12-31',
  },
  {
    id: 2,
    title: 'Shop 10% OFF',
    description: 'For first-time customers',
    code: 'SHOP10',
    expires: '2025-11-30',
  },
];

export default function Coupons() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2.5rem 2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2.5rem' }}>Coupons & Deals</h1>
        <div style={{ maxWidth: 700 }}>
          {dummyCoupons.length === 0 ? (
            <p>No active coupons at the moment.</p>
          ) : (
            dummyCoupons.map(coupon => (
              <div
                key={coupon.id}
                style={{
                  background: '#fff',
                  borderRadius: 8,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                  padding: '1rem 1rem',
                  marginBottom: '1.5rem',
                }}
              >
                <h3 style={{ margin: '0 0 0.3rem 0' }}>{coupon.title}</h3>
                <p style={{ margin: '0 0 0.6rem 0', color: '#555' }}>{coupon.description}</p>
                <p style={{ margin: 0 }}>
                  <strong>Code:</strong> {coupon.code}
                </p>
                <small style={{ color: '#888' }}>Expires: {coupon.expires}</small>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
