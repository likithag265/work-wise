"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "user";
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  refreshUser: () => Promise<void>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Memoize fetchUser to prevent recreating it on each render
  const fetchUser = useCallback(async (token: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const result = await res.json();
        setUser(result.data);
        return true;
      } else {
        localStorage.removeItem("token");
        setUser(null);
        return false;
      }
    } catch (error) {
      console.error("Error fetching user:", error);
      localStorage.removeItem("token");
      setUser(null);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only check auth on mount, not on route changes
    const token = localStorage.getItem("token");
    
    if (token) {
      // Validate token silently
      fetchUser(token);
    } else {
      setIsLoading(false);
    }
  }, [fetchUser]);

  // Handle redirects separately based on auth state and current path
  useEffect(() => {
    if (!isLoading && !user) {
      // If not logged in and trying to access admin routes (except login)
      if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
        router.push("/admin/login");
      }
    } else if (!isLoading && user && pathname === "/admin/login") {
      // If already logged in and on login page, redirect to dashboard
      router.push("/admin");
    }
  }, [isLoading, user, pathname, router]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Login failed. Please check your credentials.");
      }

      // Store token
      localStorage.setItem("token", result.data.token);
      setUser(result.data);
      
      // Navigate to dashboard
      router.push("/admin");
      
      return result.data;
    } catch (error: any) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/admin/login");
  }, [router]);

  const updateUser = useCallback((data: Partial<User>) => {
    setUser((prevUser) => {
      if (prevUser) {
        return { ...prevUser, ...data };
      }
      return prevUser;
    });
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (token) {
      await fetchUser(token);
    }
  }, [fetchUser]);

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error(
      "useAuth must be used within an AuthProvider. " +
      "Make sure your component is wrapped with AuthProvider in app/layout.tsx"
    );
  }
  return context;
}

// Hook to check if user is authenticated
export function useRequireAuth() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !user && !pathname.includes("/admin/login")) {
      router.push("/admin/login");
    }
  }, [user, isLoading, router, pathname]);

  return { user, isLoading, isAuthenticated: !!user };
}
