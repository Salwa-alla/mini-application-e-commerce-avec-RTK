import React from 'react';
import ProductCard from '../Components/ProductCard';
import products from '../data/products';
import './Catalogue.css'; 

const Catalogue = () => {
  return (
    <div className="catalogue-container">
      <h1>Catalogue</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Catalogue;














// import React from 'react';
// import ProductCard from '../Components/ProductCard';
// import products from '../data/products';

// const Catalogue = () => {
//   return (
//     <div>
//       <h1 className="mb-4" style={{ marginTop: '2rem' }}>Catalogue</h1>
//       <div className="product-grid">
//         {products.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Catalogue;
