import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Jab tak backend se check ho raha hai, tab tak redirect mat karo
  if (loading) {
    return <p>Checking login status...</p>;
  }

  // Agar user logged in nahi hai -> seedha /login page par bhej do
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Agar user logged in hai -> jo page usne maanga tha wo dikha do
  return children;
};

export default ProtectedRoute;