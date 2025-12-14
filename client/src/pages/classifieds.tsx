import React from 'react';
import { Layout } from '@/components/layout';
import { PERSONALS_CATEGORIES, BANNERS } from '@/lib/dummy-data';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { PlusCircle, MessageCircle, Heart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

export default function Classifieds() {
  const interstitialBanner = BANNERS.find(b => b.type === 'interstitial');

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-white font-display mb-4">
              Personals & <span className="text-accent">Classifieds</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Connect with real people in your area. Free to browse, free to post.
            </p>
          </div>
           <Link href="/post?type=personal">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold rounded-full">
              <PlusCircle className="mr-2 h-5 w-5" /> Post Free Ad
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PERSONALS_CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/classifieds/${cat.id}`}>
              <div className="group cursor-pointer bg-card border border-white/10 hover:border-accent/50 rounded-xl p-6 transition-all hover:bg-accent/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{cat.name}</h3>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground group-hover:text-accent group-hover:bg-accent/20">
                    <Heart className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-6">{cat.description}</p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className="bg-white/5 px-2 py-1 rounded mr-2">124 active ads</span>
                  <span>New today: 12</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Activity Mockup */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Posts</h2>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <React.Fragment key={i}>
                <div className="flex items-center justify-between bg-card/50 border border-white/5 p-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <div>
                      <h4 className="text-white font-medium hover:underline hover:text-accent">Seeking fun time tonight in downtown</h4>
                      <p className="text-xs text-muted-foreground">W4M • Denver, CO • 28 mins ago</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
                {/* Interstitial Banner Logic: Show after 3rd item (for demo purposes, instead of 15th) */}
                {i === 3 && interstitialBanner && (
                  <div className="my-4 p-6 bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-xl border border-primary/20 flex items-center justify-between animate-in fade-in slide-in-from-bottom-2">
                     <div className="flex items-center gap-4">
                        <img src={interstitialBanner.image} className="w-12 h-12 rounded-full object-cover border-2 border-primary" />
                        <div>
                           <span className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1 block">Sponsored</span>
                           <h3 className="text-lg font-bold text-white">{interstitialBanner.title}</h3>
                           <p className="text-sm text-gray-300">{interstitialBanner.subtitle}</p>
                        </div>
                     </div>
                     <Link href={interstitialBanner.link}>
                        <Button size="sm" className="bg-primary text-white rounded-full">View Profile</Button>
                     </Link>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
