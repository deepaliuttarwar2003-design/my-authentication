import React, { useState } from 'react';
import { useLoginUserMutation } from '../components/features/api/userApi';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux'; 
import { setCredentials } from '../components/features/auth/authSlice'; 
import { FiMail, FiLock, FiAlertCircle, FiSend } from 'react-icons/fi'; 

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  const [focusedInput, setFocusedInput] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const users = await loginUser(formData).unwrap();
      
      if (users.length > 0) {
        const user = users[0];
        dispatch(setCredentials(user)); 
        navigate('/connect'); 
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      console.error("Login Error:", err); 
      setError('Server error. Please ensure json-server is running on port 5000.');
    }
  };

  // --- MODERN AIRY SAAS STYLES ---
  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      // Very soft, beautiful glowing gradient background typical of modern friendly SaaS
      background: 'radial-gradient(circle at 15% 50%, rgba(236, 72, 153, 0.08), transparent 25%), radial-gradient(circle at 85% 30%, rgba(99, 102, 241, 0.12), transparent 25%), #fafafa',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      padding: '20px',
      boxSizing: 'border-box',
    },
    card: {
      backgroundColor: '#ffffff',
      width: '100%',
      maxWidth: '420px',
      padding: '48px 40px',
      borderRadius: '24px', // Softer, rounder corners
      border: '1px solid rgba(0, 0, 0, 0.04)', // Barely visible border
      boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.05)', // Very soft, airy shadow
      boxSizing: 'border-box',
    },
    iconWrapper: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '24px',
    },
    topIcon: {
      backgroundColor: '#f4e9ff', // Soft purple background
      color: '#9333ea', // Vibrant purple icon
      padding: '16px',
      borderRadius: '20px', // Squircle shape
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerText: {
      fontSize: '1.75rem',
      fontWeight: '800',
      color: '#111827',
      margin: '0 0 8px 0',
      textAlign: 'center',
      letterSpacing: '-0.5px',
    },
    subText: {
      color: '#6b7280',
      fontSize: '0.95rem',
      margin: '0 0 32px 0',
      textAlign: 'center',
      lineHeight: '1.5',
    },
    errorBox: {
      backgroundColor: '#fef2f2',
      color: '#ef4444',
      padding: '14px',
      borderRadius: '12px',
      marginBottom: '24px',
      fontSize: '0.9rem',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    inputWrapper: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      marginBottom: '16px',
    },
    icon: {
      position: 'absolute',
      left: '16px',
      color: '#9ca3af',
      display: 'flex',
      transition: 'color 0.2s ease',
    },
    inputBase: {
      width: '100%',
      padding: '16px 16px 16px 48px', // Taller, more luxurious inputs
      backgroundColor: '#f9fafb', // Very light gray, almost white
      border: '2px solid transparent', // Invisible border normally
      borderRadius: '16px', // Highly rounded
      fontSize: '0.95rem',
      fontWeight: '500',
      color: '#111827',
      outline: 'none',
      boxSizing: 'border-box',
      transition: 'all 0.2s ease',
    },
    optionsRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '0.9rem',
      fontWeight: '500',
      marginBottom: '32px',
      marginTop: '8px',
    },
    rememberMe: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#4b5563',
      cursor: 'pointer',
    },
    link: {
      color: '#9333ea', // Brand purple
      textDecoration: 'none',
      transition: 'color 0.2s ease',
    },
    button: {
      width: '100%',
      padding: '16px',
      // Friendly, vibrant, high-converting gradient
      background: isLoading 
        ? '#d8b4fe' 
        : 'linear-gradient(to right, #9333ea, #ec4899)', // Purple to Pink
      color: '#ffffff',
      border: 'none',
      borderRadius: '16px', // Matches input roundness
      fontSize: '1rem',
      fontWeight: '700',
      cursor: isLoading ? 'not-allowed' : 'pointer',
      boxShadow: isHovered && !isLoading 
        ? '0 10px 25px -5px rgba(147, 51, 234, 0.4)' 
        : '0 4px 10px -2px rgba(147, 51, 234, 0.2)',
      transform: isHovered && !isLoading ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    footer: {
      textAlign: 'center',
      marginTop: '32px',
      fontSize: '0.9rem',
      color: '#6b7280',
      fontWeight: '500',
    },
    footerLink: {
      color: '#111827',
      fontWeight: '700',
      textDecoration: 'none',
      marginLeft: '6px',
      borderBottom: '2px solid #e5e7eb',
      paddingBottom: '2px',
      transition: 'border-color 0.2s ease',
    }
  };

  const getInputStyle = (inputName) => {
    let style = { ...styles.inputBase };
    if (focusedInput === inputName) {
      style.backgroundColor = '#ffffff';
      style.borderColor = '#d8b4fe'; // Soft purple border
      style.boxShadow = '0 0 0 4px rgba(147, 51, 234, 0.1)'; // Soft purple halo
    }
    return style;
  };

  const getIconStyle = (inputName) => {
    let style = { ...styles.icon };
    if (focusedInput === inputName) {
      style.color = '#9333ea'; 
    }
    return style;
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* A friendly, abstract icon at the top */}
        <div style={styles.iconWrapper}>
          <div style={styles.topIcon}>
            <FiSend size={28} />
          </div>
        </div>

        <div>
          <h2 style={styles.headerText}>Welcome back</h2>
          <p style={styles.subText}>Log in to manage your automated campaigns.</p>
        </div>

        {error && (
          <div style={styles.errorBox}>
            <FiAlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.inputWrapper}>
            <span style={getIconStyle('email')}><FiMail size={20} /></span>
            <input 
              type="email" 
              name="email" 
              placeholder="name@company.com" 
              value={formData.email}
              onChange={handleChange} 
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              required 
              style={getInputStyle('email')}
            />
          </div>

          <div style={styles.inputWrapper}>
            <span style={getIconStyle('password')}><FiLock size={20} /></span>
            <input 
              type="password" 
              name="password" 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange} 
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
              required 
              style={getInputStyle('password')}
            />
          </div>

          <div style={styles.optionsRow}>
            <label style={styles.rememberMe}>
              <input type="checkbox" style={{ margin: 0, width: '16px', height: '16px', cursor: 'pointer', accentColor: '#9333ea' }} /> 
              <span>Remember me</span>
            </label>
            <a 
              href="#" 
              style={styles.link}
              onMouseOver={(e) => e.target.style.color = '#7e22ce'}
              onMouseOut={(e) => e.target.style.color = '#9333ea'}
            >
              Forgot password?
            </a>
          </div>

          <button 
            type="submit" 
            style={styles.button} 
            disabled={isLoading}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {isLoading ? 'Signing in...' : 'Sign in to workspace'}
          </button>
        </form>

        <div style={styles.footer}>
          New to the platform? 
          <Link 
            to="/register" 
            style={styles.footerLink}
            onMouseOver={(e) => e.target.style.borderColor = '#9333ea'}
            onMouseOut={(e) => e.target.style.borderColor = '#e5e7eb'}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;