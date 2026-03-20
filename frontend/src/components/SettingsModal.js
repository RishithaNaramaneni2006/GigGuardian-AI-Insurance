import React, { useState, useEffect } from 'react';

const SettingsModal = ({ user, onClose }) => {
  const [settings, setSettings] = useState({
    // Notification Settings
    emailNotifications: true,
    smsNotifications: true,
    whatsappNotifications: true,
    weatherAlerts: true,
    claimAlerts: true,
    paymentAlerts: true,
    
    // Language Settings
    language: 'en',
    
    // Theme Settings
    theme: 'light',
    
    // Privacy Settings
    shareLocation: true,
    shareEarnings: false,
    
    // Security Settings
    twoFactorAuth: false,
    biometricLogin: false,
    
    // Delivery Preferences
    preferredHours: 'day',
    maxDistance: 10,
    vehicleType: 'scooter'
  });
  
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Load saved settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
    // Apply theme
    if (settings.theme === 'dark') {
      document.body.style.backgroundColor = '#1a1a2e';
    } else {
      document.body.style.backgroundColor = '#f5f7fb';
    }
  };

  const handleChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  const handlePasswordChange = () => {
    if (!currentPassword) {
      setPasswordError('Please enter current password');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    
    // Update password in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.email === user?.email);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      setPasswordError('');
      setShowPasswordModal(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      alert('Password changed successfully!');
    }
  };

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' }
  ];

  const hoursOptions = [
    { value: 'day', label: 'Day (9 AM - 7 PM)', icon: '☀️' },
    { value: 'night', label: 'Night (7 PM - 4 AM)', icon: '🌙' },
    { value: 'flexible', label: 'Flexible', icon: '🔄' }
  ];

  const vehicleOptions = [
    { value: 'bicycle', label: 'Bicycle', icon: '🚲' },
    { value: 'scooter', label: 'Scooter', icon: '🛵' },
    { value: 'motorcycle', label: 'Motorcycle', icon: '🏍️' },
    { value: 'car', label: 'Car', icon: '🚗' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        maxWidth: '700px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto',
        animation: 'slideUp 0.3s ease-out'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a237e, #283593)',
          padding: '25px',
          borderRadius: '24px 24px 0 0',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>⚙️</div>
          <h2 style={{ fontSize: '24px', marginBottom: '5px' }}>Settings</h2>
          <p style={{ fontSize: '12px', opacity: 0.8 }}>Customize your app experience</p>
        </div>

        {/* Settings Content */}
        <div style={{ padding: '25px' }}>
          
          {/* Notification Settings */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🔔 Notification Preferences
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Email Notifications</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Receive updates via email</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.emailNotifications ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.emailNotifications ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>SMS Notifications</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Receive SMS alerts</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.smsNotifications}
                    onChange={(e) => handleChange('smsNotifications', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.smsNotifications ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.smsNotifications ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>WhatsApp Notifications</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Receive updates on WhatsApp</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.whatsappNotifications}
                    onChange={(e) => handleChange('whatsappNotifications', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.whatsappNotifications ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.whatsappNotifications ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Alert Settings */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              ⚠️ Alert Preferences
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Weather Alerts</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Get notifications for extreme weather</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.weatherAlerts}
                    onChange={(e) => handleChange('weatherAlerts', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.weatherAlerts ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.weatherAlerts ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Claim Alerts</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Get notified when claims are processed</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.claimAlerts}
                    onChange={(e) => handleChange('claimAlerts', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.claimAlerts ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.claimAlerts ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Payment Alerts</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Get notified about payouts</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.paymentAlerts}
                    onChange={(e) => handleChange('paymentAlerts', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.paymentAlerts ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.paymentAlerts ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Language Settings */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🌐 Language
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => handleChange('language', lang.code)}
                    style={{
                      padding: '10px',
                      background: settings.language === lang.code ? '#1a237e' : 'white',
                      color: settings.language === lang.code ? 'white' : '#333',
                      border: settings.language === lang.code ? 'none' : '1px solid #e0e0e0',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Delivery Preferences */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🚚 Delivery Preferences
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Preferred Working Hours</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {hoursOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleChange('preferredHours', option.value)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: settings.preferredHours === option.value ? '#1a237e' : 'white',
                        color: settings.preferredHours === option.value ? 'white' : '#333',
                        border: settings.preferredHours === option.value ? 'none' : '1px solid #e0e0e0',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <span>{option.icon}</span>
                      <span style={{ fontSize: '12px' }}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Vehicle Type</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {vehicleOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => handleChange('vehicleType', option.value)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: settings.vehicleType === option.value ? '#1a237e' : 'white',
                        color: settings.vehicleType === option.value ? 'white' : '#333',
                        border: settings.vehicleType === option.value ? 'none' : '1px solid #e0e0e0',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <span>{option.icon}</span>
                      <span style={{ fontSize: '12px' }}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Max Delivery Distance (km)</label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="5"
                  value={settings.maxDistance}
                  onChange={(e) => handleChange('maxDistance', parseInt(e.target.value))}
                  style={{ width: '100%' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                  <span style={{ fontSize: '11px', color: '#666' }}>5 km</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>10 km</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>15 km</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>20 km</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>25 km</span>
                  <span style={{ fontSize: '11px', color: '#666' }}>30 km</span>
                </div>
                <p style={{ textAlign: 'center', marginTop: '8px', fontWeight: 'bold' }}>Current: {settings.maxDistance} km</p>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🔒 Security
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <button
                onClick={() => setShowPasswordModal(true)}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#1a237e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  marginBottom: '15px',
                  fontWeight: '500'
                }}
              >
                🔐 Change Password
              </button>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Two-Factor Authentication</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Add extra security to your account</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.twoFactorAuth}
                    onChange={(e) => handleChange('twoFactorAuth', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.twoFactorAuth ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.twoFactorAuth ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Privacy Settings - FIXED */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🔒 Privacy
            </h3>
            <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Share Location</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Allow app to access your location</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.shareLocation}
                    onChange={(e) => handleChange('shareLocation', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.shareLocation ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.shareLocation ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Share Earnings Data</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Allow sharing of earnings for leaderboard</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input
                    type="checkbox"
                    checked={settings.shareEarnings}
                    onChange={(e) => handleChange('shareEarnings', e.target.checked)}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: settings.shareEarnings ? '#4caf50' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '24px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: settings.shareEarnings ? '28px' : '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <button
              onClick={saveSettings}
              style={{
                flex: 1,
                padding: '12px',
                background: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px'
              }}
            >
              💾 Save All Settings
            </button>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '12px',
                background: '#f0f0f0',
                color: '#666',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Close
            </button>
          </div>
        </div>

        <style>{`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2100
        }}>
          <div style={{
            background: 'white',
            borderRadius: '24px',
            maxWidth: '400px',
            width: '90%',
            padding: '25px'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>Change Password</h3>
            <input
              type="password"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
            />
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ width: '100%', padding: '12px', marginBottom: '12px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
            />
            {passwordError && <p style={{ color: '#f44336', fontSize: '12px', marginBottom: '12px' }}>{passwordError}</p>}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={handlePasswordChange} style={{ flex: 1, padding: '12px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Update</button>
              <button onClick={() => { setShowPasswordModal(false); setPasswordError(''); }} style={{ flex: 1, padding: '12px', background: '#f0f0f0', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsModal;