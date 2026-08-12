import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

// In dev, Vite proxies /api/* to the Express server (see vite.config.js),
// so relative paths work without CORS setup. In production, point this at
// wherever the API server is actually deployed.
const API_BASE = import.meta.env.VITE_API_BASE || "";

async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // send/receive the session cookie
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let data = {};
  try {
    data = await res.json();
  } catch {
    /* no body */
  }

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // On first load, ask the server if we already have a valid session cookie
  useEffect(() => {
    let cancelled = false;
    apiRequest("/api/me")
      .then(({ user }) => {
        if (!cancelled) setCurrentUser(user);
      })
      .catch(() => {
        /* not logged in — that's fine */
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function register({ name, email, password }) {
    const { user } = await apiRequest("/api/register", {
      method: "POST",
      body: { name, email, password },
    });
    setCurrentUser(user);
    return user;
  }

  async function login({ email, password }) {
    const { user } = await apiRequest("/api/login", {
      method: "POST",
      body: { email, password },
    });
    setCurrentUser(user);
    return user;
  }

  async function logout() {
    try {
      await apiRequest("/api/logout", { method: "POST" });
    } finally {
      setCurrentUser(null);
    }
  }

  const value = { currentUser, initializing, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
