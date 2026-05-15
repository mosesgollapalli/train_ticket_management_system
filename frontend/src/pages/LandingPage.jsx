import React from "react";
import LandingPageNavbar from "./LandingPageNavbar";
import { FaTrain, FaClock, FaShieldAlt, FaTicketAlt } from "react-icons/fa";
import "./LandingPage.css"; // modular CSS

const LandingPage = () => {
  return (
    <div>
      <LandingPageNavbar />

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Train Ticket Booking System 🚆</h1>
        <p>Book your tickets easily, fast, and secure!</p>
      </section>

      {/* Feature Cards */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="cards">
          <div className="card">
            <FaClock className="icon" />
            <h3>Fast Booking</h3>
            <p>Reserve your train tickets in just a few clicks, saving time.</p>
          </div>
          <div className="card">
            <FaTrain className="icon" />
            <h3>Multiple Trains</h3>
            <p>Choose from hundreds of trains across the country with real-time availability.</p>
          </div>
          <div className="card">
            <FaTicketAlt className="icon" />
            <h3>Easy Ticket Management</h3>
            <p>View, cancel, and manage your tickets effortlessly from your account.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;




