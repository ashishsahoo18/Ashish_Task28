
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="tag">WELCOME TO ROUTEFLOW</span>

          <h1>
            Navigate Your
            <span> Digital World.</span>
          </h1>

          <p>
            A modern React application that makes
            navigating between pages simple and fast.
            Explore your dashboard and manage your account.
          </p>

          <div className="hero-buttons">
            <Link to="/dashboard" className="primary-btn">
              Explore Dashboard →
            </Link>

            <Link to="/signup" className="secondary-btn">
              Get Started
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="circle">RF</div>
          <h2>RouteFlow</h2>
          <p>One application. Four destinations.</p>

          <div className="route-list">
            <div>01. Home <span>✓</span></div>
            <div>02. Dashboard <span>✓</span></div>
            <div>03. Login <span>✓</span></div>
            <div>04. Signup <span>✓</span></div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Explore Our Pages</h2>
        <p>Everything you need in one application.</p>

        <div className="feature-grid">
          <Link to="/dashboard" className="feature-card">
            <h3>Dashboard</h3>
            <p>Explore your personal dashboard.</p>
            <span>Explore →</span>
          </Link>

          <Link to="/login" className="feature-card">
            <h3>Login</h3>
            <p>Access your account.</p>
            <span>Explore →</span>
          </Link>

          <Link to="/signup" className="feature-card">
            <h3>Signup</h3>
            <p>Create a new account.</p>
            <span>Explore →</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
