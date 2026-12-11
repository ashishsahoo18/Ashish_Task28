
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  function handleSignup(event) {
    event.preventDefault();
    alert("Signup form submitted successfully!");
    navigate("/dashboard");
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">RF</div>

        <h1>Create Account</h1>
        <p>Join RouteFlow and get started today.</p>

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            minLength="6"
            required
          />

          <button type="submit" className="primary-btn">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </main>
  );
}

export default Signup;
