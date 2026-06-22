import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Navigate } from "react-router-dom";


function ProtectedRoute({ children }) {
  const { accessToken, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!accessToken) {
	return <Navigate to="/login" />;
	}

  return children;
}

export default ProtectedRoute;