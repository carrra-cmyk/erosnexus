import React from "react";
import { Link, Redirect, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-auth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

// The backend schema expects username and password
const formSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type AuthFormValues = z.infer<typeof formSchema>;

export default function Auth() {
  const [location] = useLocation();
  const isLogin = location === "/login";
  const { login, register, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (values: AuthFormValues) => {
    try {
      if (isLogin) {
        await login(values);
      } else {
        await register(values);
      }
    } catch (error) {
      // Error handled in useAuth hook, but we can reset the form if needed
      form.reset({ username: values.username, password: "" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Redirect to="/dashboard" />;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-md z-10">
         <div className="text-center mb-8">
            <Link href="/">
              <a className="inline-flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">E</div>
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  EROS<span className="text-primary">CLONE</span>
                </span>
              </a>
            </Link>
            <h1 className="text-2xl font-bold text-white">Welcome {isLogin ? "Back" : "to ErosClone"}</h1>
         </div>

        <div className="bg-card border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-xl">
          <Tabs defaultValue={isLogin ? "login" : "register"} className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-6 bg-white/5">
              <Link href="/login">
                <TabsTrigger value="login">Login</TabsTrigger>
              </Link>
              <Link href="/register">
                <TabsTrigger value="register">Register</TabsTrigger>
              </Link>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">Username</Label>
                  <Input 
                    id="login-username" 
                    type="text" 
                    placeholder="Your Username" 
                    className="bg-white/5 border-white/10 text-white" 
                    {...form.register("username")}
                  />
                  {form.formState.errors.username && <p className="text-red-500 text-sm">{form.formState.errors.username.message}</p>}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="login-password">Password</Label>
                    <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                  </div>
                  <Input 
                    id="login-password" 
                    type="password" 
                    className="bg-white/5 border-white/10 text-white" 
                    {...form.register("password")}
                  />
                  {form.formState.errors.password && <p className="text-red-500 text-sm">{form.formState.errors.password.message}</p>}
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-username">Username</Label>
                  <Input 
                    id="reg-username" 
                    type="text" 
                    placeholder="Choose a Username" 
                    className="bg-white/5 border-white/10 text-white" 
                    {...form.register("username")}
                  />
                  {form.formState.errors.username && <p className="text-red-500 text-sm">{form.formState.errors.username.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-pass">Password</Label>
                  <Input 
                    id="reg-pass" 
                    type="password" 
                    className="bg-white/5 border-white/10 text-white" 
                    {...form.register("password")}
                  />
                  {form.formState.errors.password && <p className="text-red-500 text-sm">{form.formState.errors.password.message}</p>}
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <Checkbox id="terms" className="border-white/20 data-[state=checked]:bg-primary" />
                  <Label htmlFor="terms" className="text-xs text-muted-foreground font-normal leading-tight">
                    I agree to the Terms of Service and certify I am over 18 years of age.
                  </Label>
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Creating Account..." : "Create Account"}
                </Button>
              </form>
              <p className="text-xs text-center text-muted-foreground mt-4">
                Are you an entertainer? <a href="#" className="text-primary hover:underline">Apply here</a>
              </p>
            </TabsContent>
          </Tabs>
        </div>
        
        <p className="text-center text-xs text-muted-foreground mt-8">
          &copy; 2025 ErosClone. All rights reserved.
        </p>
      </div>
    </div>
  );
}
