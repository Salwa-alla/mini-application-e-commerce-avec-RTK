import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import './CartSidebar.css';
import { 
  selectCartItems, 
  selectCartTotalPrice, 
  increaseQuantity, 
  decreaseQuantity, 
  removeFromCart 
} from '../features/cart/cartSlice';

const CartSidebar = ({ isOpen, onClose }) => {
  const cartItems = useSelector(selectCartItems);
  const totalPrice = useSelector(selectCartTotalPrice);
  const dispatch = useDispatch();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={onClose} style={{background:'none', border:'none', cursor:'pointer'}}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="text-center">Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <div className="cart-item-title">{item.name}</div>
                  <div className="cart-item-price">${item.price} x {item.quantity}</div>
                  <div className="cart-controls">
                    <button className="qty-btn" onClick={() => dispatch(decreaseQuantity(item.id))}>
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button className="qty-btn" onClick={() => dispatch(increaseQuantity(item.id))}>
                      <Plus size={14} />
                    </button>
                    <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="total-row">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
