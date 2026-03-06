import React, { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { CATEGORIES } from '../constants';
import { getAvatarColor } from '../utils/taskUtils';
import './Profile.css';

const USER = {
  name: 'Alex Johnson',
  role: 'Project Manager',
  email: 'alex.johnson@tasktracker.io',
  joined: 'January 2024',
};

function Profile() {
  const { tasks, stats } = useTaskContext();

  const byCategory = useMemo(() => {
    return CATEGORIES.map(cat => ({
      name: cat,
      count: tasks.filter(t => t.category === cat).length,
    })).filter(c => c.count > 0);
  }, [tasks]);

  const byPriority = useMemo(() => [
    { label: 'High',   color: '#dc2626', bg: '#fee2e2', count: tasks.filter(t => t.priority === 'High').length },
    { label: 'Medium', color: '#d97706', bg: '#fef3c7', count: tasks.filter(t => t.priority === 'Medium').length },
    { label: 'Low',    color: '#16a34a', bg: '#dcfce7', count: tasks.filter(t => t.priority === 'Low').length },
  ], [tasks]);

  return (
    <div className="profile-page">
      {/* User card */}
      <div className="profile-card">
        <div className="profile-avatar" style={{ background: getAvatarColor(USER.name) }}>
          {USER.name.charAt(0)}
        </div>
        <div className="profile-info">
          <h2 className="profile-name">{USER.name}</h2>
          <div className="profile-role">{USER.role}</div>
          <div className="profile-meta">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {USER.email}
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Joined {USER.joined}
            </span>
          </div>
        </div>
      </div>

      {/* Stats overview */}
      <section className="profile-section">
        <h3 className="profile-section-title">Task Statistics</h3>
        <div className="profile-stats-grid">
          <div className="profile-stat profile-stat-blue">
            <div className="profile-stat-number">{stats.total}</div>
            <div className="profile-stat-label">Total</div>
          </div>
          <div className="profile-stat profile-stat-green">
            <div className="profile-stat-number">{stats.completed}</div>
            <div className="profile-stat-label">Completed</div>
          </div>
          <div className="profile-stat profile-stat-orange">
            <div className="profile-stat-number">{stats.active}</div>
            <div className="profile-stat-label">Active</div>
          </div>
          <div className="profile-stat profile-stat-purple">
            <div className="profile-stat-number">{stats.rate}%</div>
            <div className="profile-stat-label">Rate</div>
          </div>
        </div>

        {/* Completion bar */}
        <div className="profile-progress-card">
          <div className="profile-progress-header">
            <span>Overall Completion</span>
            <span className="profile-progress-pct">{stats.rate}%</span>
          </div>
          <div className="profile-progress-track">
            <div
              className="profile-progress-fill"
              style={{ width: `${stats.rate}%` }}
            />
          </div>
        </div>
      </section>

      {/* By priority */}
      <section className="profile-section">
        <h3 className="profile-section-title">Tasks by Priority</h3>
        <div className="profile-priority-list">
          {byPriority.map(p => (
            <div key={p.label} className="profile-priority-row">
              <span className="profile-priority-badge" style={{ background: p.bg, color: p.color }}>
                {p.label}
              </span>
              <div className="profile-priority-bar-track">
                <div
                  className="profile-priority-bar-fill"
                  style={{
                    width: stats.total > 0 ? `${(p.count / stats.total) * 100}%` : '0%',
                    background: p.color,
                  }}
                />
              </div>
              <span className="profile-priority-count">{p.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* By category */}
      <section className="profile-section">
        <h3 className="profile-section-title">Tasks by Category</h3>
        {byCategory.length === 0 ? (
          <p className="profile-empty">No tasks yet.</p>
        ) : (
          <div className="profile-category-grid">
            {byCategory.map(cat => (
              <div key={cat.name} className="profile-category-card">
                <div className="profile-category-count">{cat.count}</div>
                <div className="profile-category-name">{cat.name}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Profile;
