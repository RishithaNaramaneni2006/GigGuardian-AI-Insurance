import React, { useState, useEffect } from 'react';

const NotificationsModal = ({ user, onClose }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'claim',
      title: 'Claim Approved!',
      message: 'Your claim for Extreme Heat (₹500) has been approved and will be credited within 24 hours.',
      time: '2 hours ago',
      read: false,
      icon: '💰',
      color: '#4caf50'
    },
    {
      id: 2,
      type: 'weather',
      title: 'Weather Alert',
      message: 'Heatwave warning in your area! Temperature expected to reach 42°C tomorrow. Stay hydrated and avoid outdoor work 12-4 PM.',
      time: '5 hours ago',
      read: false,
      icon: '🌡️',
      color: '#ff9800'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Payout Received',
      message: '₹350 has been credited to your bank account for Heavy Rainfall claim.',
      time: '1 day ago',
      read: true,
      icon: '💸',
      color: '#4caf50'
    },
    {
      id: 4,
      type: 'policy',
      title: 'Policy Renewal Reminder',
      message: 'Your Safe Rider policy will renew in 5 days. Premium amount: ₹499.',
      time: '2 days ago',
      read: true,
      icon: '📋',
      color: '#2196f3'
    },
    {
      id: 5,
      type: 'weather',
      title: 'Rain Alert',
      message: 'Heavy rainfall expected tomorrow. Your claim coverage is active. Drive safely!',
      time: '3 days ago',
      read: true,
      icon: '🌧️',
      color: '#2196f3'
    }
  ]);

  const [filter, setFilter] = useState('all'); // all, unread, read
  const [activeTab, setActiveTab] = useState('notifications');

  // Load notifications from localStorage
  useEffect(() => {
    const savedNotifications = localStorage.getItem('notifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, []);

  // Save notifications to localStorage
  const saveNotifications = () => {
    localStorage.setItem('notifications', JSON.stringify(notifications));
  };

  const markAsRead = (id) => {
    const updated = notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    );
    setNotifications(updated);
    saveNotifications();
  };

  const markAllAsRead = () => {
    const updated = notifications.map(notif => ({ ...notif, read: true }));
    setNotifications(updated);
    saveNotifications();
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(notif => notif.id !== id);
    setNotifications(updated);
    saveNotifications();
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
      saveNotifications();
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread') return !notif.read;
    if (filter === 'read') return notif.read;
    return true;
  });

  const getTypeIcon = (type) => {
    const icons = {
      claim: '💰',
      weather: '🌤️',
      payment: '💸',
      policy: '📋',
      alert: '⚠️'
    };
    return icons[type] || '🔔';
  };

  const formatTime = (time) => {
    if (time.includes('min') || time.includes('hour') || time.includes('day')) {
      return time;
    }
    return new Date(time).toLocaleString();
  };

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
        maxWidth: '550px',
        width: '90%',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideUp 0.3s ease-out'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a237e, #283593)',
          padding: '20px 25px',
          borderRadius: '24px 24px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '28px', marginBottom: '5px' }}>🔔</div>
              <h2 style={{ fontSize: '20px', marginBottom: '2px' }}>Notifications</h2>
              <p style={{ fontSize: '11px', opacity: 0.8 }}>Stay updated with your alerts</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{unreadCount}</div>
              <div style={{ fontSize: '10px', opacity: 0.8 }}>Unread</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', padding: '0 20px' }}>
          <button
            onClick={() => setActiveTab('notifications')}
            style={{
              flex: 1,
              padding: '12px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'notifications' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'notifications' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'notifications' ? 'bold' : 'normal',
              fontSize: '14px'
            }}
          >
            📬 Notifications
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            style={{
              flex: 1,
              padding: '12px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'settings' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'settings' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'settings' ? 'bold' : 'normal',
              fontSize: '14px'
            }}
          >
            ⚙️ Settings
          </button>
        </div>

        {activeTab === 'notifications' ? (
          <>
            {/* Notification Filters */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid #e0e0e0' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setFilter('all')}
                  style={{
                    padding: '4px 12px',
                    background: filter === 'all' ? '#1a237e' : '#f0f0f0',
                    color: filter === 'all' ? 'white' : '#666',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  All ({notifications.length})
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  style={{
                    padding: '4px 12px',
                    background: filter === 'unread' ? '#ff9800' : '#f0f0f0',
                    color: filter === 'unread' ? 'white' : '#666',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  Unread ({unreadCount})
                </button>
                <button
                  onClick={() => setFilter('read')}
                  style={{
                    padding: '4px 12px',
                    background: filter === 'read' ? '#4caf50' : '#f0f0f0',
                    color: filter === 'read' ? 'white' : '#666',
                    border: 'none',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '11px'
                  }}
                >
                  Read
                </button>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {notifications.length > 0 && (
                  <>
                    <button
                      onClick={markAllAsRead}
                      style={{
                        padding: '4px 12px',
                        background: 'none',
                        border: '1px solid #e0e0e0',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '11px',
                        color: '#666'
                      }}
                    >
                      Mark all read
                    </button>
                    <button
                      onClick={clearAll}
                      style={{
                        padding: '4px 12px',
                        background: 'none',
                        border: '1px solid #e0e0e0',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '11px',
                        color: '#f44336'
                      }}
                    >
                      Clear all
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Notifications List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '15px 20px' }}>
              {filteredNotifications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 20px', color: '#999' }}>
                  <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔔</div>
                  <p>No notifications to show</p>
                </div>
              ) : (
                filteredNotifications.map(notif => (
                  <div
                    key={notif.id}
                    style={{
                      background: notif.read ? 'white' : '#f5f7ff',
                      borderRadius: '16px',
                      padding: '15px',
                      marginBottom: '12px',
                      border: `1px solid ${notif.read ? '#e0e0e0' : '#1a237e20'}`,
                      position: 'relative',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                  >
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: `${notif.color}20`,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px'
                      }}>
                        {notif.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                          <h4 style={{ fontSize: '14px', fontWeight: 'bold', color: '#333' }}>{notif.title}</h4>
                          {!notif.read && <span style={{ width: '8px', height: '8px', background: '#1a237e', borderRadius: '50%' }} />}
                        </div>
                        <p style={{ fontSize: '12px', color: '#666', marginBottom: '8px', lineHeight: '1.4' }}>{notif.message}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', color: '#999' }}>{notif.time}</span>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            {!notif.read && (
                              <button
                                onClick={() => markAsRead(notif.id)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#1a237e',
                                  fontSize: '11px',
                                  cursor: 'pointer'
                                }}
                              >
                                Mark read
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notif.id)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#999',
                                fontSize: '11px',
                                cursor: 'pointer'
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
              <button
                onClick={onClose}
                style={{
                  padding: '8px 20px',
                  background: '#f0f0f0',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                Close
              </button>
            </div>
          </>
        ) : (
          // Notification Settings Tab
          <div style={{ padding: '20px', overflowY: 'auto' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e' }}>Notification Preferences</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Email Notifications</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Receive notifications via email</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#4caf50',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '28px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                      transition: '0.4s'
                    }} />
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Push Notifications</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Receive push notifications on browser</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#4caf50',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '28px',
                      bottom: '3px',
                      backgroundColor: 'white',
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
                  <input type="checkbox" style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#ccc',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '4px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>

            <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e' }}>Alert Types</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Weather Alerts</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Get alerts for extreme weather conditions</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#4caf50',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '28px',
                      bottom: '3px',
                      backgroundColor: 'white',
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
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#4caf50',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '28px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div>
                  <span style={{ fontWeight: '500' }}>Payment Alerts</span>
                  <p style={{ fontSize: '11px', color: '#666' }}>Get notified about payouts</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '24px' }}>
                  <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#4caf50',
                    borderRadius: '24px',
                    transition: '0.4s'
                  }}>
                    <span style={{
                      position: 'absolute',
                      height: '18px',
                      width: '18px',
                      left: '28px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      borderRadius: '50%'
                    }} />
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={() => alert('Settings saved!')}
              style={{
                width: '100%',
                padding: '12px',
                background: '#1a237e',
                color: 'white',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                fontWeight: 'bold',
                marginBottom: '15px'
              }}
            >
              Save Preferences
            </button>

            <button
              onClick={onClose}
              style={{
                width: '100%',
                padding: '12px',
                background: '#f0f0f0',
                color: '#666',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        )}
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
  );
};

export default NotificationsModal;