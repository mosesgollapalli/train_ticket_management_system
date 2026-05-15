import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { toast } from "react-toastify";
import "./Register.css";
import LandingPageNavbar from "./LandingPageNavbar";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("USER");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    fullName: "",
    email: "",
    mobile: "",
    dateOfBirth: "",
    gender: "",
    idProofType: "",
    idProofNumber: "",
    employeeId: "",
    department: "",
    designation: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", { ...formData, role });
      toast.success("Registration successful!");
      navigate("/login");
    } catch (err) {
      console.log(err);
      toast.error("Registration failed! Please check the details.");
    }
  };

  return (
    <div>
      <LandingPageNavbar />
      <div className="form-container">
        <h2>Register as {role}</h2>

        {/* Role tabs */}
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

        <form onSubmit={handleRegister}>
          {/* User/Admin Inputs */}
          <div className="form-group">
            <label>User Name</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your User Name"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Mobile</label>
            <input
              type="text"
              name="mobile"
              placeholder="Enter your Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>

          {role === "USER" && (
            <>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select your Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>ID Proof Type</label>
                <input
                  type="text"
                  name="idProofType"
                  placeholder="Enter ID Proof Type (e.g., Passport)"
                  value={formData.idProofType}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>ID Proof Number</label>
                <input
                  type="text"
                  name="idProofNumber"
                  placeholder="Enter your ID Proof Number"
                  value={formData.idProofNumber}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {role === "ADMIN" && (
            <>
              <div className="form-group">
                <label>Employee ID</label>
                <input
                  type="text"
                  name="employeeId"
                  placeholder="Enter your Employee ID"
                  value={formData.employeeId}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  placeholder="Enter your Department"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Designation</label>
                <input
                  type="text"
                  name="designation"
                  placeholder="Enter your Designation"
                  value={formData.designation}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <button type="submit">Register</button>
        </form>

        <p>
          Already have an account?{" "}
          <span className="link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;


