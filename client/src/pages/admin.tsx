import React from 'react';
import { Layout } from '@/components/layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Redirect } from 'wouter';
import { useAdminUsers, useAdminListings, useBanUser, useApproveListing } from '@/hooks/use-admin-data';
import { User, Listing } from '@shared/schema';
import { Badge } from '@/components/ui/badge';
import { Users, List, Trash2, Ban } from 'lucide-react';

// NOTE: This is a placeholder for a real admin page.
// It assumes the user is an admin, which is not yet implemented in the backend.

export default function Admin() {
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const { data: users, isLoading: isUsersLoading } = useAdminUsers();
  const { data: listings, isLoading: isListingsLoading } = useAdminListings();
  const banUserMutation = useBanUser();
  const approveListingMutation = useApproveListing();

  if (isAuthLoading || isUsersLoading || isListingsLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading Admin Data...</div>
      </Layout>
    );
  }

  // Check for admin role (assuming user object now has is_admin)
  if (!isAuthenticated || !user?.is_admin) {
    return <Redirect to="/" />;
  }

  const handleBanUser = (userId: string) => {
    if (confirm("Are you sure you want to ban this user?")) {
      banUserMutation.mutate(userId);
    }
  };

  const handleApproveListing = (listingId: string) => {
    if (confirm("Are you sure you want to approve this listing?")) {
      approveListingMutation.mutate(listingId);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        <h1 className="text-3xl font-bold text-white font-display mb-6">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">Administrative tools for managing users and content.</p>

        <Tabs defaultValue="users">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="users"><Users className="w-4 h-4 mr-2" /> User Management</TabsTrigger>
            <TabsTrigger value="listings"><List className="w-4 h-4 mr-2" /> Listing Management</TabsTrigger>
          </TabsList>
          
          <TabsContent value="users" className="mt-6">
            <Card className="bg-card border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Recent Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Real User List */}
                  {users?.map((u: User) => (
                    <div key={u.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{u.username}</p>
                        <p className="text-sm text-muted-foreground">ID: {u.id.substring(0, 8)}...</p>
                        <Badge className="mt-1 bg-primary/20 text-primary">{u.membership_tier.toUpperCase()}</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          className="flex items-center gap-1"
                          onClick={() => handleBanUser(u.id)}
                          disabled={banUserMutation.isPending}
                        >
                          <Ban className="w-4 h-4" /> Ban User
                        </Button>
                        <Button variant="outline" size="sm" className="border-white/10 text-white">
                          <Trash2 className="w-4 h-4" /> Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="listings" className="mt-6">
            <Card className="bg-card border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Pending Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Real Listing List */}
                  {listings?.map((l: Listing) => (
                    <div key={l.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{l.name}</p>
                        <p className="text-sm text-muted-foreground">Category: {l.category} • City: {l.city}</p>
                        <Badge className="mt-1 bg-yellow-500/20 text-yellow-500">{l.verified ? 'Verified' : 'Unverified'}</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="default" 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleApproveListing(l.id)}
                          disabled={approveListingMutation.isPending}
                        >
                          Approve
                        </Button>
                        <Button variant="destructive" size="sm">
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
