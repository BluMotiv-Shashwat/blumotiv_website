import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Added useLocation
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from './assets/logo.png'; 
import './Navbar.css'; 

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  // Hook to get the current URL path
  const location = useLocation();

  // Helper function to check if a link is active
  const getLinkClass = (path) => {
    // If it's exactly the path, return 'active'
    return location.pathname === path ? 'nav-item active' : 'nav-item';
  };

  // Special helper for the Insights dropdown (active if any sub-page is visited)
  const getDropdownClass = () => {
    return location.pathname.startsWith('/insights') ? 'nav-link-dropdown-trigger active' : 'nav-link-dropdown-trigger';
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-content">
          {/* LOGO (Far Left) */}
          <Link to="/" className="logo">
            <img src={logoImg} alt="BluMotiv" />
          </Link>
          
          {/* LINKS (Far Right) */}
          <div className="nav-links">
            {/* Dynamic Class Names based on current path */}
            <Link to="/" className={getLinkClass('/')}>Home</Link>
            <Link to="/technology" className={getLinkClass('/technology')}>Technology</Link>
            <Link to="/products" className={getLinkClass('/products')}>Products</Link>
            <Link to="/industries" className={getLinkClass('/industries')}>Industries</Link>
            
            {/* Insights Dropdown */}
            <div 
              className="nav-dropdown-container"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              {/* Checks if we are inside /insights section for the parent glow */}
              <span className={getDropdownClass()}>
                Insights <ChevronDown size={14} className="chevron-icon"/>
              </span>
              
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div 
                    className="nav-dropdown-menu"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link to="/insights/articles" className="dropdown-item">Articles</Link>
                    <Link to="/insights/news" className="dropdown-item">News & Updates</Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/about" className={getLinkClass('/about')}>About</Link>
            <Link to="/careers" className={getLinkClass('/careers')}>Careers</Link>
            <Link to="/contact" className={getLinkClass('/contact')}>Contact</Link>
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={26} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu-overlay"
            initial={{ opacity: 0, x: 100 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: 100 }} 
          >
            <div className="mobile-menu-header">
              <img src={logoImg} alt="BluMotiv" className="mobile-logo" />
              <button className="close-btn" onClick={() => setMobileMenuOpen(false)}>
                <X size={28} strokeWidth={1.5} />
              </button>
            </div>
            <div className="mobile-links-list">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/technology" onClick={() => setMobileMenuOpen(false)}>Technology</Link>
              <Link to="/products" onClick={() => setMobileMenuOpen(false)}>Products</Link>
              <Link to="/industries" onClick={() => setMobileMenuOpen(false)}>Industries</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;