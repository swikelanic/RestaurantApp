// src/context/AuthContext.tsx
import React, { createContext, useState, useEffect, ReactNode } from "react";
import { auth } from "../firebase/config";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateEmail as fbUpdateEmail,
  updatePassword as fbUpdatePassword,
  User,
  UserCredential,
} from "firebase/auth";

// 🔹 Context type
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserCredential>;
  register: (email: string, password: string) => Promise<UserCredential>;
  logout: () => Promise<void>;
  updateUserEmail: (email: string) => Promise<void>;
  updateUserPassword: (password: string) => Promise<void>;
}

// 🔹 Default context
export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => { throw new Error("login not implemented"); },
  register: async () => { throw new Error("register not implemented"); },
  logout: async () => { throw new Error("logout not implemented"); },
  updateUserEmail: async () => { throw new Error("updateUserEmail not implemented"); },
  updateUserPassword: async () => { throw new Error("updateUserPassword not implemented"); },
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // 🔹 Login
  const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential;
    } catch (err: any) {
      throw new Error(err.message || "Failed to login");
    }
  };

  // 🔹 Register
  const register = async (email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return userCredential;
    } catch (err: any) {
      throw new Error(err.message || "Failed to register");
    }
  };

  // 🔹 Logout
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err: any) {
      throw new Error(err.message || "Failed to logout");
    }
  };

  // 🔹 Update email
  const updateUserEmail = async (email: string) => {
    if (!auth.currentUser) throw new Error("No user logged in");
    try {
      await fbUpdateEmail(auth.currentUser, email);
    } catch (err: any) {
      throw new Error(err.message || "Failed to update email");
    }
  };

  // 🔹 Update password
  const updateUserPassword = async (password: string) => {
    if (!auth.currentUser) throw new Error("No user logged in");
    try {
      await fbUpdatePassword(auth.currentUser, password);
    } catch (err: any) {
      throw new Error(err.message || "Failed to update password");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUserEmail,
        updateUserPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
