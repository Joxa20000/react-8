import React from 'react';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import StoreLocator from './components/StoreLocator';
import SocialBanner from './components/SocialBanner';
import Footer from './components/Footer';

function App() {
  return (
    <main className="font-sans antialiased">
      <Hero />
      <Categories />
      <StoreLocator />
      <ProductGrid />
      <SocialBanner />
      <Footer />
    </main>
  );
}

export default App;