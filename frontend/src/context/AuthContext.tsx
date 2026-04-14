'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, getRole, setToken, setRole, removeToken } from '@/lib/auth';
import { Role } from '@/lib/constants';

interface AuthContextType {
  token: string | null;
  role: Role | null;
  login: (token: string, role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setTokenState] = useState<string | null>(null);
  const [role, setRoleState] = useState<Role | null>(null);
  const router = useRouter();

  useEffect(() => {
    const savedToken = getToken();
    const savedRole = getRole() as Role;
    if (savedToken) {
      setTokenState(savedToken);
      setRoleState(savedRole);
      // Ensure cookie is in sync for middleware
      document.cookie = `accessToken=${savedToken}; path=/; max-age=86400; SameSite=Lax`;
    }
  }, []);

  const login = (newToken: string, newRole: Role) => {
    setToken(newToken);
    setRole(newRole);
    setTokenState(newToken);
    setRoleState(newRole);
    router.push('/dashboard');
  };

  const logout = () => {
    removeToken();
    setTokenState(null);
    setRoleState(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout, isAuthenticated: !!token && token !== 'null' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
