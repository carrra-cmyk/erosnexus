
import React from 'react';
import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-white/10 pt-12 pb-24 lg:pb-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">E</div>
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  EROS<span className="text-primary">CLONE</span>
                </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The world's most trusted adult directory. Connect with verified independent entertainers, models, and companions in your area.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Discover</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/search"><a className="hover:text-primary transition-colors">Browse All</a></Link></li>
              <li><Link href="/locations"><a className="hover:text-primary transition-colors">Locations</a></Link></li>
              <li><Link href="/categories"><a className="hover:text-primary transition-colors">Categories</a></Link></li>
              <li><Link href="/new"><a className="hover:text-primary transition-colors">New Listings</a></Link></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/faq"><a className="hover:text-primary transition-colors">FAQ</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact Us</a></Link></li>
              <li><Link href="/safety"><a className="hover:text-primary transition-colors">Safety Tips</a></Link></li>
              <li><Link href="/2257"><a className="hover:text-primary transition-colors">2257 Exemption</a></Link></li>
            </ul>
          </div>
          
          <div>
             <h4 className="text-white font-medium mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/terms"><a className="hover:text-primary transition-colors">Terms of Service</a></Link></li>
              <li><Link href="/privacy"><a className="hover:text-primary transition-colors">Privacy Policy</a></Link></li>
              <li><Link href="/community"><a className="hover:text-primary transition-colors">Community Guidelines</a></Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            © 2025 ErosClone. All rights reserved. 18+ Only.
          </p>
          <div className="flex gap-4">
            {/* Social icons would go here */}
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
              <span className="sr-only">Twitter</span>
              <svg className="h-4 w-4 fill-current text-muted-foreground" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
