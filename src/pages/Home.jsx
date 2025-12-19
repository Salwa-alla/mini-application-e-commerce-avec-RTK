
 import React from 'react';
 import { Link } from 'react-router-dom';
 import ProductCard from '../Components/ProductCard';
 import products from '../data/products';
 import heroImage from '../images/hero.png';
 import './Home.css';

 const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="hero">
        <img src={heroImage} alt="ShopParfum banner" className="hero-image" />
        <div className="hero-content">
         <h1>Bienvenue chez ShopParfum</h1>
         <p>Découvrez nos parfums exceptionnels</p>
         <Link to="/catalogue" className="btn btn-primary">
           View All Products
         </Link>
       </div>
     </div>

   
     <h2 className="section-title">Perfume Products</h2>

     <div className="product-grid">
       {featuredProducts.map(product => (
         <ProductCard key={product.id} product={product} />
       ))}
     </div>

   </div>
  );
};
 export default Home;


