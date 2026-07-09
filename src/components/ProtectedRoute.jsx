import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { user } = useContext(AuthContext);

  // User login nahi hai
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Agar role diya gaya hai aur match nahi hua
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // Access Allowed
  return children;
}

export default ProtectedRoute;
