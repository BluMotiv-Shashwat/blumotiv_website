import React, { useEffect, useRef } from 'react';
/* ADDED 'Users' to this import list to fix the crash */
import { 
  ArrowRight, MapPin, Clock, Zap, Globe, Cpu, Briefcase, Upload, Users 
} from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './Navbar'; 
import Footer from './Footer'; 
import './Careers.css';
import './App.css'; 

import careersBg from './assets/careers.png'; 

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const Careers = () => {
  const rolesRef = useRef(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const scrollToRoles = () => {
    rolesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const benefits = [
    { icon: <Zap size={28} />, title: "Impact at Scale", desc: "Build technology that powers the electrification of heavy industrial machines globally." },
    { icon: <Cpu size={28} />, title: "Real Problems", desc: "Work on complex engineering challenges in battery systems, digital twins, and predictive AI." },
    { icon: <Briefcase size={28} />, title: "Innovation First", desc: "Culture of ownership, experimentation, and cutting-edge research in Industrial AI." },
    { icon: <Globe size={28} />, title: "Global Reach", desc: "Deploy solutions for enterprise customers across construction, mining, and logistics sectors." }
  ];

  const positions = [
    {
      role: "Software Consultant",
      type: "Remote",
      time: "Part-Time (6 months)",
      desc: "Build and scale our BluFleet platform with modern web technologies and AI integration."
    },
    {
      role: "Senior Backend Engineer",
      type: "Remote",
      time: "Full-Time",
      desc: "Architect scalable APIs and data pipelines for real-time vehicle telemetry processing."
    },
    {
      role: "AI Research Scientist",
      type: "Hybrid",
      time: "Full-Time",
      desc: "Develop physics-informed machine learning models for battery degradation analysis."
    }
  ];

  const lifeStats = [
    { num: "50+", lbl: "Team Members" },
    { num: "5+", lbl: "Years in R&D / AI" },
    { num: "3", lbl: "Industries Served" },
    { num: "Global", lbl: "Customer Base" },
  ];

  return (
    <div className="careers-page">
      <Navbar /> 
      
      {/* HERO SECTION */}
      {/* HERO SECTION - REPLICA OF IMAGE_AA5990 */}
      <motion.section 
        className="careers-hero"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        {/* The background image */}
        <img src={careersBg} alt="Team background" className="careers-hero-bg" />
        
        {/* The dark gradient overlay is handled in CSS */}
        <div className="careers-hero-overlay"></div>

        <div className="careers-hero-content">
          <h1>Build the Future of Electric Mobility</h1>
          <p>Join a team solving real industrial challenges in heavy EV, AI, and digital twin technology.</p>
          
          <div className="hero-btn-group">
            <button className="btn-blue-solid" onClick={scrollToRoles}>
                View Open Roles <ArrowRight size={18}/>
            </button>
            <button className="btn-outline-white">
                Life at BluMotiv <ArrowRight size={18}/>
            </button>
          </div>
        </div>
      </motion.section>

      {/* WHY JOIN BLUMOTIV (Grid of 4) */}
      <motion.section 
        className="why-join-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="container">
          <h2 className="section-heading">Why Join BluMotiv</h2>
          <div className="benefits-grid">
            {benefits.map((item, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* OPEN POSITIONS (List Layout) */}
      <motion.section 
        className="positions-section" 
        ref={rolesRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="container positions-container">
          <div className="positions-header-left">
              <h2 className="section-heading-left">Open Positions</h2>
              <div className="blue-bar"></div>
          </div>
          
          <div className="positions-list">
            {positions.map((job, index) => (
              <motion.div 
                key={index} 
                className="position-row"
                variants={fadeInUp}
              >
                <div className="pos-info">
                    <div className="pos-icon-box"><Briefcase size={20}/></div>
                    <div className="pos-details">
                        <h3>{job.role}</h3>
                        <div className="pos-meta">
                            <span><Globe size={14}/> {job.type}</span>
                            <span><Clock size={14}/> {job.time}</span>
                        </div>
                        <p className="pos-desc">{job.desc}</p>
                    </div>
                </div>
                <button className="btn-apply">Apply <ArrowRight size={16}/></button>
              </motion.div>
            ))}
          </div>
          
          <p className="no-role-text">Don't see the right role? Join our talent network below to hear about future openings.</p>
        </div>
      </motion.section>

      {/* LIFE AT BLUMOTIV (3 Cards + Stats) */}
      <motion.section 
        className="life-section" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="container">
          <div className="positions-header-left">
              <h2 className="section-heading-left">Life at BluMotiv</h2>
              <div className="blue-bar"></div>
          </div>

          {/* 3 Top Cards */}
          <div className="life-grid">
             <div className="life-card">
                <div className="life-icon-simple"><Users size={32}/></div>
                <h4>Engineering-Led</h4>
                <p>Deep technical expertise drives every decision.</p>
             </div>
             <div className="life-card">
                <div className="life-icon-simple"><Cpu size={32}/></div>
                <h4>Research-Driven</h4>
                <p>Physics-based modeling meets AI innovation.</p>
             </div>
             <div className="life-card">
                <div className="life-icon-simple"><Zap size={32}/></div>
                <h4>Customer-First</h4>
                <p>Deploy to real fleets solving industrial challenges.</p>
             </div>
          </div>

          {/* Stats Bar */}
          <div className="life-stats-bar">
             {lifeStats.map((stat, i) => (
                 <div key={i} className="life-stat-item">
                     <span className="ls-num">{stat.num}</span>
                     <span className="ls-lbl">{stat.lbl}</span>
                 </div>
             ))}
          </div>
        </div>
      </motion.section>

      {/* TALENT NETWORK FORM */}
      <motion.section 
        className="talent-form-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="container">
            <h2 className="talent-title">Join Our Talent Network</h2>
            <p className="talent-subtitle">Don't see the right role? Share your details and we'll reach out when opportunities match your expertise.</p>
            
            <div className="talent-form-box">
                <form className="talent-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name *</label>
                            <input type="text" placeholder="Enter your full name" />
                        </div>
                        <div className="form-group">
                            <label>Email *</label>
                            <input type="email" placeholder="youremail@example.com" />
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <label>Area of Interest *</label>
                        <input type="text" placeholder="e.g., AI/ML, Backend Engineering, Digital Twins" />
                    </div>

                    <div className="form-group">
                        <label>Resume (Optional)</label>
                        <div className="file-upload-box">
                            <Upload size={24} style={{marginBottom:'10px', color:'#94a3b8'}} />
                            <span>Click to upload or drag and drop</span>
                            <span className="file-hint">PDF, DOC, DOCX (max 5MB)</span>
                            <input type="file" className="hidden-file-input" />
                        </div>
                    </div>

                    <button type="submit" className="btn-submit-talent">Join Talent Network</button>
                </form>
            </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default Careers;