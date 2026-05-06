import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Footer from './components/Footer';
import BespokeForm from './components/BespokeForm';
import Home from './pages/Home';
import About from './pages/About';
import ScenarioCollection from './pages/ScenarioCollection';
import FeatureCollection from './pages/FeatureCollection';
import ProductDetail from './pages/ProductDetail';
import type { Product } from './data/products';

gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Refresh ScrollTrigger on load and resize
    ScrollTrigger.refresh();
    
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const openBespokeForm = (product?: Product) => {
    setSelectedProduct(product || null);
    setIsFormOpen(true);
  };

  const closeBespokeForm = () => {
    setIsFormOpen(false);
    setSelectedProduct(null);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#F7F5F2]">
        <Header />
        <Routes>
          <Route path="/" element={<Home onConsult={openBespokeForm} />} />
          <Route path="/about" element={<About onConsult={openBespokeForm} />} />
          <Route 
            path="/scenario/:scenarioId" 
            element={<ScenarioCollection onConsult={openBespokeForm} />} 
          />
          <Route 
            path="/feature/:featureId" 
            element={<FeatureCollection onConsult={openBespokeForm} />} 
          />
          <Route 
            path="/product/:productId" 
            element={<ProductDetail onConsult={openBespokeForm} />} 
          />
        </Routes>
        <Footer onConsult={openBespokeForm} />
        
        <BespokeForm 
          isOpen={isFormOpen} 
          onClose={closeBespokeForm} 
          product={selectedProduct}
        />
      </div>
    </Router>
  );
}

export default App;
