import React, { useState, useEffect, useRef } from 'react';
import './AlumniPage.css';

export default function GraduationYearDropdown({ value, onChange, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when user clicks outside of the element
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSelectOption = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  return (
    <div className="chip-dropdown-container" ref={dropdownRef}>
      <button
        type="button"
        className={`chip-dropdown-button ${isOpen ? 'is-open' : ''}`}
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedOption.label}</span>
        {/* Custom Chevron icon */}
        <svg
          className="chip-dropdown-chevron"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div className={`chip-dropdown-panel ${isOpen ? 'show' : ''}`} role="listbox">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`chip-dropdown-option ${value === option.value ? 'selected' : ''}`}
            role="option"
            aria-selected={value === option.value}
            onClick={() => handleSelectOption(option.value)}
          >
            <span>{option.label}</span>
            {value === option.value && (
              /* Custom checkmark icon for the selected state */
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: 'var(--chip-alumni-accent-cyan)' }}
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
