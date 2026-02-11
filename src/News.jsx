import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import './News.css';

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

const News = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const newsItems = [
    {
      date: "January 15, 2026",
      category: "Partnership",
      title: "BluMotiv Announces Strategic Partnership with Dassault Systèmes",
      desc: "Collaboration to integrate BIOVIA digital twin capabilities into BluFleet platform for enhanced battery modeling and vehicle simulation.",
      link: "#"
    },
    {
      date: "December 5, 2025",
      category: "Pilot",
      title: "First Electric Excavator Pilot Deployed in Urban Construction",
      desc: "Six-month pilot with leading construction partner demonstrates 40% operational cost reduction and zero Scope 1 emissions.",
      link: "#"
    },
    {
      date: "November 22, 2025",
      category: "Technology",
      title: "BluMotiv Joins AWS Industrial Innovation Initiative",
      desc: "BluFleet platform selected for AWS Industrial AI program, enabling advanced cloud-based fleet intelligence and analytics.",
      link: "#"
    },
    {
      date: "October 10, 2025",
      category: "Funding",
      title: "Series A Funding Round Completed",
      desc: "BluMotiv secures strategic investment to accelerate digital twin development and expand electric vehicle portfolio.",
      link: "#"
    },
    {
      date: "September 5, 2025",
      category: "Compliance",
      title: "BluFleet Platform Achieves ISO 27001 Certification",
      desc: "Independent audit confirms BluFleet meets international standards for information security management.",
      link: "#"
    },
    {
      date: "August 18, 2025",
      category: "Technology",
      title: "Mining Industry Whitepaper Released",
      desc: "New technical paper examines predictive maintenance strategies for electric mining equipment under extreme conditions.",
      link: "#"
    },
    {
      date: "July 12, 2025",
      category: "Awards",
      title: "BluMotiv Named to CleanTech 50 List",
      desc: "Recognition for digital twin innovation and contribution to heavy electric mobility decarbonization.",
      link: "#"
    },
    {
      date: "June 2, 2025",
      category: "Pilot",
      title: "Electric Wheel Loader Pilot Program Announced",
      desc: "Multi-site pilot program with industrial partners to validate performance under real-world duty cycles.",
      link: "#"
    }
  ];

  return (
    <div className="news-page">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <motion.section 
        className="news-header"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="container">
          <h1 className="news-title">News & Updates</h1>
          <p className="news-subtitle">
            Company announcements, partnerships, pilots, certifications, and major milestones from BluMotiv.
          </p>
        </div>
      </motion.section>

      {/* --- NEWS GRID SECTION --- */}
      <section className="news-list-section">
        <div className="container">
            <motion.div 
                className="news-grid"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                {newsItems.map((item, index) => (
                    <motion.div key={index} className="news-card" variants={fadeInUp}>
                        {/* Meta Data: Date & Badge */}
                        <div className="news-meta">
                            <div className="news-date">
                                <Calendar size={14} /> {item.date}
                            </div>
                            <span className="news-badge">{item.category}</span>
                        </div>
                        
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        
                        <a href={item.link} className="news-link">
                            Read More <ArrowRight size={14} />
                        </a>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* --- MEDIA INQUIRIES CTA (Matches Image) --- */}
      <section className="news-footer-cta">
        <div className="container">
            <motion.div 
                className="cta-center-content"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <h2>Media Inquiries</h2>
                <p>For press releases, media kits, or partnership announcements, contact our team.</p>
                
                <button className="news-cta-btn">
                    Contact BluMotiv
                </button>
            </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;