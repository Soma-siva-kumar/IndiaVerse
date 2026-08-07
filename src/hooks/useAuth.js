import { useState, useEffect } from "react";

// Simple auth hook managing user login state in localStorage
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("indiaVerseUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("indiaVerseUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("indiaVerseUser");
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    logout,
  };
}
