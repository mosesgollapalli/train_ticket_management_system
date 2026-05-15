import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import "./UserNavbar.css";

const UserNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🔐 remove token (change key if different)
    localStorage.removeItem("token");
    // 👉 redirect to login page
    navigate("/login");
  };

  return (
    <nav className="user-navbar">
      {/* Logo / Title */}
      <div className="user-logo"> 🚆RailPass </div>
      {/* Navigation Links */}
      <ul className="user-links">
        <li>
          <NavLink to="/user/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/user/my-bookings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            My Bookings
          </NavLink>
        </li>
        <li>
          <NavLink to="/user/tickets" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            View Tickets
          </NavLink>
        </li>
        
                 <li> <NavLink to="/user/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
                    <FaUser /> 
                  </NavLink>
                </li>

      </ul>
    </nav>
  );
};

export default UserNavbar;
