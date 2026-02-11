import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Linkedin, Twitter, Instagram, Youtube, Mail 
} from 'lucide-react';
import './Footer.css';

// Import the logo image
import logoImg from './assets/logo.png'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        
        <div className="footer-grid">
          
          {/* COLUMN 1: Brand & Description */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
               {/* Replaced Hexagon with Image */}
               <img 
                 src={logoImg} 
                 alt="BluMotiv Logo" 
                 className="logo-icon" 
                 style={{height: '32px', width: 'auto'}} 
               />
               <span></span>
            </Link>
            
            <p className="footer-desc">
              Leading the future of sustainable mobility through innovative fleet management solutions and intelligent powertrain systems. Transforming transportation for a cleaner, more efficient world.
            </p>

            <div className="social-links">
              <a href="#" className="social-btn"><Linkedin size={20} /></a>
              <a href="#" className="social-btn"><Twitter size={20} /></a>
              <a href="#" className="social-btn"><Instagram size={20} /></a>
              <a href="#" className="social-btn"><Youtube size={20} /></a>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="footer-col links-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/technology">Technology</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/industries">Industries</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          {/* COLUMN 3: Contact Us */}
          <div className="footer-col contact-col">
            <h3 className="footer-heading">Contact Us</h3>
            
            <div className="contact-address">
              <p>
                1-C, Bourne Court, Southend Road,<br/>
                South Woodford, IG8 8HD,<br/>
                London, UK
              </p>
            </div>

            <div className="contact-address">
              <p>
                T-Hub, Raidurgam,<br/>
                Hyderabad, Telangana 500081,<br/>
                India
              </p>
            </div>

            <a href="mailto:connect@blumotiv.com" className="contact-email">
              <Mail size={18} /> connect@blumotiv.com
            </a>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
           <p>&copy; 2026 BluMotiv. All rights reserved.</p>
           <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;