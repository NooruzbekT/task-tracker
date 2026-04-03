import React, { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import StatsGrid from '../components/StatsGrid';
import './Dashboard.css';

function Dashboard() {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const completedCount = tasks.filter(t => t.status === 'Done').length;
    return {
      total: tasks.length,
      completed: completedCount,
      active: tasks.filter(t => t.status !== 'Done').length,
      rate: tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0,
    };
  }, [tasks]);

  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort((a, b) => Number(b.id) - Number(a.id))
      .slice(0, 5);
  }, [tasks]);

  const categoryBreakdown = useMemo(() => {
    const map = {};
    tasks.forEach(t => {
      map[t.category] = (map[t.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [tasks]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Overview of your team's productivity</p>
      </div>

      <StatsGrid stats={stats} />

      <div className="dashboard-grid">
        {/* Recent tasks */}
        <div className="dashboard-card">
          <h2 className="card-title">Recent Tasks</h2>
          {recentTasks.length === 0 ? (
            <p className="empty-hint">No tasks yet. Add your first task!</p>
          ) : (
            <ul className="recent-list">
              {recentTasks.map(task => (
                <li key={task.id} className="recent-item">
                  <span className={`recent-dot status-dot-${task.status.toLowerCase().replace(' ', '-')}`} />
                  <div className="recent-info">
                    <span className={`recent-title ${task.status === 'Done' ? 'completed' : ''}`}>{task.title}</span>
                    <span className="recent-meta">{task.category} · {task.priority}</span>
                  </div>
                  <span className={`badge-sm status-badge-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Category breakdown */}
        <div className="dashboard-card">
          <h2 className="card-title">By Category</h2>
          {categoryBreakdown.length === 0 ? (
            <p className="empty-hint">No data yet</p>
          ) : (
            <ul className="category-list">
              {categoryBreakdown.map(([cat, count]) => (
                <li key={cat} className="category-item">
                  <span className="category-name">{cat}</span>
                  <div className="category-bar-wrapper">
                    <div
                      className="category-bar"
                      style={{ width: `${(count / tasks.length) * 100}%` }}
                    />
                  </div>
                  <span className="category-count">{count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
