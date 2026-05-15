
import React from "react";
import { Link } from "react-router-dom";
import "./LandingPageNavbar.css"

const LandingPageNavbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">RailPass</div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/login">Sign In</Link>
        <Link to="/register">Sign Up</Link>
      </div>
    </nav>
  );
};

export default LandingPageNavbar;

