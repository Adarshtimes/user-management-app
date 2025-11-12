import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../api';
import UserForm from './UserForm';

/**
 * CreateUser component for adding new users
 * Uses the reusable UserForm component
 */
const CreateUser = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle user creation
   * @param {Object} userData - User data from the form
   */
  const handleCreateUser = async (userData) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const newUser = await userAPI.createUser(userData);
      
      // Since JSONPlaceholder is a fake API, we'll create a mock user with a new ID
      const mockUser = {
        ...newUser,
        id: Date.now(), // Use timestamp as unique ID
        ...userData
      };
      
      alert('User created successfully!');
      // Navigate back with the new user data
      navigate('/', { state: { newUser: mockUser } });
    } catch (err) {
      setError('Failed to create user. Please try again.');
      console.error('Error creating user:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-user-container">
      <div className="page-header">
        <h2>Create New User</h2>
        <Link to="/" className="btn btn-secondary">
          Back to Users
        </Link>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <div className="form-container">
        <UserForm
          onSubmit={handleCreateUser}
          isLoading={isLoading}
          submitText="Create User"
        />
      </div>
    </div>
  );
};

export default CreateUser;