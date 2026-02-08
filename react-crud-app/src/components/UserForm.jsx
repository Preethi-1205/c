import React, { useState, useEffect } from 'react';
import FormField from './FormField';
import { USER_SCHEMA, getInitialFormData, validateAllFields } from '../config/userSchema';
import './UserForm.css';

const UserForm = ({ user, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState(getInitialFormData());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Initialize form when user changes
  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData(getInitialFormData());
    }
    setErrors({});
    setTouched({});
  }, [user]);

  // Handle field change
  const handleChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));

    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));

    // Validate field on change
    const field = USER_SCHEMA.find(f => f.name === fieldName);
    if (field && field.validation) {
      const error = field.validation(value);
      setErrors(prev => ({
        ...prev,
        [fieldName]: error
      }));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = {};
    USER_SCHEMA.forEach(field => {
      allTouched[field.name] = true;
    });
    setTouched(allTouched);

    // Validate all fields
    const { isValid, errors: validationErrors } = validateAllFields(formData);
    setErrors(validationErrors);

    // If valid, call onSave
    if (isValid) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <div className="form-grid">
        {USER_SCHEMA.map(field => (
          <FormField
            key={field.name}
            field={field}
            value={formData[field.name]}
            onChange={handleChange}
            error={touched[field.name] ? errors[field.name] : null}
            disabled={isLoading}
          />
        ))}
      </div>

      <div className="form-actions">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : (user?.id ? 'Update User' : 'Create User')}
        </button>
      </div>
    </form>
  );
};

export default UserForm;