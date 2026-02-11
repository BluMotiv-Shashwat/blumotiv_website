import React, { useEffect } from 'react';
import { Layers, Box, Cpu, HardDrive, Zap, RefreshCw, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import './Technology.css';

// PLACEHOLDER IMAGES
import techBg1 from './assets/twin.png'; 
import techBg2 from './assets/twin.png'; 
import techBg3 from './assets/ai.png'; 
import techBg4 from './assets/ai.png'; 
import techBg5 from './assets/sensor.png'; 
import techBg6 from './assets/rul.png'; 

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const Technology = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const techData = [
    {
      img: techBg1, 
      icon: <Box size={28} />, 
      title: "Digital Vehicle Twin",
      subtitle: "Not a visualization — A living, predictive model",
      desc: "Physics-based vehicle modeling that creates a real-time digital representation of every machine in your fleet. Our twins predict behavior, anticipate failures, and optimize performance before issues occur in the field.",
      features: [
        "Real-time vehicle state modeling",
        "Predictive failure analysis",
        "Component-level simulation",
        "Matlab-backed physics engine"
      ]
    },
    {
      img: techBg2,
      icon: <Cpu size={28} />,
      title: "AI-Native Architecture",
      subtitle: "Intelligence embedded in decisions, not dashboards",
      desc: "We don't build AI dashboards. We build intelligence that makes decisions. Our AI is embedded at the decision layer, providing actionable recommendations that technicians and operators can trust.",
      features: [
        "Explainable AI recommendations",
        "Context-aware predictions",
        "Continuous learning from fleet data",
        "Auditable decision trails"
      ]
    },
    {
      img: techBg3,
      icon: <HardDrive size={28} />,
      title: "Built for Heavy Duty Cycles",
      subtitle: "Load • Terrain • Long Operating Hours",
      desc: "Traditional telematics fails for off-road heavy equipment. We built our platform from the ground up to handle extreme loads, harsh terrain, and continuous operation cycles that passenger EVs never face.",
      features: [
        "High-load power modeling",
        "Terrain-adaptive predictions",
        "Extended duty cycle support",
        "Environmental factor integration"
      ]
    },
    {
      img: techBg4,
      icon: <Layers size={28} />,
      title: "Field-Ready by Design",
      subtitle: "Offline-first • Technician Workflows",
      desc: "Built for real-world conditions where connectivity is unreliable. Our platform works offline-first, syncs when connected, and is designed around how technicians and operators actually work in the field.",
      features: [
        "Offline operation capability",
        "Automatic sync when connected",
        "Technician-optimized interface",
        "Industrial-grade reliability"
      ]
    },
    {
      img: techBg5,
      icon: <RefreshCw size={28} />,
      title: "Sensor & ECU Fusion",
      subtitle: "Complete vehicle intelligence",
      desc: "We fuse data from every sensor and ECU to create a complete picture of vehicle health and performance. This comprehensive approach enables predictions that single-source systems miss.",
      features: [
        "Multi-source data fusion",
        "ECU signal processing",
        "Sensor validation & cleaning",
        "Holistic vehicle insights"
      ]
    },
    {
      img: techBg6,
      icon: <Zap size={28} />,
      title: "Degradation & RUL Modeling",
      subtitle: "Predict the future, plan maintenance",
      desc: "Know when components will fail before they do. Our Remaining Useful Life (RUL) models use physics and machine learning to predict degradation patterns with unprecedented accuracy.",
      features: [
        "Battery degradation tracking",
        "Component RUL estimation",
        "Maintenance window optimization",
        "Lifecycle cost prediction"
      ]
    }
  ];

  return (
    <div className="technology-page">
      <Navbar />

      {/* FULL SCREEN HERO SECTION */}
      <section className="tech-hero-fullscreen">
        <div className="tech-hero-content">
          <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1 }}
          >
            Technology That<br/>
            <span className="highlight-text">Understands Heavy</span><br/>
            Machines
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            We build AI-native intelligence platforms for off-road electric fleets. <br/>
            Not dashboards. Not visualizations. <strong>Real intelligence.</strong>
          </motion.p>
        </div>

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>Scroll to explore</span>
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* TECH CARDS SECTION */}
      <section className="tech-list-section">
        {techData.map((item, index) => (
          <motion.div 
            key={index} 
            className="tech-card-split"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            
            {/* LEFT SIDE: Content & Points */}
            <div className="tech-content-side">
                <div className="tech-header-group">
                    <div className="tech-icon-box">{item.icon}</div>
                    <div>
                        <h2 className="tech-title">{item.title}</h2>
                        <span className="tech-subtitle">{item.subtitle}</span>
                    </div>
                </div>
                
                <p className="tech-description">{item.desc}</p>
                
                <ul className="tech-points-list">
                    {item.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                    ))}
                </ul>
            </div>

            {/* RIGHT SIDE: Image */}
            <div className="tech-image-side">
                <img src={item.img} alt={item.title} className="tech-image" />
            </div>

          </motion.div>
        ))}
      </section>

      {/* FOOTER CTA (UPDATED TO GLASS CARD) */}
      <section className="tech-cta-section">
        <div className="tech-cta-glass-card">
            <h2>Ready to see our technology in action?</h2>
            <p>Discover how BluFleet brings this technology together into a unified platform for heavy EV fleet management.</p>
            <button className="btn-tech-cta">
              Explore BluFleet
            </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Technology;