import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import CreateUser from './components/CreateUser';
import EditUser from './components/EditUser';
import './App.css';

/**
 * Main App component that sets up routing and layout for the User Management Application
 * Uses React Router for navigation between different views
 */
function App() {
  return (
    <Router>
      <div className="App">
        {/* Header component with navigation */}
        <Header />
        
        {/* Main content area with routing */}
        <main className="main-content">
          <Routes>
            {/* Home route - displays list of users */}
            <Route path="/" element={<UserList />} />
            
            {/* User detail route - shows individual user information */}
            <Route path="/user/:id" element={<UserDetail />} />
            
            {/* Create new user route */}
            <Route path="/create" element={<CreateUser />} />
            
            {/* Edit existing user route */}
            <Route path="/edit/:id" element={<EditUser />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;