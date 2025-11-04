import React, { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("gp_token") || null);
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("gp_user");
    return raw ? JSON.parse(raw) : null;
  });

  const login = (t, u) => {
    setToken(t);
    localStorage.setItem("gp_token", t);
    if (u) {
      setUser(u);
      localStorage.setItem("gp_user", JSON.stringify(u));
    }
  };
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("gp_token");
    localStorage.removeItem("gp_user");
  };

  return (
    <AuthCtx.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  return useContext(AuthCtx);
}
