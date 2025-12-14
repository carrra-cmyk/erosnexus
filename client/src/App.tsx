
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import Listings from "@/pages/listings";
import Profile from "@/pages/profile";
import Auth from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import AddListing from "@/pages/add-listing";
import AdminDashboard from "@/pages/admin-dashboard";

import Memberships from "@/pages/memberships";
import Classifieds from "@/pages/classifieds";

import City from "@/pages/city";
import Locations from "@/pages/locations";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={Listings} />
      <Route path="/profile/:id" component={Profile} />
      <Route path="/location/:state/:city" component={City} />
      <Route path="/locations" component={Locations} />
      <Route path="/login" component={Auth} />
      <Route path="/register" component={Auth} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/post" component={AddListing} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/memberships" component={Memberships} />
      <Route path="/classifieds" component={Classifieds} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster theme="dark" position="bottom-right" />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
