import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface DiyaProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Diya: React.FC<DiyaProps> = ({ className, size = 'md' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={cn('relative flex items-center justify-center', sizes[size], className)}>
      {/* Diya Base */}
      <div className="absolute bottom-0 w-full h-1/2 bg-saffron/40 rounded-b-full border-b border-antique-gold/30" />
      
      {/* Flame */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8],
          y: [0, -2, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 w-1/2 h-2/3 bg-gradient-to-t from-saffron via-antique-gold to-white rounded-full blur-[2px]"
      />
    </div>
  );
};

export const OrnateDivider: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('flex items-center justify-center gap-4 py-8', className)}>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-antique-gold/30 to-transparent" />
      <div className="relative">
        <div className="w-3 h-3 rotate-45 border border-antique-gold/50" />
        <div className="absolute inset-0 w-3 h-3 rotate-45 bg-antique-gold/10 blur-sm" />
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-antique-gold/30 to-transparent" />
    </div>
  );
};
