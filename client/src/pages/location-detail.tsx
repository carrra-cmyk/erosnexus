import React from 'react';
import { Layout } from '@/components/layout';
import { ListingCard } from '@/components/listing-card';
import { useListings } from '@/hooks/use-listings';
import { useRoute } from 'wouter';
import { MapPin } from 'lucide-react';

export default function LocationDetail() {
  const [match, params] = useRoute('/location/:state/:city');
  const state = params?.state || "";
  const city = params?.city || "";

  // Use the listings hook to fetch listings filtered by the URL parameters
  const { listings, isLoading } = useListings({ state, city });

  const pageTitle = `${decodeURIComponent(city)}, ${decodeURIComponent(state)}`;

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading Listings for {pageTitle}...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <MapPin className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-white font-display">{pageTitle}</h1>
            <p className="text-muted-foreground">{listings.length} listings found</p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.length === 0 ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No listings found in {pageTitle}.
            </div>
          ) : (
            listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
