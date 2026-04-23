import { AuthContextType, User } from "@/types";
import {
  getSession,
  removeSession,
  saveSession
} from "@/util/sessionStorage.util";
import { getUsers, saveUsers } from "@/util/userStorage.util";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadSession();
  }, []);

  const loadSession = async () => {
    try {
      const session = await getSession();

      if (!session) return;

      setUser(session);
    } catch (error) {
      console.log("Failed to load session:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    const users = await getUsers();
    const key = email.toLowerCase();

    if (users && users[key]) {
      throw new Error(
        "User already exists. Please login or use a different email."
      );
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      name
    };

    users[key] = {
      user: newUser,
      password
    };

    await Promise.all([saveSession(newUser), saveUsers(users)]);
    setUser(newUser);
  };

  const login = async (email: string, password: string) => {
    const users = await getUsers();
    const key = email.toLowerCase();

    if (!users || !users[key]) {
      throw new Error("User not found. Please check your email and try again.");
    }

    if (users[key].password !== password) {
      throw new Error("User credentials are incorrect. Please try again.");
    }

    await saveSession(users[key].user);
    setUser(users[key].user);
  };

  const logout = async () => {
    await removeSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
