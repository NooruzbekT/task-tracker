import React, { useState } from 'react';
import './TaskDialog.css';
import { CATEGORIES, PRIORITIES, STATUSES } from '../constants';

const EMPTY_FORM = {
  title: '',
  assignee: '',
  description: '',
  category: 'Development',
  priority: 'Medium',
  dueDate: new Date().toISOString().split('T')[0],
  status: 'To-Do',
};

function TaskDialog({ title, task, onClose, onSave }) {
  const [formData, setFormData] = useState(task ? { ...task } : { ...EMPTY_FORM });
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setFormData(prev => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Task title is required';
    if (!formData.assignee.trim()) errs.assignee = 'Assignee is required';
    if (!formData.dueDate) errs.dueDate = 'Due date is required';
    if (!formData.description.trim()) errs.description = 'Description is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal dialog-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{title}</h3>
            <p className="modal-subtitle">
              Fill in the details below to create a new task. Fields marked with{' '}
              <span className="required">*</span> are required.
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form className="dialog-form" onSubmit={handleSubmit}>
          {/* Row 1: Title + Assignee */}
          <div className="form-row-2">
            <div className="form-group">
              <label>Task Title <span className="required">*</span></label>
              <input
                type="text"
                className={errors.title ? 'error' : ''}
                value={formData.title}
                onChange={set('title')}
                placeholder="Enter task title"
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label>Assignee <span className="required">*</span></label>
              <input
                type="text"
                className={errors.assignee ? 'error' : ''}
                value={formData.assignee}
                onChange={set('assignee')}
                placeholder="Enter assignee name"
              />
              {errors.assignee && <span className="error-text">{errors.assignee}</span>}
            </div>
          </div>

          {/* Row 2: Description */}
          <div className="form-group">
            <label>Description <span className="required">*</span></label>
            <textarea
              className={errors.description ? 'error' : ''}
              value={formData.description}
              onChange={set('description')}
              placeholder="Describe the task in detail"
              rows="4"
            />
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>

          {/* Row 3: Category + Priority + Due Date */}
          <div className="form-row-3">
            <div className="form-group">
              <label>Category</label>
              <select value={formData.category} onChange={set('category')}>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select value={formData.priority} onChange={set('priority')}>
                {PRIORITIES.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Due Date <span className="required">*</span></label>
              <input
                type="date"
                className={errors.dueDate ? 'error' : ''}
                value={formData.dueDate}
                onChange={set('dueDate')}
              />
              {errors.dueDate && <span className="error-text">{errors.dueDate}</span>}
            </div>
          </div>

          {/* Status (only shown when editing) */}
          {task && (
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={set('status')}>
                {STATUSES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {task ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskDialog;
