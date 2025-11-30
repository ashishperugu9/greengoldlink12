import React from "react";
const products = [
  { name: "Organic Tomatoes", category: "Vegetables", price: 5.99, stock: 12, status: "active" },
  { name: "Raw Honey", category: "Honey", price: 13.99, stock: 7, status: "active" }
];
export default function SellerDashboard() {
  return (
    <section>
      <h2>Farmer Dashboard</h2>
      <div>
        <h3>Products</h3>
        {products.map((p, i) => (
          <div key={i} className="product-card">
            <b>{p.name}</b> - <i>{p.category}</i><br/>
            Price: <b>${p.price}</b> | Stock: <b>{p.stock}</b> | Status: <span style={{color: p.status==="active"?"green":"orange"}}>{p.status}</span>
            {p.stock < 10 && <p className="low-stock">Low Stock!</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
