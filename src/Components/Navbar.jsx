
  import React from 'react';
  import { Link } from 'react-router-dom';
  import { ShoppingCart, Heart } from 'lucide-react';
  import { useSelector } from 'react-redux';
  import { selectCartTotalCount } from '../features/cart/cartSlice';
  import './Navbar.css';

  const Navbar = ({ onCartClick }) => {
     const totalCount = useSelector(selectCartTotalCount);
     return (
       <nav className="navbar">
        
       <Link to="/" className="logo"> 
       <img
        src="/icons/icons.png"
          alt="ShopParfum"
          className="logo-img"
         />
         <span className="logo-text">ShopParfum</span>
        </Link> 

       
     <div className="nav-links">
       <Link to="/" className="nav-link">Home</Link>
       <Link to="/catalogue" className="nav-link">Catalogue</Link>

        <Link to="/wishlist" className="nav-link">
          <Heart size={20} />
        </Link>
         <div className="cart-icon-wrapper" onClick={onCartClick}>
          <ShoppingCart size={24} />
          {totalCount > 0 && (
          <span className="badge">{totalCount}</span>
        )}
     </div>
    </div>
   </nav>
 ); };
 export default Navbar;





