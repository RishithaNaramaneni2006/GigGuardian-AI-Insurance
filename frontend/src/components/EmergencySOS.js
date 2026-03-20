import React, { useState, useEffect } from 'react';

const EmergencySOS = ({ workerData }) => {
  const [active, setActive] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [location, setLocation] = useState(null);
  const [emergencyType, setEmergencyType] = useState('');
  const [message, setMessage] = useState('');
  const [contacts, setContacts] = useState([
    { name: 'Police', number: '100', icon: '👮', color: '#1a237e' },
    { name: 'Ambulance', number: '102', icon: '🚑', color: '#f44336' },
    { name: 'Women Helpline', number: '1091', icon: '👩', color: '#9c27b0' },
    { name: 'Roadside Assistance', number: '1800-1234', icon: '🛞', color: '#ff9800' }
  ]);
  const [emergencyLog, setEmergencyLog] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [contactAdded, setContactAdded] = useState(false);

  // Get user's location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocation(null);
        }
      );
    }
  }, []);

  const triggerSOS = () => {
    setActive(true);
    setCountdown(5);
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          sendEmergencyAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const sendEmergencyAlert = () => {
    const emergency = {
      id: Date.now(),
      type: emergencyType || 'General Emergency',
      timestamp: new Date().toLocaleString(),
      location: location ? `${location.lat}, ${location.lng}` : 'Location unavailable',
      status: 'Active',
      message: message || 'Emergency assistance requested'
    };
    
    setEmergencyLog([emergency, ...emergencyLog]);
    
    // Play alert sound simulation
    alert(`🚨 SOS ALERT! \n\nEmergency services notified for ${workerData?.name || 'Worker'} at ${location ? `${location.lat}, ${location.lng}` : 'unknown location'}. \n\nHelp is on the way!`);
    
    // Auto-reset after 10 seconds
    setTimeout(() => {
      setActive(false);
      setEmergencyType('');
      setMessage('');
    }, 10000);
  };

  const cancelSOS = () => {
    setActive(false);
    setCountdown(0);
    setEmergencyType('');
    setMessage('');
  };

  const callContact = (number) => {
    window.open(`tel:${number}`);
  };

  const addCustomContact = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const number = e.target.number.value;
    if (name && number) {
      setContacts([...contacts, { name, number, icon: '👤', color: '#607d8b' }]);
      setContactAdded(true);
      setTimeout(() => setContactAdded(false), 3000);
      setShowForm(false);
    }
  };

  const getEmergencyMessage = () => {
    const messages = {
      accident: '🚗 Accident reported! Emergency services dispatched.',
      theft: '👤 Theft reported! Local police alerted.',
      medical: '🏥 Medical emergency! Ambulance on the way.',
      breakdown: '🛞 Roadside assistance dispatched.',
      fire: '🔥 Fire department notified!',
      harassment: '👮 Police alerted for harassment case.'
    };
    return messages[emergencyType] || 'Emergency services notified. Help is on the way!';
  };

  const quickActions = [
    { id: 'accident', label: 'Accident', icon: '🚗', color: '#f44336' },
    { id: 'theft', label: 'Theft', icon: '👤', color: '#ff9800' },
    { id: 'medical', label: 'Medical', icon: '🏥', color: '#4caf50' },
    { id: 'breakdown', label: 'Breakdown', icon: '🛞', color: '#2196f3' },
    { id: 'fire', label: 'Fire', icon: '🔥', color: '#ff5722' },
    { id: 'harassment', label: 'Harassment', icon: '⚠️', color: '#9c27b0' }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>🚨 Emergency SOS</h2>
        <p style={{ color: '#666' }}>24/7 Emergency assistance for gig workers</p>
      </div>

      {/* Main SOS Button */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={triggerSOS}
          disabled={active}
          style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: active ? '#ff1744' : '#f44336',
            color: 'white',
            border: 'none',
            cursor: active ? 'not-allowed' : 'pointer',
            fontSize: '28px',
            fontWeight: 'bold',
            animation: active ? 'pulse 0.5s infinite' : 'none',
            boxShadow: '0 10px 30px rgba(244,67,54,0.4)',
            transition: 'transform 0.2s',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto'
          }}
          onMouseEnter={(e) => !active && (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => !active && (e.currentTarget.style.transform = 'scale(1)')}
        >
          {active ? (
            <>
              <span style={{ fontSize: '48px' }}>⚠️</span>
              <span style={{ fontSize: '20px', marginTop: '10px' }}>{countdown || 'ACTIVE'}</span>
              {countdown > 0 && <span style={{ fontSize: '14px' }}>Cancel to stop</span>}
            </>
          ) : (
            <>
              <span style={{ fontSize: '48px' }}>🆘</span>
              <span style={{ fontSize: '20px', marginTop: '10px' }}>SOS</span>
              <span style={{ fontSize: '12px', marginTop: '5px' }}>Emergency</span>
            </>
          )}
        </button>
        
        {active && (
          <button
            onClick={cancelSOS}
            style={{
              marginTop: '15px',
              padding: '10px 25px',
              background: '#666',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Cancel SOS
          </button>
        )}
      </div>

      {/* Quick Emergency Types */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>Quick Emergency Types</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '12px' }}>
          {quickActions.map(action => (
            <button
              key={action.id}
              onClick={() => {
                setEmergencyType(action.id);
                triggerSOS();
              }}
              style={{
                padding: '15px',
                background: active ? '#f0f0f0' : action.color,
                color: active ? '#666' : 'white',
                border: 'none',
                borderRadius: '16px',
                cursor: active ? 'not-allowed' : 'pointer',
                textAlign: 'center',
                transition: 'transform 0.2s',
                opacity: active ? 0.5 : 1
              }}
              disabled={active}
            >
              <div style={{ fontSize: '28px' }}>{action.icon}</div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', marginTop: '5px' }}>{action.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Emergency Contacts */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ fontSize: '18px', color: '#333' }}>📞 Emergency Contacts</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              padding: '6px 12px',
              background: '#1a237e',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            + Add Contact
          </button>
        </div>
        
        {contactAdded && (
          <div style={{
            background: '#e8f5e9',
            padding: '10px',
            borderRadius: '8px',
            marginBottom: '10px',
            color: '#2e7d32',
            fontSize: '12px',
            textAlign: 'center'
          }}>
            ✅ Contact added successfully!
          </div>
        )}
        
        {showForm && (
          <form onSubmit={addCustomContact} style={{
            background: '#f5f7fb',
            padding: '15px',
            borderRadius: '16px',
            marginBottom: '15px'
          }}>
            <input
              type="text"
              name="name"
              placeholder="Contact Name"
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px'
              }}
              required
            />
            <input
              type="tel"
              name="number"
              placeholder="Phone Number"
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px'
              }}
              required
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '10px',
                background: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Save Contact
            </button>
          </form>
        )}
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
          {contacts.map((contact, idx) => (
            <button
              key={idx}
              onClick={() => callContact(contact.number)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: contact.color,
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span style={{ fontSize: '24px' }}>{contact.icon}</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{contact.name}</div>
                <div style={{ fontSize: '11px', opacity: 0.9 }}>{contact.number}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Location & Safety Info */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div style={{
          background: '#e8eaf6',
          borderRadius: '20px',
          padding: '20px'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>📍</div>
          <h4 style={{ marginBottom: '8px' }}>Your Location</h4>
          {location ? (
            <>
              <p style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                Lat: {location.lat.toFixed(6)}<br />
                Lng: {location.lng.toFixed(6)}
              </p>
              <button
                onClick={() => {
                  const mapsUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
                  window.open(mapsUrl, '_blank');
                }}
                style={{
                  padding: '6px 12px',
                  background: '#1a237e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '11px',
                  marginTop: '5px'
                }}
              >
                Open in Maps
              </button>
            </>
          ) : (
            <p style={{ fontSize: '12px', color: '#f44336' }}>Location unavailable - Enable GPS</p>
          )}
        </div>
        
        <div style={{
          background: '#fff3e0',
          borderRadius: '20px',
          padding: '20px'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>💡</div>
          <h4 style={{ marginBottom: '8px' }}>Safety Tips</h4>
          <ul style={{ fontSize: '12px', color: '#666', paddingLeft: '20px' }}>
            <li>Always share your live location with family</li>
            <li>Keep emergency contacts handy</li>
            <li>Avoid isolated areas during night shifts</li>
            <li>Carry a power bank for phone</li>
            <li>Use well-lit routes for deliveries</li>
          </ul>
        </div>
      </div>

      {/* Emergency Log */}
      {emergencyLog.length > 0 && (
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>📋 Emergency History</h3>
          <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
            {emergencyLog.map(emergency => (
              <div
                key={emergency.id}
                style={{
                  padding: '12px',
                  borderBottom: '1px solid #e0e0e0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <div>
                  <span style={{ fontWeight: 'bold' }}>{emergency.type}</span>
                  <div style={{ fontSize: '11px', color: '#666' }}>{emergency.timestamp}</div>
                </div>
                <div>
                  <span style={{
                    background: emergency.status === 'Active' ? '#ffebee' : '#e8f5e9',
                    color: emergency.status === 'Active' ? '#f44336' : '#4caf50',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '11px'
                  }}>
                    {emergency.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Worker Info */}
      <div style={{
        marginTop: '20px',
        padding: '12px',
        background: '#f5f7fb',
        borderRadius: '12px',
        fontSize: '12px',
        textAlign: 'center',
        color: '#666'
      }}>
        <strong>👤 {workerData?.name || 'Worker'}</strong> | 📞 {workerData?.phone || 'Not set'} | 
        🚚 {workerData?.platform || 'Platform not set'}
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default EmergencySOS;