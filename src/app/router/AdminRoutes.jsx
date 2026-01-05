import { Navigate } from "react-router";
import { useRole } from "../../hooks/useRole";

const AdminRoutes = ({ children }) => {
  const role = useRole();

  if (role === null) return null;
  if (role !== "admin") return <Navigate to="/unauthorized" />;

  return children;
};

export default AdminRoutes;
