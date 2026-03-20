import React, { useState } from 'react';
import ProfileModal from './ProfileModal';
import SettingsModal from './SettingsModal';
import NotificationsModal from './NotificationsModal';
import HelpSupportModal from './HelpSupportModal';

const ProfileDropdown = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleProfileClick = () => {
    setIsOpen(false);
    setShowProfileModal(true);
  };

  const handleSettingsClick = () => {
    setIsOpen(false);
    setShowSettingsModal(true);
  };

  const handleNotificationsClick = () => {
    setIsOpen(false);
    setShowNotificationsModal(true);
  };

  const handleHelpClick = () => {
    setIsOpen(false);
    setShowHelpModal(true);
  };

  return (
    <>
      <div style={{ position: 'relative' }}>
        {/* User Avatar Button */}
        <button
          onClick={toggleDropdown}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '6px 15px',
            background: '#f0f4f8',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#e0e4e8'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#f0f4f8'}
        >
          <span style={{ fontSize: '18px' }}>👤</span>
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#1a237e' }}>{user?.name || 'User'}</span>
          <span style={{ fontSize: '12px', color: '#666' }}>{isOpen ? '▲' : '▼'}</span>
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <>
            <div
              onClick={() => setIsOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 998
              }}
            />
            
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '8px',
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                minWidth: '280px',
                zIndex: 999,
                overflow: 'hidden'
              }}
            >
              <div style={{
                padding: '16px',
                background: 'linear-gradient(135deg, #1a237e, #283593)',
                color: 'white'
              }}>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>👤</div>
                <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{user?.name || 'User'}</div>
                <div style={{ fontSize: '11px', opacity: 0.8 }}>{user?.email || 'user@example.com'}</div>
                <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px' }}>Member since {new Date().getFullYear()}</div>
              </div>

              <div style={{ padding: '8px 0' }}>
                <div
                  onClick={handleProfileClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f7fb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <span style={{ fontSize: '18px' }}>👤</span>
                  <span style={{ fontSize: '13px', color: '#333' }}>My Profile</span>
                </div>

                <div
                  onClick={handleSettingsClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f7fb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <span style={{ fontSize: '18px' }}>⚙️</span>
                  <span style={{ fontSize: '13px', color: '#333' }}>Settings</span>
                </div>

                <div
                  onClick={handleNotificationsClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f7fb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <span style={{ fontSize: '18px' }}>🔔</span>
                  <span style={{ fontSize: '13px', color: '#333' }}>Notifications</span>
                  <span style={{
                    marginLeft: 'auto',
                    background: '#f44336',
                    color: 'white',
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '10px'
                  }}>
                    3
                  </span>
                </div>

                <div
                  onClick={handleHelpClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f7fb'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <span style={{ fontSize: '18px' }}>❓</span>
                  <span style={{ fontSize: '13px', color: '#333' }}>Help & Support</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #e0e0e0', padding: '8px 0' }}>
                <div
                  onClick={onLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 16px',
                    cursor: 'pointer',
                    color: '#f44336',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#ffebee'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <span style={{ fontSize: '18px' }}>🚪</span>
                  <span style={{ fontSize: '13px', fontWeight: '500' }}>Logout</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <ProfileModal
          user={user}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <SettingsModal
          user={user}
          onClose={() => setShowSettingsModal(false)}
        />
      )}

      {/* Notifications Modal */}
      {showNotificationsModal && (
        <NotificationsModal
          user={user}
          onClose={() => setShowNotificationsModal(false)}
        />
      )}

      {/* Help & Support Modal */}
      {showHelpModal && (
        <HelpSupportModal
          user={user}
          onClose={() => setShowHelpModal(false)}
        />
      )}
    </>
  );
};

export default ProfileDropdown;