import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TEMPLES } from '../data/temples';
import { TempleCard } from '../components/TempleCard';
import { OrnateDivider, Diya } from '../components/VisualElements';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1590050752117-23a9d7fc0b57?auto=format&fit=crop&q=80&w=2000"
];

export const Home: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const featuredTemples = TEMPLES.filter(t => t.isPopular).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={HERO_IMAGES[currentImageIndex]}
              alt="Temple Hero"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.4, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-deep-basalt/20 via-deep-basalt/60 to-deep-basalt" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-10">
              <Diya size="lg" className="animate-flicker" />
            </div>
            
            <p className="text-xl md:text-3xl text-ivory-parchment/90 mb-12 max-w-3xl mx-auto font-serif leading-relaxed">
              Experience the divine with India's most trusted temple booking platform. 
              Secure your darshan, rituals, and special sevas instantly.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto group">
              <div className="absolute -inset-1 bg-gradient-to-r from-saffron via-antique-gold to-deep-vermillion rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center bg-midnight-black rounded-full p-2 border border-white/10">
                <div className="flex-1 flex items-center px-4 gap-3">
                  <Search className="w-5 h-5 text-antique-gold" />
                  <input
                    type="text"
                    placeholder="Search by Temple, Deity, or State..."
                    className="w-full bg-transparent border-none focus:ring-0 text-ivory-parchment placeholder:text-ivory-parchment/30 py-3"
                  />
                </div>
                <button className="btn-gold rounded-full px-8 py-3">
                  SEARCH
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory-parchment/30"
        >
          <span className="text-[10px] font-bold tracking-[0.3em]">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-antique-gold/50 to-transparent" />
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y border-white/5 bg-midnight-black/30">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-20">
          {[
            { icon: Sparkles, label: "OFFICIAL PARTNER" },
            { icon: MapPin, label: "INSTANT E-PASS" },
            { icon: Diya, label: "SECURE PAYMENTS" }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-ivory-parchment/40">
              <item.icon className="w-5 h-5 text-antique-gold/50" />
              <span className="text-xs font-bold tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Temples */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4">Most Visited Sanctums</h2>
            <p className="text-ivory-parchment/50 font-light">Handpicked sacred destinations for your next spiritual journey.</p>
          </div>
          <Link to="/explore" className="text-saffron font-bold text-sm flex items-center gap-2 group">
            VIEW ALL TEMPLES
            <div className="w-8 h-[1px] bg-saffron transition-all group-hover:w-12" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredTemples.map((temple) => (
            <TempleCard key={temple.id} temple={temple} />
          ))}
        </div>
      </section>

      <OrnateDivider className="max-w-4xl mx-auto" />

      {/* States Section */}
      <section className="py-24 bg-gradient-to-b from-transparent to-midnight-black/50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl mb-4">Explore by State</h2>
          <p className="text-ivory-parchment/50 font-light">Discover the diverse spiritual heritage across India.</p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Tamil Nadu', 'Andhra Pradesh', 'Maharashtra', 'Gujarat', 'Uttar Pradesh', 'Uttarakhand'].map((state) => (
            <button key={state} className="glass-panel p-6 rounded-2xl hover:border-saffron/50 transition-all group">
              <span className="text-sm font-bold tracking-wider group-hover:text-saffron">{state.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
