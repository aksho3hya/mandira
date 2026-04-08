import React from 'react';
import { Search, Filter, Grid, List as ListIcon, MapPin } from 'lucide-react';
import { TEMPLES } from '../data/temples';
import { TempleCard } from '../components/TempleCard';
import { Diya } from '../components/VisualElements';
import { cn } from '../lib/utils';

export const Explore: React.FC = () => {
  const [view, setView] = React.useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedState, setSelectedState] = React.useState('All');

  const states = ['All', ...new Set(TEMPLES.map(t => t.state))];

  const filteredTemples = TEMPLES.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.deity.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === 'All' || t.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-5xl mb-4">Explore Sacred Sites</h1>
          <p className="text-ivory-parchment/50 font-light">Find your path to divinity across the Indian subcontinent.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-midnight-black p-1 rounded-lg border border-white/5">
            <button 
              onClick={() => setView('grid')}
              className={cn("p-2 rounded-md transition-all", view === 'grid' ? "bg-white/10 text-saffron" : "text-ivory-parchment/40")}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('list')}
              className={cn("p-2 rounded-md transition-all", view === 'list' ? "bg-white/10 text-saffron" : "text-ivory-parchment/40")}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="text-xl mb-6 flex items-center gap-2">
              <Filter className="w-4 h-4 text-antique-gold" />
              Filters
            </h3>

            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-bold text-ivory-parchment/40 tracking-widest block mb-3 uppercase">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ivory-parchment/30" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Temple or Deity..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-saffron/50 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-ivory-parchment/40 tracking-widest block mb-3 uppercase">State</label>
                <div className="space-y-2">
                  {states.map(state => (
                    <button
                      key={state}
                      onClick={() => setSelectedState(state)}
                      className={cn(
                        "w-full text-left px-4 py-2 rounded-lg text-sm transition-all",
                        selectedState === state ? "bg-saffron/10 text-saffron border border-saffron/20" : "text-ivory-parchment/50 hover:bg-white/5"
                      )}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {filteredTemples.length > 0 ? (
            <div className={cn(
              "grid gap-8",
              view === 'grid' ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
            )}>
              {filteredTemples.map(temple => (
                view === 'grid' ? (
                  <TempleCard key={temple.id} temple={temple} />
                ) : (
                  <div key={temple.id} className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row gap-6 group hover:border-saffron/30 transition-all">
                    <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden">
                      <img src={temple.image} alt={temple.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl text-gold-text">{temple.name}</h3>
                        <span className="text-lg font-serif text-antique-gold">{temple.price > 0 ? `₹${temple.price}` : 'Free'}</span>
                      </div>
                      <div className="flex items-center gap-4 text-ivory-parchment/50 text-sm mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{temple.location}, {temple.state}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-white/10" />
                        <span>{temple.deity}</span>
                      </div>
                      <button className="btn-gold py-2 rounded-xl text-sm w-fit px-8">BOOK DARSHAN</button>
                    </div>
                  </div>
                )
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl">
              <Diya className="mx-auto mb-6 opacity-30" />
              <p className="text-ivory-parchment/30 font-bold tracking-widest">NO TEMPLES FOUND IN THIS REALM</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
