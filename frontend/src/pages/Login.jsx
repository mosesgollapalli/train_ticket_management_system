import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";
import "./Login.css";
import LandingPageNavbar from "./LandingPageNavbar";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("USER");
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  const handleChange = (e) =>
    setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", credentials);
      toast.success("Login successful!");

      // Save JWT & role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      res.data.role === "ADMIN"
        ? navigate("/admin/dashboard")
        : navigate("/user/dashboard");
    } catch (err) {
      console.log(err);
      toast.error("Login failed! Please check your username and password."); // 👈 added
    }
  };

  return (
    <div>
      <LandingPageNavbar />
      <div className="form-container">
        <h2>Login</h2>

        <div className="role-tabs">
          <button
            className={role === "USER" ? "active" : ""}
            onClick={() => setRole("USER")}
          >
            User
          </button>
          <button
            className={role === "ADMIN" ? "active" : ""}
            onClick={() => setRole("ADMIN")}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={credentials.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account?{" "}
          <span className="link" onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;


