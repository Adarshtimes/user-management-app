import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { userAPI } from '../api';
import LoadingSpinner from './LoadingSpinner';


const UserList = () => {
  const location = useLocation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch all users from the JSONPlaceholder API
   */
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsers = await userAPI.getAllUsers();
      setUsers(fetchedUsers);
    } catch (err) {
      setError('Failed to fetch users. Please try again later.');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch users from API on component mount
   */
  useEffect(() => {
    fetchUsers();
  }, []);

  /**
   * Handle new user or updated user from navigation state
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      // Handle new user
      if (location.state?.newUser && !loading) {
        console.log('Adding new user:', location.state.newUser);
        setUsers(prevUsers => {
          // Check if user already exists
          const exists = prevUsers.find(u => u.id === location.state.newUser.id);
          if (!exists) {
            return [location.state.newUser, ...prevUsers];
          }
          return prevUsers;
        });
        // Clear the state
        window.history.replaceState({}, document.title);
      }
      // Handle updated user
      else if (location.state?.updatedUser && !loading) {
        console.log('Updating user:', location.state.updatedUser);
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user.id === location.state.updatedUser.id 
              ? location.state.updatedUser 
              : user
          )
        );
        // Clear the state
        window.history.replaceState({}, document.title);
      }
    }, 500); // Wait for users to be loaded

    return () => clearTimeout(timer);
  }, [location.state, loading]);

  /**
   * Handle user deletion with confirmation
   * @param {number} userId - ID of user to delete
   * @param {string} userName - Name of user for confirmation dialog
   */
  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      try {
        await userAPI.deleteUser(userId);
        // Remove user from local state (simulated deletion)
        setUsers(users.filter(user => user.id !== userId));
        alert('User deleted successfully!');
      } catch (err) {
        setError('Failed to delete user. Please try again.');
        console.error('Error deleting user:', err);
      }
    }
  };

  if (loading) return <LoadingSpinner message="Loading users..." />;

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchUsers} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="page-header">
        <h2>Users ({users.length})</h2>
        <Link to="/create" className="btn btn-primary">
          Add New User
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <p>No users found.</p>
          <Link to="/create" className="btn btn-primary">
            Create your first user
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td data-label="Name">{user.name}</td>
                  <td data-label="Email">{user.email}</td>
                  <td data-label="Actions">
                    <div className="action-buttons">
                      <Link 
                        to={`/user/${user.id}`} 
                        className="btn btn-secondary btn-sm"
                      >
                        View
                      </Link>
                      <Link 
                        to={`/edit/${user.id}`} 
                        className="btn btn-primary btn-sm"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDeleteUser(user.id, user.name)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;