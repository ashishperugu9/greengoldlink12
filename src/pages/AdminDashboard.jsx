import React from "react";
const users = [
  { name: "Raju", role: "farmer", status: "active", email: "raju@farm.com" },
  { name: "Prasad Buyer", role: "buyer", status: "active", email: "prasad@buyer.com" }
];
const disputes = [
  { buyer: "Prasad Buyer", seller: "Raju", product: "Organic Tomatoes", issue: "Late Delivery" }
];
export default function AdminDashboard() {
  return (
    <section>
      <h2>Admin Dashboard</h2>
      <h3>Platform Users</h3>
      {users.map((u, i) => (
        <div className="user-card" key={i}>
          <b>{u.name}</b> ({u.role}) — {u.status}<br/>
          Email: {u.email}
        </div>
      ))}
      <h3>Dispute Management</h3>
      {disputes.map((d, i) => (
        <div key={i} className="product-card">
          <b>{d.product}</b> | Buyer: {d.buyer}, Seller: {d.seller} <br/>
          Issue: {d.issue} <button>Resolve</button>
        </div>
      ))}
    </section>
  );
}
