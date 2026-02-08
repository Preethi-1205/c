Complete Setup Guide (5 Minutes)
Follow these steps exactly to get your application running.

STEP 1: Create Project Folder (30 seconds)
On Windows:
bashmkdir user-crud-app
cd user-crud-app
On Mac/Linux:
bashmkdir user-crud-app
cd user-crud-app

STEP 2: Create Folder Structure (30 seconds)
On Windows:
bashmkdir src
mkdir src\components
mkdir src\config
mkdir src\services
mkdir public
On Mac/Linux:
bashmkdir -p src/components
mkdir -p src/config
mkdir -p src/services
mkdir public

STEP 3: Create All Files (3 minutes)
Create each file exactly as shown below. Copy the entire code for each file.
📄 File 1: package.json
Location: Root folder (user-crud-app/package.json)
Create the file:
bash# Windows: notepad package.json
# Mac: touch package.json && open package.json
# Linux: nano package.json
Paste this code:
json{
  "name": "user-crud-app",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}

📄 File 2: vite.config.js
Location: Root folder (user-crud-app/vite.config.js)
javascriptimport { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

📄 File 3: index.html
Location: Root folder (user-crud-app/index.html)
html<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>User Management CRUD Application</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

### 📄 File 4: `.gitignore`
**Location:** Root folder (`user-crud-app/.gitignore`)
```
node_modules/
dist/
.env
.env.local
*.log
.DS_Store

📄 File 5: src/config/userSchema.js
Location: user-crud-app/src/config/userSchema.js
javascriptexport const USER_SCHEMA = [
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
        return 'First name can only contain letters';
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
        return 'Last name can only contain letters';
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

export const getInitialFormData = () => {
  const initialData = {};
  USER_SCHEMA.forEach(field => {
    initialData[field.name] = '';
  });
  return initialData;
};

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

📄 File 6: src/services/userService.js
Location: user-crud-app/src/services/userService.js
javascriptclass UserService {
  constructor() {
    this.storageKey = 'user_crud_app_data';
    this.users = this.loadFromStorage();
    this.nextId = this.getNextId();
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return [];
    }
  }

  saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.users));
  }

  getNextId() {
    if (this.users.length === 0) return 1;
    return Math.max(...this.users.map(u => u.id)) + 1;
  }

  delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getAll() {
    await this.delay(300);
    return [...this.users];
  }

  async create(userData) {
    await this.delay(400);
    const newUser = {
      id: this.nextId++,
      ...userData,
      createdAt: new Date().toISOString()
    };
    this.users.push(newUser);
    this.saveToStorage();
    return { ...newUser };
  }

  async update(id, userData) {
    await this.delay(400);
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    this.users[index] = {
      ...this.users[index],
      ...userData,
      id: this.users[index].id,
      updatedAt: new Date().toISOString()
    };
    this.saveToStorage();
    return { ...this.users[index] };
  }

  async delete(id) {
    await this.delay(300);
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    this.users.splice(index, 1);
    this.saveToStorage();
    return true;
  }
}

export const userService = new UserService();

📄 File 7: src/components/FormField.jsx
Location: user-crud-app/src/components/FormField.jsx
javascriptimport React from 'react';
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
        type={field.type}
        value={value || ''}
        onChange={(e) => onChange(field.name, e.target.value)}
        placeholder={field.placeholder}
        disabled={disabled}
        className={error ? 'input-error' : ''}
      />
      {error && (
        <div className="error-message">⚠️ {error}</div>
      )}
    </div>
  );
};

export default FormField;

📄 File 8: src/components/FormField.css
Location: user-crud-app/src/components/FormField.css
css.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.form-field label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #333;
}

.required-indicator {
  color: #e74c3c;
}

.form-field input {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.2s;
}

.form-field input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-field input.input-error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 0.85rem;
}

📄 File 9: src/components/UserForm.jsx
Location: user-crud-app/src/components/UserForm.jsx
javascriptimport React, { useState, useEffect } from 'react';
import FormField from './FormField';
import { USER_SCHEMA, getInitialFormData, validateAllFields } from '../config/userSchema';
import './UserForm.css';

const UserForm = ({ user, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState(getInitialFormData());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData(getInitialFormData());
    }
    setErrors({});
    setTouched({});
  }, [user]);

  const handleChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    const field = USER_SCHEMA.find(f => f.name === fieldName);
    if (field && field.validation) {
      const error = field.validation(value);
      setErrors(prev => ({ ...prev, [fieldName]: error }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {};
    USER_SCHEMA.forEach(field => {
      allTouched[field.name] = true;
    });
    setTouched(allTouched);

    const { isValid, errors: validationErrors } = validateAllFields(formData);
    setErrors(validationErrors);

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
        <button type="button" onClick={onCancel} className="btn btn-secondary" disabled={isLoading}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Saving...' : (user?.id ? 'Update User' : 'Create User')}
        </button>
      </div>
    </form>
  );
};

export default UserForm;

📄 File 10: src/components/UserForm.css
Location: user-crud-app/src/components/UserForm.css
css.user-form {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #2980b9;
}

.btn-secondary {
  background-color: #ecf0f1;
  color: #34495e;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

📄 File 11: src/components/UserCard.jsx
Location: user-crud-app/src/components/UserCard.jsx
javascriptimport React from 'react';
import { USER_SCHEMA } from '../config/userSchema';
import './UserCard.css';

const UserCard = ({ user, onEdit, onDelete, isDeleting }) => {
  const handleDelete = () => {
    if (window.confirm(`Delete ${user.firstName} ${user.lastName}?`)) {
      onDelete(user.id);
    }
  };

  return (
    <div className="user-card">
      <div className="user-card-header">
        <h3>{user.firstName} {user.lastName}</h3>
        <div className="user-card-actions">
          <button onClick={() => onEdit(user)} className="btn-icon btn-edit" disabled={isDeleting}>
            ✏️
          </button>
          <button onClick={handleDelete} className="btn-icon btn-delete" disabled={isDeleting}>
            🗑️
          </button>
        </div>
      </div>
      <div className="user-card-body">
        {USER_SCHEMA.filter(f => f.name !== 'firstName' && f.name !== 'lastName').map(field => (
          user[field.name] && (
            <div key={field.name} className="user-detail">
              <span className="detail-label">{field.label}:</span>
              <span className="detail-value">{user[field.name]}</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default UserCard;

📄 File 12: src/components/UserCard.css
Location: user-crud-app/src/components/UserCard.css
css.user-card {
  background: #fff;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.2s;
}

.user-card:hover {
  border-color: #3498db;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.user-card-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.user-card-header h3 {
  margin: 0;
  color: #2c3e50;
}

.user-card-actions {
  display: flex;
  gap: 0.5rem;
}

.btn-icon {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 6px;
  background: #ecf0f1;
  cursor: pointer;
  font-size: 1.2rem;
}

.btn-edit:hover:not(:disabled) {
  background: #3498db;
}

.btn-delete:hover:not(:disabled) {
  background: #e74c3c;
}

.user-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.user-detail {
  display: flex;
  gap: 0.5rem;
}

.detail-label {
  font-weight: 600;
  color: #7f8c8d;
}

.detail-value {
  color: #2c3e50;
}

📄 File 13: src/components/Notification.jsx
Location: user-crud-app/src/components/Notification.jsx
javascriptimport React, { useEffect } from 'react';
import './Notification.css';

const Notification = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`notification notification-${type}`}>
      <span>{type === 'success' ? '✓' : '✕'}</span>
      <span>{message}</span>
      <button onClick={onClose}>✕</button>
    </div>
  );
};

export default Notification;

📄 File 14: src/components/Notification.css
Location: user-crud-app/src/components/Notification.css
css.notification {
  position: fixed;
  top: 2rem;
  right: 2rem;
  padding: 1rem 1.5rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  animation: slideIn 0.3s ease;
}

.notification-success {
  background-color: #2ecc71;
  color: white;
}

.notification-error {
  background-color: #e74c3c;
  color: white;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

📄 File 15: src/App.jsx
Location: user-crud-app/src/App.jsx
javascriptimport React, { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserCard from './components/UserCard';
import Notification from './components/Notification';
import { userService } from './services/userService';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      showNotification('Failed to load users', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const handleCreate = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleSave = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingUser?.id) {
        await userService.update(editingUser.id, formData);
        showNotification('User updated!', 'success');
      } else {
        await userService.create(formData);
        showNotification('User created!', 'success');
      }
      await loadUsers();
      setShowForm(false);
      setEditingUser(null);
    } catch (error) {
      showNotification('Failed to save', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await userService.delete(id);
      showNotification('User deleted!', 'success');
      await loadUsers();
    } catch (error) {
      showNotification('Failed to delete', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>👥 User Management</h1>
          <p>CRUD Application</p>
        </div>
        {!showForm && (
          <button onClick={handleCreate} className="btn btn-primary">
            ➕ Add User
          </button>
        )}
      </header>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <main className="app-main">
        {showForm ? (
          <section className="form-section">
            <h2>{editingUser ? 'Edit User' : 'Create User'}</h2>
            <UserForm
              user={editingUser}
              onSave={handleSave}
              onCancel={handleCancel}
              isLoading={isSubmitting}
            />
          </section>
        ) : (
          <section className="users-section">
            {isLoading ? (
              <div className="loading">Loading...</div>
            ) : users.length === 0 ? (
              <div className="empty">No users yet!</div>
            ) : (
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
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;

📄 File 16: src/App.css
Location: user-crud-app/src/App.css
css* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
}

.header-content h1 {
  font-size: 2rem;
  color: #2c3e50;
}

.header-content p {
  color: #7f8c8d;
}

.app-main {
  min-height: 400px;
}

.form-section,
.users-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.loading,
.empty {
  text-align: center;
  padding: 4rem;
  color: #7f8c8d;
}

@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    gap: 1rem;
  }
  
  .users-grid {
    grid-template-columns: 1fr;
  }
}

📄 File 17: src/main.jsx
Location: user-crud-app/src/main.jsx
javascriptimport React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

STEP 4: Install Dependencies (1 minute)
Open your terminal in the user-crud-app folder and run:
bashnpm install
```

Wait for installation to complete. You should see:
```
added 200 packages in 30s

STEP 5: Start the Application (30 seconds)
bashnpm run dev
```

You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
```

---

## STEP 6: Open in Browser (10 seconds)

Open your browser and go to:
```
http://localhost:5173
You should see the User Management application! 🎉

✅ Verify It Works
Test 1: Create User

Click "Add User" button
Fill in:

First Name: John
Last Name: Doe
Phone: +1-555-0123
Email: john@example.com


Click "Create User"
✅ You should see a green success message
✅ User card appears in the list

Test 2: Validation

Click "Add User"
Click "Create User" without filling anything
✅ You should see 4 red error messages

Test 3: Edit User

Click the ✏️ (pencil) icon on a user card
Change the email
Click "Update User"
✅ Changes are saved

Test 4: Delete User

Click the 🗑️ (trash) icon on a user card
Click "OK" in the confirmation popup
✅ User is removed


🎯 Troubleshooting
Problem: "npm: command not found"
Solution: Install Node.js from https://nodejs.org/
Problem: Port 5173 already in use
Solution: Vite will automatically use port 5174 or 5175
Problem: Blank white screen
Solution:

Press F12 to open browser console
Check for errors
Make sure all files are created correctly

Problem: "Cannot find module"
Solution:
bashrm -rf node_modules
npm install

📦 Build for Production
When ready to deploy:
bashnpm run build
This creates a dist folder with your production files.

🚀 Deploy to Netlify

Run npm run build
Go to https://app.netlify.com/drop
Drag the dist folder
Get your live URL!