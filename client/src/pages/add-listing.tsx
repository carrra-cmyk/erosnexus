import React from 'react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CATEGORIES, LOCATIONS } from '@/lib/dummy-data';
import { useAuth } from '@/hooks/use-auth';
import { Redirect, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/hooks/use-toast';
import { listingsApi } from '@/lib/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Define the form schema based on the backend InsertListingSchema
const formSchema = z.object({
  name: z.string().min(3, "Name is required."),
  age: z.string().regex(/^\d+$/, "Age must be a number.").transform(Number).pipe(z.number().min(18, "Must be 18 or older.")),
  state: z.string().min(1, "State is required."),
  city: z.string().min(1, "City is required."),
  category: z.string().min(1, "Category is required."),
  subcategory: z.string().min(1, "Subcategory is required."),
  main_image_url: z.string().url("Must be a valid URL.").min(1, "Main image URL is required."),
  price_min: z.string().regex(/^\d+$/, "Price must be a number.").transform(Number).pipe(z.number().min(0, "Price cannot be negative.")),
  description: z.string().min(20, "Description must be at least 20 characters."),
  specials: z.string().optional(),
  // Note: tags and upgrades are complex fields, simplifying to string for now
  tags: z.string().optional(),
  upgrades: z.string().optional(),
});

type AddListingFormValues = z.infer<typeof formSchema>;

export default function AddListing() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const form = useForm<AddListingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: 25,
      state: "",
      city: "",
      category: "",
      subcategory: "",
      main_image_url: "https://placehold.co/600x400", // Placeholder for image upload
      price_min: 100,
      description: "",
      specials: "",
      tags: "",
      upgrades: "",
    },
  });

  const selectedState = form.watch("state");
  const cities = LOCATIONS.find(loc => loc.state === selectedState)?.cities || [];
  const categories = CATEGORIES;
  const subcategories = CATEGORIES.find(cat => cat.id === form.watch("category"))?.subcategories || [];

  const createListingMutation = useMutation({
    mutationFn: listingsApi.create,
    onSuccess: () => {
      toast({
        title: "Listing Created!",
        description: "Your new listing has been successfully posted.",
        variant: "success",
      });
      queryClient.invalidateQueries({ queryKey: ['listings'] });
      form.reset();
      setLocation('/dashboard');
    },
    onError: (error) => {
      toast({
        title: "Creation Failed",
        description: error.message || "Could not create listing. Check server logs.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (values: AddListingFormValues) => {
    // Convert string fields to arrays for the backend (tags and upgrades)
    const payload = {
      ...values,
      tags: values.tags ? values.tags.split(',').map(t => t.trim()) : [],
      upgrades: values.upgrades ? values.upgrades.split(',').map(u => u.trim()) : [],
      // Ensure age and price_min are numbers
      age: Number(values.age),
      price_min: Number(values.price_min),
    };
    
    createListingMutation.mutate(payload);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="text-center py-20 text-white">Loading...</div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12">
        <h1 className="text-4xl font-bold text-white font-display mb-2">Post a New Listing</h1>
        <p className="text-muted-foreground mb-8">Fill out the details below to create your profile and start getting clients.</p>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-card p-6 rounded-xl border border-white/10">
            <div className="space-y-2">
              <Label htmlFor="name">Name / Alias</Label>
              <Input id="name" placeholder="E.g., Sasha V." {...form.register("name")} />
              {form.formState.errors.name && <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" type="number" placeholder="25" {...form.register("age")} />
              {form.formState.errors.age && <p className="text-red-500 text-sm">{form.formState.errors.age.message}</p>}
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-card p-6 rounded-xl border border-white/10">
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select onValueChange={(value) => form.setValue("state", value)} value={form.watch("state")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  {LOCATIONS.map(loc => (
                    <SelectItem key={loc.state} value={loc.state}>{loc.state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.state && <p className="text-red-500 text-sm">{form.formState.errors.state.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Select onValueChange={(value) => form.setValue("city", value)} value={form.watch("city")} disabled={cities.length === 0}>
                <SelectTrigger>
                  <SelectValue placeholder="Select City" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map(city => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.city && <p className="text-red-500 text-sm">{form.formState.errors.city.message}</p>}
            </div>
          </div>

          {/* Category & Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-card p-6 rounded-xl border border-white/10">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select onValueChange={(value) => form.setValue("category", value)} value={form.watch("category")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.category && <p className="text-red-500 text-sm">{form.formState.errors.category.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="subcategory">Subcategory</Label>
              <Select onValueChange={(value) => form.setValue("subcategory", value)} value={form.watch("subcategory")} disabled={subcategories.length === 0}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Subcategory" />
                </SelectTrigger>
                <SelectContent>
                  {subcategories.map(sub => (
                    <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.subcategory && <p className="text-red-500 text-sm">{form.formState.errors.subcategory.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="price_min">Minimum Price (e.g., Hourly Rate)</Label>
              <Input id="price_min" type="number" placeholder="100" {...form.register("price_min")} />
              {form.formState.errors.price_min && <p className="text-red-500 text-sm">{form.formState.errors.price_min.message}</p>}
            </div>
          </div>

          {/* Media & Description */}
          <div className="space-y-6 bg-card p-6 rounded-xl border border-white/10">
            <div className="space-y-2">
              <Label htmlFor="main_image_url">Main Image URL (Temporary)</Label>
              <Input id="main_image_url" placeholder="https://your-image-link.com/photo.jpg" {...form.register("main_image_url")} />
              <p className="text-xs text-muted-foreground">Note: This will be replaced with a proper file upload feature later.</p>
              {form.formState.errors.main_image_url && <p className="text-red-500 text-sm">{form.formState.errors.main_image_url.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Profile Description</Label>
              <Textarea id="description" rows={5} placeholder="Write a detailed description of your services..." {...form.register("description")} />
              {form.formState.errors.description && <p className="text-red-500 text-sm">{form.formState.errors.description.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="specials">Specials / Offers</Label>
              <Textarea id="specials" rows={3} placeholder="E.g., Weekend Rate: $250/hr" {...form.register("specials")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags (Comma Separated)</Label>
              <Input id="tags" placeholder="GFE, Dinner Dates, Travel" {...form.register("tags")} />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11"
            disabled={createListingMutation.isPending}
          >
            {createListingMutation.isPending ? "Posting Listing..." : "Post Listing"}
          </Button>
        </form>
      </div>
    </Layout>
  );
}
