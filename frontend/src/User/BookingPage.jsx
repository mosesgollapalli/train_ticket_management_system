import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import "./BookingPage.css"

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const train = location.state.train;

  const [seats, setSeats] = useState(1);
  const [passengers, setPassengers] = useState([
    { name: "", age: "", gender: "", berthPreference: "" },
  ]);

  const handlePassengerChange = (index, e) => {
    const list = [...passengers];
    list[index][e.target.name] = e.target.value;
    setPassengers(list);
  };

  const addPassenger = () => {
    setPassengers([...passengers, { name: "", age: "", gender: "", berthPreference: "" }]);
  };

  const submitBooking = async () => {
    try {
      const bookingRes = await api.post("/user/bookings", {
        trainId: train.id,
        journeyDate: train.date,
        totalSeats: seats,
      });

      const bookingId = bookingRes.data.id;

      await api.post(`/user/bookings/${bookingId}/passengers`, passengers);

      navigate("/user/payment", { state: { bookingId } });
    } catch (err) {
      console.error(err);
      if (err.response) {
        alert(`Booking Failed ❌: ${err.response.status} - ${err.response.data.message || err.response.statusText}`);
      } else {
        alert("Booking Failed ❌: Network error or server down");
      }
    }
  };

  return (
    <div className="booking-page">
      <h2 className="booking-title">Booking for {train.trainName}</h2>

      <div className="booking-seats">
        <label className="booking-label">Total Seats:</label>
        <input
          className="booking-input booking-seats-input"
          type="number"
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
        />
      </div>

      <h3 className="passenger-section-title">Passenger Details</h3>

      {passengers.map((p, i) => (
        <div key={i} className="passenger-form">
          <input
            className="passenger-input passenger-name"
            name="name"
            placeholder="Name"
            onChange={(e) => handlePassengerChange(i, e)}
          />
          <input
            className="passenger-input passenger-age"
            name="age"
            placeholder="Age"
            onChange={(e) => handlePassengerChange(i, e)}
          />
          <input
            className="passenger-input passenger-gender"
            name="gender"
            placeholder="Gender"
            onChange={(e) => handlePassengerChange(i, e)}
          />
          <input
            className="passenger-input passenger-berth"
            name="berthPreference"
            placeholder="Berth Preference"
            onChange={(e) => handlePassengerChange(i, e)}
          />
        </div>
      ))}

      <button className="add-passenger-btn" onClick={addPassenger}>
        Add Passenger
      </button>
      <br /><br />
      <button className="proceed-payment-btn" onClick={submitBooking}>
        Proceed to Payment
      </button>
    </div>
  );
};

export default BookingPage;

