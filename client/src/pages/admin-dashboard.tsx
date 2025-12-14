
import React from 'react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  Eye, 
  Settings, 
  LogOut, 
  Plus,
  MessageSquare,
  ShieldAlert,
  Search,
  MoreHorizontal
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LISTINGS } from '@/lib/dummy-data';

export default function AdminDashboard() {
  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="flex">
          {/* Admin Sidebar */}
          <aside className="hidden lg:block w-64 border-r border-white/10 bg-card/30 min-h-[calc(100vh-64px)] p-4">
            <div className="mb-8 px-2">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" />
                Admin Panel
              </h2>
            </div>
            
            <nav className="space-y-1">
              <Button variant="ghost" className="w-full justify-start bg-primary/10 text-primary font-medium"><BarChart3 className="mr-2 w-4 h-4" /> Overview</Button>
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><Users className="mr-2 w-4 h-4" /> Users</Button>
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><Settings className="mr-2 w-4 h-4" /> Listings</Button>
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><DollarSign className="mr-2 w-4 h-4" /> Revenue</Button>
              <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5"><ShieldAlert className="mr-2 w-4 h-4" /> Reports</Button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-8">
            <div className="flex items-center justify-between mb-8">
               <h1 className="text-3xl font-bold text-white font-display">Overview</h1>
               <div className="flex items-center gap-4">
                 <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                   <input type="text" placeholder="Search..." className="bg-white/5 border border-white/10 rounded-full pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary" />
                 </div>
                 <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">A</div>
               </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
               <div className="bg-card border border-white/10 rounded-xl p-6">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <p className="text-sm text-muted-foreground">Total Revenue</p>
                     <h3 className="text-2xl font-bold text-white">$45,231.89</h3>
                   </div>
                   <div className="p-2 bg-green-500/10 rounded-lg text-green-500"><DollarSign className="w-4 h-4" /></div>
                 </div>
                 <span className="text-xs text-green-500">+20.1% from last month</span>
               </div>
               
               <div className="bg-card border border-white/10 rounded-xl p-6">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <p className="text-sm text-muted-foreground">Active Users</p>
                     <h3 className="text-2xl font-bold text-white">+2350</h3>
                   </div>
                   <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><Users className="w-4 h-4" /></div>
                 </div>
                 <span className="text-xs text-green-500">+180 new users</span>
               </div>

               <div className="bg-card border border-white/10 rounded-xl p-6">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <p className="text-sm text-muted-foreground">Active Listings</p>
                     <h3 className="text-2xl font-bold text-white">12,234</h3>
                   </div>
                   <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500"><BarChart3 className="w-4 h-4" /></div>
                 </div>
                 <span className="text-xs text-green-500">+19% from last month</span>
               </div>

               <div className="bg-card border border-white/10 rounded-xl p-6">
                 <div className="flex justify-between items-start mb-4">
                   <div>
                     <p className="text-sm text-muted-foreground">Pending Review</p>
                     <h3 className="text-2xl font-bold text-white">45</h3>
                   </div>
                   <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500"><ShieldAlert className="w-4 h-4" /></div>
                 </div>
                 <span className="text-xs text-yellow-500">Requires attention</span>
               </div>
            </div>

            {/* Recent Listings Table */}
            <div className="bg-card border border-white/10 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className="font-bold text-white">Recent Listings</h3>
                <Button variant="outline" size="sm" className="border-white/10 text-white hover:bg-white/5">View All</Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead className="text-muted-foreground">User</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Date</TableHead>
                    <TableHead className="text-muted-foreground">Amount</TableHead>
                    <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {LISTINGS.slice(0, 5).map((listing) => (
                    <TableRow key={listing.id} className="border-white/10 hover:bg-white/5">
                      <TableCell className="font-medium text-white">
                        <div className="flex items-center gap-3">
                          {listing.image && <img src={listing.image} className="w-8 h-8 rounded-full object-cover" />}
                          {listing.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Active</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Oct 24, 2025</TableCell>
                      <TableCell className="text-white">$24.00</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white"><MoreHorizontal className="w-4 h-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
}
