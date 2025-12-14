
import React from 'react';
import { useRoute, Link } from 'wouter';
import { Layout } from '@/components/layout';
import { CATEGORIES, BANNERS } from '@/lib/dummy-data';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
import { ListingCard } from '@/components/listing-card';
import { LISTINGS } from '@/lib/dummy-data';

export default function City() {
  const [match, params] = useRoute('/location/:state/:city');
  const city = params?.city ? decodeURIComponent(params.city) : 'Unknown';
  const state = params?.state ? decodeURIComponent(params.state) : 'Unknown';

  // Find top and bottom banners
  const topBanner = BANNERS.find(b => b.type === 'top');
  const bottomBanner = BANNERS.find(b => b.type === 'bottom');

  // Filter listings for this city (mock filter)
  const cityListings = LISTINGS.slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb / Title */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
           <Link href="/">Home</Link> <span>/</span> 
           <Link href="/locations">Locations</Link> <span>/</span>
           <span className="text-white">{city}, {state}</span>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white font-display">
            <span className="text-primary">{city}</span> Adult Entertainment
          </h1>
        </div>

        {/* Top Banner Upgrade */}
        {topBanner && (
          <div className="mb-12 relative rounded-2xl overflow-hidden aspect-[4/1] md:aspect-[5/1] group cursor-pointer border border-primary/30 shadow-[0_0_30px_rgba(255,47,178,0.2)]">
            <img src={topBanner.image} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent flex items-center p-8 md:p-12">
               <div className="max-w-2xl">
                 <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Premium Feature</span>
                 <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 font-display">{topBanner.title}</h2>
                 <p className="text-lg text-gray-200 mb-6">{topBanner.subtitle}</p>
                 <Button className="bg-primary text-white rounded-full font-bold px-8">View Profile</Button>
               </div>
            </div>
          </div>
        )}

        {/* Categories Grid */}
        <div className="mb-16">
           <h2 className="text-2xl font-bold text-white mb-6">Browse by Category</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {CATEGORIES.map((cat) => (
               <div key={cat.id} className="bg-card border border-white/10 rounded-xl p-6 hover:border-primary/50 transition-colors">
                 <div className="flex items-center gap-4 mb-4">
                   <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                     {React.createElement(cat.icon, { className: "w-5 h-5" })}
                   </div>
                   <h3 className="text-xl font-bold text-white">{cat.name}</h3>
                 </div>
                 <div className="space-y-2">
                   {cat.subcategories.map((sub) => (
                     <Link key={sub} href={`/search?category=${cat.id}&subcategory=${encodeURIComponent(sub)}&location=${city}`}>
                       <a className="block text-sm text-gray-400 hover:text-primary transition-colors flex items-center justify-between group">
                         {sub}
                         <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                       </a>
                     </Link>
                   ))}
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Featured In City */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6">Featured in {city}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cityListings.map(listing => (
               <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>

        {/* Bottom Banner Upgrade */}
        {bottomBanner && (
          <div className="mb-12 relative rounded-xl overflow-hidden aspect-[5/1] group cursor-pointer border border-white/10 hover:border-accent/50">
            <img src={bottomBanner.image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
             <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center p-6">
               <div>
                 <h3 className="text-2xl font-bold text-white mb-2">{bottomBanner.title}</h3>
                 <p className="text-gray-300">{bottomBanner.subtitle}</p>
               </div>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
