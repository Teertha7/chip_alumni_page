import React, { useState } from 'react';
import './AlumniPage.css';

// SVG Icons for self-contained social links
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

// Helper to match company domain name for Clearbit API
const getCompanyDomain = (companyName) => {
  const name = companyName.toLowerCase();
  if (name.includes('intel')) return 'intel.com';
  if (name.includes('stmicroelectronics') || name.includes('st micro')) return 'st.com';
  if (name.includes('microsoft')) return 'microsoft.com';
  if (name.includes('marvell')) return 'marvell.com';
  if (name.includes('boeing')) return 'boeing.com';
  if (name.includes('limechat')) return 'limechat.ai';
  if (name.includes('fractal')) return 'fractal.ai';
  if (name.includes('saankhya')) return 'saankhyalabs.com';
  return null;
};

// Custom dynamic image loader from Google Favicon API (Adblocker safe)
const CompanyLogo = ({ companyName }) => {
  const domain = getCompanyDomain(companyName);
  const [hasError, setHasError] = useState(false);
  
  if (companyName.toLowerCase().includes('saankhya') && !hasError) {
    return (
      <img
        src="/icons/saankhya.png"
        alt="Saankhya Labs logo"
        className="chip-alumni-company-logo-img"
        onError={() => setHasError(true)}
      />
    );
  }
  
  if (domain && !hasError) {
    return (
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
        alt={`${companyName} logo`}
        className="chip-alumni-company-logo-img"
        onError={() => setHasError(true)}
      />
    );
  }
  
  // Generic Tech Chip Icon fallback
  return (
    <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: 'block', color: 'var(--chip-alumni-accent-primary)' }}>
      <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
      <rect x="9" y="9" width="6" height="6" />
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
};

export default function AlumniCard({ member }) {
  const {
    name,
    designation,
    image,
    linkedin,
    instagram,
    github,
    graduationYear,
    company,
    role,
  } = member;

  return (
    <div className="chip-alumni-card">
      {/* Left Column: Avatar & Socials */}
      <div className="chip-alumni-left-col">
        <div className="chip-alumni-avatar-wrapper">
          <img
            src={image}
            alt={`${name} Profile`}
            className="chip-alumni-avatar"
            loading="lazy"
          />
        </div>
        
        {/* Social Link List */}
        {(linkedin || github || instagram) && (
          <div className="chip-alumni-socials">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-alumni-social-icon"
                aria-label={`${name}'s LinkedIn`}
              >
                <LinkedInIcon />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-alumni-social-icon"
                aria-label={`${name}'s GitHub`}
              >
                <GitHubIcon />
              </a>
            )}
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="chip-alumni-social-icon"
                aria-label={`${name}'s Instagram`}
              >
                <InstagramIcon />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Details Stack */}
      <div className="chip-alumni-details">
        <h3 className="chip-alumni-name" title={name}>
          {name}
        </h3>
        
        <span className="chip-alumni-designation" title={designation}>
          {designation}
        </span>
        
        <span className="chip-alumni-year">
          Class of {graduationYear}
        </span>

        {/* Conditional Internship Badge render */}
        {company && (
          <div className="chip-alumni-internship">
            <span className="chip-alumni-internship-label">Internship</span>
            <div className="chip-alumni-company-badge" title={`${role ? role : 'Intern'} at ${company}`}>
              <span className="chip-alumni-company-logo">
                <CompanyLogo companyName={company} />
              </span>
              <span className="chip-alumni-company-name">{company}</span>
            </div>
            {role && (
              <span className="chip-alumni-internship-role" title={role}>
                {role}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
