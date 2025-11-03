import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { loggedInPatient } = useAuth();

  if (!loggedInPatient) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};
