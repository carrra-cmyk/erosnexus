import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authApi, AuthResponse } from "@/lib/api";
import { useToast } from "./use-toast";

interface User {
  id: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const checkAuth = async () => {
    try {
      const data = await authApi.me();
      if (data.isAuthenticated && data.id && data.username) {
        setUser({ id: data.id, username: data.username });
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const handleAuthSuccess = (data: AuthResponse, action: "Login" | "Registration") => {
    setUser(data);
    toast({
      title: `${action} Successful`,
      description: `Welcome, ${data.username}!`,
      variant: "success",
    });
  };

  const handleAuthError = (error: any, action: "Login" | "Registration") => {
    const message = error.message || "An unexpected error occurred.";
    toast({
      title: `${action} Failed`,
      description: message,
      variant: "destructive",
    });
    throw error;
  };

  const login = async (data: any) => {
    try {
      const response = await authApi.login(data);
      handleAuthSuccess(response, "Login");
    } catch (error) {
      handleAuthError(error, "Login");
    }
  };

  const register = async (data: any) => {
    try {
      const response = await authApi.register(data);
      handleAuthSuccess(response, "Registration");
    } catch (error) {
      handleAuthError(error, "Registration");
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
      setUser(null);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
        variant: "default",
      });
    } catch (error) {
      handleAuthError(error, "Logout");
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
