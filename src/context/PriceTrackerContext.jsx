import React, { createContext, useContext, useState } from 'react';

const PriceTrackerContext = createContext();

export function PriceTrackerProvider({ children }) {
  const [trackedProducts, setTrackedProducts] = useState([]);

  // Add a product+site to tracking list (avoid duplicates)
  function addToTracking(product) {
    setTrackedProducts(prev => {
      if (prev.find(p => p.id === product.id)) {
        return prev; // already tracked
      }
      return [...prev, product];
    });
  }

  // Remove from tracking list by id
  function removeFromTracking(id) {
    setTrackedProducts(prev => prev.filter(p => p.id !== id));
  }

  // Check if product+site is currently being tracked
  function isTracking(id) {
    return trackedProducts.some(p => p.id === id);
  }

  return (
    <PriceTrackerContext.Provider value={{
      trackedProducts,
      addToTracking,
      removeFromTracking,
      isTracking,
    }}>
      {children}
    </PriceTrackerContext.Provider>
  );
}

// Hook to use in your components
export function usePriceTracker() {
  return useContext(PriceTrackerContext);
}
