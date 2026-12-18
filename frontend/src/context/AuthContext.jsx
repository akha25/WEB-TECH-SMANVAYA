import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from '../api';

const AuthContext = createContext();

const localHostnames = new Set(['localhost', '127.0.0.1', '[::1]']);
const authAvailable = Boolean(import.meta.env.VITE_API_URL) || localHostnames.has(window.location.hostname);
const requireAuthApi = () => {
  if (!authAvailable) throw new Error('Sign-in is not available on the hosted demo.');
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (authAvailable && token) {
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async (token) => {
    try {
      const res = await axios.get(`/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
    } catch (err) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    requireAuthApi();
    const res = await axios.post(`/auth/login`, { email, password });
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (userData) => {
    requireAuthApi();
    const res = await axios.post(`/auth/register`, userData);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const updateProfile = async (updates) => {
    requireAuthApi();
    const token = localStorage.getItem('token');
    const res = await axios.patch(`/auth/profile`, updates, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUser(res.data);
    return res.data;
  };

  return (
    <AuthContext.Provider value={{ user, loading, authAvailable, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
