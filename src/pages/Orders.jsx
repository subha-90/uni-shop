import React from 'react';
import Sidebar from '../components/Sidebar';
import { useOrders } from '../context/OrdersContext';

const statusColors = {
  Delivered: '#29a745',
  Shipped: '#007bff',
  Pending: '#ffc107',
  Cancelled: '#dc3545',
};

export default function Orders() {
  const { orders } = useOrders();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2.5rem 3rem', maxWidth: 700, margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2.5rem' }}>My Orders</h1>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#777' }}>
            Your order history is empty.
          </p>
        ) : (
          orders.map(order => (
            <div
              key={order.id}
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
                  src={order.items[0]?.image || ''}
                  alt={order.items[0]?.name || 'product'}
                  style={{ width: 90, height: 90, borderRadius: 12, objectFit: 'contain' }}
                />
                <div>
                  <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.2rem', fontWeight: 600 }}>
                    Order {order.id}
                  </h3>
                  <p style={{ margin: 0, fontSize: '1rem', color: '#555' }}>
                    {order.items.map(item => `${item.name} (x${item.qty})`).join(', ')}
                  </p>
                  <p style={{ margin: '0.3rem 0 0 0', fontSize: '0.9rem', color: '#999' }}>
                    Placed on: {order.date}
                  </p>
                  <p style={{ margin: '0.3rem 0 0 0', fontWeight: 'bold', color: statusColors[order.status] || '#333' }}>
                    Status: {order.status}
                  </p>
                </div>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#222' }}>
                ${order.total.toFixed(2)}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
