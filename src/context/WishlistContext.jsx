import React, { createContext, useContext, useState } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  function addToWishlist(product) {
    console.log('Adding to wishlist:', product);
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) {
        console.log('Already in wishlist');
        return prev;
      }
      return [...prev, product];
    });
  }  

  function removeFromWishlist(productId) {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  }

  function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
  }

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
