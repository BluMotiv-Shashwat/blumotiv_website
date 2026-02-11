import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Users, Lightbulb } from 'lucide-react';
import Navbar from './Navbar'; 
import Footer from './Footer'; 
import './About.css';

// Hero & Founder Assets
import about from './assets/abouthero.png'; 
import founderpng from './assets/founder.png'; 

// Leadership Assets
import girishrpng from './assets/girishpng.png'; 
import leader2 from './assets/leader2.png'; 

// Advisor Assets (Fixed duplicate declaration)
import advisor1 from './assets/advisor1.png'; 
import advisor2 from './assets/advisor2.png'; 
import advisor3 from './assets/advisor3.png'; 

// Team Assets (team1 to team15)
import team1 from './assets/team1.png';
import team2 from './assets/team2.png';
import team3 from './assets/team3.png';
import team4 from './assets/team4.png';
import team5 from './assets/team5.png';
import team6 from './assets/team6.png';
import team7 from './assets/team7.png';
import team8 from './assets/team8.png';
import team9 from './assets/team9.png';
import team10 from './assets/team10.png';
import team11 from './assets/team11.png';
import team12 from './assets/team12.png';
import team13 from './assets/team13.png';
import team14 from './assets/team14.png';
import team15 from './assets/team15.png';

import part1 from './assets/part1.png';
import part2 from './assets/part2.png';
import part3 from './assets/part3.png';
import part4 from './assets/part4.png';
import part5 from './assets/part5.png';
import part6 from './assets/part6.png';
import part7 from './assets/part7.png';


const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const placeholderImg = "https://via.placeholder.com/400x400"; 

  // Full Team Data matching image_c61f5f
  const teamMembersList = [
    { img: team1, name: "Sanjeev Naidu", role: "Data Scientist - BluFleet AI", inst: "Amrita Vishwa Vidyapeetham" },
    { img: team2, name: "Gokul R", role: "Data Scientist - BluMotiv", inst: "IIT Kharagpur" },
    { img: team3, name: "Minal", role: "Data Scientist - BluMotiv", inst: "Pune Institute of Computer Technology" },
    { img: team4, name: "Rhythm Jain", role: "Electrical Engineer - BluMotiv", inst: "IIT KGP" },
    { img: team5, name: "Janhavi Dave", role: "UI/UX Designer - BluFleet AI Labs", inst: "SNDT Women's University" },
    { img: team6, name: "Shashwat Tiwari", role: "Fullstack Developer - BluFleet AI Labs", inst: "Vellore Institute of Technology" },
    { img: team7, name: "Samiksha Gaikwad", role: "Fullstack Developer - BluFleet AI Labs", inst: "Pune Institute of Computer Technology" },
    { img: team8, name: "Omkar Padwelkar", role: "Mechanical Engineer - BluMotiv", inst: "Pimpri Chinchwad College Of Engineering" },
    { img: team9, name: "Sushen Grover", role: "Fullstack Developer - BluFleet AI Labs", inst: "VIT Chennai" },
    { img: team10, name: "Pranjal Mishra", role: "Data Scientist - BluMotiv", inst: "IIT Design & Manufacturing, Kurnool" },
    { img: team11, name: "Sushma Chowdary", role: "Data Scientist - BluMotiv", inst: "Amrita Vishwa Vidyapeetham" },
    { img: team12, name: "Magizhan V", role: "Mechanical Design and Controls Engineer - BluMotiv", inst: "IIT Kharagpur" },
    { img: team13, name: "Arjun Verma", role: "Technical Product Management - HMI", inst: "IIT Kharagpur" },
    { img: team14, name: "Deepansh Agnihotri", role: "Systems Engineer & PM - BluMotiv", inst: "IIT Kharagpur" },
    { img: team15, name: "Vivin Varshan S", role: "Fullstack Developer - BluFleet AI Labs", inst: "Vellore Institute of Technology" }
  ];

  return (
    <div className="about-page-container">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <img src={about} alt="Heavy Machinery" className="hero-bg-img" />
        <div className="about-hero-content">
          <motion.span initial="hidden" animate="visible" variants={fadeInUp} className="hero-top-label">About BluMotiv</motion.span>
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp}>Reimagining Mobility for a <br/> Cleaner, Smarter World</motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp}>
            BluMotiv's mission is to build the intelligence layer that makes heavy electrification <br/> practical, profitable, and trusted.
          </motion.p>
        </div>
      </section>

      {/* --- OUR STORY --- */}
         {/* --- OUR STORY --- */}

      <section className="our-story-section">

        <div className="container">

          <h2 className="our-story-main-title">Our Story</h2>

          <div className="story-divider-line"></div>

         

          <div className="story-list">

            <div className="story-item-block">

              <h3 className="story-item-title">Contrarian Philosophy</h3>

              <p className="story-item-text">

                Most fleet management platforms are built for light vehicles on predictable routes.

                We reject this paradigm. Heavy off-road machinery requires a fundamentally

                different intelligence architecture — one that understands extreme loads,

                continuous duty cycles, and mission-critical uptime requirements. We build for the hard problems.

              </p>

            </div>



            <div className="story-item-block">

              <h3 className="story-item-title">Reinvention Over Replacement</h3>

              <p className="story-item-text">

                Our focus is not replacement — but reinvention. We combine powertrain innovation,

                AI, cloud computing, and physics-based simulations to transform existing and

                future fleets into connected, intelligent assets designed for real-world duty cycles.

              </p>

            </div>



            <div className="story-item-block">

              <h3 className="story-item-title">Industry 5.0 Alignment</h3>

              <p className="story-item-text">

                Industry 5.0 represents the convergence of human expertise and AI-driven intelligence.

                BluMotiv embodies this vision by combining engineering knowledge with machine learning

                to create systems that augment human decision-making. Our digital twin systems provide

                fleet operators with explainable intelligence — not black-box algorithms.

              </p>

            </div>



            <div className="story-item-block">

              <h3 className="story-item-title">Net Zero 2070</h3>

              <p className="story-item-text">

                India has committed to achieving Net Zero emissions by 2070. This goal cannot be

                met without electrifying heavy machinery and commercial fleets. BluMotiv exists to

                accelerate this transition by providing the intelligence layer that makes large-scale

                electrification operationally and financially feasible.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* --- FOUNDER'S NOTE --- */}
      {/* --- FOUNDER'S NOTE --- */}

    {/* --- FOUNDER'S NOTE SECTION --- */}

      <section className="founder-section">

        <div className="container">

          <h2 className="founder-main-title">Founder's Note</h2>

          <div className="founder-divider-line"></div>

         

          <div className="founder-content-wrapper">

            {/* Left Column: Profile Card */}

            <div className="founder-card">

              <img src={founderpng} alt="Ashish Naidu" className="founder-img" />

              <div className="founder-card-info">

                <h3 className="founder-name">Ashish Naidu</h3>

                <span className="founder-title">Founder & CEO, BluMotiv™</span>

                <div className="founder-bio-list">

                  <p>Formerly with Ford (US & UK) & JLR (UK)</p>

                  <p>28 Patents in EV & Connected Systems</p>

                  <p>M.S. Automotive (BCU, UK)</p>

                  <p>MBA (ISB)</p>

                </div>

              </div>

            </div>



            {/* Right Column: Letter Content */}

            <div className="founder-letter">

              <p>At BluMotiv, we strongly believe that the transition to clean mobility requires starting over.</p>

             

              <p>Our philosophy is contrarian: we see innovation not in replacement, but in reinvention. The fastest path to sustainability lies not in scrapping what exists, but in reimagining it intelligently.</p>

             

              <p>India stands at a defining moment. With air pollution among the highest in the world, its impact on health, productivity, and future generations can no longer be ignored. We owe it to ourselves and to those who will inherit this planet, to act boldly, creatively, and fast.</p>

             

              <p>BluMotiv was born from this conviction: that clean mobility can scale only when it's practical, profitable, and inclusive.</p>

             

              <p>We're proving that sustainability and profitability can move together: that existing fleets can become clean, connected, and intelligent assets driving India's Net Zero 2070 vision.</p>

             

              <p>Aligned with the spirit of Industry 5.0, we unite human insight with technological precision using data, AI, and design thinking to extend asset life, reduce waste, and accelerate impact now.</p>

             

              <p>This isn't just about electrifying fleets; it's about redefining progress. It's about aligning profitability with purpose, efficiency with equity, and innovation with impact.</p>

             

              <p>BluMotiv's journey is guided by the UN Sustainable Development Goals, driven by ESG principles, and grounded in a simple belief: that transformation, when done intelligently, can be both clean and commercially compelling.</p>

             

              <p>Our mission is to create a future where every fleet, every journey, and every decision contributes to a connected, circular, and regenerative world - one that breathes easier, moves smarter, and sustains longer.</p>

             

              <p>Incremental improvements are not enough; we need innovative, transformative solutions.</p>

             

              <div className="founder-signature">

                <span className="sig-dash">—</span> Ashish Naidu

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* --- LEADERSHIP & TEAM --- */}

      {/* --- LEADERSHIP & TEAM HEADER (Image 1) --- */}

      <section className="leadership-header-section">

        <div className="container">

          <h2 className="about-display-title">Leadership & Team</h2>

          <div className="about-divider-line"></div>

          <p className="leadership-intro-text">

            At BluMotiv, our strength lies in the collective expertise and purpose of our people.

            Our leadership brings together global experience from leading OEMs and suppliers,

            with alumni from BCU (UK), ISB, and IIT Guwahati. Supported by passionate engineers

            and interns from VIT and IIT Kharagpur, we share one belief, that passion and

            commitment for meaningful change can transform mobility and create lasting impact.

          </p>

        </div>

      </section>



      {/* --- LEADERSHIP CARDS (Image 2) --- */}

     

      <section className="leadership-cards-section">

        <div className="container leadership-profiles-grid">

          {/* Girish Somaani */}

          <div className="leader-profile-card">

            <img src={girishrpng} alt="Girish somaani" className="leader-card-img" />

            <div className="leader-card-content">

              <h3 className="leader-card-name">Girish somaani</h3>

              <span className="leader-card-role">Strategic Partnership Consultant and Business Development</span>

              <div className="leader-card-divider"></div>

              <p className="leader-card-credentials">

                CA | ISB | Strategy | Business Development | Commercial | Corporate Finance |

                Bidding | Working Capital Management | Corporate Affairs | General Management |

                Indian School of Business

              </p>

            </div>

          </div>



          {/* Satyajeet Kelkar */}

          <div className="leader-profile-card highlighted-frame">

            <img src={leader2} alt="Satyajeet Kelkar" className="leader-card-img" />

            <div className="leader-card-content">

              <h3 className="leader-card-name">Satyajeet Kelkar</h3>

              <span className="leader-card-role">Revenue and Strategy</span>

              <div className="leader-card-divider"></div>

              <p className="leader-card-credentials">

                Advanced Industrials | Industry 4.0 | Indian School of Business

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* --- OUR TEAM GRID (Mapped team1-team15) --- */}
      <section className="team-grid-section">
        <div className="container">
          <h2 className="about-display-title">Our Team</h2>
          <div className="about-divider-line"></div>
          <div className="team-main-grid">
            {teamMembersList.map((member, index) => (
              <div key={index} className="team-member-card">
                <img src={member.img} alt={member.name} className="team-img" />
                <h5 className="team-name">{member.name}</h5>
                <p className="team-role">{member.role}</p>
                <p className="team-institution">{member.inst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- OUR VALUES SECTION --- */}
      <section className="values-vision-section">
        <div className="container">
          <h2 className="about-section-display-title">Our Values</h2>
          <div className="about-title-underline"></div>
          <div className="values-cards-container">
            <div className="value-item-card">
              <span className="value-emoji">⚖️</span>
              <h4 className="value-item-title">Integrity</h4>
              <p className="value-item-desc">Do what's right, always, guided by honesty, transparency, and trust.</p>
            </div>
            <div className="value-item-card">
              <span className="value-emoji">🎯</span>
              <h4 className="value-item-title">Excellence</h4>
              <p className="value-item-desc">Strive to be better every day. Excellence is not perfection.</p>
            </div>
            <div className="value-item-card">
              <span className="value-emoji">🤝</span>
              <h4 className="value-item-title">Collaboration</h4>
              <p className="value-item-desc">Be open, respectful, and ready to work together.</p>
            </div>
            <div className="value-item-card">
              <span className="value-emoji">💡</span>
              <h4 className="value-item-title">Innovation</h4>
              <p className="value-item-desc">When integrity, excellence, and collaboration come together.</p>
            </div>
          </div>
        </div>
      </section>

{/* --- OUR PARTNERS SECTION --- */}
      <section className="about-partners-section">
        <div className="container">
          <h2 className="about-section-display-title">Our Partners</h2>
          <div className="about-title-underline"></div>
          <p className="partners-intro-paragraph">
            We collaborate with industry-leading technology partners to deliver innovative and scalable solutions.
          </p>
          
          <div className="partners-logo-grid-display">
            {/* Using solid white boxes to ensure logos fill the space effectively */}
            <div className="brand-logo-white-box"><img src={part1} alt="Dassault Systèmes" /></div>
            <div className="brand-logo-white-box"><img src={part2} alt="Biovia" /></div>
            <div className="brand-logo-white-box"><img src={part3} alt="MathWorks" /></div>
            <div className="brand-logo-white-box"><img src={part4} alt="AWS" /></div>
            <div className="brand-logo-white-box"><img src={part5} alt="Azure" /></div>
            <div className="brand-logo-white-box"><img src={part6} alt="Google Cloud" /></div>
            <div className="brand-logo-white-box"><img src={part7} alt="NVIDIA" /></div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;