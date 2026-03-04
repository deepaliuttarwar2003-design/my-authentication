import React, { useState } from 'react';
import { useRegisterUserMutation } from '../components/features/api/userApi';
import { useNavigate } from 'react-router-dom';
import '../index.css'; 

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    instagramId: '',
    pageId: '',
    pageAccessToken: ''
  });

  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData).unwrap();
      alert('Registration Successful!');
      navigate('/login');
    } catch (err) {
      console.error('Failed to register:', err);
      alert('Registration failed. Email might already exist.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" className="form-control" onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Instagram ID</label>
            <input type="text" name="instagramId" className="form-control" placeholder="Optional" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Page ID</label>
            <input type="text" name="pageId" className="form-control" placeholder="Optional" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Page Access Token</label>
            <input type="text" name="pageAccessToken" className="form-control" placeholder="Optional" onChange={handleChange} />
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;