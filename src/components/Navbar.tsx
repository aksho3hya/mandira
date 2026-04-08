import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, User, Menu, X } from 'lucide-react';
import { Diya } from './VisualElements';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-deep-basalt/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Diya size="sm" className="group-hover:animate-flicker" />
            <div className="flex flex-col">
              <span className="text-xl font-serif text-gold-text leading-none tracking-tight">TEMPLE</span>
              <span className="text-[10px] font-bold text-saffron tracking-[0.3em] leading-none">TICKETS</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-saffron", isActive ? "text-saffron" : "text-ivory-parchment/70")}>HOME</NavLink>
            <NavLink to="/explore" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-saffron", isActive ? "text-saffron" : "text-ivory-parchment/70")}>EXPLORE</NavLink>
            <NavLink to="/rituals" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-saffron", isActive ? "text-saffron" : "text-ivory-parchment/70")}>RITUALS</NavLink>
            <NavLink to="/about" className={({ isActive }) => cn("text-sm font-medium transition-colors hover:text-saffron", isActive ? "text-saffron" : "text-ivory-parchment/70")}>ABOUT</NavLink>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-ivory-parchment/70 hover:text-saffron transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all">
              <User className="w-4 h-4 text-antique-gold" />
              <span className="text-xs font-bold">LOGIN</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-ivory-parchment">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-midnight-black border-b border-white/5 p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <NavLink to="/" className="block text-lg font-medium text-ivory-parchment" onClick={() => setIsMenuOpen(false)}>HOME</NavLink>
          <NavLink to="/explore" className="block text-lg font-medium text-ivory-parchment" onClick={() => setIsMenuOpen(false)}>EXPLORE</NavLink>
          <NavLink to="/rituals" className="block text-lg font-medium text-ivory-parchment" onClick={() => setIsMenuOpen(false)}>RITUALS</NavLink>
          <NavLink to="/about" className="block text-lg font-medium text-ivory-parchment" onClick={() => setIsMenuOpen(false)}>ABOUT</NavLink>
          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            <button className="flex items-center gap-2 bg-antique-gold text-midnight-black px-6 py-2 rounded-full font-bold">
              <User className="w-4 h-4" />
              LOGIN
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
