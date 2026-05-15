import React from "react";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import "./AdminNavbar.css";

const AdminNavbar = () => {

  return (
    <nav className="admin-navbar">
      {/* Logo / Title */}
      <div className="app-logo"> 🚆RailPass </div>
      {/* Navigation Links */}
      <ul className="admin-links">
        <li>
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/manage-trains" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            Manage Trains
          </NavLink>
        </li>
                <li>
          <NavLink to="/admin/manage-users" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            Manage Users
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/manage-bookings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            Bookings
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" } >
            <FaUser /> 
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default AdminNavbar;


