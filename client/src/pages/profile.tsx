
import React from 'react';
import { useRoute } from 'wouter';
import { Layout } from '@/components/layout';
import { useListing } from '@/hooks/use-listing';
import { 
  MapPin, 
  Star, 
  BadgeCheck, 
  Heart, 
  Share2, 
  Flag, 
  Calendar, 
  Phone, 
  Mail, 
  DollarSign,
  Shield,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Profile() {
  const [match, params] = useRoute('/profile/:id');
  const id = params?.id;
  
  const { listing, isLoading } = useListing(id || "");

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading Profile...</div>
      </Layout>
    );
  }

  if (!listing) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Profile Not Found</div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header/Cover Area */}
      <div className="relative h-[300px] md:h-[400px] bg-black/50">
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
         <img 
            src={listing.image} 
            alt="Cover" 
            className="w-full h-full object-cover opacity-50"
         />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative -mt-24 z-10 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Main Content */}
          <div className="flex-1">
            {/* Profile Header Card */}
            <div className="bg-card border border-white/10 rounded-2xl p-6 mb-6 shadow-xl backdrop-blur-md">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-card shadow-lg shrink-0">
                  <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                    <div>
                      <h1 className="text-3xl font-bold text-white font-display flex items-center gap-2">
                        {listing.name} 
                        {listing.verified && <BadgeCheck className="text-blue-400 w-6 h-6" />}
                        {listing.vip && <span className="text-xs bg-[#f7c948] text-black px-2 py-0.5 rounded font-bold">VIP</span>}
                      </h1>
                      <div className="flex items-center gap-4 text-muted-foreground mt-1">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {listing.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Active 2 hours ago</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="rounded-full border-white/10 text-white hover:text-primary hover:border-primary">
                        <Heart className="w-5 h-5" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full border-white/10 text-white hover:text-primary hover:border-primary">
                        <Share2 className="w-5 h-5" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full border-white/10 text-white hover:text-destructive hover:border-destructive">
                        <Flag className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {(listing.tags || []).map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 text-gray-300 hover:bg-white/10">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start h-auto p-0 bg-transparent border-b border-white/10 rounded-none mb-6">
                <TabsTrigger value="about" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary text-muted-foreground py-3 px-6">About</TabsTrigger>
                <TabsTrigger value="gallery" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary text-muted-foreground py-3 px-6">Gallery</TabsTrigger>
                <TabsTrigger value="rates" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary text-muted-foreground py-3 px-6">Rates & Services</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary text-muted-foreground py-3 px-6">Reviews ({listing.reviews})</TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-card border border-white/5 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">About Me</h3>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {listing.description}
                    <br /><br />
                    I pride myself on being a genuine, warm, and engaging companion. Whether you need a date for a dinner party, a travel partner, or simply someone to talk to, I am here to make your time unforgettable.
                    <br /><br />
                    <b>Stats:</b><br />
                    Height: 5'7"<br />
                    Eye Color: Green<br />
                    Hair: Blonde<br />
                    Body Type: Athletic
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="gallery" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <Carousel className="w-full">
                  <CarouselContent>
                    {[1, 2, 3].map((_, index) => (
                      <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-muted">
                             <img src={listing.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </TabsContent>

              <TabsContent value="rates" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-card border border-white/5 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white mb-6">Donation Rates</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                       <span className="font-medium text-gray-300">1 Hour</span>
                       <span className="font-bold text-primary text-lg">${listing.price}</span>
                    </div>
                     <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                       <span className="font-medium text-gray-300">2 Hours</span>
                       <span className="font-bold text-primary text-lg">${listing.price * 1.8}</span>
                    </div>
                     <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg border border-white/5">
                       <span className="font-medium text-gray-300">Overnight (12h)</span>
                       <span className="font-bold text-primary text-lg">${listing.price * 8}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 italic">* Rates are subject to screening and availability.</p>
                </div>
              </TabsContent>
              
               <TabsContent value="reviews" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="space-y-4">
                   {[1, 2, 3].map((i) => (
                     <div key={i} className="bg-card border border-white/5 rounded-xl p-6">
                       <div className="flex justify-between mb-2">
                         <span className="font-bold text-white">Verified User</span>
                         <div className="flex text-yellow-400"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                       </div>
                       <p className="text-gray-300 text-sm">Absolute perfection. Exactly as described and even better in person. Highly recommended!</p>
                       <span className="text-xs text-muted-foreground mt-2 block">2 days ago</span>
                     </div>
                   ))}
                 </div>
               </TabsContent>
            </Tabs>
          </div>

          {/* Right Column: Sidebar */}
          <div className="w-full lg:w-80 shrink-0 space-y-6">
             {/* Contact Card */}
            <div className="bg-card border border-white/10 rounded-xl p-6 shadow-xl sticky top-24">
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-1">Contact Me</h3>
                <p className="text-sm text-muted-foreground">Mention "ErosClone" for VIP treatment</p>
              </div>
              
              <div className="space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-full shadow-[0_0_15px_rgba(255,47,178,0.3)]">
                  <Phone className="mr-2 h-4 w-4" /> Show Number
                </Button>
                 <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white h-12 rounded-full">
                  <Mail className="mr-2 h-4 w-4" /> Send Message
                </Button>
                 <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white h-12 rounded-full">
                  <Calendar className="mr-2 h-4 w-4" /> Book Appointment
                </Button>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                 <div className="flex items-center gap-3 mb-3">
                   <Shield className="w-5 h-5 text-green-500" />
                   <div className="text-sm">
                     <p className="text-white font-medium">Identity Verified</p>
                     <p className="text-muted-foreground text-xs">Photos & Age confirmed</p>
                   </div>
                 </div>
                  <div className="flex items-center gap-3">
                   <Heart className="w-5 h-5 text-primary" />
                   <div className="text-sm">
                     <p className="text-white font-medium">Health Tested</p>
                     <p className="text-muted-foreground text-xs">Last test: 2 weeks ago</p>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
