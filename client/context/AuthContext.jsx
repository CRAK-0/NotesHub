import React, { useEffect } from "react";
import { createContext, useState } from "react";
import api from "../services/api.js";
import {
  loginUser,
  registerUser,
  logoutUser,
} from "../services/auth.service.js";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (userData) => {
    try {
      const response = await loginUser(userData);

      setUser(response.data.user);
      setIsAuthenticated(true);
      setLoading(false);
    } catch (error) {
      if (error.response) {
        console.log(error.response.data.message);
      } else {
        console.log("Network Error");
      }
      throw error;
    }
  };

  const checkAuth = async () => {
    try {
      const response = await api.get("/users/me");

      setUser(response.data.user);
      setIsAuthenticated(true);
    } catch (error) {
      console.log(error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      const response = await registerUser(userData);

      return response;
    } catch (error) {
      if (error.response) {
        console.log(error.response.data.message);
      } else {
        console.log("Network Error");
      }

      throw error;
    }
  };

  const logout = async () => {
    try {
      await logoutUser();

      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      if (error.response) {
        console.log(error.response.data.message);
      } else {
        console.log("Network Error");
      }

      throw error;
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };

export default AuthContext;
