export const USER_SCHEMA = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    required: true,
    placeholder: 'Enter first name',
    validation: (value) => {
      if (!value || value.trim().length === 0) {
        return 'First name is required';
      }
      if (value.length < 2) {
        return 'First name must be at least 2 characters';
      }
      if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return 'First name can only contain letters, spaces, hyphens, and apostrophes';
      }
      return null;
    }
  },
  {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    required: true,
    placeholder: 'Enter last name',
    validation: (value) => {
      if (!value || value.trim().length === 0) {
        return 'Last name is required';
      }
      if (value.length < 2) {
        return 'Last name must be at least 2 characters';
      }
      if (!/^[a-zA-Z\s'-]+$/.test(value)) {
        return 'Last name can only contain letters, spaces, hyphens, and apostrophes';
      }
      return null;
    }
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    required: true,
    placeholder: '+1-234-567-8900',
    validation: (value) => {
      if (!value || value.trim().length === 0) {
        return 'Phone number is required';
      }
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value)) {
        return 'Phone number contains invalid characters';
      }
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) {
        return 'Phone number must have at least 10 digits';
      }
      if (digits.length > 15) {
        return 'Phone number is too long';
      }
      return null;
    }
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'user@example.com',
    validation: (value) => {
      if (!value || value.trim().length === 0) {
        return 'Email is required';
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
      return null;
    }
  }
];

// Helper function to get initial form data
export const getInitialFormData = () => {
  const initialData = {};
  USER_SCHEMA.forEach(field => {
    initialData[field.name] = '';
  });
  return initialData;
};

// Helper function to validate all fields
export const validateAllFields = (formData) => {
  const errors = {};
  let isValid = true;

  USER_SCHEMA.forEach(field => {
    if (field.validation) {
      const error = field.validation(formData[field.name]);
      if (error) {
        errors[field.name] = error;
        isValid = false;
      }
    }
  });

  return { isValid, errors };
};