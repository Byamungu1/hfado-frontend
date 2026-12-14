import type { User } from '../interface/types';
import {   authService } from '../services/authService';

import { useRouter } from '../router';
import * as SecureStore from '../utils/storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const KEYS = {
  accessToken: 'access_token',
  refreshToken: 'refresh_token',
  user: 'user',
  sellerProfile: 'seller_profile',
  loginRole: 'login_role'
} as const;

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginRole: string;
  refetchLoginRole: () => void;
  saveLoginRole: (role: 'staff' | 'admin') => Promise<void>;
  saveSession: (access: string, refresh: string) => Promise<void>;
  refreshUserProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loginRole, setLoginRole] = useState<'staff' | 'admin'>('staff')
  const router = useRouter();

  // Load saved session on boot
  useEffect(() => {
    const loadStoredSession = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync(KEYS.accessToken);
        const storedUserJson = await SecureStore.getItemAsync(KEYS.user);

        if (storedToken) setToken(storedToken);
        if (storedUserJson) setUser(JSON.parse(storedUserJson));

      } catch (error) {
        console.error('Failed to load session:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadStoredSession();
  }, []);



  const refreshUserProfile = useCallback(async () => {
    try {
      const response = await authService.getCurrentUser();
      const userData: User = response;
      setUser(userData);
      await SecureStore.setItemAsync(KEYS.user, JSON.stringify(userData));
    } catch (error) {
      console.error('Failed to refresh user profile:', error);
    }
  }, []);

  // Saves tokens, updates token state, then fetches + stores full user profile
  const saveSession = useCallback(async (access: string, refresh: string) => {
    await SecureStore.setItemAsync(KEYS.accessToken, access);
    await SecureStore.setItemAsync(KEYS.refreshToken, refresh);

    console.log('Saved Credetails', await SecureStore.getItem(KEYS.accessToken))
    setToken(access);
    await refreshUserProfile();
  }, [refreshUserProfile]);

  const saveLoginRole = useCallback(async (role: 'admin' | 'staff') => {
    await SecureStore.setItemAsync(KEYS.loginRole, role);
    setLoginRole(role);
  }, [])

  const refetchLoginRole = useCallback(async () => {
    const newLoginRole = await SecureStore.getItemAsync(KEYS.loginRole) || 'staff'
    setLoginRole(newLoginRole as 'admin' | 'staff')
  }, [])

  const logout = useCallback(async () => {
    try {
      await SecureStore.deleteItemAsync(KEYS.accessToken);
      await SecureStore.deleteItemAsync(KEYS.refreshToken);
      await SecureStore.deleteItemAsync(KEYS.user);
      setToken(null);
      setUser(null);
      router.replace('/login');
    } catch (erro: any) {
      alert('Failed to logout')
    }

  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!token,
      isLoading,
      loginRole,
      refetchLoginRole,
      saveLoginRole,
      saveSession,
      refreshUserProfile,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useGlobalContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useGlobalContext must be used inside AuthProvider');
  return context;
};