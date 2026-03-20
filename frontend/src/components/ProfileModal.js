import React, { useState } from 'react';

const ProfileModal = ({ user, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    city: user?.city || 'Vijayawada',
    platform: user?.platform || 'Zomato',
    weeklyEarnings: user?.weeklyEarnings || 8000
  });

  const handleSave = () => {
    // Save to localStorage
    const updatedUser = { ...user, ...editedUser };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.email === user?.email);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
    }
    
    setIsEditing(false);
    alert('Profile updated successfully!');
    // Reload to reflect changes
    window.location.reload();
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
          <div style={{ fontSize: '60px', marginBottom: '10px' }}>👤</div>
          <h2 style={{ fontSize: '24px', marginBottom: '5px' }}>My Profile</h2>
          <p style={{ fontSize: '12px', opacity: 0.8 }}>View and manage your account details</p>
        </div>

        {/* Profile Content */}
        <div style={{ padding: '25px' }}>
          {/* Profile Summary Card */}
          <div style={{
            background: '#f5f7fb',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '25px',
            textAlign: 'center'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              fontSize: '36px',
              fontWeight: 'bold',
              color: 'white'
            }}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <h3 style={{ fontSize: '20px', marginBottom: '5px', color: '#1a237e' }}>{user?.name || 'User'}</h3>
            <p style={{ fontSize: '12px', color: '#666' }}>Member since {new Date().toLocaleDateString()}</p>
          </div>

          {/* Account Details */}
          <div style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              📋 Account Details
            </h4>
            
            <div style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Full Name</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedUser.name}
                    onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  />
                ) : (
                  <span style={{ fontWeight: '500', fontSize: '13px', color: '#333' }}>{user?.name || 'Not set'}</span>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Email Address</span>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedUser.email}
                    onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  />
                ) : (
                  <span style={{ fontWeight: '500', fontSize: '13px', color: '#333' }}>{user?.email || 'Not set'}</span>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Phone Number</span>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedUser.phone}
                    onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  />
                ) : (
                  <span style={{ fontWeight: '500', fontSize: '13px', color: '#333' }}>{user?.phone || 'Not set'}</span>
                )}
              </div>
            </div>
          </div>

          {/* Work Details */}
          <div style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🏢 Work Details
            </h4>
            
            <div style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Delivery Platform</span>
                {isEditing ? (
                  <select
                    value={editedUser.platform}
                    onChange={(e) => setEditedUser({ ...editedUser, platform: e.target.value })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  >
                    <option value="zomato">Zomato</option>
                    <option value="swiggy">Swiggy</option>
                    <option value="zepto">Zepto</option>
                    <option value="amazon">Amazon</option>
                    <option value="dunzo">Dunzo</option>
                    <option value="blinkit">Blinkit</option>
                  </select>
                ) : (
                  <span style={{ fontWeight: '500', fontSize: '13px', color: '#333', textTransform: 'capitalize' }}>{user?.platform || 'Not set'}</span>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>City</span>
                {isEditing ? (
                  <select
                    value={editedUser.city}
                    onChange={(e) => setEditedUser({ ...editedUser, city: e.target.value })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Pune">Pune</option>
                    <option value="Ahmedabad">Ahmedabad</option>
                    <option value="Vijayawada">Vijayawada</option>
                    <option value="Guntur">Guntur</option>
                    <option value="Visakhapatnam">Visakhapatnam</option>
                    <option value="Tirupati">Tirupati</option>
                  </select>
                ) : (
                  <span style={{ fontWeight: '500', fontSize: '13px', color: '#333' }}>{user?.city || 'Not set'}</span>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>Weekly Earnings</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={editedUser.weeklyEarnings}
                    onChange={(e) => setEditedUser({ ...editedUser, weeklyEarnings: parseInt(e.target.value) })}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      border: '1px solid #e0e0e0', 
                      fontSize: '13px',
                      width: '60%',
                      textAlign: 'right'
                    }}
                  />
                ) : (
                  <span style={{ fontWeight: 'bold', fontSize: '13px', color: '#4caf50' }}>₹{user?.weeklyEarnings || 8000}/week</span>
                )}
              </div>
            </div>
          </div>

          {/* Insurance Details */}
          <div style={{ marginBottom: '25px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🛡️ Insurance Details
            </h4>
            
            <div style={{
              background: '#e8f5e9',
              borderRadius: '12px',
              padding: '18px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>Active Plan</span>
                <span style={{ fontWeight: 'bold', color: '#4caf50' }}>🏍️ Safe Rider</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>Coverage Amount</span>
                <span style={{ fontWeight: 'bold' }}>₹8,000/week</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>Weekly Premium</span>
                <span style={{ fontWeight: 'bold' }}>₹499/week</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>Payout Speed</span>
                <span style={{ fontWeight: 'bold', color: '#ff9800' }}>⚡ 24 hours</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '12px', color: '#666' }}>Next Payment Due</span>
                <span style={{ fontWeight: 'bold', color: '#ff9800' }}>5 days</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#4caf50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '30px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  💾 Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#f0f0f0',
                    color: '#666',
                    border: 'none',
                    borderRadius: '30px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#1a237e',
                    color: 'white',
                    border: 'none',
                    borderRadius: '30px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  ✏️ Edit Profile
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
                    fontSize: '14px',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  Close
                </button>
              </>
            )}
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
    </div>
  );
};

export default ProfileModal;