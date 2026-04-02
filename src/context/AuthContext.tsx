import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearSession, getProgress, getSession, saveProgress, saveSession } from "../lib/storage";
import { inferCallCenter, validateAppLogin } from "../lib/auth";
import { UserProgress } from "../types";

type AuthContextValue = {
  user: UserProgress | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
  updateProgress: (next: UserProgress) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const defaultUser = (email: string): UserProgress => ({
  email,
  fullName: "QA Admin",
  callCenter: inferCallCenter(email),
  agentId: "HP-ADMIN-2026",
  points: 0,
  streak: 0,
  badges: [],
  quizHistory: [],
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const session = await getSession();
      const progress = await getProgress();
      if (session) {
        setUser(progress ?? defaultUser(session));
      }
      setLoading(false);
    })();
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    async login(email, password) {
      const ok = validateAppLogin(email, password);
      if (!ok) {
        return { ok: false, message: "Use the internal QA login you requested for this app." };
      }
      const current = (await getProgress()) ?? defaultUser(email);
      setUser(current);
      await saveSession(email);
      await saveProgress(current);
      return { ok: true };
    },
    async logout() {
      setUser(null);
      await clearSession();
    },
    async updateProgress(next) {
      setUser(next);
      await saveProgress(next);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
