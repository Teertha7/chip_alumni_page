import React from 'react';
import AlumniCard from './AlumniCard';
import './AlumniPage.css';

// SVG Icon for empty state - tech circuit theme
const EmptyCircuitIcon = () => (
  <svg
    className="chip-alumni-empty-icon"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Microchip body */}
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    {/* Disabled connection lines */}
    <line x1="9" y1="9" x2="15" y2="15" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="15" x2="4" y2="15" />
  </svg>
);

export default function AlumniGrid({ alumni }) {
  if (!alumni || alumni.length === 0) {
    return (
      <div className="chip-alumni-empty">
        <EmptyCircuitIcon />
        <h4 className="chip-alumni-empty-title">Connection Offline</h4>
        <p className="chip-alumni-empty-text">
          No alumni records match the selected graduation filter. Please try adjusting your graduation year query.
        </p>
      </div>
    );
  }

  return (
    <div className="chip-alumni-grid">
      {alumni.map((member, index) => (
        <AlumniCard 
          key={`${member.name}-${index}`} 
          member={member} 
        />
      ))}
    </div>
  );
}
