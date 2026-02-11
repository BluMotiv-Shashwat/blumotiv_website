import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HardHat, Pickaxe, Anchor, Building2, MessageSquare } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import './Industries.css';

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

const Industries = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const industriesData = [
    {
      title: "Construction & Earthmoving",
      icon: <HardHat size={32} strokeWidth={1.5} />,
      challenge: "Unpredictable terrain, varying loads, and tight project timelines make traditional maintenance schedules useless. Downtime costs thousands per hour.",
      insight: "BluFleet's digital twins model real-time load and terrain impact, predicting failures before they happen. Schedule maintenance during planned downtime, not mid-project.",
      outcome: "Reduced unplanned downtime by 40%. Maintenance scheduled around project milestones, not arbitrary intervals."
    },
    {
      title: "Mining & Quarry",
      icon: <Pickaxe size={32} strokeWidth={1.5} />,
      challenge: "Continuous operation in extreme conditions. Legacy telematics can't handle the dust, vibration, and 24/7 duty cycles. Safety is non-negotiable.",
      insight: "Our platform was built for industrial extremes. Offline-first architecture works in remote sites. Real-time monitoring catches safety issues before they become incidents.",
      outcome: "Zero safety incidents related to equipment failure. Extended component life through optimized charging and load management."
    },
    {
      title: "Ports & Logistics Yards",
      icon: <Anchor size={32} strokeWidth={1.5} />,
      challenge: "Coordinating dozens of machines in tight spaces. Energy costs are massive. Every minute of delay cascades through global supply chains.",
      insight: "BluFleet optimizes fleet-wide energy usage and coordinates charging to minimize demand charges. Real-time fleet visibility prevents bottlenecks.",
      outcome: "30% reduction in energy costs. Improved throughput with better fleet coordination and predictive maintenance."
    },
    {
      title: "Industrial Campuses",
      icon: <Building2 size={32} strokeWidth={1.5} />,
      challenge: "Mixed fleets of different equipment types. Sustainability reporting requirements. Need to prove ROI on electrification investment.",
      insight: "Our platform handles diverse equipment types in one system. Detailed carbon tracking and energy analytics prove the business case for electrification.",
      outcome: "Complete sustainability reporting. Clear ROI data driving expansion of EV fleet adoption."
    }
  ];

  return (
    <div className="industries-page">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <motion.section 
        className="ind-hero"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="container">
          <h1 className="ind-hero-title">Built for Real<br/>Industrial Environments</h1>
          <p className="ind-hero-desc">
            Heavy electric machinery operates in the harshest conditions on Earth.<br/>
            Our platform was engineered for these realities.
          </p>
        </div>
      </motion.section>

      {/* --- INDUSTRIES LIST --- */}
      <section className="ind-content">
        <div className="container">
          {industriesData.map((item, index) => (
            <motion.div 
              key={index} 
              className="ind-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {/* Industry Header */}
              <motion.div className="ind-header" variants={fadeInUp}>
                <div className="ind-icon-wrapper">{item.icon}</div>
                <h2>{item.title}</h2>
              </motion.div>

              {/* Three Column Layout */}
              <div className="ind-cards-row">
                
                {/* 1. Challenge */}
                <motion.div className="ind-card" variants={fadeInUp}>
                  <h3 className="card-label">CHALLENGE</h3>
                  <div className="card-divider"></div>
                  <p>{item.challenge}</p>
                </motion.div>

                {/* 2. Insight (Blue) */}
                <motion.div className="ind-card" variants={fadeInUp}>
                  <h3 className="card-label label">BLUMOTIV INSIGHT</h3>
                  <div className="card-divider divider-blue"></div>
                  <p>{item.insight}</p>
                </motion.div>

                {/* 3. Outcome */}
                <motion.div className="ind-card" variants={fadeInUp}>
                  <h3 className="card-label">OUTCOME</h3>
                  <div className="card-divider"></div>
                  <p>{item.outcome}</p>
                </motion.div>

              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
{/* --- BOTTOM CTA --- */}
      <section className="ind-cta-section">
        <div className="container">
          <motion.div 
            className="ind-cta-box"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="ind-cta-text">
                <h2>Your industry isn't listed?</h2>
                <p>If you operate heavy electric equipment in demanding environments, BluFleet can help. Let's discuss your specific challenges.</p>
                {/* Changed to solid blue button as per image_a9f7fc.png */}
                <button className="btn-solid-blue">
                    Start a Conversation
                </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Industries;