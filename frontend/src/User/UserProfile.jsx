import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./UserProfile.css"

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/user/profile");
      setUser(res.data);
    } catch (err) {
      console.error(err);
      alert("Session expired. Please login again.");
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  if (loading) return <h3>Loading profile...</h3>;

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "40px auto",
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 8,
      }}
    >
      <h2>👤 User Profile</h2>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Full Name:</b> {user.fullName}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Mobile:</b> {user.mobile}</p>
      <p><b>Gender:</b> {user.gender}</p>
      <p><b>Date of Birth:</b> {user.dateOfBirth}</p>
      <p><b>Role:</b> {user.role}</p>

      <hr />

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#e74c3c",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default UserProfile;

