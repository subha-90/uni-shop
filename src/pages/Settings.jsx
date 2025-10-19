import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const iconStyles = {
  marginRight: 12,
  fontSize: 22,
  verticalAlign: 'middle',
  color: '#33d17a',
  userSelect: 'none'
};

const settingsOptions = [
  { label: 'Account Info', icon: '👤' },
  { label: 'Notifications', icon: '🔔' },
  { label: 'Payment Preferences', icon: '💳' },
  { label: 'Privacy Policy', icon: '🔒' },
  { label: 'Help & FAQ', icon: '❓' }
];

function AccountInfo() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName) newErrors.fullName = 'Full name is required';
    if (!form.email) newErrors.email = 'Email is required';
    if (form.newPassword && form.newPassword !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    alert('Account info updated!');
  };

  const inputStyle = {
    width: '100%',
    padding: 12,
    marginTop: 6,
    borderRadius: 6,
    border: '1px solid #ccc',
    fontSize: 16,
    boxSizing: 'border-box'
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 650 }}>
      <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 24 }}>Personal Information</h2>
      <label style={{ fontWeight: 600 }}>Full Name</label>
      <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" style={inputStyle} />
      {errors.fullName && <div style={{ color: 'red', marginTop: 4 }}>{errors.fullName}</div>}

      <label style={{ fontWeight: 600, marginTop: 20 }}>Email</label>
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter email" style={inputStyle} />
      {errors.email && <div style={{ color: 'red', marginTop: 4 }}>{errors.email}</div>}

      <h2 style={{ fontWeight: 700, fontSize: 24, margin: '40px 0 24px' }}>Change Password</h2>
      <label style={{ fontWeight: 600 }}>Current Password</label>
      <input
        name="currentPassword"
        type="password"
        value={form.currentPassword}
        onChange={handleChange}
        placeholder="Current password"
        style={inputStyle}
      />
      <label style={{ fontWeight: 600, marginTop: 20 }}>New Password</label>
      <input name="newPassword" type="password" value={form.newPassword} onChange={handleChange} placeholder="New password" style={inputStyle} />
      <label style={{ fontWeight: 600, marginTop: 20 }}>Confirm New Password</label>
      <input
        name="confirmPassword"
        type="password"
        value={form.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm new password"
        style={inputStyle}
      />
      {errors.confirmPassword && <div style={{ color: 'red', marginTop: 4 }}>{errors.confirmPassword}</div>}

      <button
        type="submit"
        style={{
          marginTop: 40,
          backgroundColor: '#33d17a',
          color: '#fff',
          padding: '0.9rem 3rem',
          border: 'none',
          borderRadius: 8,
          fontWeight: 700,
          fontSize: '1.15rem',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(51,209,122,0.6)',
          transition: 'background-color 0.3s'
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#28b36b')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#33d17a')}
      >
        Save Changes
      </button>
    </form>
  );
}

function Notifications() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  return (
    <div style={{ maxWidth: 650 }}>
      <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 24 }}>Notifications</h2>
      <label style={{ display: 'block', margin: '1rem 0', fontSize: 18 }}>
        <input type="checkbox" checked={emailNotifications} onChange={e => setEmailNotifications(e.target.checked)} />
        {' '}
        Email Notifications
      </label>
      <label style={{ display: 'block', margin: '1rem 0', fontSize: 18 }}>
        <input type="checkbox" checked={smsNotifications} onChange={e => setSmsNotifications(e.target.checked)} />
        {' '}
        SMS Notifications
      </label>
    </div>
  );
}

function PaymentPreferences() {
  return (
    <div style={{ maxWidth: 650 }}>
      <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 24 }}>Payment Preferences</h2>
      <p>You can manage your saved payment methods here.</p>
    </div>
  );
}

function PrivacyPolicy() {
  return (
    <div style={{ maxWidth: 650 }}>
      <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 24 }}>Privacy Policy</h2>
      <p>Our privacy policy explains how we handle your data.</p>
    </div>
  );
}

function HelpFAQ() {
  const [expandedIndex, setExpandedIndex] = React.useState(null);

  const faqs = [
    { q: 'How to reset my password?', a: 'Go to Account Info and update your password.' },
    { q: 'How to contact support?', a: 'You can contact us at support@example.com.' },
    { q: 'How to track my order?', a: 'Go to Orders page and click on Track Order button.' }
  ];

  const toggle = index => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  return (
    <div style={{ maxWidth: 650 }}>
      <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 24 }}>Help & FAQ</h2>
      {faqs.map((faq, idx) => (
        <div
          key={idx}
          style={{ borderBottom: '1px solid #ddd', padding: '0.75rem 0', cursor: 'pointer' }}
          onClick={() => toggle(idx)}
        >
          <div style={{ fontWeight: 600, fontSize: 18 }}>{faq.q}</div>
          {expandedIndex === idx && <div style={{ marginTop: 6, color: '#555' }}>{faq.a}</div>}
        </div>
      ))}
    </div>
  );
}

const sectionContent = {
  'Account Info': <AccountInfo />,
  'Notifications': <Notifications />,
  'Payment Preferences': <PaymentPreferences />,
  'Privacy Policy': <PrivacyPolicy />,
  'Help & FAQ': <HelpFAQ />
};

export default function Settings() {
  const [selected, setSelected] = React.useState('Account Info');

  const mainStyle = {
    flex: 1,
    padding: '2.5rem 3rem',
    maxWidth: 1000,
    margin: '0 auto',
    display: 'flex',
    gap: '2rem',
    flexDirection: 'row',  // Fixed horizontal layout always
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f6f6f6', flexDirection: 'column' }}>
      <Sidebar />
      <main style={mainStyle}>
        <nav
          style={{
            minWidth: 260,
            background: '#fff',
            borderRadius: 14,
            boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
            padding: '1rem 0',
          }}
        >
          {settingsOptions.map(({ label, icon }) => (
            <div
              key={label}
              onClick={() => setSelected(label)}
              style={{
                cursor: 'pointer',
                padding: '1rem 1.5rem',
                color: selected === label ? '#33d17a' : '#444',
                fontWeight: selected === label ? 700 : 600,
                fontSize: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                borderLeft: selected === label ? '6px solid #33d17a' : '6px solid transparent',
                boxShadow: selected === label ? 'inset 6px 0 16px rgba(51,209,122,0.35)' : 'none',
                borderRadius: 8,
                marginBottom: 12,
                userSelect: 'none',
                backgroundColor: selected === label ? '#e8f0e9' : 'transparent',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => !selected && (e.currentTarget.style.backgroundColor = '#f0faf5')}
              onMouseLeave={e => !selected && (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <span style={iconStyles}>{icon}</span> {label}
            </div>
          ))}
        </nav>
        <section
          style={{
            width: 650, // fixed!
            background: '#fff',
            borderRadius: 14,
            padding: '2.5rem 3rem',
            boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
            minHeight: 560,
            overflowY: 'auto',
          }}
        >
          {sectionContent[selected]}
        </section>
      </main>
    </div>
  );
}
