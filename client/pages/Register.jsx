import React, { useState } from "react";
import useAuth from "../hooks/useAuth.js";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setError("");

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const SubmitHandler = async (e) => {
    e.preventDefault();

    try {
      setError("");
      await register(formData);

      // After successful registration
      navigate("/");
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="bg-black h-screen w-screen flex justify-center items-center flex-col">
      <h1 className="text-white text-4xl mb-4">Register Form</h1>

      <form
        className="bg-blue-900 w-140 border-2 border-white rounded-2xl grid grid-rows-4 gap-4 p-8"
        onSubmit={SubmitHandler}
      >
        <div className="grid grid-cols-2">
          <h1 className="font-bold text-2xl text-white flex items-center">
            Username :
          </h1>

          <input
            type="text"
            name="username"
            className="border-2 h-20 w-60 text-2xl text-white rounded-2xl px-3"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2">
          <h1 className="font-bold text-2xl text-white flex items-center">
            Email :
          </h1>

          <input
            type="email"
            name="email"
            className="border-2 h-20 w-60 text-2xl text-white rounded-2xl px-3"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2">
          <h1 className="font-bold text-2xl text-white flex items-center">
            Password :
          </h1>

          <input
            type="password"
            name="password"
            className="border-2 h-20 w-60 text-2xl text-white rounded-2xl px-3"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col justify-center items-center">
          {error && (
            <p className="text-red-500 text-center text-2xl mb-2">{error}</p>
          )}

          <button
            className="h-20 w-50 bg-red-500 rounded-2xl border-2 border-white text-2xl text-white active:scale-95"
            type="submit"
          >
            Register
          </button>
        </div>
      </form>
      <p className="text-white mt-4">
        Already have an account?{" "}
        <Link to="/" className="text-blue-400 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
