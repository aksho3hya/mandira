import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Calendar } from 'lucide-react';
import { Temple } from '../types';
import { motion } from 'motion/react';

interface TempleCardProps {
  temple: Temple;
}

export const TempleCard: React.FC<TempleCardProps> = ({ temple }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="card-shikhara group"
    >
      <Link to={`/temple/${temple.id}`}>
        <div className="relative h-64 overflow-hidden">
          <img
            src={temple.image}
            alt={temple.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-black via-transparent to-transparent opacity-80" />
          
          {temple.isPopular && (
            <div className="absolute top-4 right-4 bg-saffron/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
              MOST VISITED
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-1 text-antique-gold mb-1">
              <Star className="w-3 h-3 fill-antique-gold" />
              <span className="text-xs font-bold">{temple.rating}</span>
            </div>
            <h3 className="text-xl leading-tight mb-1 group-hover:text-saffron transition-colors">
              {temple.name}
            </h3>
            <div className="flex items-center gap-1 text-ivory-parchment/60 text-xs">
              <MapPin className="w-3 h-3" />
              <span>{temple.location}, {temple.state}</span>
            </div>
          </div>
        </div>
        
        <div className="p-5 bg-midnight-black/50 backdrop-blur-sm border-t border-white/5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-ivory-parchment/40 uppercase tracking-widest">
              {temple.deity}
            </span>
            <div className="flex items-center gap-1 text-saffron">
              <Calendar className="w-3 h-3" />
              <span className="text-[10px] font-bold tracking-tighter">SLOTS AVAILABLE</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-serif text-antique-gold">
              {temple.price > 0 ? `₹${temple.price}` : 'Free Entry'}
            </span>
            <div className="text-xs font-bold text-white bg-deep-vermillion/80 px-4 py-2 rounded transition-colors hover:bg-deep-vermillion">
              BOOK NOW
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
