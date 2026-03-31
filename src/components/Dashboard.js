import React from 'react';
import '../styles/Dashboard.css';

const Dashboard = ({ branch, weekId, completion }) => {
  return (
    <div className="dashboard-grid">
      <div className="metric-card">
        <p className="eyebrow">Branch</p>
        <h3>{branch}</h3>
        <span>Scoped access enabled</span>
      </div>
      <div className="metric-card">
        <p className="eyebrow">Week</p>
        <h3>{weekId}</h3>
        <span>Weekly reporting window</span>
      </div>
      <div className="metric-card accent-card">
        <p className="eyebrow">Progress</p>
        <h3>{completion.completed}/{completion.total}</h3>
        <span>{completion.percentage}% complete</span>
      </div>
    </div>
  );
};

export default Dashboard;
