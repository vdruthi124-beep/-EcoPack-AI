
import React from "react";

function Dashboard({ onBack }) {
  return (
    <div className="dashboard">
      <h1>EcoPack AI Dashboard</h1>
      <p>Smart and Sustainable Food Packaging Overview</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>4</h2>
          <p>Available Packaging Materials</p>
        </div>

        <div className="dashboard-card">
          <h2>AI Active</h2>
          <p>Recommendation System</p>
        </div>

        <div className="dashboard-card">
          <h2>10</h2>
          <p>Sample Training Records</p>
        </div>

        <div className="dashboard-card">
          <h2>5</h2>
          <p>AI Input Parameters</p>
        </div>

        <div className="dashboard-card">
          <h2>4</h2>
          <p>Bio-Based Materials</p>
        </div>

        <div className="dashboard-card">
          <h2>Active</h2>
          <p>Python Flask Backend</p>
        </div>
      </div>

      <button onClick={onBack}>Back to Home</button>
    </div>
  );
}

export default Dashboard;
