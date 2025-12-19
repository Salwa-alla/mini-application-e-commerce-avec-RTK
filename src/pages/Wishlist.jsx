import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectWishlistItems, removeFromWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import { ShoppingCart, Trash2 } from 'lucide-react';
import './Wishlist.css';

const Wishlist = () => {
  const wishlistItems = useSelector(selectWishlistItems);
  const dispatch = useDispatch();

  const handleMoveToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div>
      <h1 className="mb-4" style={{ marginTop: '2rem' }}>My Wishlist</h1>
      
      {wishlistItems.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="product-grid">
          {wishlistItems.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-price">${product.price}</div>
                <div className="product-actions">
                  <button 
                    className="btn btn-primary" 
                    onClick={() => handleMoveToCart(product)}
                  >
                    <ShoppingCart size={16} /> Add  to Cart
                  </button>
                  <button 
                    className="btn btn-icon active" 
                    onClick={() => dispatch(removeFromWishlist(product.id))} 
                    title="Remove from wishlist"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;

