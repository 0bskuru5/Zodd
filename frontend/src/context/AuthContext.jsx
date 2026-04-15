import { createContext, useContext, useState, useEffect } from 'react';
import { setAuth, clearAuth, authApi } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const login = async (userData, authToken) => {
    setToken(authToken);
    setAuth(authToken, userData.role, logout);
    
    try {
      const { data } = await authApi.me();
      setUser({ ...data, role: userData.role });
    } catch (err) {
      setUser({ role: userData.role, full_name: 'User' });
    }
    return true;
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