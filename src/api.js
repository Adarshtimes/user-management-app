/**
 * API service for handling HTTP requests to JSONPlaceholder API
 * Provides methods for CRUD operations on users
 */

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Generic function to handle API requests with error handling
 * @param {string} url - The API endpoint URL
 * @param {object} options - Fetch options (method, headers, body, etc.)
 * @returns {Promise} - Promise that resolves to the response data
 */
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

/**
 * API methods for user management
 */
export const userAPI = {
  /**
   * Fetch all users from the API
   * @returns {Promise<Array>} Array of user objects
   */
  getAllUsers: () => apiRequest(`${API_BASE_URL}/users`),

  /**
   * Fetch a single user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object>} User object
   */
  getUserById: (id) => apiRequest(`${API_BASE_URL}/users/${id}`),

  /**
   * Create a new user (simulated - JSONPlaceholder doesn't actually create)
   * @param {Object} userData - User data to create
   * @returns {Promise<Object>} Created user object
   */
  createUser: (userData) => 
    apiRequest(`${API_BASE_URL}/users`, {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  /**
   * Update an existing user (simulated)
   * @param {number} id - User ID to update
   * @param {Object} userData - Updated user data
   * @returns {Promise<Object>} Updated user object
   */
  updateUser: (id, userData) => 
    apiRequest(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  /**
   * Delete a user (simulated)
   * @param {number} id - User ID to delete
   * @returns {Promise<Object>} Empty response object
   */
  deleteUser: (id) => 
    apiRequest(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
    }),
};