import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist, selectWishlistItems } from '../features/wishlist/wishlistSlice';
import { ShoppingCart, Heart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlistItems);
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      // dispatch(removeFromWishlist({ id: product.id }));
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <span className="product-category">{product.category}</span>
        <div className="product-price">${product.price}</div>
        <div className="product-actions">
          <button className="btn btn-primary" onClick={handleAddToCart}>
            <ShoppingCart size={16} /> Add to Cart
          </button>
          <button 
            className={`btn btn-icon ${isInWishlist ? 'active' : ''}`} 
            onClick={handleToggleWishlist}
          >
            <Heart size={20} fill={isInWishlist ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
