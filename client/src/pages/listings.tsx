import React from 'react';
import { Layout } from '@/components/layout';
import { ListingCard } from '@/components/listing-card';
import { FilterSidebar } from '@/components/filter-sidebar';
import { BANNERS } from '@/lib/dummy-data';
import { useListings } from '@/hooks/use-listings';
import { useLocation } from 'wouter';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Listings() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1]);
  const filters = Object.fromEntries(searchParams.entries());

  const { listings, isLoading } = useListings(filters);
  const topBanner = BANNERS.find(b => b.type === 'top');
  const bottomBanner = BANNERS.find(b => b.type === 'bottom');

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading Listings...</div>
      </Layout>
    );
  }

  // NOTE: The original file had a filter/search logic which is not yet implemented on the backend.
  // For now, we will display all fetched listings.

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        
        {/* Top Banner Upgrade */}
        {topBanner && (
          <div className="mb-8 relative rounded-xl overflow-hidden aspect-[6/1] md:aspect-[8/1] group cursor-pointer border border-primary/30">
            <img src={topBanner.image} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent flex items-center p-6 md:p-10">
               <div>
                 <span className="text-primary font-bold tracking-widest text-[10px] uppercase mb-1 block">Featured</span>
                 <h2 className="text-2xl font-bold text-white font-display">{topBanner.title}</h2>
               </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white font-display">Browse Listings</h1>
            <p className="text-muted-foreground">{isLoading ? 'Searching...' : `${listings.length} results found`}</p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Mobile Filter Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden border-white/10 text-white">
                  <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-card border-r border-white/10 p-6 overflow-y-auto">
                <FilterSidebar />
              </SheetContent>
            </Sheet>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                  Sort by: Recommended <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card border-white/10 text-white">
                <DropdownMenuItem>Recommended</DropdownMenuItem>
                <DropdownMenuItem>Newest First</DropdownMenuItem>
                <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
                <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
                <DropdownMenuItem>Top Rated</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar (Desktop) */}
          <div className="hidden lg:block">
            <FilterSidebar />
          </div>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
              {/* Duplicate for demo content filling - Removed as we now use real data */}
            </div>
            
            {/* Pagination Mockup */}
            <div className="mt-12 flex justify-center gap-2">
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 disabled:opacity-50" disabled>Previous</Button>
              <Button className="bg-primary text-white">1</Button>
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">2</Button>
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">3</Button>
              <span className="flex items-center text-muted-foreground px-2">...</span>
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">Next</Button>
            </div>

            {/* Bottom Banner Upgrade */}
            {bottomBanner && (
              <div className="mt-12 relative rounded-xl overflow-hidden aspect-[6/1] group cursor-pointer border border-white/10 hover:border-accent/50">
                <img src={bottomBanner.image} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" />
                 <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center p-4">
                   <div>
                     <h3 className="text-xl font-bold text-white">{bottomBanner.title}</h3>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
