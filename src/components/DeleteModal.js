import React from 'react';
import './DeleteModal.css';

function DeleteModal({ task, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal delete-modal" onClick={e => e.stopPropagation()}>
        <div className="delete-modal-body">
          <div className="delete-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </div>
          <div className="delete-modal-content">
            <div className="delete-modal-top">
              <h3 className="delete-title">Delete Task</h3>
              <button className="close-btn" onClick={onCancel}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <p className="delete-message">
              Are you sure you want to delete <strong>"{task?.title}"</strong>?{' '}
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
              <button className="btn btn-danger" onClick={onConfirm}>Delete Task</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
