import React from 'react';
import { USER_SCHEMA } from '../config/userSchema';
import './UserCard.css';

const UserCard = ({ user, onEdit, onDelete, isDeleting }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
      onDelete(user.id);
    }
  };

  return (
    <div className="user-card">
      <div className="user-card-header">
        <h3>{user.firstName} {user.lastName}</h3>
        <div className="user-card-actions">
          <button
            onClick={() => onEdit(user)}
            className="btn-icon btn-edit"
            title="Edit user"
            disabled={isDeleting}
          >
            ✏️
          </button>
          <button
            onClick={handleDelete}
            className="btn-icon btn-delete"
            title="Delete user"
            disabled={isDeleting}
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="user-card-body">
        {USER_SCHEMA
          .filter(field => field.name !== 'firstName' && field.name !== 'lastName')
          .map(field => (
            user[field.name] && (
              <div key={field.name} className="user-detail">
                <span className="detail-label">{field.label}:</span>
                <span className="detail-value">{user[field.name]}</span>
              </div>
            )
          ))}
      </div>

      {isDeleting && (
        <div className="deleting-overlay">
          Deleting...
        </div>
      )}
    </div>
  );
};

export default UserCard;