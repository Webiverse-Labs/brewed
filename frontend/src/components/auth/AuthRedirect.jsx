import { Navigate, useLocation } from "react-router-dom";

// Redirects legacy /login and /signup URLs straight to the Landing Page auth section while preserving redirect state.
function AuthRedirect({ mode }) {
  const location = useLocation();
  return <Navigate to={`/?auth=${mode}#auth`} replace state={location.state} />;
}

export default AuthRedirect;
