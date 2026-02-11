import React, { useEffect } from 'react';
import { 
  Activity, Zap, BarChart3, Wrench, Video, LayoutDashboard, 
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './Products.css';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Products = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const capabilities = [
    {
      icon: <LayoutDashboard size={28} />,
      title: "Fleet Intelligence",
      desc: "Real-time visibility across your entire heavy EV fleet. Monitor performance, location, and health from a single platform built for industrial scale."
    },
    {
      icon: <Activity size={28} />,
      title: "Digital Twin",
      desc: "Physics-based digital replicas of every vehicle. Predict behavior, simulate scenarios, and optimize operations before deploying changes to the field."
    },
    {
      icon: <Wrench size={28} />,
      title: "Maintenance & Reliability",
      desc: "Predictive maintenance that actually works. Know what will fail, when, and why. Schedule maintenance based on actual component health, not arbitrary intervals."
    },
    {
      icon: <Zap size={28} />,
      title: "Energy & Charging",
      desc: "Optimize charging schedules, predict energy consumption, and track battery health. Built for the unique demands of heavy-duty electric operations."
    },
    {
      icon: <Video size={28} />,
      title: "Live Ops & Cameras",
      desc: "Monitor operations in real-time with integrated camera feeds. Verify work completion, ensure safety compliance, and respond to issues instantly."
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Sustainability Intelligence",
      desc: "Track carbon savings, energy efficiency, and environmental impact. Report on sustainability metrics with confidence and accuracy."
    }
  ];

  const differentiators = [
    {
      title: "Built for Heavy Duty",
      desc: "Traditional telematics was built for passenger vehicles and light commercial fleets. BluFleet was engineered from day one for the extreme loads, harsh environments, and continuous operation of heavy off-road equipment."
    },
    {
      title: "Field-First Design",
      desc: "We designed BluFleet for the reality of field operations. Offline-first architecture, technician-optimized workflows, and interfaces built for gloved hands and bright sunlight."
    },
    {
      title: "Physics Meets AI",
      desc: "Our digital twins use Matlab-backed physics models combined with machine learning. This hybrid approach delivers predictions you can trust, not black-box AI that no one understands."
    },
    {
      title: "Platform, Not Point Solution",
      desc: "BluFleet is a unified platform that grows with your fleet. From initial deployment to full-scale operations, everything integrates seamlessly without juggling multiple vendors."
    }
  ];

  return (
    <div className="products-page">
      <Navbar />

      {/* --- HERO SECTION: Matches Video (Clean Text, No Containers) --- */}
      <motion.section 
        className="product-hero-clean"
        initial="hidden"
        animate="visible" 
        variants={fadeInUp}
      >
        <div className="container">
            <div className="hero-badge">OUR PLATFORM</div>
            
            <h1 className="hero-title-clean">BluFleet</h1>
            
            <h2 className="hero-subtitle-clean">
                Fleet intelligence for heavy EVs. From vehicle digital twins to real-world operations.
            </h2>
            
            <p className="hero-desc-clean">
                BluFleet is not a telematics dashboard. It's an AI-native intelligence platform built specifically for the challenges of managing off-road electric heavy machinery. Every feature is designed around the reality of construction sites, quarries, ports, and industrial yards.
            </p>

            <button className="btn btn-primary hero-btn">
                Request a Demo
            </button>
        </div>
      </motion.section>


      {/* --- CORE CAPABILITIES (Video Style: Blue Left Line) --- */}
      <section className="capabilities-section">
        <div className="container">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
                <h2 className="section-title">Core Capabilities</h2>
                <p className="section-desc">
                    Everything you need to manage a heavy EV fleet. Nothing you don't.
                </p>
            </motion.div>
            
            <motion.div 
              className="capabilities-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerStagger}
            >
              {capabilities.map((item, index) => (
                <motion.div key={index} className="cap-card" variants={fadeInUp}>
                  <div className="cap-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
        </div>
      </section>


      {/* --- WHY DIFFERENT (Video Style: Blue Left Line) --- */}
      <section className="why-section">
        <div className="container">
          <motion.h2 
            className="section-title" 
            style={{textAlign:'left', marginBottom: '30px'}}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Why BluFleet is Different
          </motion.h2>

          <motion.div 
            className="why-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerStagger}
          >
            {differentiators.map((item, i) => (
               <motion.div key={i} className="why-card" variants={fadeInUp}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
               </motion.div>
            ))}
          </motion.div>

          {/* --- BOTTOM LAYOUT (Stacked Boxes like Video) --- */}
          <div className="product-bottom-layout">
              
              {/* Box 1: Business Case */}
              <motion.div 
                className="bottom-cta-box"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                  <h2>BluFleet AI powers real-world cost and carbon savings across electrified fleets</h2>
                  <p>Model the financial and environmental impact of electrifying your heavy equipment fleet.</p>
                  <button className="btn btn-primary-sharp">
                      Build Your Business Case <ArrowRight size={18} />
                  </button>
              </motion.div>

              {/* Box 2: Technology */}
              <motion.div 
                className="bottom-cta-box"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                  <h2>See How Our Technology Powers BluFleet</h2>
                  <p>Dive deep into the engineering and AI that makes BluFleet possible.</p>
                  <Link to="/technology">
                    <button className="btn btn-primary-sharp">Explore Our Technology</button>
                  </Link>
              </motion.div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;