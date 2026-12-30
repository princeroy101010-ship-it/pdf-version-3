"use client";

import { createContext, useContext } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  return <AuthContext.Provider value={null}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
    login: async () => {},
    register: async () => {},
    logout: async () => {},
    logoutAll: async () => {},
    refreshUser: async () => null,
    setUser: () => {},
  };
}
