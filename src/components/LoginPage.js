import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginRequest, loginSuccess, loginFailure } from '../store/authSlice';
import { fetchPosts } from '../store/postsSlice';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { isAuth, error } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);

  useEffect(() => {
    if (isAuth) {
      navigate('/posts');
    }
  }, [isAuth, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginRequest());

    // Check credentials against dummy users
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      // Login success
      dispatch(loginSuccess({ id: user.id, username: user.username }));
      // Fetch posts immediately after successful login
      dispatch(fetchPosts());
    } else {
      // Login failure
      dispatch(loginFailure('Invalid username or password'));
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login to Blog Manager</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter username"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter password"
          />
        </div>
        
        <button type="submit" className="login-button">
          Login
        </button>
        
        <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          <strong>Demo Credentials:</strong><br />
          alice/1234, bob/abcd, charlie/pass, david/1111, eve/2222
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
