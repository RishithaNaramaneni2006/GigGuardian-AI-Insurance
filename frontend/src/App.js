import React, { useState, useEffect } from 'react';
import './App.css';
import GigInsuranceDashboard from './components/GigInsuranceDashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [userData, setUserData] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState({
    hasUpper: false,
    hasLower: false,
    hasNumber: false,
    hasSpecial: false,
    length: false
  });
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isPasswordTouched, setIsPasswordTouched] = useState(false);
  
  // Signup form data
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  // Login form data
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setUserData(JSON.parse(user));
      setIsLoggedIn(true);
    }
  }, []);

  // Password strength checker
  const checkPasswordStrength = (password) => {
    const strength = {
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      length: password.length >= 8
    };
    setPasswordStrength(strength);
    return strength;
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value
    });
    
    if (name === 'password') {
      checkPasswordStrength(value);
      if (value.length > 0) {
        setIsPasswordTouched(true);
      }
    }
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const validateSignup = () => {
    const newErrors = {};
    if (!signupData.name) newErrors.name = 'Name is required';
    if (!signupData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(signupData.email)) newErrors.email = 'Email is invalid';
    if (!signupData.phone) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(signupData.phone)) newErrors.phone = 'Phone number must be 10 digits';
    
    // Password validation
    if (!signupData.password) {
      newErrors.password = 'Password is required';
    } else {
      if (!passwordStrength.hasUpper) newErrors.password = 'Password must contain at least one uppercase letter (A-Z)';
      else if (!passwordStrength.hasLower) newErrors.password = 'Password must contain at least one lowercase letter (a-z)';
      else if (!passwordStrength.hasNumber) newErrors.password = 'Password must contain at least one number (0-9)';
      else if (!passwordStrength.hasSpecial) newErrors.password = 'Password must contain at least one special character (!@#$%^&*)';
      else if (!passwordStrength.length) newErrors.password = 'Password must be at least 8 characters long';
    }
    
    if (signupData.password !== signupData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    return newErrors;
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const validationErrors = validateSignup();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === signupData.email)) {
      setErrors({ email: 'Email already registered' });
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: signupData.name,
      email: signupData.email,
      phone: signupData.phone,
      password: signupData.password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('user', JSON.stringify(newUser));
    
    setUserData(newUser);
    setIsLoggedIn(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
    
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      setUserData(user);
      setIsLoggedIn(true);
    } else {
      setErrors({ login: 'Invalid email or password' });
    }
  };

  // Calculate password strength percentage
  const getStrengthPercentage = () => {
    const requirements = Object.values(passwordStrength);
    const met = requirements.filter(r => r === true).length;
    return (met / 5) * 100;
  };

  const getStrengthColor = () => {
    const percent = getStrengthPercentage();
    if (percent <= 20) return '#f44336';
    if (percent <= 40) return '#ff9800';
    if (percent <= 60) return '#ffc107';
    if (percent <= 80) return '#8bc34a';
    return '#4caf50';
  };

  const getStrengthText = () => {
    const percent = getStrengthPercentage();
    if (percent <= 20) return 'Weak';
    if (percent <= 40) return 'Fair';
    if (percent <= 60) return 'Good';
    if (percent <= 80) return 'Strong';
    return 'Very Strong';
  };

  if (isLoggedIn) {
    return <GigInsuranceDashboard />;
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '500px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        {/* Logo Section */}
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
            {/* Professional Logo SVG */}
            <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 10 L85 25 L85 55 C85 75 70 88 50 95 C30 88 15 75 15 55 L15 25 L50 10Z" 
                    fill="url(#loginGrad)" 
                    stroke="url(#loginBorder)" 
                    strokeWidth="2"/>
              <path d="M50 38 L50 55 M35 48 L65 48" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M50 38 C60 38 68 42 68 48" stroke="white" strokeWidth="2" fill="none" opacity="0.9"/>
              <path d="M50 38 C40 38 32 42 32 48" stroke="white" strokeWidth="2" fill="none" opacity="0.9"/>
              <circle cx="50" cy="43" r="5" fill="white" opacity="0.95"/>
              <line x1="50" y1="34" x2="50" y2="30" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <line x1="60" y1="37" x2="64" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <line x1="40" y1="37" x2="36" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <line x1="66" y1="47" x2="70" y2="47" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <line x1="34" y1="47" x2="30" y2="47" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M62 57 L52 67 L56 71 L48 81 L58 71 L54 67 L62 57Z" fill="white" opacity="0.9"/>
              <circle cx="72" cy="22" r="3" fill="white" opacity="0.8">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="28" cy="22" r="3" fill="white" opacity="0.8">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <defs>
                <linearGradient id="loginGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
                <linearGradient id="loginBorder" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffd966"/>
                  <stop offset="100%" stopColor="#ffb347"/>
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="48" fill="none" stroke="url(#loginGrad)" strokeWidth="1" opacity="0.3">
                <animate attributeName="r" values="48;52;48" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
          <h1 style={{ 
            fontSize: '28px', 
            marginBottom: '5px',
            background: 'linear-gradient(135deg, #1a237e, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            GigGuardian AI
          </h1>
          <p style={{ color: '#666', fontSize: '13px' }}>AI-Powered Insurance for India's Gig Workers</p>
          <p style={{ color: '#999', fontSize: '11px', marginTop: '5px' }}>🛡️ Protecting delivery partners from weather-related income loss</p>
        </div>

        {/* Toggle Buttons */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <button
            onClick={() => {
              setShowSignup(false);
              setErrors({});
              setIsPasswordTouched(false);
            }}
            style={{
              flex: 1,
              padding: '12px',
              background: !showSignup ? '#1a237e' : '#f0f0f0',
              color: !showSignup ? 'white' : '#666',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Login
          </button>
          <button
            onClick={() => {
              setShowSignup(true);
              setErrors({});
              setIsPasswordTouched(false);
            }}
            style={{
              flex: 1,
              padding: '12px',
              background: showSignup ? '#1a237e' : '#f0f0f0',
              color: showSignup ? 'white' : '#666',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            Sign Up
          </button>
        </div>

        {errors.login && (
          <div style={{
            background: '#ffebee',
            color: '#f44336',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            ⚠️ {errors.login}
          </div>
        )}

        {/* Login Form */}
        {!showSignup && (
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Email Address</label>
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Password</label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="••••••"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Login
            </button>
          </form>
        )}

        {/* Signup Form */}
        {showSignup && (
          <form onSubmit={handleSignup}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={signupData.name}
                onChange={handleSignupChange}
                placeholder="Enter your full name"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: `2px solid ${errors.name ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              {errors.name && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.name}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Email Address *</label>
              <input
                type="email"
                name="email"
                value={signupData.email}
                onChange={handleSignupChange}
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: `2px solid ${errors.email ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              {errors.email && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.email}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={signupData.phone}
                onChange={handleSignupChange}
                placeholder="10-digit mobile number"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: `2px solid ${errors.phone ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              {errors.phone && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.phone}</span>}
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Password *</label>
              <input
                type="password"
                name="password"
                value={signupData.password}
                onChange={handleSignupChange}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                placeholder="Enter strong password"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: `2px solid ${errors.password ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              
              {/* Password Requirements */}
              {isPasswordTouched && (
                <div style={{
                  marginTop: '12px',
                  padding: '12px',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0',
                  animation: 'fadeIn 0.3s ease-in'
                }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#555' }}>
                    Password Requirements:
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '6px',
                    fontSize: '12px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: passwordStrength.hasUpper ? '#4caf50' : '#999', fontSize: '14px' }}>
                        {passwordStrength.hasUpper ? '✅' : '❌'}
                      </span>
                      <span style={{ color: passwordStrength.hasUpper ? '#4caf50' : '#666' }}>
                        At least one uppercase letter (A-Z)
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: passwordStrength.hasLower ? '#4caf50' : '#999', fontSize: '14px' }}>
                        {passwordStrength.hasLower ? '✅' : '❌'}
                      </span>
                      <span style={{ color: passwordStrength.hasLower ? '#4caf50' : '#666' }}>
                        At least one lowercase letter (a-z)
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: passwordStrength.hasNumber ? '#4caf50' : '#999', fontSize: '14px' }}>
                        {passwordStrength.hasNumber ? '✅' : '❌'}
                      </span>
                      <span style={{ color: passwordStrength.hasNumber ? '#4caf50' : '#666' }}>
                        At least one number (0-9)
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: passwordStrength.hasSpecial ? '#4caf50' : '#999', fontSize: '14px' }}>
                        {passwordStrength.hasSpecial ? '✅' : '❌'}
                      </span>
                      <span style={{ color: passwordStrength.hasSpecial ? '#4caf50' : '#666' }}>
                        At least one special character (!@#$%^&*)
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: passwordStrength.length ? '#4caf50' : '#999', fontSize: '14px' }}>
                        {passwordStrength.length ? '✅' : '❌'}
                      </span>
                      <span style={{ color: passwordStrength.length ? '#4caf50' : '#666' }}>
                        At least 8 characters long
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Password Strength Meter */}
              {isPasswordTouched && signupData.password && (
                <div style={{ marginTop: '10px' }}>
                  <div style={{
                    height: '4px',
                    background: '#e0e0e0',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${getStrengthPercentage()}%`,
                      height: '100%',
                      background: getStrengthColor(),
                      transition: 'width 0.3s'
                    }} />
                  </div>
                  <div style={{
                    textAlign: 'right',
                    marginTop: '5px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    color: getStrengthColor()
                  }}>
                    {getStrengthText()}
                  </div>
                </div>
              )}
              {errors.password && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.password}</span>}
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={signupData.confirmPassword}
                onChange={handleSignupChange}
                placeholder="••••••"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: `2px solid ${errors.confirmPassword ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '10px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
              {errors.confirmPassword && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.confirmPassword}</span>}
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Create Account
            </button>
          </form>
        )}

        <div style={{ textAlign: 'center', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #e0e0e0' }}>
          <p style={{ fontSize: '12px', color: '#999' }}>🔒 Secure & Encrypted</p>
          <p style={{ fontSize: '10px', color: '#bbb', marginTop: '5px' }}>
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;