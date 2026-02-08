import React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserCard from './components/UserCard';
import Notification from './components/Notification';
import { userService } from './services/userService';
import './App.css';

function App() {
  // State management
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [notification, setNotification] = useState(null);

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  // Load all users
  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      showNotification('Failed to load users', 'error');
      console.error('Load users error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Show notification
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  // Close notification
  const closeNotification = () => {
    setNotification(null);
  };

  // Open create form
  const handleCreate = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  // Save user (create or update)
  const handleSave = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingUser?.id) {
        // Update existing user
        await userService.update(editingUser.id, formData);
        showNotification('User updated successfully!', 'success');
      } else {
        // Create new user
        await userService.create(formData);
        showNotification('User created successfully!', 'success');
      }
      
      await loadUsers();
      setShowForm(false);
      setEditingUser(null);
    } catch (error) {
      showNotification('Failed to save user', 'error');
      console.error('Save user error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await userService.delete(id);
      showNotification('User deleted successfully!', 'success');
      await loadUsers();
    } catch (error) {
      showNotification('Failed to delete user', 'error');
      console.error('Delete user error:', error);
    } finally {
      setDeletingId(null);
    }
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>👥 User Management System</h1>
          <p className="subtitle">Complete CRUD Operations with Schema-Driven Architecture</p>
        </div>
        {!showForm && (
          <button onClick={handleCreate} className="btn btn-primary btn-large">
            ➕ Add New User
          </button>
        )}
      </header>

      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={closeNotification}
        />
      )}

      {/* Main Content */}
      <main className="app-main">
        {showForm ? (
          // Form Section
          <section className="form-section">
            <h2>{editingUser ? '✏️ Edit User' : '➕ Create New User'}</h2>
            <UserForm
              user={editingUser}
              onSave={handleSave}
              onCancel={handleCancel}
              isLoading={isSubmitting}
            />
          </section>
        ) : (
          // Users List Section
          <section className="users-section">
            {isLoading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading users...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No users yet</h3>
                <p>Click "Add New User" to create your first user</p>
              </div>
            ) : (
              <>
                <div className="users-header">
                  <h2>All Users ({users.length})</h2>
                </div>
                <div className="users-grid">
                  {users.map(user => (
                    <UserCard
                      key={user.id}
                      user={user}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      isDeleting={deletingId === user.id}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React • Schema-Driven Architecture • Extensible Design</p>
      </footer>
    </div>
  );
}

export default App;