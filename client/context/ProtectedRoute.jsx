import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const { loading } = useAuth();
  if (loading) {
    return (
      <div className="h-screen w-screen text-4xl font-bold bg-black text-white flex justify-center items-center">
        <p>Loading...</p>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
