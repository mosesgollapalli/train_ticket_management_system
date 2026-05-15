import React, { useEffect, useState } from "react";
import api from "../utils/api";
import "./ManageTrains.css";
import { toast } from "react-toastify";

const ManageTrains = () => {
  const [trains, setTrains] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    trainNumber: "",
    trainName: "",
    sourceStation: "",
    destinationStation: "",
    arrivalTime: "",
    departureTime: "",
    date: "",
    totalSeats: "",
    farePerSeat:"",
    type: "",
  });

  // ================= FETCH =================
  const fetchTrains = async () => {
    const res = await api.get("/admin/trains");
    setTrains(res.data);
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ================= ADD / UPDATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/admin/trains/${editingId}`, formData);
      toast.success("Train updated");
    } else {
      await api.post("/admin/trains", formData);
      toast.success("Train added");
    }

    setEditingId(null);
    setFormData({
      trainNumber: "",
      trainName: "",
      sourceStation: "",
      destinationStation: "",
      arrivalTime: "",
      departureTime: "",
      date: "",
      totalSeats: "",
      farePerSeat:"",
      type: "",
    });

    fetchTrains();
  };

  // ================= EDIT =================
  const handleEdit = (t) => {
    setEditingId(t.id);
    setFormData({
      trainNumber: t.trainNumber,
      trainName: t.trainName,
      sourceStation: t.sourceStation,
      destinationStation: t.destinationStation,
      arrivalTime: t.arrivalTime,
      departureTime: t.departureTime,
      date: t.date,
      totalSeats: t.totalSeats,
      farePerSeat:t.farePerSeat,
      type: t.type,
    });
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (window.confirm("Delete this train?")) {
      await api.delete(`/admin/trains/${id}`);
      toast.success("Train deleted");
      fetchTrains();
    }
  };

  return (
    <div className="manage-trains-container">
      <h2>🚆 Manage Trains</h2>

      {/* ================= TABLE ================= */}
      <table className="train-table">
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Route</th>
            <th>Arrival</th>
            <th>Departure</th>
            <th>Date</th>
            <th>Seats</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {trains.map((t) => (
            <tr key={t.id}>
              <td>{t.trainNumber}</td>
              <td>{t.trainName}</td>
              <td>{t.sourceStation} → {t.destinationStation}</td>
              <td>{t.arrivalTime}</td>
              <td>{t.departureTime}</td>
              <td>{t.date}</td>
              <td>{t.totalSeats}</td>
              <td>{t.farePerSeat}</td>
              <td>{t.type}</td>
              <td>
                <button onClick={() => handleEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= FORM ================= */}
      <h3>{editingId ? "Update Train" : "Add Train"}</h3>

      <form className="train-form" onSubmit={handleSubmit}>
        <input name="trainNumber" value={formData.trainNumber} onChange={handleChange} placeholder="Train Number" required />
        <input name="trainName" value={formData.trainName} onChange={handleChange} placeholder="Train Name" required />
        <input name="sourceStation" value={formData.sourceStation} onChange={handleChange} placeholder="Source Station" required />
        <input name="destinationStation" value={formData.destinationStation} onChange={handleChange} placeholder="Destination Station" required />
        <input name="arrivalTime" value={formData.arrivalTime} onChange={handleChange} placeholder="Arrival Time" />
        <input name="departureTime" value={formData.departureTime} onChange={handleChange} placeholder="Departure Time" />
        <input type="date" name="date" value={formData.date} onChange={handleChange} />
        <input type="number" name="totalSeats" value={formData.totalSeats} onChange={handleChange} placeholder="Total Seats" />
<input
  type="number"
  name="farePerSeat"
  value={formData.farePerSeat}
  onChange={handleChange}
  placeholder="Fare Per Seat"
/>

        <input name="type" value={formData.type} onChange={handleChange} placeholder="Train Type (Express/Mail)" />

        <button type="submit">
          {editingId ? "Update Train" : "Add Train"}
        </button>
      </form>
    </div>
  );
};

export default ManageTrains;



