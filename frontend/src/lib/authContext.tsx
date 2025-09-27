"use client";

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { User, AuthContextType } from '@/types/interface';

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Thêm loading state

  // Kiểm tra token có hợp lệ không
  const isValidToken = (token: string): boolean => {
    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      
      // Kiểm tra expiration
      if (decoded.exp && decoded.exp < currentTime) {
        return false;
      }
      
      return true;
    } catch (error) {
      return false;
    }
  };

  // Lấy thông tin user từ token
  const getUserFromToken = (token: string): User | null => {
    try {
      const decoded = jwtDecode(token) as any;
      return {
        id: decoded.sub || decoded.id || decoded.identity,
        exp: decoded.exp,
        iat: decoded.iat,
        sub: decoded.sub,
      };
    } catch (error) {
      console.error("Invalid token format:", error);
      return null;
    }
  };

  // useEffect để khởi tạo user từ token khi component mount
  useEffect(() => {
    const initializeAuth = () => {
      const token = localStorage.getItem('access_token');
      if (token && isValidToken(token)) {
        const userData = getUserFromToken(token);
        if (userData) {
          setUser(userData);
        } else {
          localStorage.removeItem('access_token');
        }
      } else if (token) {
        // Token không hợp lệ, xóa khỏi localStorage
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
      setIsLoading(false); // Hoàn thành initialization
    };

    initializeAuth();
  }, []);

  const login = (token: string, refreshToken?: string) => {
    if (isValidToken(token)) {
      localStorage.setItem('access_token', token);
      if (refreshToken) {
        localStorage.setItem('refresh_token', refreshToken);
      }
      
      const userData = getUserFromToken(token);
      if (userData) {
        setUser(userData);
      }
    } else {
      console.error("Invalid token provided to login");
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading, // Export loading state
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook để sử dụng context một cách an toàn và gọn gàng
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};