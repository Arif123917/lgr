import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, message: "Email dan password wajib diisi." };
    }

    const fakeUser = {
      name: "Pengguna Demo",
      email,
      memberSince: "2026",
    };

    setUser(fakeUser);

    return { success: true };
  };

  const register = (name, email, password) => {
    if (!name || !email || !password) {
      return {
        success: false,
        message: "Nama, email, dan password wajib diisi.",
      };
    }

    const newUser = {
      name,
      email,
      memberSince: "2026",
    };

    setUser(newUser);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
