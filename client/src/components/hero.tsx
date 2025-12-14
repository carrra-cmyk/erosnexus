
import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@assets/generated_images/dark_glossy_abstract_neon_background.png';

export function Hero() {
  return (
    <div className="relative h-[500px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white font-display mb-4 tracking-tight">
          Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500 neon-text-pink">Perfect Connection</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          The world's premier adult directory for verified independent entertainers.
          Discreet, safe, and exclusive.
        </p>

        {/* Search Box */}
        <div className="max-w-3xl mx-auto bg-card/30 backdrop-blur-md border border-white/10 rounded-2xl p-2 flex flex-col md:flex-row gap-2 shadow-2xl">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-white/5 border-transparent focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-muted-foreground focus:outline-none transition-all"
            />
          </div>
          <div className="flex-1 relative">
             <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input 
              type="text" 
              placeholder="Location (City, State)" 
              className="w-full h-12 pl-10 pr-4 rounded-xl bg-white/5 border-transparent focus:bg-white/10 focus:border-primary/50 text-white placeholder:text-muted-foreground focus:outline-none transition-all"
            />
          </div>
          <Button size="lg" className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-[0_0_20px_rgba(255,47,178,0.4)]">
            Search
          </Button>
        </div>
        
        {/* Quick Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-gray-400">
          <span>Popular:</span>
          <button className="hover:text-white transition-colors underline decoration-primary/50">New York</button>
          <button className="hover:text-white transition-colors underline decoration-primary/50">Los Angeles</button>
          <button className="hover:text-white transition-colors underline decoration-primary/50">Massage</button>
          <button className="hover:text-white transition-colors underline decoration-primary/50">GHE</button>
          <button className="hover:text-white transition-colors underline decoration-primary/50">VIP</button>
        </div>
      </div>
    </div>
  );
}
