import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

// Context create kar rahe hain (global store jaisa)
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Current logged-in user ka data
  const [loading, setLoading] = useState(true); // Jab tak /auth/me check ho raha hai

  // Page refresh hote hi backend se poochho: "Kya mere paas valid cookie hai?"
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch (error) {
        // Agar 401 aaya matlab user logged in nahi hai
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Logout helper function
  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook taaki kisi bhi component mein useAuth() likh kar user nikaal sakein
export const useAuth = () => useContext(AuthContext);
