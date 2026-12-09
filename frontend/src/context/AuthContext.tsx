import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/user";
import * as authService from "../api/auth-service";
import { getStatus } from "../api/client";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token yoksa kontrol edilecek bir şey yok: loading baştan false
  const [loading, setLoading] = useState(() => localStorage.getItem("token") !== null);

  // Sayfa açılınca: token varsa /auth/me'ye sor
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    authService.getCurrentUser()
      .then((me) => setUser(me))
      .catch((err) => {
        // 401: token'ın süresi dolmuş → sil
        if (getStatus(err) === 401) localStorage.removeItem("token");
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const { token, user } = await authService.login(email, password);
    localStorage.setItem("token", token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("AuthProvider yok");
  return value;
}
