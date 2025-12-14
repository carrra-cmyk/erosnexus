import React from 'react';
import { Layout } from '@/components/layout';
import { LOCATIONS } from '@/lib/dummy-data';
import { Link } from 'wouter';
import { MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Locations() {
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white font-display mb-3">Browse All Locations</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Find listings in your area by selecting a state and city below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATIONS.map((location) => (
            <Card key={location.state} className="bg-card border-white/10 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-primary" />
                  {location.state}
                </CardTitle>
                <p className="text-muted-foreground mt-2">{location.cities.length} cities available</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {location.cities.slice(0, 5).map((city) => (
                    <Link key={city} href={`/location/${encodeURIComponent(location.state)}/${encodeURIComponent(city)}`}>
                      <a className="block p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-sm text-white">
                        {city}
                      </a>
                    </Link>
                  ))}
                </div>
                {location.cities.length > 5 && (
                  <Link href={`/search?state=${encodeURIComponent(location.state)}`}>
                    <Button variant="link" className="p-0 mt-4 text-primary hover:text-primary/80">
                      View All {location.cities.length} Cities <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
