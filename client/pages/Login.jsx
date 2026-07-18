import React, { useState } from "react";
import useAuth from "../hooks/useAuth.js";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setError("");

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const SubmitHandler = async (e) => {
    e.preventDefault();

    try {
      setError("");
      await login(formData);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      setError(error.response.data.message);
    }
  };

  return (
    <div className="bg-black h-screen w-screen flex justify-center items-center flex-col">
      <h1 className="text-white text-4xl mb-4">Login Form</h1>
      <form
        className="bg-blue-900 h-90 w-140 border-2 border-white rounded-2xl grid grid-rows-3 gap-1 p-8"
        onSubmit={SubmitHandler}
      >
        <div className="grid grid-cols-2">
          <h1 className="font-bold text-2xl text-white items-center flex">
            Enter Email :
          </h1>
          <input
            type="email"
            name="email"
            className="border-2 h-20 w-60 text-2xl text-white rounded-2xl"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="grid grid-cols-2">
          <h1 className="font-bold text-2xl text-white items-center flex">
            Enter Password :
          </h1>
          <input
            type="password"
            name="password"
            className="border-2 h-20 w-60 text-2xl text-white rounded-2xl"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="h-full w-full flex items-center justify-center flex-col">
          {error && (
            <p className="text-red-500 text-center text-2xl">{error}</p>
          )}
          <button
            className="h-20 w-50 bg-red-500 rounded-2xl border-2 border-white text-2xl text-white active:scale-95"
            type="submit"
          >
            Submit
          </button>
        </div>
      </form>
      <p className="text-white mt-4">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-400 hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;
