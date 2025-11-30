import React, { useState } from "react";
export default function Login() {
  const url = new URL(window.location.href);
  const defaultRole = url.searchParams.get("role") || "buyer";
  const [form, setForm] = useState({ email: "", password: "", role: defaultRole });
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    alert(`Logged in as ${form.role} (${form.email}) [simulate auth]`);
    // Add your real login logic and route accordingly!
  }
  return (
    <section>
      <h2>Login as {form.role.charAt(0).toUpperCase() + form.role.slice(1)}</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email"/>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password"/>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="admin">Admin</option>
          <option value="farmer">Farmer</option>
          <option value="buyer">Buyer</option>
        </select>
        <button className="submit-btn" type="submit">Login</button>
      </form>
    </section>
  );
}
