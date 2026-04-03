import React, { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { getAvatarColor } from '../utils/taskUtils';
import './Profile.css';

const USER = {
  name: 'Nooruzbek',
  role: 'Senior Programm Engineer',
  email: 'nooruzbektoktobaev@gmail.com',
  joined: 'January 2024',
};

function Profile() {
  const { tasks } = useTasks();

  const myTasks = useMemo(() => tasks.filter(t => t.assignee === USER.name), [tasks]);

  const stats = useMemo(() => ({
    total: myTasks.length,
    done: myTasks.filter(t => t.status === 'Done').length,
    inProgress: myTasks.filter(t => t.status === 'In Progress').length,
    todo: myTasks.filter(t => t.status === 'To-Do').length,
  }), [myTasks]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Your account information</p>
      </div>

      <div className="profile-layout">
        <div className="profile-card">
          <div className="profile-avatar" style={{ background: getAvatarColor(USER.name) }}>
            {USER.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="profile-name">{USER.name}</h2>
          <p className="profile-role">{USER.role}</p>

          <div className="profile-info-list">
            <div className="profile-info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{USER.email}</span>
            </div>
            <div className="profile-info-item">
              <span className="info-label">Member since</span>
              <span className="info-value">{USER.joined}</span>
            </div>
          </div>
        </div>

        <div className="profile-stats-col">
          <div className="profile-stats-card">
            <h3 className="card-title">My Task Statistics</h3>
            <div className="profile-stats-grid">
              <div className="profile-stat">
                <span className="pstat-value">{stats.total}</span>
                <span className="pstat-label">Assigned</span>
              </div>
              <div className="profile-stat">
                <span className="pstat-value pstat-green">{stats.done}</span>
                <span className="pstat-label">Completed</span>
              </div>
              <div className="profile-stat">
                <span className="pstat-value pstat-orange">{stats.inProgress}</span>
                <span className="pstat-label">In Progress</span>
              </div>
              <div className="profile-stat">
                <span className="pstat-value pstat-gray">{stats.todo}</span>
                <span className="pstat-label">To-Do</span>
              </div>
            </div>
          </div>

          {myTasks.length > 0 && (
            <div className="profile-stats-card">
              <h3 className="card-title">My Tasks</h3>
              <ul className="my-tasks-list">
                {myTasks.slice(0, 6).map(task => (
                  <li key={task.id} className="my-task-item">
                    <span className={`my-task-title ${task.status === 'Done' ? 'completed' : ''}`}>{task.title}</span>
                    <span className={`badge-sm priority-${task.priority.toLowerCase()}`}>{task.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
