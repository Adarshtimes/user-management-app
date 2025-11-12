import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { userAPI } from '../api';
import LoadingSpinner from './LoadingSpinner';

/**
 * UserDetail component displays detailed information about a single user
 * Fetches user data based on the ID from URL parameters
 */
const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch user details on component mount or when ID changes
   */
  useEffect(() => {
    fetchUser();
  }, [id]);

  /**
   * Fetch user data from API
   */
  const fetchUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await userAPI.getUserById(id);
      setUser(userData);
    } catch (err) {
      setError('Failed to fetch user details. User may not exist.');
      console.error('Error fetching user:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle user deletion with confirmation
   */
  const handleDeleteUser = async () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      try {
        await userAPI.deleteUser(user.id);
        alert('User deleted successfully!');
        navigate('/');
      } catch (err) {
        setError('Failed to delete user. Please try again.');
        console.error('Error deleting user:', err);
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading user details..." />;

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary">
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>User Not Found</h2>
          <p>The user you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary">
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-detail-container">
      <div className="page-header">
        <h2>User Details</h2>
        <div className="action-buttons">
          <Link to={`/edit/${user.id}`} className="btn btn-primary">
            Edit User
          </Link>
          <button onClick={handleDeleteUser} className="btn btn-danger">
            Delete User
          </button>
        </div>
      </div>

      <div className="user-detail-card">
        <div className="user-info-section">
          <h3>Personal Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>ID:</label>
              <span>{user.id}</span>
            </div>
            <div className="info-item">
              <label>Name:</label>
              <span>{user.name}</span>
            </div>
            <div className="info-item">
              <label>Username:</label>
              <span>{user.username}</span>
            </div>
            <div className="info-item">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>
            <div className="info-item">
              <label>Phone:</label>
              <span>{user.phone}</span>
            </div>
            <div className="info-item">
              <label>Website:</label>
              <span>{user.website}</span>
            </div>
          </div>
        </div>

        {user.address && (
          <div className="user-info-section">
            <h3>Address</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Street:</label>
                <span>{user.address.street} {user.address.suite}</span>
              </div>
              <div className="info-item">
                <label>City:</label>
                <span>{user.address.city}</span>
              </div>
              <div className="info-item">
                <label>Zipcode:</label>
                <span>{user.address.zipcode}</span>
              </div>
            </div>
          </div>
        )}

        {user.company && (
          <div className="user-info-section">
            <h3>Company</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Name:</label>
                <span>{user.company.name}</span>
              </div>
              <div className="info-item">
                <label>Catchphrase:</label>
                <span>{user.company.catchPhrase}</span>
              </div>
              <div className="info-item">
                <label>Business:</label>
                <span>{user.company.bs}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="navigation-buttons">
        <Link to="/" className="btn btn-secondary">
          Back to Users
        </Link>
      </div>
    </div>
  );
};

export default UserDetail;