import React, { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, addToCart }) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [clicked, setClicked] = useState(false);

  // Helper to check if combination of product and site is wishlisted
  const isOfferWishlisted = (siteOffer) => isInWishlist(`${product.id}-${siteOffer.site}`);

  const handleAddSite = (siteOffer) => {
    addToCart({
      id: `${product.id}-${siteOffer.site}`,
      name: product.name,
      price: siteOffer.discountPrice,
      site: siteOffer.site,
      image: product.image,
      link: siteOffer.link,
      quantity: 1,
    });
    alert(`Added ${product.name} from ${siteOffer.site} to cart`);
  };

  const addCurrentOfferToWishlist = (siteOffer) => {
    const wishId = `${product.id}-${siteOffer.site}`;
    if (isOfferWishlisted(siteOffer)) {
      removeFromWishlist(wishId);
    } else {
      addToWishlist({
        id: wishId,
        name: product.name,
        image: product.image,
        selectedSite: siteOffer.site,
        price: siteOffer.price,
        discountPrice: siteOffer.discountPrice,
        link: siteOffer.link,
      });
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        background: '#ffffff',
        borderRadius: 16,
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        padding: 24,
        width: 340,
        textAlign: 'center',
        marginBottom: 32,
        fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 48px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
      }}
    >
      {/* Product Image */}
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: 180,
            objectFit: 'contain',
            borderRadius: 16,
            marginBottom: 24,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
          draggable={false}
        />
      )}

      {/* Product Name */}
      <div
        style={{
          fontWeight: 700,
          fontSize: 22,
          color: '#333',
          marginBottom: 20,
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
        }}
      >
        {product.name}
      </div>

      {/* Prices Table */}
      <table
        style={{
          width: '100%',
          marginTop: 12,
          borderCollapse: 'collapse',
          fontSize: 15,
          userSelect: 'none',
        }}
      >
        <thead>
          <tr style={{ fontWeight: '600', color: '#555' }}>
            <th style={{ textAlign: 'left', paddingBottom: 12 }}>Website</th>
            <th style={{ textAlign: 'left', paddingBottom: 12 }}>Price</th>
            <th style={{ textAlign: 'left', paddingBottom: 12 }}>Deal</th>
            <th style={{ paddingBottom: 12 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {product.prices.map((siteOffer, idx) => (
            <tr
              key={idx}
              style={{
                borderTop: idx === 0 ? 'none' : '1px solid #eee',
                transition: 'background-color 0.25s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f8fafb')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <td style={{ padding: '14px 0' }}>{siteOffer.site}</td>
              <td>
                <span style={{ fontWeight: 700, color: '#33d17a' }}>${siteOffer.discountPrice}</span>
                {siteOffer.discountPrice < siteOffer.price && (
                  <span
                    style={{
                      marginLeft: 8,
                      fontSize: 13,
                      textDecoration: 'line-through',
                      color: '#aaa',
                    }}
                  >
                    ${siteOffer.price}
                  </span>
                )}
              </td>
              <td style={{ color: '#007aff', fontWeight: 600 }}>{siteOffer.deal}</td>
              <td style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button
                  onClick={() => handleAddSite(siteOffer)}
                  style={{
                    background: '#f57c00',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 20,
                    padding: '6px 16px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(245,124,0,0.4)',
                    transition: 'background-color 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#d26900')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f57c00')}
                >
                  Add to Cart
                </button>
                <a
                  href={siteOffer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: '#00897b',
                    color: '#fff',
                    borderRadius: 20,
                    padding: '6px 18px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(0,137,123,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#00695c')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#00897b')}
                >
                  Buy Now
                </a>
                <button
                  onClick={() => addCurrentOfferToWishlist(siteOffer)}
                  title={
                    isOfferWishlisted(siteOffer)
                      ? 'Remove from Wishlist'
                      : 'Add to Wishlist'
                  }
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 22,
                    marginLeft: 8,
                    cursor: 'pointer',
                    color: isOfferWishlisted(siteOffer) ? '#ee4266' : '#ccc',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ee4266')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = isOfferWishlisted(siteOffer)
                      ? '#ee4266'
                      : '#ccc')
                  }
                >
                  {isOfferWishlisted(siteOffer) ? '♥' : '♡'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
