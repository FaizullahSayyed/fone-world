import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaEnvelope, FaShieldAlt } from 'react-icons/fa';
import './Login.css';

const Login: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    if (isAdminMode) {
      setTimeout(() => {
        if (formData.email === 'admin@foneworld.com' && formData.password === 'admin123') {
          localStorage.setItem('token', 'fake-admin-jwt-token');
          localStorage.setItem('userName', 'Super Admin');
          localStorage.setItem('role', 'admin');
          navigate('/admin');
        } else {
          setErrorMsg('Invalid admin credentials. (Hint: admin@foneworld.com / admin123)');
        }
        setLoading(false);
      }, 600);
      return;
    }

    const endpoint = isLoginView ? '/api/auth/login' : '/api/auth/register';
    const payload = isLoginView
      ? { email: formData.email, password: formData.password }
      : { name: formData.name, email: formData.email, password: formData.password };

    try {
      const response = await fetch(`http://127.0.0.1:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // Store token and user name
      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.user.name);
      localStorage.setItem('role', data.user.role);
      
      navigate('/');
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          {isAdminMode ? (
            <FaShieldAlt style={{ fontSize: '3rem', color: '#ff6b6b', marginBottom: '1rem' }} />
          ) : null}
          <h2>
            {isAdminMode ? 'Admin Portal' : isLoginView ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p>
            {isAdminMode
              ? 'Enter admin credentials to continue'
              : isLoginView
              ? 'Login to continue to Fone World'
              : 'Join Fone World today'}
          </p>
        </div>

        {errorMsg && <div className="auth-error">{errorMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLoginView && !isAdminMode && (
            <div className="input-group">
              <FaUser className="input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                required={!isLoginView && !isAdminMode}
              />
            </div>
          )}

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading} style={isAdminMode ? { background: 'linear-gradient(135deg, #ff6b6b 0%, #aa0000 100%)', boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)' } : {}}>
            {loading ? 'Processing...' : isAdminMode ? 'Secure Login' : isLoginView ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          {!isAdminMode ? (
            <>
              <p>
                {isLoginView ? "Don't have an account? " : "Already have an account? "}
                <span
                  className="auth-switch"
                  onClick={() => {
                    setIsLoginView(!isLoginView);
                    setErrorMsg('');
                  }}
                >
                  {isLoginView ? 'Create one' : 'Login here'}
                </span>
              </p>
              <button
                type="button"
                className="auth-admin-btn"
                onClick={() => {
                  setIsAdminMode(true);
                  setErrorMsg('');
                }}
              >
                Admin Login
              </button>
            </>
          ) : (
            <p>
              Not an admin?{' '}
              <span
                className="auth-switch"
                onClick={() => {
                  setIsAdminMode(false);
                  setErrorMsg('');
                }}
              >
                Return to User Login
              </span>
            </p>
          )}

          <button type="button" className="auth-back-btn" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
