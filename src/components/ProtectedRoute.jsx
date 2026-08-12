import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { currentUser, initializing } = useAuth();

  if (initializing) return null; // wait for the /api/me session check to finish

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
