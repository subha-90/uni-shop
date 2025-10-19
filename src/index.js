import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRoutes from './routes';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { OrdersProvider } from './context/OrdersContext';
import { CartProvider } from './context/CartContext';
import { PriceTrackerProvider } from './context/PriceTrackerContext';  // import new context provider

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <OrdersProvider>
          <PriceTrackerProvider>
            <AppRoutes />
          </PriceTrackerProvider>
        </OrdersProvider>
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
);
