
import React from 'react';
import { Layout } from '@/components/layout';
import { Hero } from '@/components/hero';
import { ListingCard } from '@/components/listing-card';
import { useListings } from '@/hooks/use-listings';
import { CATEGORIES, LOCATIONS } from '@/lib/dummy-data';
import { Link } from 'wouter';
import { ArrowRight, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function Home() {
  const { listings, isLoading } = useListings();

  // Use the first 4 listings as featured and the next 4 as new arrivals
  const featuredListings = listings.slice(0, 4);
  const newListings = listings.slice(4, 8);

  if (isLoading) {
    // Basic loading state while fetching
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading Listings...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Hero />

      {/* Featured Section */}
      <section className="py-16 container mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white font-display mb-2">Featured <span className="text-primary">Models</span></h2>
            <p className="text-muted-foreground">Top rated verified profiles selected just for you.</p>
          </div>
          <Link href="/search">
            <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/10 gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {featuredListings.map((listing) => (
              <CarouselItem key={listing.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                <ListingCard listing={listing} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-card/50 border-white/10 text-white hover:bg-primary hover:text-white hover:border-primary" />
          <CarouselNext className="hidden md:flex -right-12 bg-card/50 border-white/10 text-white hover:bg-primary hover:text-white hover:border-primary" />
        </Carousel>
      </section>

      {/* Browse by Location */}
      <section className="py-16 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-white font-display mb-8 text-center">Browse by <span className="text-accent">Location</span></h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {LOCATIONS.map((loc) => (
              <Link key={loc.state} href={`/search?location=${loc.state}`}>
                <div className="group cursor-pointer p-4 rounded-xl bg-card border border-white/5 hover:border-accent/50 hover:bg-accent/5 transition-all text-center">
                  <div className="h-10 w-10 mx-auto mb-3 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white group-hover:text-accent transition-colors">{loc.state}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{loc.cities.length} Cities</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16 container mx-auto px-4 md:px-6">
         <h2 className="text-3xl font-bold text-white font-display mb-8 text-center">Explore <span className="text-gold text-gradient-gold">Categories</span></h2>
         
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} href={`/search?category=${cat.id}`}>
                <div className="group cursor-pointer p-3 rounded-lg border border-white/10 bg-card/50 hover:bg-card hover:border-primary/50 transition-all text-center">
                   <span className="block text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                    {cat.name}
                   </span>
                </div>
              </Link>
            ))}
         </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-gradient-to-b from-transparent to-black/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white font-display mb-2">New <span className="text-purple-400">Arrivals</span></h2>
              <p className="text-muted-foreground">Fresh faces just joined the platform.</p>
            </div>
             <Link href="/search?sort=newest">
              <Button variant="ghost" className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {newListings.map((listing) => (
               <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

       {/* CTA Section */}
       <section className="py-20 container mx-auto px-4 md:px-6">
         <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary/20 to-purple-600/20 border border-white/10 p-8 md:p-12 text-center">
           <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
           <div className="relative z-10 max-w-2xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">Are you an Entertainer?</h2>
             <p className="text-lg text-gray-300 mb-8">
               Join thousands of verified providers on the world's most premium adult advertising platform.
               Get seen by quality clients today.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Link href="/register">
                 <Button size="lg" className="bg-white text-black hover:bg-gray-200 font-bold rounded-full px-8">
                   Create Free Profile
                 </Button>
               </Link>
               <Link href="/why-join">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8">
                   Learn More
                 </Button>
               </Link>
             </div>
           </div>
         </div>
       </section>
    </Layout>
  );
}
