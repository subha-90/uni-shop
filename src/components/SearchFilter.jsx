import React, { useState } from 'react';

export default function SearchFilter({ onSearch, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDeal, setFilterDeal] = useState('all');

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  }

  function handleFilterChange(e) {
    const value = e.target.value;
    setFilterDeal(value);
    onFilter(value);
  }

  return (
    <div style={{ marginBottom: '1.8rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearchChange}
        style={{
          flex: 1,
          padding: '0.6rem 1rem',
          borderRadius: 8,
          border: '1px solid #ccc',
          fontSize: '1rem'
        }}
      />
      <select
        value={filterDeal}
        onChange={handleFilterChange}
        style={{
          padding: '0.6rem 1rem',
          borderRadius: 8,
          border: '1px solid #ccc',
          fontSize: '1rem'
        }}
      >
        <option value="all">All Deals</option>
        <option value="20%">20% OFF</option>
        <option value="13%">13% OFF</option>
        <option value="10%">10% OFF</option>
      </select>
    </div>
  );
}
