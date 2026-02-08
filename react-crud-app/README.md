# User Management CRUD Application

A modern, extensible React-based CRUD application for managing user data with a schema-driven architecture that makes adding new fields incredibly simple.

## 🌟 Features

- **Full CRUD Operations**: Create, Read, Update, and Delete users
- **Schema-Driven Architecture**: Add new fields by modifying a single configuration object
- **Real-time Validation**: Field-level validation with instant feedback
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Local Storage Persistence**: Data persists across browser sessions
- **Modern UI**: Clean, futuristic design with smooth animations
- **Mock API Service**: Easily replaceable with real API endpoints

## 🚀 Live Demo

[View Live Application](#) _(Add your deployment link here)_

## 📋 Prerequisites

- Node.js 16+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Setup Instructions

### Option 1: Quick Start (Static Deployment)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd user-crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Option 2: Build for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Deploy** (see Deployment section below)

## 📁 Project Structure

```
user-crud-app/
├── src/
│   └── App.jsx              # Main application component
├── public/
│   └── index.html           # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## ✨ Adding New Fields

One of the key features of this application is its extensibility. Adding new fields requires minimal code changes:

### Step-by-Step Guide

1. **Open the schema configuration** in `App.jsx`
2. **Locate the `USER_SCHEMA` array** (around line 9)
3. **Add your new field object** following this pattern:

```javascript
const USER_SCHEMA = [
  // ... existing fields ...
  {
    name: 'dateOfBirth',        // Unique field identifier
    label: 'Date of Birth',     // Display label
    type: 'date',               // HTML input type
    required: false,            // Is field required?
    validation: (value) => {    // Custom validation function
      if (!value) return null;  // null = no error
      const date = new Date(value);
      if (date > new Date()) {
        return 'Date cannot be in the future';
      }
      return null;
    }
  }
];
```

### Field Configuration Options

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `name` | string | Unique field identifier (camelCase) | Yes |
| `label` | string | Display label shown to users | Yes |
| `type` | string | HTML input type (text, email, tel, date, number, etc.) | Yes |
| `required` | boolean | Whether field is mandatory | Yes |
| `validation` | function | Custom validation function returning error message or null | Yes |

### Examples of New Fields

**Address Field:**
```javascript
{
  name: 'address',
  label: 'Address',
  type: 'text',
  required: false,
  validation: (value) => {
    if (value && value.length < 10) {
      return 'Address must be at least 10 characters';
    }
    return null;
  }
}
```

**Date of Birth Field:**
```javascript
{
  name: 'dateOfBirth',
  label: 'Date of Birth',
  type: 'date',
  required: false,
  validation: (value) => {
    if (!value) return null;
    const birthDate = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age < 18) {
      return 'User must be at least 18 years old';
    }
    return null;
  }
}
```

**Company Field:**
```javascript
{
  name: 'company',
  label: 'Company',
  type: 'text',
  required: false,
  validation: (value) => {
    if (value && value.length < 2) {
      return 'Company name must be at least 2 characters';
    }
    return null;
  }
}
```

**That's it!** The form, validation, display, and storage will automatically handle the new field.

## 🔌 Integrating with a Real API

The application uses a mock API service that can be easily replaced with real API calls:

### Step 1: Locate the UserService class

Find the `UserService` class in `App.jsx` (around line 62)

### Step 2: Replace methods with API calls

```javascript
class UserService {
  async getAll() {
    const response = await fetch('https://your-api.com/users');
    return response.json();
  }

  async create(userData) {
    const response = await fetch('https://your-api.com/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  }

  async update(id, userData) {
    const response = await fetch(`https://your-api.com/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  }

  async delete(id) {
    await fetch(`https://your-api.com/users/${id}`, {
      method: 'DELETE'
    });
    return true;
  }
}
```

### Alternative: JSON Server for Development

If you want a quick mock API for testing:

1. **Install JSON Server**
   ```bash
   npm install -g json-server
   ```

2. **Create `db.json`**
   ```json
   {
     "users": []
   }
   ```

3. **Run JSON Server**
   ```bash
   json-server --watch db.json --port 3001
   ```

4. **Update API endpoints**
   ```javascript
   const API_BASE = 'http://localhost:3001';
   ```

## 🚀 Deployment

### Netlify

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Install Netlify CLI** (optional)
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

   Or use Netlify's drag-and-drop: Drop your `dist` folder at [app.netlify.com/drop](https://app.netlify.com/drop)

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

   Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new)

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Design Decisions

### 1. Schema-Driven Architecture
- **Why**: Enables adding fields without touching UI code
- **Benefit**: Single source of truth for form structure
- **Trade-off**: Slightly more complex initial setup

### 2. Single-File Component
- **Why**: Simplifies deployment and understanding
- **Benefit**: Easy to review and deploy
- **Trade-off**: Would split into modules for larger apps

### 3. Local Storage for Mock Data
- **Why**: No backend required for demo
- **Benefit**: Data persists across sessions
- **Trade-off**: Limited to single browser/device

### 4. Inline Styles
- **Why**: No external dependencies or build configuration
- **Benefit**: Complete portability
- **Trade-off**: Would use CSS modules or styled-components for larger apps

### 5. Real-time Validation
- **Why**: Better user experience
- **Benefit**: Immediate feedback reduces errors
- **Trade-off**: More complex validation logic

## 🧪 Testing

### Manual Testing Checklist

- [ ] Create a new user with all fields
- [ ] Create a user with validation errors
- [ ] Edit an existing user
- [ ] Delete a user
- [ ] Verify data persists after page refresh
- [ ] Test on mobile device
- [ ] Test with empty form submission
- [ ] Test with invalid email format
- [ ] Test with invalid phone number

### Adding Automated Tests

For production use, consider adding:
- Jest for unit testing
- React Testing Library for component testing
- Cypress or Playwright for E2E testing

## 📝 Assumptions

1. **Phone number format**: Accepts international formats with varying lengths (minimum 10 digits)
2. **Email validation**: Standard email regex pattern
3. **Name validation**: Letters, spaces, hyphens, and apostrophes only
4. **Data persistence**: Using browser localStorage (not suitable for multi-user scenarios)
5. **Authentication**: Not implemented (would be needed for production)
6. **Browser support**: Modern browsers with ES6+ support

## 🔐 Security Considerations

For production deployment:
- [ ] Implement authentication and authorization
- [ ] Add CSRF protection
- [ ] Sanitize all user inputs
- [ ] Use HTTPS
- [ ] Implement rate limiting
- [ ] Add proper error logging
- [ ] Validate data on both client and server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📧 Contact

For questions or feedback, please open an issue in the repository.

---

**Built with React + Vite** | **Designed for extensibility** | **Schema-driven architecture**