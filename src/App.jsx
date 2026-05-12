import { Route, Routes } from "react-router-dom";

// USER PAGES
import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import Properties from "./components/Properties";
import Booking from "./pages/Booking";
import Success from "./pages/Success";
import Payment from "./pages/Payment ";
import MyBookings from "./pages/MyBookings";

// AUTH
import Register from "./pages/Register";
import Login from "./pages/Login";

// ADMIN
import Dashboard from "./pages/admin/Dashboard";
import AddHotel from "./pages/admin/AddHotel";
import Rooms from "./pages/admin/Rooms";
import PrivateRoute from "./components/PrivateRoute";

// LAYOUTS
import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";
import AdminBookings from "./pages/admin/AdminBookings";

const NotFound = () => (
  <div className="flex items-center justify-center h-screen text-xl">
    404 - Page Not Found
  </div>
);

export default function App() {
  return (
    <Routes>

  {/* ✅ USER ROUTES */}
  <Route element={<UserLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/hotels" element={<Properties />} />
    <Route path="/hotel/:id" element={<HotelDetails />} />
    <Route path="/booking" element={<Booking />} />
    <Route path="/payment" element={<Payment />} />
    <Route path="/success" element={<Success />} />
    <Route path="/my-bookings" element={<MyBookings />} />
  </Route>

  {/* AUTH */}
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />

  {/* ✅ ADMIN ROUTES (FIXED) */}
  <Route
    path="/admin"
    element={
      <PrivateRoute role="admin">
        <AdminLayout />
      </PrivateRoute>
    }
  >
    {/* 🔥 Nested routes */}
    <Route index element={<Dashboard />} />
    <Route path="add-hotel" element={<AddHotel />} />
    <Route path="rooms" element={<Rooms />} />
    <Route path="bookings" element={<AdminBookings />} />
  </Route>

  <Route path="*" element={<NotFound />} />

</Routes>
  );
}