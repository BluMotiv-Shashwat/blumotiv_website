import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowUpRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import './Articles.css';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Articles = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const articles = [
    {
      tag: "digital twin",
      meta: "2024 • 12 pages",
      title: "Digital Twin Architecture for Heavy Electric Vehicles",
      desc: "A comprehensive framework for implementing physics-based digital twins in heavy-duty electric vehicles, covering battery degradation modeling, thermal management, and predictive maintenance strategies.",
      link: "#"
    },
    {
      tag: "artificial intelligence",
      meta: "2024 • 16 pages",
      title: "AI-Driven Predictive Maintenance in Off-Road Electric Fleets",
      desc: "Explainable AI methodologies for predicting component failure in heavy electric machinery, with case studies from construction and mining applications.",
      link: "#"
    },
    {
      tag: "energy systems",
      meta: "2023 • 24 pages",
      title: "Energy Optimization Strategies for Electric Construction Equipment",
      desc: "Analysis of energy consumption patterns in electric excavators and wheel loaders, with algorithms for optimal charging schedules and battery life extension.",
      link: "#"
    },
    {
      tag: "battery technology",
      meta: "2023 • 8 pages",
      title: "Battery Degradation Modeling Under Extreme Duty Cycles",
      desc: "Physics-based simulation of lithium-ion battery degradation under high-load, high-temperature conditions typical in heavy machinery applications.",
      link: "#"
    },
    {
      tag: "sustainability",
      meta: "2023 • 14 pages",
      title: "Carbon Accounting and ESG Intelligence for Electric Fleets",
      desc: "Methodologies for accurate carbon tracking, Scope 1-3 emissions accounting, and ESG reporting for electrified heavy equipment fleets.",
      link: "#"
    },
    {
      tag: "systems engineering",
      meta: "2022 • 18 pages",
      title: "Sensor Fusion and ECU Integration in Intelligent EVs",
      desc: "Technical framework for integrating sensor data, ECU telemetry, and cloud-based analytics to enable real-time fleet monitoring and control.",
      link: "#"
    }
  ];

  return (
    <div className="articles-page">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <motion.section 
        className="art-header"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="container">
          <h1 className="art-title">Articles</h1>
          <p className="art-subtitle">
            Technical research, whitepapers, and deep-dive publications from the BluMotiv engineering and research teams.
          </p>
        </div>
      </motion.section>

      {/* --- RESEARCH SECTION --- */}
      <section className="art-list-section">
        <div className="container">
            
            {/* Section Heading */}
            <motion.div 
                className="art-section-head"
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
            >
                <h2>Research & Whitepapers</h2>
                <p>Technical publications on digital twins, AI, energy systems, and heavy electric mobility.</p>
            </motion.div>

            {/* Articles List */}
            <motion.div 
                className="art-grid"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                {articles.map((item, index) => (
                    <motion.div key={index} className="art-card" variants={fadeInUp}>
                        <div className="art-card-top">
                            <span className="art-tag">{item.tag}</span>
                            <span className="art-meta">{item.meta}</span>
                        </div>
                        
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        
                        <a href={item.link} className="art-link">
                            <FileText size={16} /> Request PDF <ArrowUpRight size={14} className="arrow-icon"/>
                        </a>
                    </motion.div>
                ))}
            </motion.div>

        </div>
      </section>

      {/* --- BOTTOM CTA (MATCHES IMAGE) --- */}
      <section className="art-footer-cta">
        <div className="container">
            <motion.div 
                className="cta-center-content"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <h2>Request Technical Documentation</h2>
                <p>For full whitepapers, technical specifications, or partnership inquiries, contact our team.</p>
                
                {/* Blue Button */}
                <button className="art-cta-btn">
                    Contact BluMotiv
                </button>
            </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Articles;