import React, { createContext, useContext, useState } from 'react';
import { Patient } from '../types';
import { PATIENTS } from '../constants';

interface AuthContextType {
  loggedInPatient: Patient | null;
  login: (patientId: string, password?: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loggedInPatient, setLoggedInPatient] = useState<Patient | null>(null);

  const login = (patientId: string, password?: string) => {
    const foundPatient = PATIENTS.find(p => p.id === patientId && p.password === password);
    if (foundPatient) {
      setLoggedInPatient(foundPatient);
      return true;
    }
    return false;
  };

  const logout = () => {
    setLoggedInPatient(null);
  };

  return (
    <AuthContext.Provider value={{ loggedInPatient, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
