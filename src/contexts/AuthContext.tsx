/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (email: string, name: string, role: 'user' | 'admin') => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  resetPassword: (email: string, newPassword: string) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for session
    const savedUser = localStorage.getItem('bookhub_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Initialize users pool if not exists (seed data)
    const usersPool = localStorage.getItem('bookhub_users_pool');
    if (!usersPool) {
      const initialUsers: User[] = [
        { 
          id: 'admin-1', 
          email: 'admin@bookhub.com', 
          name: 'Quản trị viên', 
          role: 'admin', 
          password: 'Admin123',
          joinedAt: '2024-01-01T00:00:00Z' 
        },
        { 
          id: 'user-1', 
          email: 'user@example.com', 
          name: 'Nguyễn Văn A', 
          role: 'user', 
          password: 'password123',
          joinedAt: '2024-02-01T00:00:00Z' 
        }
      ];
      localStorage.setItem('bookhub_users_pool', JSON.stringify(initialUsers));
    } else {
      // Force update admin password to Admin123 if it's still 'admin'
      const parsedPool: User[] = JSON.parse(usersPool);
      const adminIndex = parsedPool.findIndex(u => u.email === 'admin@bookhub.com' && u.password === 'admin');
      if (adminIndex !== -1) {
        parsedPool[adminIndex].password = 'Admin123';
        localStorage.setItem('bookhub_users_pool', JSON.stringify(parsedPool));
      }
    }

    // Initialize orders pool if not exists
    const ordersPool = localStorage.getItem('bookhub_orders');
    if (!ordersPool) {
      const initialOrders = [
        { 
          id: '#ORD-782', 
          userEmail: 'user@example.com', 
          date: '2024-04-21', 
          total: 450000, 
          status: 'Đã giao',
          items: [{ title: 'Đắc Nhân Tâm', quantity: 1, price: 120000 }] 
        },
        { 
          id: '#ORD-781', 
          userEmail: 'user@example.com', 
          date: '2024-04-15', 
          total: 125000, 
          status: 'Đang xử lý',
          items: [{ title: 'Nhà Giả Kim', quantity: 1, price: 125000 }] 
        }
      ];
      localStorage.setItem('bookhub_orders', JSON.stringify(initialOrders));
    }

    setIsLoading(false);
  }, []);

  const login = async (email: string, password?: string) => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const usersPool: User[] = JSON.parse(localStorage.getItem('bookhub_users_pool') || '[]');
    const matchedUser = usersPool.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && 
      u.password === password
    );

    if (matchedUser) {
      setUser(matchedUser);
      localStorage.setItem('bookhub_user', JSON.stringify(matchedUser));
      return true;
    }
    return false;
  };

  const register = async (email: string, name: string, role: 'user' | 'admin', password?: string) => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const usersPool: User[] = JSON.parse(localStorage.getItem('bookhub_users_pool') || '[]');
    
    if (usersPool.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return false; // User already exists
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      password,
      joinedAt: new Date().toISOString(),
    };

    const newPool = [...usersPool, newUser];
    localStorage.setItem('bookhub_users_pool', JSON.stringify(newPool));
    
    // Auto login
    setUser(newUser);
    localStorage.setItem('bookhub_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bookhub_user');
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('bookhub_user', JSON.stringify(updatedUser));

    // Update users pool
    const usersPool: User[] = JSON.parse(localStorage.getItem('bookhub_users_pool') || '[]');
    const newPool = usersPool.map(u => u.id === user.id ? updatedUser : u);
    localStorage.setItem('bookhub_users_pool', JSON.stringify(newPool));
  };

  const resetPassword = async (email: string, newPassword: string) => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const usersPool: User[] = JSON.parse(localStorage.getItem('bookhub_users_pool') || '[]');
    const userIndex = usersPool.findIndex(u => u.email.toLowerCase() === email.toLowerCase());

    if (userIndex !== -1) {
      usersPool[userIndex].password = newPassword;
      localStorage.setItem('bookhub_users_pool', JSON.stringify(usersPool));
      
      // If the resetting user is the currently logged in user, update their session too
      if (user && user.email.toLowerCase() === email.toLowerCase()) {
        const updatedUser = { ...user, password: newPassword };
        setUser(updatedUser);
        localStorage.setItem('bookhub_user', JSON.stringify(updatedUser));
      }
      
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, resetPassword, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
