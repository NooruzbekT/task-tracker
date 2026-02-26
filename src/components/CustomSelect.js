import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import './CustomSelect.css';

function CustomSelect({ value, onChange, options, minWidth }) {
  const [open, setOpen] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState({});
  const triggerRef = useRef(null);

  const updatePosition = useCallback(() => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownStyle({
        position: 'fixed',
        top: rect.bottom + 6,
        left: rect.left,
        minWidth: rect.width,
        zIndex: 99999,
      });
    }
  }, []);

  useEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e) {
      if (triggerRef.current && !triggerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleScroll() { setOpen(false); }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, updatePosition]);

  const selected = options.find(o => o.value === value);

  const dropdown = open ? ReactDOM.createPortal(
    <div className="custom-select-dropdown" style={dropdownStyle}>
      {options.map(opt => (
        <div
          key={opt.value}
          className={`custom-select-option ${opt.value === value ? 'selected' : ''}`}
          onMouseDown={e => {
            e.preventDefault();
            onChange(opt.value);
            setOpen(false);
          }}
        >
          <span>{opt.label}</span>
          {opt.value === value && (
            <svg
              className="custom-select-check"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      ))}
    </div>,
    document.body
  ) : null;

  return (
    <div
      className="custom-select-wrapper"
      style={{ minWidth: minWidth || 130 }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`custom-select-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen(prev => !prev)}
      >
        <span className="custom-select-label">{selected ? selected.label : value}</span>
        <svg
          className={`custom-select-chevron ${open ? 'flipped' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {dropdown}
    </div>
  );
}

export default CustomSelect;
