import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./User/UserDashboard";
import MyBookings from "./User/MyBookings";

/* ADMIN */
import AdminLayout from "./Admin/AdminLayout";
import AdminDashboard from "./Admin/AdminDashboard";
import ManageTrains from "./Admin/ManageTrains";
import UserLayout from "./User/UserLayout";
import BookingPage from "./User/BookingPage";
import PaymentPage from "./User/PaymentPage";
import Bookings from "./Admin/Bookings";
import UserTickets from "./User/UserTickets";
import AdminProfile from "./Admin/AdminProfile";
import UserProfile from "./User/UserProfile";
import ManageUsers from "./Admin/ManageUsers";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER */}
        {/* <Route path="/userDashboard" element={<UserDashboard />} /> */}

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage-trains" element={<ManageTrains />} />
          <Route path="manage-bookings" element={<Bookings/>}/>
          <Route path="profile" element={<AdminProfile/>}/>
          <Route path="manage-users" element={<ManageUsers/>}/>

        </Route>

        {/* {User} */}
        <Route path="/user" element={<UserLayout/>}>
        <Route path="dashboard" element={<UserDashboard/>}/>
        <Route path="my-bookings" element={<MyBookings/>}/>
        <Route path="book" element={<BookingPage />} />
<Route path="payment" element={<PaymentPage />} />
<Route path="tickets" element={<UserTickets />} />
<Route path="profile" element={<UserProfile/>}/>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;



