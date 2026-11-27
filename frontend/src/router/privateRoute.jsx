import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("cesl_token");
  const user = JSON.parse(localStorage.getItem("cesl_user") || "null");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
