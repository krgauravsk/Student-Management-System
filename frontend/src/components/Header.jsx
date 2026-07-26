import React from 'react';

export const Header = () => {
  return (
    <header className="navbar">
      <div className="brand">
        <div className="brand-icon">🎓</div>
        <div>
          <h1 className="brand-title">Student Hub</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Full-Stack Spring Boot & React Application
          </p>
        </div>
      </div>
    </header>
  );
};
