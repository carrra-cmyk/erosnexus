
import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CATEGORIES, LOCATIONS } from '@/lib/dummy-data';

export function FilterSidebar() {
  return (
    <div className="w-full lg:w-64 shrink-0 space-y-6 bg-card/30 border border-white/5 rounded-xl p-4 h-fit sticky top-24">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-white">Filters</h3>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">Reset</Button>
      </div>

      <Accordion type="single" collapsible defaultValue="category" className="w-full">
        <AccordionItem value="category" className="border-white/10">
          <AccordionTrigger className="text-sm text-white hover:no-underline hover:text-primary">Category</AccordionTrigger>
          <AccordionContent>
             <div className="space-y-2">
              {CATEGORIES.map((cat) => (
                <div key={cat.id} className="flex items-center space-x-2">
                  <Checkbox id={`cat-${cat.id}`} className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor={`cat-${cat.id}`} className="text-sm text-muted-foreground font-normal cursor-pointer">{cat.name}</Label>
                </div>
              ))}
             </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="location" className="border-white/10">
          <AccordionTrigger className="text-sm text-white hover:no-underline hover:text-primary">Location</AccordionTrigger>
          <AccordionContent>
             <div className="space-y-2 max-h-40 overflow-y-auto pr-2 scrollbar-hide">
              {LOCATIONS.map((loc) => (
                <div key={loc.state} className="flex items-center space-x-2">
                  <Checkbox id={`loc-${loc.state}`} className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor={`loc-${loc.state}`} className="text-sm text-muted-foreground font-normal cursor-pointer">{loc.state}</Label>
                </div>
              ))}
             </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price" className="border-white/10">
          <AccordionTrigger className="text-sm text-white hover:no-underline hover:text-primary">Hourly Rate</AccordionTrigger>
          <AccordionContent>
             <div className="pt-4 px-2">
               <Slider defaultValue={[200]} max={1000} step={50} className="mb-4" />
               <div className="flex items-center justify-between text-xs text-muted-foreground">
                 <span>$100</span>
                 <span>$1000+</span>
               </div>
             </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="details" className="border-white/10 border-b-0">
          <AccordionTrigger className="text-sm text-white hover:no-underline hover:text-primary">Details</AccordionTrigger>
          <AccordionContent>
             <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="ver" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="ver" className="text-sm text-muted-foreground font-normal cursor-pointer">Verified Photos</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="vip" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="vip" className="text-sm text-muted-foreground font-normal cursor-pointer">VIP Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="video" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="video" className="text-sm text-muted-foreground font-normal cursor-pointer">Has Video</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <Checkbox id="incall" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="incall" className="text-sm text-muted-foreground font-normal cursor-pointer">In-call</Label>
                </div>
                 <div className="flex items-center space-x-2">
                  <Checkbox id="outcall" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="outcall" className="text-sm text-muted-foreground font-normal cursor-pointer">Out-call</Label>
                </div>
             </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      
      <Button className="w-full bg-primary hover:bg-primary/90 font-bold text-white">Apply Filters</Button>
    </div>
  );
}
