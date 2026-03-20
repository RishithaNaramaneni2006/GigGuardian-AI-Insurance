import React, { useState } from 'react';

const EmergencySupport = ({ workerData = { name: 'Rahul', phone: '9876543210', location: 'Andheri East, Mumbai' } }) => {
  const [activeEmergency, setActiveEmergency] = useState(false);
  const [emergencyType, setEmergencyType] = useState('');
  const [message, setMessage] = useState('');
  const [supportMessages, setSupportMessages] = useState([
    { id: 1, sender: 'support', message: 'Welcome to GigGuardian Support! How can we help you today?', time: '10:30 AM' },
    { id: 2, sender: 'user', message: 'I need help with my claim', time: '10:32 AM' },
    { id: 3, sender: 'support', message: 'I can help you with that. Please provide your policy number.', time: '10:33 AM' }
  ]);

  const sosContacts = [
    { name: 'Police', number: '100', icon: '👮' },
    { name: 'Ambulance', number: '102', icon: '🚑' },
    { name: 'Women Helpline', number: '1091', icon: '👩' },
    { name: 'Roadside Assistance', number: '1800-1234', icon: '🛞' }
  ];

  const sendMessage = () => {
    if (message.trim()) {
      setSupportMessages([
        ...supportMessages,
        { id: Date.now(), sender: 'user', message: message, time: new Date().toLocaleTimeString() }
      ]);
      setMessage('');
      
      setTimeout(() => {
        setSupportMessages(prev => [...prev, {
          id: Date.now() + 1,
          sender: 'support',
          message: 'Thank you for contacting support. Our team will assist you shortly.',
          time: new Date().toLocaleTimeString()
        }]);
      }, 1000);
    }
  };

  const activateSOS = (type) => {
    setActiveEmergency(true);
    setEmergencyType(type);
    
    const emergencyMessages = {
      accident: '🚨 EMERGENCY: Accident reported! Emergency services have been notified. Stay calm and stay on the line.',
      theft: '🚨 EMERGENCY: Theft reported! Local authorities have been alerted. Please wait at a safe location.',
      medical: '🚨 EMERGENCY: Medical assistance requested! Ambulance has been dispatched to your location.',
      breakdown: '🛞 Roadside assistance has been dispatched. Estimated arrival: 15 minutes.'
    };
    
    setSupportMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'support',
      message: emergencyMessages[type] || 'Emergency services have been notified. Help is on the way.',
      time: new Date().toLocaleTimeString()
    }]);
  };

  const cancelSOS = () => {
    setActiveEmergency(false);
    setEmergencyType('');
    setSupportMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'support',
      message: 'SOS has been cancelled. Are you safe? Please reply if you need further assistance.',
      time: new Date().toLocaleTimeString()
    }]);
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>🚨 Emergency Support</h3>

      {/* SOS Button */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button
          onClick={() => activateSOS('accident')}
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '60px',
            background: activeEmergency ? '#ff5252' : '#f44336',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontSize: '18px',
            fontWeight: 'bold',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            transition: 'all 0.3s',
            boxShadow: activeEmergency ? '0 0 20px rgba(244,67,54,0.8)' : 'none'
          }}
        >
          <span style={{ fontSize: '32px' }}>🆘</span>
          <span style={{ fontSize: '14px', marginTop: '5px' }}>{activeEmergency ? 'SOS ACTIVE' : 'SOS'}</span>
        </button>
        {activeEmergency && (
          <button
            onClick={cancelSOS}
            style={{
              marginTop: '10px',
              padding: '8px 16px',
              background: '#666',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            Cancel SOS
          </button>
        )}
      </div>

      {/* Emergency Contacts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '20px' }}>
        {sosContacts.map((contact, idx) => (
          <button
            key={idx}
            onClick={() => window.open(`tel:${contact.number}`)}
            style={{
              padding: '10px',
              background: '#f5f7fb',
              border: '1px solid #e0e0e0',
              borderRadius: '10px',
              cursor: 'pointer',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '24px' }}>{contact.icon}</div>
            <div style={{ fontSize: '12px', fontWeight: 'bold' }}>{contact.name}</div>
            <div style={{ fontSize: '10px', color: '#666' }}>{contact.number}</div>
          </button>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={() => activateSOS('accident')}
          style={{ padding: '10px', background: '#f44336', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          🚗 Accident
        </button>
        <button
          onClick={() => activateSOS('theft')}
          style={{ padding: '10px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          👤 Theft
        </button>
        <button
          onClick={() => activateSOS('medical')}
          style={{ padding: '10px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          🏥 Medical
        </button>
        <button
          onClick={() => activateSOS('breakdown')}
          style={{ padding: '10px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          🛞 Breakdown
        </button>
      </div>

      {/* Live Support Chat */}
      <div style={{
        background: '#f5f7fb',
        borderRadius: '12px',
        overflow: 'hidden',
        marginBottom: '20px'
      }}>
        <div style={{ background: '#1a237e', padding: '10px', color: 'white' }}>
          💬 Live Support Chat
        </div>
        <div style={{ height: '250px', overflowY: 'auto', padding: '15px' }}>
          {supportMessages.map(msg => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: '10px'
              }}
            >
              <div style={{
                maxWidth: '70%',
                padding: '8px 12px',
                borderRadius: '12px',
                background: msg.sender === 'user' ? '#1a237e' : 'white',
                color: msg.sender === 'user' ? 'white' : '#333',
                border: msg.sender === 'user' ? 'none' : '1px solid #e0e0e0'
              }}>
                <div style={{ fontSize: '12px' }}>{msg.message}</div>
                <div style={{ fontSize: '10px', marginTop: '4px', opacity: 0.7 }}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', padding: '10px', borderTop: '1px solid #e0e0e0', background: 'white' }}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: '10px',
              border: '1px solid #e0e0e0',
              borderRadius: '20px',
              marginRight: '10px'
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              padding: '10px 20px',
              background: '#1a237e',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            Send
          </button>
        </div>
      </div>

      {/* Location Info */}
      <div style={{
        padding: '10px',
        background: '#e3f2fd',
        borderRadius: '8px',
        fontSize: '12px'
      }}>
        <strong>📍 Current Location:</strong> {workerData.location}
        <br />
        <strong>📞 Registered Phone:</strong> {workerData.phone}
        <br />
        <strong>👤 Worker:</strong> {workerData.name}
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

export default EmergencySupport;