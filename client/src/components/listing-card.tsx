
import React from 'react';
import { Link } from 'wouter';
import { MapPin, Star, BadgeCheck, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface ListingCardProps {
  listing: any;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/profile/${listing.id}`}>
      <motion.div 
        whileHover={{ y: -5 }}
        className="group relative block cursor-pointer"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-transparent shadow-2xl transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,47,178,0.3)]">
          {/* Image */}
          <img 
            src={listing.image} 
            alt={listing.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Overlay Gradient - Stronger for readability without card bg */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {listing.vip && (
              <Badge className="bg-[#f7c948] text-black hover:bg-[#f7c948] border-none font-bold shadow-[0_0_15px_rgba(247,201,72,0.6)] tracking-wider uppercase text-[10px]">
                VIP
              </Badge>
            )}
            {listing.verified && (
              <Badge className="bg-blue-500/90 backdrop-blur-md text-white border-none gap-1 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <BadgeCheck className="w-3 h-3" /> Verified
              </Badge>
            )}
            {listing.upgrades && listing.upgrades.includes("specials") && (
              <Badge className="bg-red-500 text-white border-none font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse">
                SPECIAL OFFER
              </Badge>
            )}
          </div>

          {/* Specials Note */}
          {listing.specials && (
             <div className="absolute top-3 right-3 z-10">
               <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg transform rotate-3">
                 {listing.specials}
               </div>
             </div>
          )}

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
            <div className="flex items-end justify-between mb-2">
              <div>
                <h3 className="text-2xl font-bold text-white font-display tracking-tight group-hover:text-primary transition-colors drop-shadow-lg">
                  {listing.name}
                </h3>
                <div className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                  <span className="text-white/80">{listing.age}</span>
                  <span className="w-1 h-1 rounded-full bg-white/50" />
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {listing.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[#f7c948] bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-bold">{listing.rating}</span>
              </div>
            </div>
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-3 opacity-50" />
            
            <div className="flex flex-wrap gap-2">
              {(listing.tags || []).slice(0, 3).map((tag: string) => (
                <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/10 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
