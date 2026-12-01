import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => sessionStorage.getItem('jwt_token') || null);
  const [username, setUsername] = useState(() => sessionStorage.getItem('username') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = sessionStorage.getItem('jwt_token');
    const storedUsername = sessionStorage.getItem('username');
    if (storedToken) {
      setToken(storedToken);
      setUsername(storedUsername || 'Admin');
    }
    setLoading(false);
  }, []);

  const login = (user, jwtToken) => {
    sessionStorage.setItem('jwt_token', jwtToken);
    sessionStorage.setItem('username', user);
    setToken(jwtToken);
    setUsername(user);
  };

  const logout = () => {
    sessionStorage.removeItem('jwt_token');
    sessionStorage.removeItem('username');
    setToken(null);
    setUsername(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, username, login, logout, isAuthenticated, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
