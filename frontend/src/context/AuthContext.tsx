import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, getToken, clearToken, type User } from '../utils/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<any>;
  register: (name: string, email: string, password?: string) => Promise<any>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  changePassword: (data: any) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      const token = getToken();
      if (token) {
        try {
          const loggedInUser = await api.auth.me();
          setUser(loggedInUser);
        } catch (e) {
          console.error('Failed to load user with stored token:', e);
          clearToken();
        }
      }
      setIsLoading(false);
    };

    fetchMe();
  }, []);

  const login = async (email: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.auth.login({ email, password: password || 'password' });
      setUser(res.user);
      return res.user;
    } catch (e) {
      setIsLoading(false);
      throw e;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password?: string) => {
    setIsLoading(true);
    try {
      const res = await api.auth.register({
        name,
        email,
        password: password || 'password',
        phone: '',
        password_confirmation: password || 'password'
      });
      setUser(res.user);
      return res.user;
    } catch (e) {
      setIsLoading(false);
      throw e;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await api.auth.logout();
    } catch (e) {
      console.error('Logout failed on server:', e);
    } finally {
      setUser(null);
      clearToken();
      setIsLoading(false);
    }
  };

  const updateProfile = async (data: any) => {
    const updatedUser = await api.auth.updateProfile(data);
    setUser(updatedUser);
  };

  const changePassword = async (data: any) => {
    await api.auth.changePassword(data);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout, 
      updateProfile, 
      changePassword, 
      isLoading 
    }}>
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
