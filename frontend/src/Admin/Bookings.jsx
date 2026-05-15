import React, { useEffect, useState } from "react";
import api from "../utils/api";
import "./Bookings.css"; // Don't forget to import the CSS

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const res = await api.get("/admin/trains/bookings");
    setBookings(res.data);
  };

  const viewPassengers = async (bookingId) => {
    const res = await api.get(
      `/admin/trains/bookings/${bookingId}/passengers`
    );
    setPassengers(res.data);
    setSelectedBooking(bookingId);
  };

  const confirmBooking = async (bookingId) => {
    const res = await api.put(`/admin/trains/bookings/${bookingId}/confirm`);
    alert(res.data);
    loadBookings();
  };

  return (
    <div className="bookings-container">
      <h2 className="bookings-title">Admin Booking Management</h2>

      <table className="bookings-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>User ID</th>
            <th>Train ID</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Confirm</th>
            <th>Passengers</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className="booking-row">
              <td>{b.id}</td>
              <td>{b.userId}</td>
              <td>{b.trainId}</td>
              <td>{b.totalSeats}</td>

              <td>
                <span
                  className={`booking-status ${
                    b.status === "CONFIRMED"
                      ? "status-confirmed"
                      : b.status === "PAID"
                      ? "status-paid"
                      : "status-cancelled"
                  }`}
                >
                  {b.status}
                </span>
              </td>

              <td>
                {b.status === "PAID" ? (
                  <button
                    className="btn-confirm"
                    onClick={() => confirmBooking(b.id)}
                  >
                    Confirm
                  </button>
                ) : (
                  "—"
                )}
              </td>

              <td>
                <button
                  className="btn-view"
                  onClick={() => viewPassengers(b.id)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedBooking && (
        <div className="passengers-section">
          <h3 className="passengers-title">
            Passengers (Booking #{selectedBooking})
          </h3>
          <ul className="passengers-list">
            {passengers.map((p) => (
              <li key={p.id} className="passenger-item">
                {p.name} | Age: {p.age} | Gender: {p.gender} | Berth:{" "}
                {p.berthNumber}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Bookings;


