import React, { createContext, useContext, useState } from 'react';
import { mockCurrentUser } from '../data/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Start with null (not logged in) or mockCurrentUser for fast testing
  const [user, setUser] = useState(null);

  // Login handler
  const login = (email, role) => {
    setUser({
      ...mockCurrentUser,
      email: email,
      role: role,
      name:
        role === 'student'
          ? 'Ishan Sharma'
          : role === 'recruiter'
          ? 'Sarah Jenkins (Nexus Tech)'
          : role === 'institution'
          ? 'Dr. Rajesh Rao (NIT Dean)'
          : 'Prof. Ananya Sen (Academic Lead)',
      isVerified: role === 'student' ? true : true, // Set false to test KYC gate
    });
  };

  // Register handler
  const register = (formData) => {
    setUser({
      id: 'usr_' + Date.now(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      isVerified: formData.role === 'student', // Non-students require verification
      verifiedSkills: formData.role === 'student' ? [] : undefined,
      college: formData.college || 'National Institute of Technology',
      department: formData.department || 'Computer Science',
      cgpa: 8.5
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