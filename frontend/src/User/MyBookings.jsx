import React, { useEffect, useState } from "react";
import api from "../utils/api";
import "./MyBookings.css";

const MyBookings = () => {
  const [tickets, setTickets] = useState([]);

  const loadBookings = async () => {
    try {
      const res = await api.get("/user/tickets");
      setTickets(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this ticket?")) return;

    try {
      await api.delete(`/user/bookings/${bookingId}/cancel`);
      alert("✅ Ticket cancelled successfully");
      loadBookings();
    } catch (err) {
      alert(err.response?.data || "❌ Cancellation failed");
    }
  };

  return (
    <div className="my-bookings-container">
      <h2>📖 My Bookings</h2>

      {tickets.length === 0 && <p>No bookings found</p>}

      {tickets.map((t, i) => (
        <div className="booking-card" key={i}>
          <h3>🚆 {t.train?.trainName}</h3>
          <p>
            {t.train?.sourceStation} → {t.train?.destinationStation}
          </p>

          <p><b>PNR:</b> {t.booking?.pnr}</p>

          {/* ✅ STATUS UI */}
          <p>
            <b>Status:</b>{" "}
            <span className={t.booking?.status === "CANCELLED" ? "cancelled" : ""}>
              {t.booking?.status}
            </span>
          </p>

          <h4>👥 Passengers</h4>
          <ul>
            {t.passengers?.map((p, idx) => (
              <li key={idx}>
                {p.name} | {p.gender} | Age: {p.age} | Berth: {p.berthNumber}
              </li>
            ))}
          </ul>

          <h4>💳 Payment</h4>
          {t.payment ? (
            <>
              <p>₹{t.payment.amount}</p>
              <p>{t.payment.paymentMode}</p>
              <p>{t.payment.status}</p>
            </>
          ) : (
            <p>Payment Pending</p>
          )}

          {/* ❌ CANCEL BUTTON */}
          {(t.booking?.status === "PAID" ||
            t.booking?.status === "CONFIRMED") && (
            <button
              className="cancel-btn"
              onClick={() => cancelBooking(t.booking.id)}
            >
              Cancel Ticket
            </button>
          )}

          {/* 🚫 CANCELLED MESSAGE */}
          {t.booking?.status === "CANCELLED" && (
            <p style={{ color: "red", fontWeight: "bold" }}>
              ❌ Ticket Cancelled
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyBookings;



