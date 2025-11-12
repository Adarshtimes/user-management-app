import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Header component with navigation links
 * Provides consistent navigation across all pages
 */
const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">
          <Link to="/">User Management</Link>
        </h1>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/create" className="nav-link create-btn">Add User</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;