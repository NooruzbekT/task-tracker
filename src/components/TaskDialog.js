import React, { useState, useCallback, useMemo } from 'react';
import './TaskDialog.css';
import { CATEGORIES, PRIORITIES, STATUSES, TAGS } from '../constants';

const EMPTY_FORM = {
  title: '',
  assignee: '',
  description: '',
  category: 'Development',
  priority: 'Medium',
  dueDate: new Date().toISOString().split('T')[0],
  status: 'To-Do',
  tags: [],
};

// Задача 2 + 5: Реальная валидация с подсказками
function getFieldHint(field, value) {
  switch (field) {
    case 'title':
      if (!value.trim()) return { type: 'error', text: 'Task title is required' };
      if (value.trim().length < 3) return { type: 'error', text: 'Title is too short (min 3 characters)' };
      if (value.trim().length < 6) return { type: 'hint', text: 'Consider a more descriptive title' };
      return null;
    case 'assignee':
      if (!value.trim()) return { type: 'error', text: 'Assignee is required' };
      if (value.trim().length < 2) return { type: 'error', text: 'Name is too short' };
      return null;
    case 'description':
      if (!value.trim()) return { type: 'error', text: 'Description is required' };
      if (value.trim().length < 10) return { type: 'hint', text: `${10 - value.trim().length} more characters recommended` };
      return null;
    case 'dueDate':
      if (!value) return { type: 'error', text: 'Due date is required' };
      return null;
    default:
      return null;
  }
}

function FieldFeedback({ field, value, touched }) {
  const hint = useMemo(() => getFieldHint(field, value), [field, value]);
  if (!touched || !hint) return null;
  return (
    <span className={hint.type === 'error' ? 'error-text' : 'hint-text'}>
      {hint.text}
    </span>
  );
}

function TaskDialog({ title, task, onClose, onSave }) {
  const [formData, setFormData] = useState(task ? { ...EMPTY_FORM, ...task } : { ...EMPTY_FORM });
  const [touched, setTouched] = useState({});

  // Задача 9: useCallback для set-обработчиков
  const set = useCallback((field) => (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  // Задача 6: обработчик чекбоксов тегов
  const handleTagChange = useCallback((tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag],
    }));
  }, []);

  const isFormValid = useMemo(() => {
    return (
      formData.title.trim().length >= 3 &&
      formData.assignee.trim().length >= 2 &&
      formData.description.trim().length > 0 &&
      formData.dueDate
    );
  }, [formData.title, formData.assignee, formData.description, formData.dueDate]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    // Touch all required fields on submit
    setTouched({ title: true, assignee: true, description: true, dueDate: true });
    if (!isFormValid) return;
    onSave(formData);
  }, [isFormValid, formData, onSave]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal dialog-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{title}</h3>
            <p className="modal-subtitle">
              Fill in the details below. Fields marked with{' '}
              <span className="required">*</span> are required.
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form className="dialog-form" onSubmit={handleSubmit}>
          {/* Задача 3: Несколько управляемых полей */}

          {/* Row 1: Title + Assignee */}
          <div className="form-row-2">
            <div className="form-group">
              <label>Task Title <span className="required">*</span></label>
              <input
                type="text"
                className={touched.title && getFieldHint('title', formData.title)?.type === 'error' ? 'error' : ''}
                value={formData.title}
                onChange={set('title')}
                onBlur={() => setTouched(p => ({ ...p, title: true }))}
                placeholder="Enter task title"
              />
              <FieldFeedback field="title" value={formData.title} touched={touched.title} />
            </div>
            <div className="form-group">
              <label>Assignee <span className="required">*</span></label>
              <input
                type="text"
                className={touched.assignee && getFieldHint('assignee', formData.assignee)?.type === 'error' ? 'error' : ''}
                value={formData.assignee}
                onChange={set('assignee')}
                onBlur={() => setTouched(p => ({ ...p, assignee: true }))}
                placeholder="Enter assignee name"
              />
              <FieldFeedback field="assignee" value={formData.assignee} touched={touched.assignee} />
            </div>
          </div>

          {/* Row 2: Description */}
          <div className="form-group">
            <label>Description <span className="required">*</span></label>
            <textarea
              className={touched.description && getFieldHint('description', formData.description)?.type === 'error' ? 'error' : ''}
              value={formData.description}
              onChange={set('description')}
              onBlur={() => setTouched(p => ({ ...p, description: true }))}
              placeholder="Describe the task in detail"
              rows="4"
            />
            <FieldFeedback field="description" value={formData.description} touched={touched.description} />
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
                className={touched.dueDate && getFieldHint('dueDate', formData.dueDate)?.type === 'error' ? 'error' : ''}
                value={formData.dueDate}
                onChange={set('dueDate')}
                onBlur={() => setTouched(p => ({ ...p, dueDate: true }))}
              />
              <FieldFeedback field="dueDate" value={formData.dueDate} touched={touched.dueDate} />
            </div>
          </div>

          {/* Status (только при редактировании) */}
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

          {/* Задача 6: Теги — чекбоксы */}
          <div className="form-group">
            <label>Tags</label>
            <div className="tags-checkboxes">
              {TAGS.map(tag => (
                <label key={tag} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.tags.includes(tag)}
                    onChange={() => handleTagChange(tag)}
                  />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Задача 3: предпросмотр состояния формы в реальном времени */}
          <div className="form-preview">
            <span className="preview-label">Preview:</span>
            <span className="preview-value">{formData.title || '—'}</span>
            <span className="preview-sep">·</span>
            <span className="preview-value">{formData.priority}</span>
            <span className="preview-sep">·</span>
            <span className="preview-value">{formData.category}</span>
            {formData.tags.length > 0 && (
              <>
                <span className="preview-sep">·</span>
                <span className="preview-value">{formData.tags.join(', ')}</span>
              </>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={false}>
              {task ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskDialog;
