import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    role: null, // 'farmer' or 'distributor'
  });

  const login = (username, role) => {
    setAuth({
      isAuthenticated: true,
      user: username,
      role: role,
    });
  };

  const logout = () => {
    setAuth({
      isAuthenticated: false,
      user: null,
      role: null,
    });
  };

  const register = (username, role) => {
    setAuth({
      isAuthenticated: true,
      user: username,
      role: role,
    });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
