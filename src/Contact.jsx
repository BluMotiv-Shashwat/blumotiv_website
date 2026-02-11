import React, { useEffect } from 'react';
// --- CHANGE 1: Removed MapPin from imports ---
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import './Contact.css';
import './App.css'; 

// Flags URLs (Public domain SVGs)
const ukFlag = "https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg";
const indiaFlag = "https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const Contact = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="contact-page">
      <Navbar />

      {/* HERO SECTION */}
      <motion.section 
        className="contact-hero"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <h1>Let's Talk</h1>
        <p>Whether you're managing a heavy EV fleet, evaluating electrification, or just curious about what we're building — we'd like to hear from you.</p>
      </motion.section>

      {/* CONTACT CARDS */}
      <section className="contact-grid-section">
        <div className="contact-grid">
          
          {/* Card 1: Email (Keeps the icon) */}
          <motion.div 
            className="contact-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="card-icon"><Mail size={32} /></div>
            <h3>Email</h3>
            <a href="mailto:connect@blumotiv.com" className="contact-link">connect@blumotiv.com</a>
          </motion.div>

          {/* Card 2: UK Office (Flag Added) */}
          <motion.div 
            className="contact-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            variants={fadeInUp}
          >
            {/* --- CHANGE 2: Replaced icon with UK Flag Image --- */}
            <div className="card-icon" style={{color: 'transparent'}}> 
               <img src={ukFlag} alt="UK Flag" style={{width: '36px', height: 'auto', borderRadius:'4px', boxShadow:'0 2px 5px rgba(0,0,0,0.2)'}} />
            </div>
            <h3>United Kingdom</h3>
            <address className="contact-address">
              1-C, Bourne Court, Southend Road<br/>
              South Woodford, IG8 8HD<br/>
              London, UK
            </address>
          </motion.div>

          {/* Card 3: India Office (Flag Added) */}
          <motion.div 
            className="contact-card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            variants={fadeInUp}
          >
            {/* --- CHANGE 3: Replaced icon with India Flag Image --- */}
            <div className="card-icon" style={{color: 'transparent'}}>
               <img src={indiaFlag} alt="India Flag" style={{width: '36px', height: 'auto', borderRadius:'4px', boxShadow:'0 2px 5px rgba(0,0,0,0.2)'}} />
            </div>
            <h3>India</h3>
            <address className="contact-address">
              T-Hub, Raidurgam<br/>
              Hyderabad, Telangana 500081<br/>
              India
            </address>
          </motion.div>

        </div>
      </section>

      {/* DEMO CTA SECTION */}
      <section className="demo-cta-section">
        <motion.div 
          className="demo-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2>Want to see BluFleet in action?</h2>
          <p>Schedule a demo to see how our platform can transform your heavy EV fleet operations.</p>
          <button className="btn btn-primary" style={{padding: '14px 32px', fontSize: '1.1rem'}}>
            Request a Demo
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;