import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password, role) => {
    setUser({
      id: 'usr_' + Date.now(),
      email: email,
      role: role,
      name: email.split('@')[0],
      isVerified: true
    });
  };

  const register = (formData) => {
    setUser({
      id: 'usr_' + Date.now(),
      name: formData.name,
      dob: formData.dob,
      email: formData.email,
      role: formData.role,
      isVerified: formData.role === 'student'
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);