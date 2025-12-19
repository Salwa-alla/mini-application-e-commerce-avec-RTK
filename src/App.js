import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Wishlist from './pages/Wishlist';

import Navbar from './Components/Navbar';
import CartSidebar from './Components/CartSidebar';

import './App.css';

function App() {
 
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
   
      <Navbar onCartClick={() => setIsCartOpen(true)} />


      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;




