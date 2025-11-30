import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Marketplace from "./pages/Marketplace";
import SellerDashboard from "./pages/SellerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

function LoginOptions() {
  const navigate = useNavigate();
  // Example "quick" logins to illustrate user groups (no authentication logic here)
  return (
    <div className="login-options">
      <button onClick={() => navigate("/login?role=admin")} className="login-btn">Admin Login</button>
      <button onClick={() => navigate("/login?role=farmer")} className="login-btn">Farmer Login</button>
      <button onClick={() => navigate("/login?role=buyer")} className="login-btn">Buyer Login</button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <LoginOptions />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
export default App;
