import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ 
      display: "flex", 
      justifyContent: "center", 
      gap: "20px",
      padding: "10px"
    }}>
      <Link to="/">Home</Link>
      <Link to="/marketplace">Marketplace</Link>
      <Link to="/seller">Seller Dashboard</Link>
      <Link to="/admin">Admin Dashboard</Link>
      <Link to="/register">Create New Account</Link>
    </nav>
  );
}
