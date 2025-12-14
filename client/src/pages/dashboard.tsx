
import React from 'react';
import { Link } from 'wouter';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Eye, 
  Settings, 
  LogOut, 
  Plus,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useUserListings } from '@/hooks/use-user-listings';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
  const { user, isAuthenticated, isLoading: isAuthLoading, logout } = useAuth();
  const { userListings, isLoading: isListingsLoading } = useUserListings(user?.id || "");

  if (isAuthLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading User Data...</div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  const isLoading = isListingsLoading;
  const activeListing = userListings[0]; // Display first active listing for now
  const usernameInitial = user?.username ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-card border border-white/10 rounded-xl p-4 sticky top-24">
               <div className="flex items-center gap-3 mb-8 p-2">
                 <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{usernameInitial}</div>
                 <div>
                   <p className="font-bold text-white">{user?.username}</p>
                   <p className="text-xs text-muted-foreground">{user?.membership_tier.toUpperCase()} Member</p>
                 </div>
               </div>
               
               <nav className="space-y-1">
	                 <Button variant="ghost" className="w-full justify-start bg-white/5 text-white font-medium"><BarChart3 className="mr-2 w-4 h-4" /> Overview</Button>
	                 <Link href="#my-listings">
	                   <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><Users className="mr-2 w-4 h-4" /> My Listings</Button>
	                 </Link>
                 <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><MessageSquare className="mr-2 w-4 h-4" /> Messages <Badge className="ml-auto bg-primary">3</Badge></Button>
                 <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><DollarSign className="mr-2 w-4 h-4" /> Wallet</Button>
                 <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><Settings className="mr-2 w-4 h-4" /> Settings</Button>
                 <div className="pt-4 mt-4 border-t border-white/10">
	                   <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" onClick={logout}><LogOut className="mr-2 w-4 h-4" /> Logout</Button>
                 </div>
               </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            <div>
	              <h1 className="text-3xl font-bold text-white font-display mb-2">Dashboard</h1>
	              <p className="text-muted-foreground">Welcome back, {user?.username}. Here's what's happening with your profile.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground text-sm font-medium">Total Views</span>
                  <Eye className="w-4 h-4 text-accent" />
                </div>
                <div className="text-2xl font-bold text-white">12,450</div>
                <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
                  +12% from last month
                </div>
              </div>
               <div className="bg-card border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground text-sm font-medium">Profile Clicks</span>
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div className="text-2xl font-bold text-white">854</div>
                <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
                  +5% from last month
                </div>
              </div>
               <div className="bg-card border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted-foreground text-sm font-medium">Balance</span>
                  <DollarSign className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="text-2xl font-bold text-white">$450.00</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  Available to withdraw
                </div>
              </div>
            </div>

		            {/* Active Listings */}
		            <div id="my-listings" className="bg-card border border-white/10 rounded-xl overflow-hidden">
	              <div className="p-6 border-b border-white/10 flex items-center justify-between">
	                <h2 className="text-lg font-bold text-white">My Active Listings ({userListings.length})</h2>
	                <Link href="/post">
	                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full">
	                    <Plus className="mr-2 w-4 h-4" /> New Ad
	                  </Button>
	                </Link>
	              </div>
	              <div className="p-6">
	                <div className="space-y-4">
	                  {userListings.length === 0 && (
	                    <div className="text-center py-8 text-muted-foreground">
	                      You have no active listings. Click "New Ad" to create one.
	                    </div>
	                  )}
	                  {userListings.map((listing: any) => (
	                    <div key={listing.id} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
	                      <div className="h-20 w-20 rounded-lg overflow-hidden bg-muted shrink-0">
	                        <img src={listing.main_image_url} className="w-full h-full object-cover" />
	                      </div>
	                      <div className="flex-1 min-w-0">
	                        <div className="flex items-center gap-2 mb-1">
	                          <h3 className="font-bold text-white text-lg truncate">{listing.name}</h3>
	                          {listing.vip && <Badge className="bg-[#f7c948] text-black text-xs h-5">VIP</Badge>}
	                        </div>
	                        <p className="text-sm text-gray-400 mb-2">{listing.city}, {listing.state} • {listing.category}</p>
	                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
	                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> 0 views</span>
	                          <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> 0 messages</span>
	                        </div>
	                      </div>
	                      <div className="flex items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
	                        <Badge className="bg-green-500/20 text-green-500 border-none h-8 px-3">Active</Badge>
	                        <Link href={`/post?edit=${listing.id}`}>
	                          <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-white">Edit</Button>
	                        </Link>
	                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white"><Settings className="w-4 h-4" /></Button>
	                      </div>
	                    </div>
	                  ))}
	                </div>
	              </div>
	            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
