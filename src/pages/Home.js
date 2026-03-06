import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const { stats, tasks } = useTaskContext();

  const recentTasks = [...tasks]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="9" y1="21" x2="9" y2="9"/>
          </svg>
        </div>
        <h1 className="home-title">Welcome to Task Tracker</h1>
        <p className="home-subtitle">
          Manage and track your team's tasks efficiently. Stay on top of deadlines,
          priorities, and progress — all in one place.
        </p>
        <button className="home-cta" onClick={() => navigate('/tasks')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6"/>
            <line x1="8" y1="12" x2="21" y2="12"/>
            <line x1="8" y1="18" x2="21" y2="18"/>
            <line x1="3" y1="6" x2="3.01" y2="6"/>
            <line x1="3" y1="12" x2="3.01" y2="12"/>
            <line x1="3" y1="18" x2="3.01" y2="18"/>
          </svg>
          Go to Tasks
        </button>
      </section>

      {/* Stats Overview */}
      <section className="home-section">
        <h2 className="home-section-title">Overview</h2>
        <div className="home-stats">
          <div className="home-stat-card home-stat-blue">
            <div className="home-stat-number">{stats.total}</div>
            <div className="home-stat-label">Total Tasks</div>
          </div>
          <div className="home-stat-card home-stat-green">
            <div className="home-stat-number">{stats.completed}</div>
            <div className="home-stat-label">Completed</div>
          </div>
          <div className="home-stat-card home-stat-orange">
            <div className="home-stat-number">{stats.active}</div>
            <div className="home-stat-label">Active</div>
          </div>
          <div className="home-stat-card home-stat-purple">
            <div className="home-stat-number">{stats.rate}%</div>
            <div className="home-stat-label">Completion Rate</div>
          </div>
        </div>
      </section>

      {/* Recent tasks */}
      <section className="home-section">
        <div className="home-section-header">
          <h2 className="home-section-title">Recent Tasks</h2>
          <button className="home-link-btn" onClick={() => navigate('/tasks')}>
            View all
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>

        {recentTasks.length === 0 ? (
          <div className="home-empty">
            <p>No tasks yet.</p>
            <button className="home-cta home-cta-sm" onClick={() => navigate('/tasks')}>
              Add your first task
            </button>
          </div>
        ) : (
          <div className="home-recent-list">
            {recentTasks.map(task => (
              <div key={task.id} className="home-recent-card">
                <div className="home-recent-info">
                  <div className={`home-recent-title ${task.status === 'Done' ? 'done' : ''}`}>
                    {task.title}
                  </div>
                  <div className="home-recent-meta">
                    <span className={`home-badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                    <span className="home-recent-assignee">{task.assignee}</span>
                  </div>
                </div>
                <span className={`home-status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick actions */}
      <section className="home-section">
        <h2 className="home-section-title">Quick Actions</h2>
        <div className="home-actions">
          <button className="home-action-card" onClick={() => navigate('/tasks')}>
            <div className="home-action-icon action-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </div>
            <div>
              <div className="home-action-title">Add New Task</div>
              <div className="home-action-desc">Create and assign a task</div>
            </div>
          </button>

          <button className="home-action-card" onClick={() => navigate('/tasks')}>
            <div className="home-action-icon action-green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4"/>
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
              </svg>
            </div>
            <div>
              <div className="home-action-title">Review Progress</div>
              <div className="home-action-desc">Update task statuses</div>
            </div>
          </button>

          <button className="home-action-card" onClick={() => navigate('/profile')}>
            <div className="home-action-icon action-purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div>
              <div className="home-action-title">View Profile</div>
              <div className="home-action-desc">See your statistics</div>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
