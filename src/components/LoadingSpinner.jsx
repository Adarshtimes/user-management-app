import React from 'react';

/**
 * Loading spinner component for showing loading states
 * @param {string} message - Optional loading message
 */
const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingSpinner;