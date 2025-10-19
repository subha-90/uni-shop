import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrdersContext'; // Import orders context to update orders list


// Step indicator component
function StepIndicator({ step, steps }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', justifyContent: 'center' }}>
      {steps.map((label, idx) => (
        <React.Fragment key={label}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            color: idx === step ? '#33d17a' : '#bbb',
            fontWeight: idx === step ? 700 : 500
          }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: idx === step ? '#33d17a' : '#e0e0e0',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              marginBottom: 6,
              fontSize: 16
            }}>{idx + 1}</div>
            <div style={{ fontSize: 13 }}>{label}</div>
          </div>
          {idx !== steps.length - 1 && (
            <div style={{
              width: 46,
              height: 2,
              background: idx < step ? '#33d17a' : '#e0e0e0',
              margin: '0 12px'
            }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}


const steps = ['Shipping Details', 'Payment Information', 'Order Review'];


const inputStyle = {
  width: '100%',
  padding: '0.6rem 1rem',
  marginBottom: 12,
  fontSize: 16,
  borderRadius: 6,
  border: '1px solid #ccc',
  boxSizing: 'border-box'
};


const buttonStyle = {
  backgroundColor: '#33d17a',
  color: 'white',
  border: 'none',
  padding: '0.7rem 1.5rem',
  fontWeight: 700,
  fontSize: 16,
  borderRadius: 6,
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(51,209,122,0.6)',
};


export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { orders, setOrders } = useOrders();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handlePlaceOrder = () => {
    const newOrder = {
      id: `ORD${Date.now()}`, // unique order id
      date: new Date().toLocaleDateString(),
      status: 'Pending',
      items: cart,
      total,
    };
    setOrders(prevOrders => [...prevOrders, newOrder]); // Add new order globally
    clearCart();
    navigate('/orderconfirmation', { state: { order: newOrder } });
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '2rem 2.5rem', maxWidth: 900, display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 3, background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <StepIndicator step={currentStep} steps={steps} />
          <h2 style={{ fontWeight: 700, marginBottom: 24 }}>{steps[currentStep]}</h2>

          {currentStep === 0 && (
            <div>
              <input type="text" name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required style={inputStyle} />
              <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} required style={inputStyle} />
              <input type="text" name="city" placeholder="City" value={form.city} onChange={handleChange} required style={inputStyle} />
              <input type="text" name="postalCode" placeholder="Postal Code" value={form.postalCode} onChange={handleChange} required style={inputStyle} />
              <input type="text" name="country" placeholder="Country" value={form.country} onChange={handleChange} required style={inputStyle} />
              <div style={{ marginTop: 20 }}>
                <button onClick={nextStep} style={buttonStyle}>Next</button>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <input type="text" name="cardNumber" placeholder="Card Number" value={form.cardNumber} onChange={handleChange} required pattern="\d{16}" title="16 digit card number" style={inputStyle} />
              <input type="text" name="expiryDate" placeholder="Expiry Date (MM/YY)" value={form.expiryDate} onChange={handleChange} required pattern="^(0[1-9]|1[0-2])\/?([0-9]{2})$" title="Format MM/YY" style={inputStyle} />
              <input type="text" name="cvv" placeholder="CVV" value={form.cvv} onChange={handleChange} required pattern="\d{3}" title="3 digit CVV" style={inputStyle} />
              <div style={{ marginTop: 20 }}>
                <button onClick={prevStep} style={{ ...buttonStyle, marginRight: 12, backgroundColor: '#ccc', color: '#000' }}>Back</button>
                <button onClick={nextStep} style={buttonStyle}>Next</button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h3>Review Your Order</h3>
              <div style={{ maxHeight: 200, overflowY: 'auto', marginBottom: 20 }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px solid #eee' }}>
                    <div>{item.name} x {item.quantity}</div>
                    <div>${((item.discountPrice || item.price) * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Total: ${total.toFixed(2)}</div>
              <button onClick={prevStep} style={{ ...buttonStyle, marginRight: 12, backgroundColor: '#ccc', color: '#000' }}>Back</button>
              <button onClick={handlePlaceOrder} style={buttonStyle}>Place Order</button>
            </div>
          )}
        </div>

        <aside style={{ flex: 1, background: '#fafafa', borderRadius: 12, padding: 20, boxShadow: '0 1px 6px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: 12 }}>Shipping Information</h3>
          {currentStep === 0 ? (
            <div>
              <p><strong>Name:</strong> {form.fullName || '-'}</p>
              <p><strong>Address:</strong> {form.address || '-'}</p>
              <p><strong>City:</strong> {form.city || '-'}</p>
              <p><strong>Postal Code:</strong> {form.postalCode || '-'}</p>
              <p><strong>Country:</strong> {form.country || '-'}</p>
            </div>
          ) : (
            <div>No Shipping details to show</div>
          )}
          <h3 style={{ marginTop: 24, marginBottom: 12 }}>Payment Information</h3>
          {currentStep === 1 ? (
            <div>
              <p><strong>Card Number:</strong> {form.cardNumber ? '**** **** **** ' + form.cardNumber.slice(-4) : '-'}</p>
              <p><strong>Expiry:</strong> {form.expiryDate || '-'}</p>
            </div>
          ) : (
            <div>No Payment details to show</div>
          )}
        </aside>
      </main>
    </div>
  );
}
