import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from '@/components/ui/use-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const login = (userData, password) => {
    let userWithRole = null;

    if (userData.email === 'director@purdue.edu' && password === 'PasswordTest') {
      userWithRole = { ...userData, role: 'admin' };
    } else if (userData.email.endsWith('.edu') && !password) {
      userWithRole = { ...userData, role: 'athlete' };
    } else if (userData.email.includes('director@')) {
       toast({
        title: 'Invalid Credentials',
        description: 'Please check your email and password.',
        variant: 'destructive',
      });
      return false;
    } else {
       userWithRole = { ...userData, role: 'athlete' };
    }

    if (userWithRole) {
      localStorage.setItem('user', JSON.stringify(userWithRole));
      setUser(userWithRole);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};