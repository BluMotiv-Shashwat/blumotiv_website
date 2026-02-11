import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home'; 
import About from './AboutPage'; 
import Careers from './Careers'; 
import Contact from './Contact'; 
import Articles from './Articles';
import News from './News';
import Industries from './Industries';
import Products from './Products';
import Technology from './Technology'; // --- NEW IMPORT ---

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/products" element={<Products />} />
        {/* --- NEW ROUTE --- */}
        <Route path="/technology" element={<Technology />} />
        
        <Route path="/insights/articles" element={<Articles />} />
        <Route path="/insights/news" element={<News />} />
      </Routes>
    </Router>
  );
};

export default App;