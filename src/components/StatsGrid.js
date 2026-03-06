import React from 'react';
import './StatsGrid.css';
import { useTaskContext } from '../context/TaskContext';

function StatsGrid() {
  const { stats } = useTaskContext();
  return (
    <div className="stats-grid">
      <div className="stat-card stat-blue">
        <div className="stat-content-wrapper">
          <div className="stat-text">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-icon stat-icon-blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="9"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="stat-card stat-green">
        <div className="stat-content-wrapper">
          <div className="stat-text">
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-icon stat-icon-green">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8 12l3 3 5-5"/>
            </svg>
          </div>
        </div>
        <div className="progress-bar progress-green">
          <div
            className="progress-fill"
            style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
          />
        </div>
      </div>

      <div className="stat-card stat-orange">
        <div className="stat-content-wrapper">
          <div className="stat-text">
            <div className="stat-value">{stats.active}</div>
            <div className="stat-label">Active</div>
          </div>
          <div className="stat-icon stat-icon-orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="stat-card stat-purple">
        <div className="stat-content-wrapper">
          <div className="stat-text">
            <div className="stat-value">{stats.rate}%</div>
            <div className="stat-label">Completion Rate</div>
          </div>
          <div className="stat-icon stat-icon-purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="6"/>
              <circle cx="12" cy="12" r="2"/>
            </svg>
          </div>
        </div>
        <div className="progress-bar progress-purple">
          <div className="progress-fill" style={{ width: `${stats.rate}%` }} />
        </div>
      </div>
    </div>
  );
}

export default StatsGrid;
