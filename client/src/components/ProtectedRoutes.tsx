import { useEffect, useState, type JSX } from "react";
import { Navigate } from "react-router";

const ProtectedRoutes = ({ children }: { children: JSX.Element }) => {
  const [isAuthonticated, setIsAuthenticated] = useState<boolean | null>(null);
  useEffect(() => {
    fetch("http://localhost:3000/is_valid", { credentials: "include" }).then(
      (res) => setIsAuthenticated(res.status == 200 ? true : false),
    );
  }, []);
  if (isAuthonticated == null) return <h1>Loading...</h1>;
  if (isAuthonticated == false) return <Navigate to="/signin" />;
  return children;
};

export default ProtectedRoutes;
