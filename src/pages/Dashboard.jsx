
import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="tag">OVERVIEW</span>
          <h1>Welcome to Dashboard</h1>
          <p>Here's what's happening in your workspace.</p>
        </div>

        <Link to="/" className="secondary-btn">
          Back Home
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Projects</span>
          <h2>12</h2>
          <p>Projects created</p>
        </div>

        <div className="stat-card">
          <span>Active Tasks</span>
          <h2>08</h2>
          <p>Tasks in progress</p>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>24</h2>
          <p>Tasks completed</p>
        </div>
      </div>

      <section className="activity">
        <h2>Recent Activity</h2>

        <div className="activity-item">
          <div>
            <h3>React Router Setup</h3>
            <p>Navigation routes created successfully.</p>
          </div>
          <span className="completed">Completed</span>
        </div>

        <div className="activity-item">
          <div>
            <h3>Dashboard Design</h3>
            <p>Dashboard interface is ready.</p>
          </div>
          <span className="completed">Completed</span>
        </div>

        <div className="activity-item">
          <div>
            <h3>Account Setup</h3>
            <p>Explore the login and signup pages.</p>
          </div>
          <span className="pending">Pending</span>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
