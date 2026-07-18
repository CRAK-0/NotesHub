import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import DashBoard from "../pages/DashBoard.jsx";
import React from "react";
import ProtectedRoute from "../context/ProtectedRoute.jsx";
import PublicRoute from "../context/PublicRoute.jsx";

const App = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashBoard />} />
      </Route>
    </Routes>
  );
};

export default App;
