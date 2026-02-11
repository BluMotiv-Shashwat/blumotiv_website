import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, MapPin, Mail, Instagram, Twitter, Youtube, Menu, X } from 'lucide-react';

const BluMotivReplica = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Navbar Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="font-sans text-white bg-[#0f1115] overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0f1115]/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-white">Motiv</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {['Home', 'Technology', 'Products', 'Industries', 'Insights', 'About', 'Careers', 'Contact'].map((item) => (
              <a key={item} href="#" className="hover:text-blue-500 transition-colors">{item}</a>
            ))}
          </div>

          <button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-sm font-semibold transition-all">
            Explore BluMotiv
          </button>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0f1115] absolute top-full left-0 w-full p-6 border-b border-gray-800">
             {['Home', 'Technology', 'Products', 'Industries', 'Insights', 'About', 'Careers', 'Contact'].map((item) => (
              <a key={item} href="#" className="block py-3 text-gray-300 hover:text-blue-500">{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gray-800 z-0">
          <img 
            src="/api/placeholder/1920/1080" 
            alt="Heavy Machinery Background" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0f1115]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
          >
            For sustainable heavy machines
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm font-bold text-lg flex items-center gap-2 justify-center transition-all">
              Explore BluMotiv <ArrowRight size={20} />
            </button>
            <button className="border border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-sm font-bold text-lg flex items-center gap-2 justify-center transition-all">
              View Our Technology <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- THE BLUMOTIV PLATFORM --- */}
      <section className="py-24 bg-[#0f1115]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The BluMotiv Platform</h2>
            <p className="text-gray-400 text-lg">A unified platform combining digital intelligence and electrified heavy machines.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* Card 1 */}
            <motion.div variants={fadeInUp} className="bg-[#1a1d24] p-8 rounded-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all border border-gray-800">
              <h3 className="text-2xl font-bold mb-2">BluMotiv™</h3>
              <p className="text-gray-400 text-sm mb-6">Platform Company</p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Build the core intelligence, software, and systems that power the next generation of heavy electric mobility.
              </p>
              <div className="flex gap-2 mt-auto">
                {['Platform', 'AI', 'Systems'].map(tag => (
                  <span key={tag} className="bg-gray-800 text-xs px-3 py-1 rounded-sm text-gray-300 border border-gray-700">{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeInUp} className="bg-[#1a1d24] p-8 rounded-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all border border-gray-800">
              <h3 className="text-2xl font-bold mb-2">BluFleet™</h3>
              <p className="text-gray-400 text-sm mb-6">Digital Intelligence Layer</p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                AI-powered fleet intelligence with digital twins, predictive maintenance, energy optimization, and carbon intelligence.
              </p>
              <div className="flex gap-2 mt-auto">
                {['Software', 'Cloud', 'AI'].map(tag => (
                  <span key={tag} className="bg-gray-800 text-xs px-3 py-1 rounded-sm text-gray-300 border border-gray-700">{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeInUp} className="bg-[#1a1d24] p-8 rounded-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all border border-gray-800">
              <h3 className="text-2xl font-bold mb-2">Elektrofit™</h3>
              <p className="text-gray-400 text-sm mb-6">Physical Assets powered by BluFleet</p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Heavy-duty electric machines designed to operate intelligently through BluFleet's digital twin and control systems.
              </p>
              <div className="flex gap-2 mt-auto">
                {['Hardware', 'Electrified'].map(tag => (
                  <span key={tag} className="bg-gray-800 text-xs px-3 py-1 rounded-sm text-gray-300 border border-gray-700">{tag}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- QUOTE BANNER --- */}
      <section className="py-12 bg-[#0f1115] text-center border-t border-b border-gray-800/50">
        <p className="text-xl md:text-2xl italic font-serif text-gray-400">
          "One platform. One intelligence layer. Multiple electric machines."
        </p>
      </section>

      {/* --- CORE TECHNOLOGY SPLIT --- */}
      <section className="py-24 bg-[#0f1115]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">BluFleet</h2>
            <p className="text-gray-400 mb-6">Fleet intelligence for heavy EVs</p>
            <ul className="space-y-4 mb-8">
              {['Real-time fleet visibility', 'Matlab-backed digital twins', 'Predictive maintenance & reliability', 'Energy, charging & carbon intelligence', 'Built for off-road duty cycles'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-200">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-sm font-semibold flex items-center gap-2">
              Explore BluFleet <ArrowRight size={16} />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#15171c] p-10 rounded-sm border border-gray-800"
          >
            <h2 className="text-3xl font-bold mb-2">Core Technology</h2>
            <p className="text-gray-400 mb-8">Digital Twin & Intelligence Stack</p>
            <ul className="space-y-6 mb-8">
              {['Physics-based vehicle modeling', 'Sensor + ECU fusion', 'Degradation & RUL modeling', 'AI-driven recommendations', 'Explainable, auditable intelligence'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-gray-200 border-b border-gray-800 pb-2">
                  <div className="w-2 h-2 bg-gray-500"></div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-transparent border border-blue-600 text-blue-500 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-sm font-semibold flex items-center gap-2 transition-all">
              View Our Technology <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- INDUSTRY APPLICATIONS / PRODUCTS --- */}
      <section className="py-24 bg-[#0b0d10]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">Electrifying Heavy Machines</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="group bg-[#1a1d24] rounded-sm overflow-hidden border border-gray-800">
              <div className="h-48 overflow-hidden relative">
                <img src="/api/placeholder/400/300" alt="Excavator" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d24] to-transparent opacity-80"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">Electric Excavator</h3>
                <p className="text-gray-400 mb-6 text-sm">Zero emission excavation for urban and infrastructure projects</p>
                <button className="w-full bg-[#252830] hover:bg-blue-600 text-white py-3 rounded-sm font-medium transition-colors border border-gray-700 group-hover:border-blue-500">
                  Explore Excavator
                </button>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group bg-[#1a1d24] rounded-sm overflow-hidden border border-gray-800">
              <div className="h-48 overflow-hidden relative">
                <img src="/api/placeholder/400/300" alt="Wheel Loader" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d24] to-transparent opacity-80"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">Electric Wheel Loader</h3>
                <p className="text-gray-400 mb-6 text-sm">Heavy-duty electric loading with intelligent energy control</p>
                <button className="w-full bg-[#252830] hover:bg-blue-600 text-white py-3 rounded-sm font-medium transition-colors border border-gray-700 group-hover:border-blue-500">
                  Explore Wheel Loader
                </button>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group bg-[#1a1d24] rounded-sm overflow-hidden border border-gray-800">
              <div className="h-48 overflow-hidden relative">
                <img src="/api/placeholder/400/300" alt="Forklift" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d24] to-transparent opacity-80"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">Electric Forklift</h3>
                <p className="text-gray-400 mb-6 text-sm">Precision electric material handling for warehouses and logistics</p>
                <button className="w-full bg-[#252830] hover:bg-blue-600 text-white py-3 rounded-sm font-medium transition-colors border border-gray-700 group-hover:border-blue-500">
                  Explore Forklift
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 bg-[#0f1115]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16">Industry Applications</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {/* Stat 1 */}
            <div className="border-t border-gray-700 pt-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                 Construction & Earthmoving
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-5xl font-bold text-white mb-1">40%</p>
                  <p className="text-gray-400 text-sm">Cost Reduction</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-white mb-1">100%</p>
                  <p className="text-gray-400 text-sm">Zero Scope 1 Emissions</p>
                </div>
                <a href="#" className="text-blue-500 flex items-center gap-1 hover:gap-2 transition-all mt-4">Explore use case <ArrowRight size={14}/></a>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="border-t border-gray-700 pt-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                 Mining & Materials
              </h3>
              <p className="text-gray-400 mb-6 text-sm">Extreme duty cycles demand predictable performance and uptime</p>
              <div className="space-y-6">
                <div>
                  <p className="text-5xl font-bold text-white mb-1">25%</p>
                  <p className="text-gray-400 text-sm">Efficiency Gain</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-white mb-1">60%</p>
                  <p className="text-gray-400 text-sm">Less Downtime</p>
                </div>
                <a href="#" className="text-blue-500 flex items-center gap-1 hover:gap-2 transition-all mt-4">Explore use case <ArrowRight size={14}/></a>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="border-t border-gray-700 pt-8">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                 Logistics & Fleets
              </h3>
              <p className="text-gray-400 mb-6 text-sm">Fleet operators lack visibility into energy and TCO</p>
              <div className="space-y-6">
                <div>
                  <p className="text-5xl font-bold text-white mb-1">35%</p>
                  <p className="text-gray-400 text-sm">Energy Efficiency Gain</p>
                </div>
                <div>
                  <p className="text-5xl font-bold text-white mb-1">100%</p>
                  <p className="text-gray-400 text-sm">ESG Compliant</p>
                </div>
                <a href="#" className="text-blue-500 flex items-center gap-1 hover:gap-2 transition-all mt-4">Explore use case <ArrowRight size={14}/></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PARTNERS --- */}
      <section className="py-20 bg-[#0b0d10] border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-300">Technology Partners</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Dassault Systèmes', 'BIOVIA', 'MATLAB', 'AWS', 'Microsoft Azure', 'Google Cloud', 'NVIDIA'].map((partner, i) => (
               <span key={i} className="text-xl font-bold text-gray-400 hover:text-white transition-colors cursor-default">{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- CALCULATOR CTA --- */}
      <section className="bg-[#1a1d24] py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8">Calculate Your Electrification Savings</h2>
          
          <div className="bg-[#0f1115] max-w-2xl mx-auto p-8 rounded-sm border border-gray-700 shadow-2xl">
            <div className="flex justify-center mb-6 text-blue-500">
               <Calculator size={48} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Build Your Business Case</h3>
            <p className="text-gray-400 mb-8">
              See how electrifying heavy equipment impacts cost, ROI, and carbon emissions.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-sm font-bold w-full transition-all flex items-center justify-center gap-2">
              Calculate Savings <ArrowRight size={20}/>
            </button>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#08090b] py-16 border-t border-gray-800 text-gray-400 text-sm">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          
          {/* Column 1 */}
          <div className="md:col-span-1">
            <h3 className="text-white text-2xl font-bold mb-6">Motiv</h3>
            <p className="leading-relaxed mb-6">
              Building the future of sustainable mobility through innovative fleet management solutions and intelligent powertrain systems. Transforming transportation for a cleaner, more efficient world.
            </p>
            <div className="flex gap-4">
               <Twitter className="hover:text-white cursor-pointer" size={20}/>
               <Instagram className="hover:text-white cursor-pointer" size={20}/>
               <Youtube className="hover:text-white cursor-pointer" size={20}/>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Technology', 'Products', 'Industries'].map(item => (
                <li key={item}><a href="#" className="hover:text-blue-500 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Address 1 */}
          <div>
             <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">UK Office</h4>
             <p className="flex gap-2 mb-2">
               <MapPin size={16} className="mt-1 flex-shrink-0"/>
               1-C, Bourne Court, Southend Road,<br/>South Woodford, IG8 8HD<br/>London, UK
             </p>
          </div>

          {/* Column 4 - Address 2 & Contact */}
          <div>
             <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">India Office</h4>
             <p className="flex gap-2 mb-6">
               <MapPin size={16} className="mt-1 flex-shrink-0"/>
               T-Hub, Raidurgam,<br/>Hyderabad, Telangana<br/>500081, India
             </p>
             <a href="mailto:connect@blumotiv.com" className="flex items-center gap-2 text-green-400 hover:text-green-300">
               <Mail size={16}/> connect@blumotiv.com
             </a>
          </div>

        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-xs text-center md:text-left">
           © 2026 BluMotiv. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default BluMotivReplica;