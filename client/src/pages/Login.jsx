import React from 'react'
import axios from "axios";
import { useState } from "react";
import {useNavigate} from "react-router-dom"
function Login() {
   const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/login",
      loginData
    );

    alert(res.data.message);
    if(res.data.message === "Login successful"){
      localStorage.setItem("isLoggedIn", "true")
      navigate("/Welcome");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name = 'email'
            onChange={handleChange}
            placeholder="Email"
            className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="password"
            placeholder="Password"
            name='password'
             onChange={handleChange}
            className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-500">
            Register
          </a>
        </p>
      </div>

    </div>
  );
}

export default Login;