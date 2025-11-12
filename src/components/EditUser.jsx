import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../api';
import UserForm from './UserForm';
import LoadingSpinner from './LoadingSpinner';

/**
 * EditUser component for updating existing users
 * Fetches user data and uses the reusable UserForm component
 */
const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch user data on component mount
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
   * Handle user update
   * @param {Object} userData - Updated user data from the form
   */
  const handleUpdateUser = async (userData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      
      const updatedUser = await userAPI.updateUser(id, userData);
      
      // Create updated user object with the original ID
      const updatedUserData = {
        ...updatedUser,
        id: parseInt(id), // Ensure ID is a number
        ...userData
      };
      
      alert('User updated successfully!');
      // Navigate back to home with updated user data
      navigate('/', { state: { updatedUser: updatedUserData } });
    } catch (err) {
      setError('Failed to update user. Please try again.');
      console.error('Error updating user:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading user data..." />;

  if (error && !user) {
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

  return (
    <div className="edit-user-container">
      <div className="page-header">
        <h2>Edit User</h2>
        <div className="action-buttons">
          <Link to={`/user/${id}`} className="btn btn-secondary">
            View User
          </Link>
          <Link to="/" className="btn btn-secondary">
            Back to Users
          </Link>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <div className="form-container">
        <UserForm
          initialData={user}
          onSubmit={handleUpdateUser}
          isLoading={isSubmitting}
          submitText="Update User"
        />
      </div>
    </div>
  );
};

export default EditUser;