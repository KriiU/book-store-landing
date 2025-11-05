import React from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/header/Header';
import HeroSection from './components/hero/HeroSection';
import AboutSection from './components/sections/AboutSection';
import StatisticsSection from './components/sections/StatisticsSection';
import ProductCatalog from './components/product/ProductCatalog';
import FounderSection from './components/sections/FounderSection';
import Footer from './components/footer/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="App">
        <Header />
        <HeroSection />
        <AboutSection />
        <StatisticsSection />
        <ProductCatalog />
        <FounderSection />
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;