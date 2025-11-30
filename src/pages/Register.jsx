import React, { useState } from "react";

const roles = [
  { label: "Farmer", value: "farmer" },
  { label: "Buyer", value: "buyer" }
  
];

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", role: "buyer" });
  const [error, setError] = useState("");
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill out all fields");
    } else if (form.password !== form.confirm) {
      setError("Passwords do not match");
    } else {
      setError("");
      alert("Registration simulated! (Connect to backend for real registration.)");
      // redirect or reset
    }
  }
  return (
    <section>
      <h2>Create New Account</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input type="text" placeholder="Full Name" name="name" value={form.name} onChange={handleChange}/>
        <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange}/>
        <input type="password" placeholder="Password" name="password" value={form.password} onChange={handleChange}/>
        <input type="password" placeholder="Confirm Password" name="confirm" value={form.confirm} onChange={handleChange}/>
        <select name="role" value={form.role} onChange={handleChange}>
          {roles.map(r => (
            <option value={r.value} key={r.value}>{r.label}</option>
          ))}
        </select>
        <button className="submit-btn" type="submit">Create Account</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </section>
  );
}
