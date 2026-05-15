import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api"; // axios instance with JWT
import "./AdminProfile.css";

const AdminProfile = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Fetch Admin Profile
  useEffect(() => {
    loadAdminProfile();
  }, []);

  const loadAdminProfile = async () => {
    try {
      const res = await api.get("/admin/profile");
      setAdmin(res.data);
    } catch (err) {
      console.error(err);
      // token invalid → logout
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  if (loading) return <h3>Loading profile...</h3>;

  if (!admin) return <h3>Admin not found</h3>;

  return (
   <div className="admin-profile-page">
  <h2 className="admin-profile-title">👮 Admin Profile</h2>

  <div className="admin-profile-card">
    <p><b>Username:</b> {admin.username}</p>
    <p><b>Full Name:</b> {admin.fullName}</p>
    <p><b>Email:</b> {admin.email}</p>
    <p><b>Mobile:</b> {admin.mobile}</p>
    <p><b>Role:</b> {admin.role}</p>

    <hr className="admin-divider" />

    <p><b>Employee ID:</b> {admin.employeeId}</p>
    <p><b>Department:</b> {admin.department}</p>
    <p><b>Designation:</b> {admin.designation}</p>

    <button className="admin-logout-btn" onClick={handleLogout}>
      🚪 Logout
    </button>
  </div>
</div>

  );
};

export default AdminProfile;
