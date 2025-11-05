# Blog Manager with Authentication, Redux, and React Router

A modern blog management application built with React, Redux Toolkit, and React Router that demonstrates authentication, CRUD operations, and state management.

## Features

### 🔐 Authentication
- Login with predefined user credentials
- Protected routes that require authentication
- Session management with Redux

### 📝 Blog Management
- View posts fetched from JSONPlaceholder API
- Add new posts locally
- Edit existing posts with modal popup
- Delete posts with confirmation
- Real-time updates using Redux state

### 🎨 Modern UI
- Responsive design that works on all devices
- Beautiful gradient backgrounds and smooth animations
- Loading spinners and error handling
- Modal dialogs for editing posts

## Demo Credentials

Use any of these username/password combinations to log in:

- **alice** / **1234**
- **bob** / **abcd**
- **charlie** / **pass**
- **david** / **1111**
- **eve** / **2222**

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
src/
├── components/
│   ├── LoginPage.js          # Login form with authentication
│   ├── PostsPage.js          # Main blog management interface
│   ├── EditModal.js          # Modal for editing posts
│   └── ProtectedRoute.js     # Route protection component
├── store/
│   ├── store.js              # Redux store configuration
│   ├── authSlice.js          # Authentication state management
│   ├── usersSlice.js         # User data (static)
│   └── postsSlice.js         # Posts state with async thunks
├── App.js                    # Main app component with routing
├── App.css                   # Application styles
├── index.js                  # React app entry point
└── index.css                 # Global styles
```

## Redux State Structure

### Auth Slice
```javascript
{
  isAuth: false,
  currentUser: null,
  error: null
}
```

### Users Slice (Static Data)
```javascript
{
  users: [
    { id: 1, username: "alice", password: "1234" },
    { id: 2, username: "bob", password: "abcd" },
    // ... more users
  ]
}
```

### Posts Slice
```javascript
{
  posts: [],
  loading: false,
  error: null
}
```

## Key Features Implemented

### 🔄 Async Operations
- **fetchPosts**: Automatically fetches posts from JSONPlaceholder API after successful login
- Error handling for network requests
- Loading states with spinner animations

### 🛡️ Route Protection
- **ProtectedRoute** component prevents unauthorized access
- Automatic redirect to login page for unauthenticated users
- Redirect to posts page after successful login

### ✨ CRUD Operations
- **Create**: Add new posts with auto-generated IDs
- **Read**: Display posts in a responsive grid layout
- **Update**: Edit posts using a modal dialog
- **Delete**: Remove posts with confirmation dialog

### 🎯 User Experience
- Form validation and error messages
- Responsive design for mobile and desktop
- Smooth animations and hover effects
- Confirmation dialogs for destructive actions

## API Integration

Posts are fetched from: `https://jsonplaceholder.typicode.com/posts?_limit=5`

This provides realistic sample data while keeping the response size manageable.

## Built With

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing
- **React Redux** - React-Redux bindings
- **JSONPlaceholder** - Fake REST API for testing

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## How It Works

1. **Login Flow:**
   - User enters credentials on `/login`
   - Credentials are validated against static user data
   - On success: user is authenticated and posts are fetched
   - On failure: error message is displayed

2. **Posts Management:**
   - Posts are automatically loaded after login
   - New posts are added to the top of the list
   - Editing opens a modal with pre-filled form
   - Deletion requires user confirmation

3. **Logout:**
   - Clears authentication state
   - Clears posts from memory
   - Redirects to login page

## Future Enhancements

- Real backend integration
- User registration
- Post categories and tags
- Search and filter functionality
- Pagination for large post lists
- Rich text editor for post content
