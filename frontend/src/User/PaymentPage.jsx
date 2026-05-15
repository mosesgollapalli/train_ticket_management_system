import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { FaGooglePay } from "react-icons/fa";
import { SiPaytm, SiPhonepe } from "react-icons/si";
import "./Payment.css";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return <h3 style={{ color: "red", textAlign: "center" }}>Invalid Payment Access</h3>;
  }

  const { bookingId } = location.state;

  const handlePayment = async (mode) => {
    try {
      await api.post(`/user/payments/${bookingId}?paymentMode=${mode}`);
      alert(`Payment Successful ✅ via ${mode}`);
      navigate("/user/my-bookings");
    } catch (err) {
      console.error(err);
      alert(`Payment Failed ❌ via ${mode}`);
    }
  };

  return (
    <div className="payment-container">
      <h2>💳 Complete Your Payment</h2>
      <p>Booking ID: <b>{bookingId}</b></p>

      <h3>Select Payment Method:</h3>
      <div className="payment-options">
        <div className="payment-card" onClick={() => handlePayment("Paytm")}>
          <SiPaytm size={50} color="#0072CE" />
          <span>Paytm</span>
        </div>

        <div className="payment-card" onClick={() => handlePayment("GPay")}>
          <FaGooglePay size={50} color="#4285F4" />
          <span>GPay</span>
        </div>

        <div className="payment-card" onClick={() => handlePayment("PhonePe")}>
          <SiPhonepe size={50} color="#5C35F7" />
          <span>PhonePe</span>
        </div>

        <div className="payment-card" onClick={() => handlePayment("UPI")}>
          <span style={{ fontSize: 40 }}>🔗</span>
          <span>UPI</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;


