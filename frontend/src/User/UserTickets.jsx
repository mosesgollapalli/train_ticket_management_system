import { useEffect, useState } from "react";
import api from "../utils/api";
import "./UserTickets.css";

export default function UserTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const res = await api.get("/user/tickets");

      const visibleTickets = res.data.filter(
        (t) =>
          t.booking?.status === "CONFIRMED" ||
          t.booking?.status === "CANCELLED"
      );

      setTickets(visibleTickets);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="user-tickets-container">
      <h2>🎟 My Tickets</h2>

      {tickets.length === 0 && (
        <p className="no-tickets">
          ❌ No confirmed or cancelled tickets found.
        </p>
      )}

      {tickets.map((t, index) => (
        <div className="ticket-card" key={index}>
          <h3>🚆 {t.train?.trainName}</h3>

          <p>
            <b>{t.train?.sourceStation}</b> ➡{" "}
            <b>{t.train?.destinationStation}</b>
          </p>

          <p><b>PNR:</b> {t.booking?.pnr}</p>
          {/* <p><b>Journey Date:</b> {t.booking?.journeyDate}</p> */}
          <p>
  <b>Journey Date:</b>{" "}
  {new Date(t.booking?.journeyDate).toLocaleDateString("en-IN")}
</p>


          {/* ✅ STATUS COLOR */}
          <p>
            <b>Status:</b>{" "}
            <span
              style={{
                color: t.booking?.status === "CANCELLED" ? "red" : "green",
                fontWeight: "bold"
              }}
            >
              {t.booking?.status}
            </span>
          </p>

          <hr />

          <h4>👥 Passengers</h4>
          <ul>
            {t.passengers?.map((p, idx) => (
              <li key={idx}>
                {p.name} | Age: {p.age} | Gender: {p.gender} | Berth: {p.berthNumber}
              </li>
            ))}
          </ul>

          <hr />

          <h4>💳 Payment</h4>
          <p><b>Amount:</b> ₹{t.payment?.amount}</p>
          <p><b>Mode:</b> {t.payment?.paymentMode}</p>
          <p>
            <b>Status:</b>{" "}
            <span
              style={{
                color: t.payment?.status === "FAILED" ? "red" : "green",
                fontWeight: "bold"
              }}
            >
              {t.payment?.status}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

