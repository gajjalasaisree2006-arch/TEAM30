import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = ({ sections, selectedSection, onSelectSection, completion, onSwitchMode, mode }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="sidebar">
      <div className="brand-block">
        <p className="eyebrow">Weekly Report</p>
        <h1>Management System</h1>
        <p className="user-meta">{user.name}</p>
        <p className="user-submeta">{user.role} | {user.branch}</p>
      </div>

      <div className="sidebar-progress">
        <div className="progress-copy">
          <span>Completion</span>
          <strong>{completion.completed}/{completion.total}</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${completion.percentage}%` }} />
        </div>
        <p>{completion.percentage}% completed</p>
      </div>

      {user.role === 'Admin' && (
        <div className="mode-switcher">
          <button className={mode === 'workspace' ? 'active' : ''} onClick={() => onSwitchMode('workspace')}>
            My Branch
          </button>
          <button className={mode === 'admin' ? 'active' : ''} onClick={() => onSwitchMode('admin')}>
            All Branches
          </button>
        </div>
      )}

      <nav className="sidebar-nav">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`nav-item ${selectedSection === section.id ? 'active' : ''}`}
            onClick={() => onSelectSection(section.id)}
          >
            <span>{section.shortLabel}</span>
          </button>
        ))}
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
