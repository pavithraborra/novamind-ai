import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { AuthState, User } from '../types';
import { LOCAL_STORAGE_KEYS, DEMO_CREDENTIALS } from '../constants';
import { generateId } from '../utils';

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  incrementPromptUsage: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USER: User = {
  id: 'demo-user-1',
  name: 'Pavithra',
  email: 'pavipavi26306@gmail.com',
  plan: 'pro',
  createdAt: new Date().toISOString(),
  usage: {
    promptsUsed: 12,
    promptsLimit: 50,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_USER);
    if (stored) {
      try {
        const user = JSON.parse(stored) as User;
        setState({ user, isAuthenticated: true, isLoading: false });
      } catch {
        setState({ user: DEMO_USER, isAuthenticated: true, isLoading: false });
      }
    } else {
      // Default to logged-in demo user for immediate experience
      localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(DEMO_USER));
      setState({ user: DEMO_USER, isAuthenticated: true, isLoading: false });
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const userObj: User = {
      id: generateId(),
      name,
      email,
      plan: 'pro',
      createdAt: new Date().toISOString(),
      usage: { promptsUsed: 1, promptsLimit: 50 },
    };
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(userObj));
    setState({ user: userObj, isAuthenticated: true, isLoading: false });
    return { success: true };
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const newUser: User = {
      id: generateId(),
      name,
      email,
      plan: 'pro',
      createdAt: new Date().toISOString(),
      usage: { promptsUsed: 0, promptsLimit: 50 },
    };
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(newUser));
    setState({ user: newUser, isAuthenticated: true, isLoading: false });
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_USER);
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setState((prev) => {
      if (!prev.user) return prev;
      const updated = { ...prev.user, ...updates };
      localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(updated));
      return { ...prev, user: updated };
    });
  }, []);

  const incrementPromptUsage = useCallback(() => {
    setState((prev) => {
      if (!prev.user) return prev;
      const updated = {
        ...prev.user,
        usage: {
          ...prev.user.usage,
          promptsUsed: prev.user.usage.promptsUsed + 1,
        },
      };
      localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_USER, JSON.stringify(updated));
      return { ...prev, user: updated };
    });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, updateUser, incrementPromptUsage }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
