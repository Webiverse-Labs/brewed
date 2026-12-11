import { Navigate, useLocation } from "react-router-dom";
import Loader from "../ui/Loader.jsx";
import UserLayout from "./UserLayout.jsx";
import LandingPage from "../../pages/LandingPage.jsx";
import { useAuth } from "../../hooks/useAuth.js";

// Serves the public Brewed Landing Page to logged-out visitors at "/", while keeping
// all signed-in user routes inside one shared UserLayout without remounting on navigation.
function UserShell() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader fullScreen />;
  if (!user) {
    if (location.pathname === "/") return <LandingPage />;
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (user.role === "admin") return <Navigate to="/admin" replace />;
  return <UserLayout />;
}

export default UserShell;
