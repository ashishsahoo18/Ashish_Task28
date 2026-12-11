
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();
    alert("Login form submitted successfully!");
    navigate("/dashboard");
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">RF</div>

        <h1>Welcome Back!</h1>
        <p>Login to continue to your account.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="primary-btn">
            Login to Account
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
