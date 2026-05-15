import React from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Welcome Admin 👋</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          🚆
          <h2>Manage Trains</h2>
          <p>View and edit train details</p>
        </div>

        <div className="dashboard-card">
          📊
          <h2>Bookings</h2>
          <p>View passenger bookings</p>
        </div>

        <div className="dashboard-card">
          👤
          <h2>Users</h2>
          <p>Manage registered users</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

