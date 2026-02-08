import React from 'react';
import './FormField.css';

const FormField = ({ field, value, onChange, error, disabled }) => {
  return (
    <div className="form-field">
      <label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="required-indicator">*</span>}
      </label>
      
      <input
        id={field.name}
        name={field.name}
        type={field.type}
        value={value || ''}
        onChange={(e) => onChange(field.name, e.target.value)}
        placeholder={field.placeholder}
        disabled={disabled}
        className={error ? 'input-error' : ''}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${field.name}-error` : undefined}
      />
      
      {error && (
        <div className="error-message" id={`${field.name}-error`} role="alert">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default FormField;