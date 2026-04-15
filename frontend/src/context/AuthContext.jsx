import { createContext, useContext, useState, useEffect } from 'react';
import { setAuth, clearAuth } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On mount, check if we have auth data (could be from session storage for page refresh)
    // In production, this would come from httpOnly cookie validation
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    setAuth(authToken, userData.role, logout);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    clearAuth();
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user && !!token,
    isSuperAdmin: user?.role === 'super_admin',
    isTester: user?.role === 'tester',
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};