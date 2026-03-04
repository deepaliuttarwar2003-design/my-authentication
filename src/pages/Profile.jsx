import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCurrentUser, logout } from '../components/features/auth/authSlice';
import '../index.css'; 

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  if (!user) return null;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U';
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-circle">
            {getInitials(user.name)}
          </div>
          <h2>{user.name}</h2>
          <span className="status-badge">{user.plan || 'Free Plan'}</span>
        </div>
        <div className="profile-body">
          <div className="section-title">Account Information</div>
          <div className="info-grid">
            <div className="info-item">
              <label>Email Address</label>
              <p>{user.email}</p>
            </div>
            <div className="info-item">
              <label>Member Since</label>
              <p>{new Date(user.createdAt).toLocaleDateString()}</p> 
            </div>
          </div>
          <hr className="divider" />
          <div className="section-title">Social Integration</div>
          <div className="info-grid">
            <div className="info-item">
              <label>Instagram ID</label>
              <p className={user.instagramId ? 'text-dark' : 'text-muted'}>
                {user.instagramId || 'Not Connected'}
              </p>
            </div>
            <div className="info-item">
              <label>Facebook Page ID</label>
              <p className={user.pageId ? 'text-dark' : 'text-muted'}>
                {user.pageId || 'Not Connected'}
              </p>
            </div>
            <div className="info-item full-width">
              <label>Page Access Token</label>
              <div className="token-box">
                {user.pageAccessToken 
                  ? `${user.pageAccessToken.substring(0, 20)}...` 
                  : 'No token provided'}
              </div>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;