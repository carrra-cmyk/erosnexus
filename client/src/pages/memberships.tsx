import React from 'react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { toast } from 'sonner';
import { MEMBERSHIP_TIERS, UPGRADES } from '@/lib/dummy-data';
import { Check, Star, Zap, ShieldCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Helper function to render the correct icon
const UpgradeIcon = ({ icon: Icon }: { icon: any }) => {
  return <Icon className="w-6 h-6" />;
};

const useUpgradeMembership = () => {
  const queryClient = useQueryClient();
  const { refetchUser } = useAuth();

  return useMutation({
    mutationFn: async (tier: string) => {
      return apiFetch("/membership/upgrade", {
        method: "POST",
        body: JSON.stringify({ tier }),
      });
    },
    onSuccess: () => {
      toast.success("Membership upgraded successfully! Welcome to the new tier.");
      queryClient.invalidateQueries({ queryKey: ['user'] });
      refetchUser();
    },
    onError: (error) => {
      toast.error(`Upgrade failed: ${error.message}`);
    }
  });
};

export default function Memberships() {
  const { user, isAuthenticated } = useAuth();
  const upgradeMutation = useUpgradeMembership();

  const handleUpgrade = (tierId: string) => {
    if (!isAuthenticated) {
      toast.error("Please log in to upgrade your membership.");
      return;
    }
    upgradeMutation.mutate(tierId);
  };
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white font-display mb-4">
            Premium <span className="text-primary">Upgrades</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Boost your visibility, attract more clients, and manage your business like a pro.
          </p>
        </div>

        <Tabs defaultValue="memberships" className="w-full">
           <div className="flex justify-center mb-12">
            <TabsList className="bg-white/5 border border-white/10 p-1">
              <TabsTrigger value="memberships" className="px-8 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Membership Plans</TabsTrigger>
              <TabsTrigger value="upgrades" className="px-8 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">One-Time Upgrades</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="memberships">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {MEMBERSHIP_TIERS.map((tier) => (
                <Card key={tier.id} className={`relative flex flex-col h-full bg-card border-white/10 ${tier.id === 'vip' ? 'border-primary/50 shadow-[0_0_20px_rgba(255,47,178,0.2)]' : ''}`}>
                  {tier.id === 'vip' && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                      MOST POPULAR
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-white">{tier.name}</CardTitle>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-white">${tier.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className={`w-full font-bold ${tier.id === 'vip' || tier.id === 'elite' ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                      onClick={() => handleUpgrade(tier.id)}
                      disabled={user?.membership_tier === tier.id || upgradeMutation.isPending}
                    >
                      {user?.membership_tier === tier.id ? "Current Plan" : "Upgrade Now"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upgrades">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {UPGRADES.map((upgrade) => (
                <Card key={upgrade.id} className="bg-card border-white/10 hover:border-primary/50 transition-colors cursor-pointer group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:text-primary transition-colors text-white">
                      <UpgradeIcon icon={upgrade.icon} />
                    </div>
                    <CardTitle className="text-lg font-bold text-white">{upgrade.name}</CardTitle>
                    <CardDescription className="text-gray-400 mt-2 min-h-[40px]">{upgrade.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">${upgrade.price}</span>
                    <Button size="sm" variant="outline" className="border-white/10 text-white hover:bg-primary hover:border-primary">
                      Add
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
