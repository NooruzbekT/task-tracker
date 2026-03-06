import React from 'react';
import './TaskTable.css';
import { CATEGORIES } from '../constants';
import { getCategoryClass, getAvatarColor, formatDate, isOverdue } from '../utils/taskUtils';
import CustomSelect from './CustomSelect';
import { useTaskContext } from '../context/TaskContext';

const STATUS_OPTIONS = [
  { value: 'To-Do', label: 'To-Do' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Done', label: 'Done' },
];

const FILTER_STATUS_OPTIONS = [
  { value: 'All', label: 'All Statuses' },
  { value: 'To-Do', label: 'To-Do' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Done', label: 'Done' },
];

function SortIcon() {
  return (
    <span className="sort-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 15l5 5 5-5M7 9l5-5 5 5"/>
      </svg>
    </span>
  );
}

function TaskTable() {
  const {
    tasks,
    sortedTasks,
    filterStatus,
    filterCategory,
    sortField,
    setFilterStatus,
    setFilterCategory,
    handleSort,
    updateTaskStatus,
    setEditingTask,
    setDeletingTaskId,
  } = useTaskContext();

  return (
    <div className="table-container">
      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <svg className="icon-sm" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          <span className="text-sm">{sortedTasks.length} of {tasks.length} tasks</span>
        </div>
        <div className="toolbar-right">
          <svg className="icon-xs" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          <CustomSelect
            value={filterStatus}
            onChange={setFilterStatus}
            options={FILTER_STATUS_OPTIONS}
            minWidth={140}
          />
          <CustomSelect
            value={filterCategory}
            onChange={setFilterCategory}
            options={[{ value: 'All', label: 'All Categories' }, ...CATEGORIES.map(cat => ({ value: cat, label: cat }))]}
            minWidth={150}
          />
        </div>
      </div>

      {/* Table */}
      <table className="table">
        <thead>
          <tr>
            <th>
              <button className={`sort-button ${sortField === 'title' ? 'active' : ''}`} onClick={() => handleSort('title')}>
                Task <SortIcon />
              </button>
            </th>
            <th>Category</th>
            <th>
              <button className={`sort-button ${sortField === 'priority' ? 'active' : ''}`} onClick={() => handleSort('priority')}>
                Priority <SortIcon />
              </button>
            </th>
            <th>Status</th>
            <th>
              <button className={`sort-button ${sortField === 'dueDate' ? 'active' : ''}`} onClick={() => handleSort('dueDate')}>
                Due Date <SortIcon />
              </button>
            </th>
            <th>Assignee</th>
            <th className="actions-header">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedTasks.length === 0 ? (
            <tr>
              <td colSpan="7">
                <div className="empty-state">
                  <div className="empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                    </svg>
                  </div>
                  <p className="empty-text">No tasks found</p>
                  <p className="empty-hint">Try adjusting your filters or add a new task</p>
                </div>
              </td>
            </tr>
          ) : (
            sortedTasks.map(task => (
              <tr key={task.id} className="table-row">
                <td className="task-title-cell">
                  <div className={`task-title ${task.status === 'Done' ? 'completed' : ''}`}>{task.title}</div>
                  <div className="task-description">{task.description}</div>
                </td>
                <td>
                  <span className={`badge ${getCategoryClass(task.category)}`}>{task.category}</span>
                </td>
                <td>
                  <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                </td>
                <td>
                  <CustomSelect
                    value={task.status}
                    onChange={val => updateTaskStatus(task.id, val)}
                    options={STATUS_OPTIONS}
                    minWidth={130}
                  />
                </td>
                <td>
                  <span className={`date-text ${isOverdue(task.dueDate, task.status) ? 'overdue' : ''}`}>
                    {isOverdue(task.dueDate, task.status) && <span className="warning-icon">⚠ </span>}
                    {formatDate(task.dueDate)}
                  </span>
                </td>
                <td>
                  <div className="assignee-cell">
                    <div className="avatar" style={{ background: getAvatarColor(task.assignee) }}>
                      {task.assignee ? task.assignee.charAt(0).toUpperCase() : '?'}
                    </div>
                    <span>{task.assignee || '—'}</span>
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit-btn" onClick={() => setEditingTask(task)} title="Edit">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                    <button className="action-btn delete-btn" onClick={() => setDeletingTaskId(task.id)} title="Delete">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
