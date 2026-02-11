import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, Construction, Hammer, Truck } from 'lucide-react'; 
import { Link } from 'react-router-dom';

import Navbar from './Navbar';
import Footer from './Footer';
import './Home.css';

// IMAGES (Ensure these paths are correct in your project)
import heroBg from './assets/mainhero1.png'; 
import excavatorImg from './assets/Excavator.png';
import loaderImg from './assets/Electric_Wheel_Loader.png';
import forkliftImg from './assets/Forklift.png';

const Home = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="home-page-container">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header className="hero">
        <div className="hero-bg-wrapper">
            <div className="hero-tint-overlay"></div>
            <img src={heroBg} alt="Background" className="hero-bg"/>
        </div>

        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Driving the Future of <br/> Smart Mobility
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="hero-subtitle"
          >
            For sustainable heavy machines
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/about">
              <button className="btn-hero-blue">
                Explore BluMotiv <ArrowRight size={20} />
              </button>
            </Link>
            
            <Link to="/technology">
              <button className="btn-hero-outline">
                View Our Technology <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* --- 1. THE BLUMOTIV PLATFORM --- */}
      <section className="section-platform">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">The BluMotiv Platform</h2>
            <p className="section-desc">
              A unified platform combining digital intelligence and electrified heavy machines.
            </p>
          </div>

          <div className="platform-grid-3">
            {/* Card 1 */}
            <div className="platform-card">
              <div className="plat-content-top">
                <h3 className="plat-card-title">BluMotiv™</h3>
                <span className="plat-card-subtitle">Platform Company</span>
                <p className="plat-card-desc">
                  We build the core intelligence, software, and systems that power the next generation of heavy electric mobility.
                </p>
              </div>
              <div className="plat-tags-row">
                <span className="plat-tag">Platform</span>
                <span className="plat-tag">AI</span>
                <span className="plat-tag-badge">Systems</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="platform-card">
              <div className="plat-content-top">
                <h3 className="plat-card-title">BluFleet™</h3>
                <span className="plat-card-subtitle">Digital Intelligence Layer</span>
                <p className="plat-card-desc">
                  AI-powered fleet intelligence with digital twins, predictive maintenance, energy optimization, and carbon intelligence.
                </p>
              </div>
              <div className="plat-tags-row">
                <span className="plat-tag">Software</span>
                <span className="plat-tag">Cloud</span>
                <span className="plat-tag">AI</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="platform-card">
              <div className="plat-content-top">
                <h3 className="plat-card-title">Elektrofit™</h3>
                <span className="plat-card-subtitle">Physical Assets powered by BluFleet</span>
                <p className="plat-card-desc">
                  Heavy-duty electric machines designed to operate intelligently through BluFleet’s digital twin and control systems.
                </p>
              </div>
              <div className="plat-tags-row">
                <span className="plat-tag">Hardware</span>
                <span className="plat-tag">Electrified</span>
                <span className="plat-tag">BluFleet-Enabled</span>
              </div>
            </div>
          </div>
          
          <div className="platform-quote">
            One platform. One intelligence layer. Multiple electric machines.
          </div>
        </div>
      </section>

      {/* --- 2. TWO GLASS CONTAINERS (Updated Glass Effect) --- */}
      <section className="section-split">
        <div className="container split-grid">
          
          {/* BluFleet Box */}
          <div className="glass-split-box">
              <h3 className="split-title">BluFleet</h3>
              <p className="split-subtitle">Fleet intelligence for heavy EVs</p>
              
              <ul className="split-list">
                  <li><span className="blue-dot"></span> Real-time fleet visibility</li>
                  <li><span className="blue-dot"></span> Matlab-backed digital twins</li>
                  <li><span className="blue-dot"></span> Predictive maintenance & reliability</li>
                  <li><span className="blue-dot"></span> Energy, charging & carbon intelligence</li>
                  <li><span className="blue-dot"></span> Built for off-road duty cycles</li>
              </ul>
              
              <div className="split-btn-wrapper">
                <button className="btn-solid-blue-rect">
                  Explore BluFleet <ArrowRight size={18} />
                </button>
              </div>
          </div>

          {/* Core Technology Box */}
          <div className="glass-split-box">
              <h3 className="split-title">Core Technology</h3>
              <p className="split-subtitle">Digital Twin & Intelligence Stack</p>
              
              <ul className="split-list">
                  <li><span className="blue-dot"></span> Physics-based vehicle modeling</li>
                  <li><span className="blue-dot"></span> Sensor + ECU fusion</li>
                  <li><span className="blue-dot"></span> Degradation & RUL modeling</li>
                  <li><span className="blue-dot"></span> AI-driven recommendations</li>
                  <li><span className="blue-dot"></span> Explainable, auditable intelligence</li>
              </ul>
              
              <div className="split-btn-wrapper">
                <button className="btn-solid-blue-rect">
                  View Our Technology <ArrowRight size={18} />
                </button>
              </div>
          </div>

        </div>
      </section>

      {/* --- 3. PRODUCTS / MACHINES --- */}
      <section className="section-products">
        <div className="container">
          <h2 className="products-section-title">Electrifying Heavy Machines</h2>
          <div className="products-underline"></div>
          
          <div className="products-grid">
            {/* Excavator */}
            <div className="product-card">
              <div className="product-img-box">
                <img src={excavatorImg} alt="Electric Excavator" />
              </div>
              <div className="product-info">
                <h3>Electric Excavator</h3>
                <span className="powered-by">Powered by BluFleet Intelligence</span>
                <p>Zero-emission excavation for urban and infrastructure projects</p>
              </div>
              <button className="product-full-btn">Explore Excavator</button>
            </div>

            {/* Wheel Loader */}
            <div className="product-card">
              <div className="product-img-box">
                <img src={loaderImg} alt="Electric Wheel Loader" />
              </div>
              <div className="product-info">
                <h3>Electric Wheel Loader</h3>
                <span className="powered-by">Powered by BluFleet Intelligence</span>
                <p>Heavy-duty electric loading with intelligent energy control</p>
              </div>
              <button className="product-full-btn">Explore Wheel Loader</button>
            </div>

            {/* Forklift */}
            <div className="product-card">
              <div className="product-img-box">
                <img src={forkliftImg} alt="Electric Forklift" />
              </div>
              <div className="product-info">
                <h3>Electric Forklift</h3>
                <span className="powered-by">Powered by BluFleet Intelligence</span>
                <p>Precision electric material handling for warehouses and logistics</p>
              </div>
              <button className="product-full-btn">Explore Forklift</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. INDUSTRY APPLICATIONS --- */}
      <section className="section-industry">
        <div className="container">
          <h2 className="industry-main-title">Industry Applications</h2>
          <div className="industry-underline"></div>
          
          <div className="industry-grid">
            {/* Construction */}
            <div className="industry-card">
                <div className="ind-icon"><Construction size={32} /></div>
                <h3>Construction &<br/>Earthmoving</h3>
                <p>High fuel costs and equipment downtime threaten project profitability</p>
                
                <div className="ind-stat-group">
                    <div className="ind-stat">
                        <span className="stat-val">40%</span>
                        <span className="stat-label">Cost Reduction</span>
                    </div>
                    <div className="ind-stat">
                        <span className="stat-val">100%</span>
                        <span className="stat-label">Zero Scope 1 Emissions</span>
                    </div>
                </div>
                
                <a href="#" className="ind-link">Explore use case <ArrowRight size={16}/></a>
            </div>

            {/* Mining */}
            <div className="industry-card">
                <div className="ind-icon"><Hammer size={32} /></div>
                <h3>Mining &<br/>Materials</h3>
                <p>Extreme duty cycles demand predictable performance and uptime</p>
                
                <div className="ind-stat-group">
                    <div className="ind-stat">
                        <span className="stat-val">25%</span>
                        <span className="stat-label">Extended Asset Life</span>
                    </div>
                    <div className="ind-stat">
                        <span className="stat-val">60%</span>
                        <span className="stat-label">Less Downtime</span>
                    </div>
                </div>
                
                <a href="#" className="ind-link">Explore use case <ArrowRight size={16}/></a>
            </div>

            {/* Logistics */}
            <div className="industry-card">
                <div className="ind-icon"><Truck size={32} /></div>
                <h3>Logistics &<br/>Fleets</h3>
                <p>Fleet operators lack visibility into energy and TCO</p>
                
                <div className="ind-stat-group">
                    <div className="ind-stat">
                        <span className="stat-val">35%</span>
                        <span className="stat-label">Fleet Efficiency Gain</span>
                    </div>
                    <div className="ind-stat">
                        <span className="stat-val">100%</span>
                        <span className="stat-label">ESG Compliant</span>
                    </div>
                </div>
                
                <a href="#" className="ind-link">Explore use case <ArrowRight size={16}/></a>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. PARTNERS --- */}
      <section className="section-partners">
          <div className="container">
              <h2 className="partners-title">Technology Partners</h2>
              <div className="partners-underline-center"></div>
              
              <div className="partners-grid">
                  <div className="partner-box">Dassault Systèmes</div>
                  <div className="partner-box">BIOVIA</div>
                  <div className="partner-box">MATLAB</div>
                  <div className="partner-box">AWS</div>
                  <div className="partner-box">Microsoft Azure</div>
                  <div className="partner-box">Google Cloud</div>
                  <div className="partner-box">NVIDIA</div>
              </div>
          </div>
      </section>

      {/* --- 6. CALCULATOR --- */}
      <section className="section-calculator">
        <div className="container">
            <h2 className="calc-top-title">Calculate Your Electrification Savings</h2>
            
            <div className="calc-box">
                <div className="calc-icon-wrap">
                    <Calculator size={36} strokeWidth={1.5} />
                </div>
                <h3>Build Your Business Case</h3>
                <p>See how electrifying heavy equipment impacts cost, ROI, and carbon emissions.</p>
                <button className="btn-calc-action">
                    Calculate Savings <ArrowRight size={18} />
                </button>
            </div>
        </div>
      </section>

      {/* --- 7. FUTURE / CTA (UPDATED: Centered, No Glass Container) --- */}
      <section className="section-future-centered">
          <div className="container">
              <h2>Build the Future of Heavy Electric <br /> Mobility</h2>
              
              <div className="future-center-actions">
                <Link to="/contact">
                    <button className="btn-future-center">
                        Contact BluMotiv <ArrowRight size={18} />
                    </button>
                </Link>
              </div>
              
              <Link to="/insights" className="future-sublink-center">
                  View Research & Insights <ArrowRight size={14} />
              </Link>
          </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;