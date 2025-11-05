import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { addPost, editPost, deletePost, clearPosts } from '../store/postsSlice';
import EditModal from './EditModal';

const PostsPage = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingPost, setEditingPost] = useState(null);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { currentUser } = useSelector((state) => state.auth);
  const { posts, loading, error } = useSelector((state) => state.posts);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearPosts());
    navigate('/login');
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (title.trim() && body.trim()) {
      dispatch(addPost({
        title: title.trim(),
        body: body.trim(),
        userId: currentUser.id,
      }));
      setTitle('');
      setBody('');
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
  };

  const handleSaveEdit = (updatedPost) => {
    dispatch(editPost(updatedPost));
    setEditingPost(null);
  };

  const handleDelete = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(postId));
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="posts-container">
      <div className="posts-header">
        <div>
          <h1>Blog Manager</h1>
          {currentUser && (
            <p className="welcome-text">Welcome, {currentUser.username}!</p>
          )}
        </div>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>

      {error && (
        <div className="error-message">
          Error loading posts: {error}
        </div>
      )}

      {/* Add Post Form */}
      <div className="add-post-form">
        <h3>Add New Post</h3>
        <form onSubmit={handleAddPost}>
          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Post Content"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
          <button type="submit" className="add-button">
            Add Post
          </button>
        </form>
      </div>

      {/* Posts Grid */}
      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className="post-actions">
              <button
                onClick={() => handleEdit(post)}
                className="edit-button"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(post.id)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {posts.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          No posts available. Add your first post above!
        </div>
      )}

      {/* Edit Modal */}
      {editingPost && (
        <EditModal
          post={editingPost}
          onSave={handleSaveEdit}
          onCancel={() => setEditingPost(null)}
        />
      )}
    </div>
  );
};

export default PostsPage;
