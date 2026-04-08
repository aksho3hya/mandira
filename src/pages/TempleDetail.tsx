import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Info, 
  ShieldCheck, 
  Calendar, 
  Users, 
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Download,
  QrCode,
  X
} from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { OrnateDivider, Diya } from '../components/VisualElements';
import { cn } from '../lib/utils';

export const TempleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const temple = TEMPLES.find(t => t.id === id);
  const [activeTab, setActiveTab] = React.useState('overview');
  const [isBookingSuccess, setIsBookingSuccess] = React.useState(false);

  if (!temple) return <div className="pt-32 text-center font-serif text-2xl">Temple not found</div>;

  const handleBooking = () => {
    setIsBookingSuccess(true);
  };

  return (
    <div className="pt-20 pb-24">
      {/* Hero Banner */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={temple.image}
          alt={temple.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-basalt via-deep-basalt/40 to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 p-3 rounded-full bg-midnight-black/50 border border-white/10 hover:bg-midnight-black transition-colors z-10"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="absolute bottom-12 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-2 text-saffron mb-4">
                <Diya size="sm" />
                <span className="text-xs font-bold tracking-[0.3em] uppercase">{temple.deity}</span>
              </div>
              <h1 className="text-5xl md:text-7xl mb-4">{temple.name}</h1>
              <div className="flex items-center gap-4 text-ivory-parchment/70">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-antique-gold" />
                  <span>{temple.location}, {temple.state}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-antique-gold" />
                  <span>{temple.timings}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-8 border-b border-white/5 mb-8 overflow-x-auto pb-1">
              {['overview', 'timings', 'tickets', 'rituals'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "text-sm font-bold tracking-widest pb-4 transition-all relative uppercase",
                    activeTab === tab ? "text-saffron" : "text-ivory-parchment/40 hover:text-ivory-parchment"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-saffron"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="prose prose-invert max-w-none">
              {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="text-2xl mb-6">About the Sanctum</h3>
                  <p className="text-ivory-parchment/70 leading-relaxed text-lg mb-8">
                    {temple.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-panel p-6 rounded-2xl">
                      <h4 className="text-antique-gold mb-4 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" />
                        Dress Code
                      </h4>
                      <ul className="text-sm text-ivory-parchment/60 space-y-2">
                        <li>• Traditional attire preferred</li>
                        <li>• Men: Dhoti/Pajama with upper cloth</li>
                        <li>• Women: Saree/Salwar Kameez</li>
                      </ul>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl">
                      <h4 className="text-antique-gold mb-4 flex items-center gap-2">
                        <Info className="w-5 h-5" />
                        Important Info
                      </h4>
                      <ul className="text-sm text-ivory-parchment/60 space-y-2">
                        <li>• Mobile phones not allowed inside</li>
                        <li>• Free cloakroom available</li>
                        <li>• Photography strictly prohibited</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'tickets' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  {[
                    { name: 'General Darshan', price: 'Free', time: '4-6 Hours Wait' },
                    { name: 'Special Darshan (Sheeghra)', price: '₹300', time: '1-2 Hours Wait' },
                    { name: 'VIP Break Darshan', price: '₹500', time: '30 Mins Wait' },
                  ].map((ticket, i) => (
                    <div key={i} className="glass-panel p-6 rounded-2xl flex items-center justify-between group hover:border-saffron/30 transition-all">
                      <div>
                        <h4 className="text-xl text-white mb-1">{ticket.name}</h4>
                        <p className="text-sm text-ivory-parchment/40">{ticket.time}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-serif text-antique-gold mb-2">{ticket.price}</div>
                        <button className="text-xs font-bold text-saffron border border-saffron/30 px-4 py-2 rounded-full group-hover:bg-saffron group-hover:text-white transition-all">
                          SELECT
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 glass-panel p-8 rounded-[40px] border-antique-gold/20">
              <h3 className="text-2xl mb-6 text-center">Reserve Darshan</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-ivory-parchment/40 tracking-widest block mb-2">SELECT DATE</label>
                  <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10 cursor-pointer hover:border-saffron/50 transition-all">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-saffron" />
                      <span className="text-sm">April 15, 2026</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-ivory-parchment/30" />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-ivory-parchment/40 tracking-widest block mb-2">VISITORS</label>
                  <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-saffron" />
                      <span className="text-sm">2 Adults, 1 Child</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">-</button>
                      <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">+</button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-ivory-parchment/50">Special Darshan x 2</span>
                    <span className="text-sm">₹600</span>
                  </div>
                  <div className="flex justify-between mb-6">
                    <span className="text-sm text-ivory-parchment/50">Service Fee</span>
                    <span className="text-sm">₹45</span>
                  </div>
                  <div className="flex justify-between mb-8">
                    <span className="text-lg font-bold">Total Amount</span>
                    <span className="text-2xl font-serif text-antique-gold">₹645</span>
                  </div>
                  
                  <button 
                    onClick={handleBooking}
                    className="w-full btn-gold py-4 rounded-2xl text-lg"
                  >
                    PROCEED TO BOOK
                  </button>
                  
                  <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-ivory-parchment/30 font-bold tracking-widest">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    INSTANT CONFIRMATION
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {isBookingSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-deep-basalt/90 backdrop-blur-xl"
              onClick={() => setIsBookingSuccess(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-midnight-black border border-antique-gold/30 rounded-[40px] overflow-hidden shadow-2xl shadow-antique-gold/10"
            >
              <button 
                onClick={() => setIsBookingSuccess(false)}
                className="absolute top-6 right-6 p-2 text-ivory-parchment/30 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 text-center">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                </div>
                <h2 className="text-3xl mb-2">Blessings Await!</h2>
                <p className="text-ivory-parchment/50 mb-8">Your darshan has been successfully reserved.</p>

                {/* Sacred Scroll E-Pass */}
                <div className="relative bg-ivory-parchment text-midnight-black p-8 rounded-xl shadow-inner overflow-hidden mb-8">
                  <div className="absolute top-0 left-0 right-0 h-2 bg-antique-gold/20" />
                  <div className="absolute bottom-0 left-0 right-0 h-2 bg-antique-gold/20" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-left">
                      <div className="text-[10px] font-bold text-midnight-black/40 tracking-widest uppercase mb-1">E-PASS ID</div>
                      <div className="text-sm font-bold font-mono">TT-2026-841541</div>
                    </div>
                    <QrCode className="w-12 h-12 text-midnight-black/80" />
                  </div>

                  <div className="text-left mb-6">
                    <div className="text-[10px] font-bold text-midnight-black/40 tracking-widest uppercase mb-1">TEMPLE</div>
                    <div className="text-xl font-serif leading-tight">{temple.name}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-left mb-6">
                    <div>
                      <div className="text-[10px] font-bold text-midnight-black/40 tracking-widest uppercase mb-1">DATE</div>
                      <div className="text-sm font-bold">15 APR 2026</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-midnight-black/40 tracking-widest uppercase mb-1">SLOT</div>
                      <div className="text-sm font-bold">06:00 AM - 08:00 AM</div>
                    </div>
                  </div>

                  <OrnateDivider className="py-4 opacity-20" />

                  <div className="flex justify-center">
                    <div className="text-[10px] font-bold text-midnight-black/40 tracking-widest uppercase">OFFICIAL SACRED PASS</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 btn-gold py-4 rounded-2xl flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    DOWNLOAD PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
