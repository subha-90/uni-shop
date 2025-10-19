import React, { useState } from 'react';
import sneaker1 from '../assets/sneaker1.jpg';
import sneaker2 from '../assets/sneaker2.jpg';
import Sidebar from '../components/Sidebar';
import SearchFilter from '../components/SearchFilter';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { usePriceTracker } from '../context/PriceTrackerContext';

const dummyProducts = [
  {
    id: 1,
    name: 'Sneaker Classic',
    image: sneaker1,
    prices: [
      { site: 'Amazon', price: 120, discountPrice: 99, deal: '20% OFF', link: 'https://amazon.com/sneaker1' },
      { site: 'Flipkart', price: 125, discountPrice: 105, deal: '16% OFF', link: 'https://flipkart.com/sneaker1' },
      { site: 'Myntra', price: 119, discountPrice: 94, deal: '21% OFF', link: 'https://myntra.com/sneaker1' }
    ]
  },
  {
    id: 2,
    name: 'Running Shoe Pro',
    image: sneaker2,
    prices: [
      { site: 'Amazon', price: 150, discountPrice: 130, deal: '13% OFF', link: 'https://amazon.com/sneaker2' },
      { site: 'Flipkart', price: 155, discountPrice: 120, deal: '23% OFF', link: 'https://flipkart.com/sneaker2' }
    ]
  }
];

export default function Home() {
  const { addToCart } = useCart();
  const { trackedProducts } = usePriceTracker();  // Actual tracked items from context
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDeal, setFilterDeal] = useState('all');

  const filteredProducts = dummyProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />

      <main style={{ flex: 1, padding: '2.5rem 2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2.5rem' }}>Compare Products</h1>

        <SearchFilter onSearch={setSearchTerm} onFilter={setFilterDeal} />

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {filteredProducts.length === 0 ? (
            <p>No products match your search/filter.</p>
          ) : (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))
          )}
        </div>

        {/* Price Tracking Section */}
        <section
          style={{
            background: '#fff',
            padding: '2rem',
            borderRadius: 16,
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            maxWidth: 900,
            margin: '2rem auto',
          }}
          aria-label="Price Tracking Section"
        >
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>Price Tracking</h2>
          {trackedProducts.length === 0 ? (
            <p>You have no products under price watch.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {trackedProducts.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    borderRadius: 12,
                    background: '#f0f8ff',
                    boxShadow: '0 3px 12px rgba(0,123,255,0.15)'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>
                      {item.name} <span style={{ fontWeight: 500, color: '#007aff' }}>({item.site})</span>
                    </div>
                    <div style={{ fontSize: 16, color: '#555' }}>
                      Current Price: <span style={{ fontWeight: 600 }}>₹{item.price}</span>
                    </div>
                    <div style={{ fontSize: 16, color: item.price <= item.targetPrice ? '#33d17a' : '#f57c00' }}>
                      Target Price: ₹{item.targetPrice ? item.targetPrice : 'N/A'} {item.price <= item.targetPrice ? '(Hit!)' : ''}
                    </div>
                  </div>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      alignSelf: 'center',
                      background: '#007aff',
                      color: 'white',
                      padding: '0.6rem 1.2rem',
                      borderRadius: 10,
                      fontWeight: 700,
                      textDecoration: 'none',
                      boxShadow: '0 5px 15px rgba(0,123,255,0.35)',
                      cursor: 'pointer'
                    }}
                  >
                    View Product
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
