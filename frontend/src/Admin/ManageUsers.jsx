import { useEffect, useState } from "react";
import api from "../utils/api";
import "./ManageUsers.css"

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      alert("User deleted");
      loadUsers(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };

  return (
 <div className="manage-users-page">
  <h2 className="manage-users-title">👥 Manage Users</h2>

  <table className="manage-users-table">
    <thead>
      <tr>
        <th>Username</th>
        <th>Email</th>
        <th>Role</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {users.length === 0 && (
        <tr>
          <td colSpan="5" className="no-users">
            No users found
          </td>
        </tr>
      )}

      {users.map((u) => (
        <tr key={u.id}>
          <td>{u.username}</td>
          <td>{u.email}</td>
          <td>{u.role}</td>
          <td>
            <button
              className="delete-user-btn"
              onClick={() => deleteUser(u.id)}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  );
};

export default ManageUsers;

