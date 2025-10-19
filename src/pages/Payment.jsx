import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const [name, setName] = useState('');
  const [card, setCard] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [method, setMethod] = useState('card');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add payment processing logic here
    navigate('/orders');
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '1rem' }}>
      <h2>Payment Method</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name on Card</label>
          <input
            type="text"
            value={name}
            required={method === 'card'}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
          />
        </div>
        {method === 'card' && (
          <div>
            <label>Card Number</label>
            <input
              type="text"
              value={card}
              required
              onChange={(e) => setCard(e.target.value)}
              placeholder="Card Number"
            />
          </div>
        )}
        <div>
          <label>City</label>
          <input
            type="text"
            value={city}
            required
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
          />
        </div>
        <div>
          <label>Zip Code</label>
          <input
            type="text"
            value={zip}
            required
            onChange={(e) => setZip(e.target.value)}
            placeholder="Zip Code"
          />
        </div>
        <div>
          <label>
            <input
              type="radio"
              name="method"
              value="card"
              checked={method === 'card'}
              onChange={() => setMethod('card')}
            />
            Card
          </label>
          <label style={{ marginLeft: '1rem' }}>
            <input
              type="radio"
              name="method"
              value="cod"
              checked={method === 'cod'}
              onChange={() => setMethod('cod')}
            />
            Cash on Delivery
          </label>
        </div>
        <button type="submit" style={{ marginTop: '1rem', width: '100%' }}>
          Complete Payment
        </button>
      </form>
    </div>
  );
}