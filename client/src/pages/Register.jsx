import React from 'react'
import axios from "axios";
import { useState } from 'react';
import {useNavigate} from "react-router-dom"
function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // YAHAN likho
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(formData);

    try {
      const res = await axios.post(
        "http://localhost:5000/register",
        formData
      );

      alert(res.data.message);
 if(res.data.message === "register successfully"){
  localStorage.setItem("isLoggedIn", "true")
      navigate("/Welcome");
    }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        <form onSubmit={handleSubmit}>
          <input
          onChange={handleChange}
            type="text"
            name='name'
            placeholder="Name"
            className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
          onChange={handleChange}
            type="email"
             name='email'
            placeholder="Email"
            className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
          onChange={handleChange}
            type="password"
            name='password'
            placeholder="Password"
            className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button  type = "submit" className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
            Register
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-500">
            Login
          </a>
        </p>
      </div>

    </div>
  );
}

export default Register;
