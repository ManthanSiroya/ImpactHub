import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="card empty-state">
      <div className="empty-icon"><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i></div>
      <h1 style={{ fontSize: '24px', color: 'var(--text-main)', marginBottom: '8px' }}>Page not found</h1>
      <p className="empty-text" style={{ marginBottom: '24px' }}>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn-primary-dark" style={{ width: 'auto', padding: '12px 24px', textDecoration: 'none' }}>
        Back to Dashboard
      </Link>
    </div>
  );
};
