import React, { useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css"; // import CSS

const UserDashboard = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState({
    source: "",
    destination: "",
    date: ""
  });

  const [trains, setTrains] = useState([]);

  const handleChange = (e) => {
    setSearch({ ...search, [e.target.name]: e.target.value });
  };

  const searchTrains = async () => {
    const res = await api.get(
      `/user/search?source=${search.source}&destination=${search.destination}&date=${search.date}`
    );
    setTrains(res.data);
  };

  const selectTrain = (train) => {
    navigate("/user/book", { state: { train } });
  };

  return (
    <div className="user-dashboard-container">
      <h2 className="dashboard-title">Search Trains</h2>

      <div className="search-form">
        <input
          name="source"
          placeholder="Enter Source Station"
          value={search.source}
          onChange={handleChange}
          className="search-input"
        />
        <input
          name="destination"
          placeholder="Enter Destination Station"
          value={search.destination}
          onChange={handleChange}
          className="search-input"
        />
        <input
          type="date"
          name="date"
          value={search.date}
          onChange={handleChange}
          className="search-input"
        />
        <button className="btn-search" onClick={searchTrains}>
          Search
        </button>
      </div>

      <div className="train-table-container">
        <table className="train-table">
          <thead>
            <tr>
              <th>Train</th>
              <th>Route</th>
              <th>Date</th>
              <th>Seats</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((t) => (
              <tr key={t.id} className="train-row">
                <td>{t.trainName}</td>
                <td>{t.sourceStation} → {t.destinationStation}</td>
                <td>{t.date}</td>
                <td>{t.totalSeats}</td>
                <td>{t.farePerSeat}</td>
                <td>
                  <button
                    className="btn-select"
                    onClick={() => selectTrain(t)}
                  >
                    Select
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDashboard;
