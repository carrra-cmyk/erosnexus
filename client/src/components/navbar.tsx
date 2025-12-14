
import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  Search, 
  MapPin, 
  Menu, 
  X, 
  ChevronDown, 
  User, 
  PlusCircle, 
  LogIn,
  Globe,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LOCATIONS, CATEGORIES } from '@/lib/dummy-data';
import { useAuth } from '@/hooks/use-auth';
import { motion } from 'framer-motion';

export function Navbar() {
  const [location] = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();

  const userInitial = "U"; // Placeholder for user initial

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
              <span className="absolute h-full w-full animate-ping rounded-full bg-primary/20 opacity-75"></span>
              <span className="font-display text-xl font-bold text-primary">E</span>
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              EROS<span className="text-primary">CLONE</span>
            </span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Search Bar */}
          <div className="relative w-64 xl:w-80 group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
              <Search className="h-4 w-4" />
            </div>
            <input 
              type="text" 
              placeholder="Search by name, keyword..." 
              className="h-9 w-full rounded-full border border-white/10 bg-white/5 pl-9 pr-4 text-sm text-white placeholder:text-muted-foreground focus:border-primary/50 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Location Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 gap-2 text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 rounded-full px-4 data-[state=open]:bg-white/10 data-[state=open]:text-white">
                <MapPin className="h-4 w-4" />
                Locations
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 bg-background/95 backdrop-blur-xl border-white/10 text-white p-2 shadow-2xl shadow-black/50 max-h-[500px] overflow-y-auto">
              <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground ml-2">Select Location</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10 mb-2" />
              <div className="grid grid-cols-1 gap-1">
                {LOCATIONS.map((loc) => (
                  <DropdownMenu key={loc.state}>
                     <DropdownMenuTrigger asChild>
                      <DropdownMenuItem className="focus:bg-primary/20 focus:text-white cursor-pointer rounded-md transition-colors py-2 justify-between group">
                        <span className="truncate font-medium">{loc.state}</span>
                        <ChevronDown className="h-3 w-3 -rotate-90 opacity-50" />
                      </DropdownMenuItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="right" className="bg-background/95 backdrop-blur-xl border-white/10 text-white p-2 min-w-[180px] max-h-[400px] overflow-y-auto">
                        <Link href={`/location/${encodeURIComponent(loc.state)}/${encodeURIComponent(loc.capital)}`}>
                             <DropdownMenuItem className="font-bold text-primary focus:text-primary cursor-pointer">
                               {loc.capital} (Capital)
                             </DropdownMenuItem>
                        </Link>
                        {loc.cities.map(city => (
                           <Link key={city} href={`/location/${encodeURIComponent(loc.state)}/${encodeURIComponent(city)}`}>
                             <DropdownMenuItem className="cursor-pointer focus:bg-primary/20 focus:text-white">
                               {city}
                             </DropdownMenuItem>
                           </Link>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ))}
              </div>
              <DropdownMenuSeparator className="bg-white/10 my-2" />
              <Link href="/search">
                <div className="w-full text-center text-xs text-primary hover:text-primary/80 cursor-pointer py-1 font-medium">
                  View All Locations
                </div>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Categories Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 gap-2 text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 rounded-full px-4 data-[state=open]:bg-white/10 data-[state=open]:text-white">
                <Globe className="h-4 w-4" />
                Categories
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-background/95 backdrop-blur-xl border-white/10 text-white p-2 shadow-2xl shadow-black/50">
              <DropdownMenuLabel className="text-xs uppercase tracking-wider text-muted-foreground ml-2">Browse Categories</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10 mb-2" />
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <DropdownMenu key={cat.id}>
                    <DropdownMenuTrigger asChild>
                      <DropdownMenuItem className="focus:bg-primary/20 focus:text-white cursor-pointer rounded-md py-2 group justify-between">
                         <div className="flex items-center gap-2">
                            {React.createElement(cat.icon, { className: "w-4 h-4 opacity-70" })}
                            <span>{cat.name}</span>
                         </div>
                         <ChevronDown className="h-3 w-3 -rotate-90 opacity-50" />
                      </DropdownMenuItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="right" className="bg-background/95 backdrop-blur-xl border-white/10 text-white p-2 min-w-[180px]">
                      {cat.subcategories.map((sub) => (
                        <DropdownMenuItem key={sub} className="focus:bg-primary/20 focus:text-white cursor-pointer rounded-md py-2 text-sm">
                          {sub}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Link href="/classifieds">
            <a className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Classifieds</a>
          </Link>
        </div>

	        {/* Right Actions */}
	        <div className="hidden lg:flex items-center gap-4">
	          {isAuthenticated ? (
	            <>
	              <DropdownMenu>
	                <DropdownMenuTrigger asChild>
	                  <Button variant="ghost" size="icon" className="rounded-full h-9 w-9 text-white border border-white/10 hover:bg-white/10">
	                    <User className="h-5 w-5" />
	                  </Button>
	                </DropdownMenuTrigger>
	                <DropdownMenuContent align="end" className="bg-card border-white/10 text-white p-2 shadow-2xl shadow-black/50">
	                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
	                  <DropdownMenuSeparator className="bg-white/10" />
	                  <Link href="/dashboard">
	                    <DropdownMenuItem className="cursor-pointer focus:bg-primary/20 focus:text-white">
	                      <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
	                    </DropdownMenuItem>
	                  </Link>
	                  <Link href="/post">
	                    <DropdownMenuItem className="cursor-pointer focus:bg-primary/20 focus:text-white">
	                      <PlusCircle className="mr-2 h-4 w-4" /> Post New Ad
	                    </DropdownMenuItem>
	                  </Link>
	                  <DropdownMenuSeparator className="bg-white/10" />
	                  <DropdownMenuItem onClick={logout} className="cursor-pointer focus:bg-destructive/20 focus:text-destructive">
	                    <LogOut className="mr-2 h-4 w-4" /> Logout
	                  </DropdownMenuItem>
	                </DropdownMenuContent>
	              </DropdownMenu>
	              <Link href="/post">
	                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full shadow-[0_0_15px_rgba(255,47,178,0.4)] hover:shadow-[0_0_25px_rgba(255,47,178,0.6)] transition-all duration-300 border-none">
	                  <PlusCircle className="mr-2 h-4 w-4" /> Post Your Ad
	                </Button>
	              </Link>
	            </>
	          ) : (
	            <>
	              <Link href="/login">
	                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white hover:bg-white/5">
	                  <LogIn className="mr-2 h-4 w-4" /> Login
	                </Button>
	              </Link>
	              <Link href="/register">
	                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full shadow-[0_0_15px_rgba(255,47,178,0.4)] hover:shadow-[0_0_25px_rgba(255,47,178,0.6)] transition-all duration-300 border-none">
	                  <PlusCircle className="mr-2 h-4 w-4" /> Post Your Ad
	                </Button>
	              </Link>
	            </>
	          )}
	        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
           <Link href="/search">
             <Button variant="ghost" size="icon" className="text-white">
               <Search className="h-5 w-5" />
             </Button>
           </Link>
           
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-card border-l border-white/10 text-white p-0">
              <div className="flex flex-col h-full">
                <div className="p-6 border-b border-white/10">
                  <span className="font-display text-xl font-bold tracking-tight text-white">
                    EROS<span className="text-primary">CLONE</span>
                  </span>
                </div>
                
                <div className="flex-1 overflow-y-auto py-4">
                  <div className="px-4 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold px-2">Navigation</h3>
                      <Link href="/">
                        <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Home</a>
                      </Link>
                      <Link href="/search">
                        <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Browse Locations</a>
                      </Link>
                      <Link href="/search">
                        <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Categories</a>
                      </Link>
                      <Link href="/classifieds">
                        <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Classifieds</a>
                      </Link>
                    </div>

	                    <div className="space-y-2 pt-4 border-t border-white/10">
	                      <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold px-2">Account</h3>
	                      {isAuthenticated ? (
	                        <>
	                          <Link href="/dashboard">
	                            <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Dashboard</a>
	                          </Link>
	                          <a onClick={logout} className="block px-2 py-2 text-sm font-medium hover:bg-destructive/10 text-destructive rounded-md cursor-pointer">
	                            Logout
	                          </a>
	                        </>
	                      ) : (
	                        <>
	                          <Link href="/login">
	                            <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md">Login</a>
	                          </Link>
	                          <Link href="/register">
	                            <a className="block px-2 py-2 text-sm font-medium hover:bg-white/5 rounded-md text-primary">Register</a>
	                          </Link>
	                        </>
	                      )}
	                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-white/10">
                  <Link href="/post">
                     <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
                      <PlusCircle className="mr-2 h-4 w-4" /> Post Ad
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-t border-white/10 h-16 flex items-center justify-around px-2 pb-safe">
        <Link href="/">
          <a className={`flex flex-col items-center gap-1 p-2 ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
            <Globe className="h-5 w-5" />
            <span className="text-[10px] font-medium">Home</span>
          </a>
        </Link>
        <Link href="/search">
          <a className={`flex flex-col items-center gap-1 p-2 ${location === '/search' ? 'text-primary' : 'text-muted-foreground'}`}>
            <Search className="h-5 w-5" />
            <span className="text-[10px] font-medium">Search</span>
          </a>
        </Link>
        <Link href="/post">
          <a className="flex flex-col items-center gap-1 p-2 -mt-6">
            <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40 border-4 border-background">
              <PlusCircle className="h-6 w-6 text-white" />
            </div>
            <span className="text-[10px] font-medium text-primary">Post</span>
          </a>
        </Link>
        <Link href="/locations">
          <a className={`flex flex-col items-center gap-1 p-2 ${location === '/locations' ? 'text-primary' : 'text-muted-foreground'}`}>
            <MapPin className="h-5 w-5" />
            <span className="text-[10px] font-medium">Locations</span>
          </a>
        </Link>
	         <Link href={isAuthenticated ? "/dashboard" : "/login"}>
	          <a className={`flex flex-col items-center gap-1 p-2 ${location === '/login' || location === '/dashboard' ? 'text-primary' : 'text-muted-foreground'}`}>
	            <User className="h-5 w-5" />
	            <span className="text-[10px] font-medium">{isAuthenticated ? "Dashboard" : "Account"}</span>
	          </a>
	        </Link>
      </div>
    </nav>
  );
}
