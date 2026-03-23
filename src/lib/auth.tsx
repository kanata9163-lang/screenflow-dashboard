"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  email: string;
  name: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => false,
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

// Demo accounts
const DEMO_ACCOUNTS: Record<string, { password: string; name: string }> = {
  "admin@screenflow.app": { password: "admin", name: "Admin" },
  "demo@screenflow.app": { password: "demo", name: "Demo User" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for existing session
    const saved = localStorage.getItem("screenflow_user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {}
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Check demo accounts
    const account = DEMO_ACCOUNTS[email];
    if (account && account.password === password) {
      const u: User = { email, name: account.name };
      setUser(u);
      localStorage.setItem("screenflow_user", JSON.stringify(u));
      return true;
    }

    // Also allow any email with password "screenflow"
    if (password === "screenflow") {
      const name = email.split("@")[0];
      const u: User = { email, name: name.charAt(0).toUpperCase() + name.slice(1) };
      setUser(u);
      localStorage.setItem("screenflow_user", JSON.stringify(u));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("screenflow_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
