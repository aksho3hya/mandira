import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { TempleDetail } from './pages/TempleDetail';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen selection:bg-saffron selection:text-white">
        <div className="noise-overlay" />
        <Navbar />
        
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/temple/:id" element={<TempleDetail />} />
            </Routes>
          </AnimatePresence>
        </main>

        <footer className="bg-midnight-black border-t border-white/5 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-saffron/20 rounded-full flex items-center justify-center border border-saffron/30">
                    <div className="w-2 h-2 bg-saffron rounded-full animate-flicker" />
                  </div>
                  <span className="text-2xl font-serif text-gold-text">TEMPLE TICKETS</span>
                </div>
                <p className="text-ivory-parchment/40 max-w-md leading-relaxed">
                  Preserving the sanctity of your spiritual journey through modern technology. 
                  Official partner for major temples across India.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-bold text-sm tracking-widest mb-6 uppercase">Quick Links</h4>
                <ul className="space-y-4 text-ivory-parchment/40 text-sm">
                  <li><a href="#" className="hover:text-saffron transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Temple Helplines</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Privacy Policy</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold text-sm tracking-widest mb-6 uppercase">Support</h4>
                <ul className="space-y-4 text-ivory-parchment/40 text-sm">
                  <li><a href="#" className="hover:text-saffron transition-colors">24/7 Help Center</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Booking Status</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Refund Policy</a></li>
                  <li><a href="#" className="hover:text-saffron transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-ivory-parchment/20 tracking-[0.2em]">
              <span>© 2026 TEMPLE TICKETS. ALL RIGHTS RESERVED.</span>
              <div className="flex gap-8">
                <span>MADE WITH REVERENCE IN INDIA</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
