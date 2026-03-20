import React, { useState } from 'react';

const WhatsAppIntegration = ({ workerData = { name: 'Rahul', phone: '9876543210' } }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'claim', message: 'Claim approved for ₹500 - Heatwave', time: '2 hours ago', status: 'sent' },
    { id: 2, type: 'alert', message: 'Weather alert: Heavy rain expected tomorrow', time: '1 day ago', status: 'sent' },
    { id: 3, type: 'payout', message: '₹350 credited to your bank account', time: '2 days ago', status: 'sent' }
  ]);
  
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [simulateMessage, setSimulateMessage] = useState('');

  const sendWhatsAppMessage = (message) => {
    // Simulate sending WhatsApp message
    const newNotification = {
      id: Date.now(),
      type: 'custom',
      message: message,
      time: 'just now',
      status: 'sent'
    };
    setNotifications([newNotification, ...notifications]);
    setSimulateMessage('');
    
    // Simulate WhatsApp web URL (would open WhatsApp in real app)
    const whatsappUrl = `https://wa.me/${workerData.phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const sendTestAlert = () => {
    const alerts = [
      '⚠️ Heatwave alert! Temperature expected to reach 42°C tomorrow. Stay hydrated and take breaks.',
      '🌧️ Heavy rainfall warning! 50mm rain expected. Your coverage is active for today.',
      '✅ Good news! Your claim for ₹500 has been approved and will be credited within 24 hours.',
      '🎉 You\'ve been protected for 30 days! Thank you for choosing GigGuardian AI.'
    ];
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    sendWhatsAppMessage(randomAlert);
  };

  const sendClaimUpdate = () => {
    sendWhatsAppMessage(`✅ Claim Update: Your recent claim has been processed. Amount: ₹${Math.floor(Math.random() * 800) + 200} will be credited to your bank account within 24 hours.`);
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>📱 WhatsApp Integration</h3>

      {/* WhatsApp Status */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px',
        background: '#e8f5e9',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>📱</span>
            <div>
              <div style={{ fontWeight: 'bold' }}>WhatsApp Notifications</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Receive alerts and updates on WhatsApp</div>
            </div>
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            checked={whatsappEnabled}
            onChange={(e) => setWhatsappEnabled(e.target.checked)}
            style={{ width: '20px', height: '20px' }}
          />
          <span>{whatsappEnabled ? 'Enabled' : 'Disabled'}</span>
        </label>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={sendTestAlert}
          style={{
            padding: '10px',
            background: '#25D366',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <span>⚠️</span> Send Weather Alert
        </button>
        <button
          onClick={sendClaimUpdate}
          style={{
            padding: '10px',
            background: '#075E54',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <span>💰</span> Claim Update
        </button>
        <button
          onClick={() => sendWhatsAppMessage('Hi! I need support with my insurance policy.')}
          style={{
            padding: '10px',
            background: '#128C7E',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <span>💬</span> Contact Support
        </button>
      </div>

      {/* Custom Message */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={simulateMessage}
            onChange={(e) => setSimulateMessage(e.target.value)}
            placeholder="Type a message to send via WhatsApp..."
            style={{
              flex: 1,
              padding: '10px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          />
          <button
            onClick={() => simulateMessage && sendWhatsAppMessage(simulateMessage)}
            style={{
              padding: '10px 20px',
              background: '#25D366',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Send
          </button>
        </div>
      </div>

      {/* Notification History */}
      <div>
        <h4 style={{ marginBottom: '15px' }}>📨 Notification History</h4>
        <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {notifications.map(notif => (
            <div key={notif.id} style={{
              padding: '12px',
              marginBottom: '8px',
              background: '#f5f7fb',
              borderRadius: '8px',
              borderLeft: `4px solid ${notif.type === 'claim' ? '#4caf50' : notif.type === 'alert' ? '#ff9800' : '#2196f3'}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span style={{ fontWeight: 'bold' }}>
                  {notif.type === 'claim' ? '💰 Claim' : notif.type === 'alert' ? '⚠️ Alert' : '💸 Payout'}
                </span>
                <span style={{ fontSize: '12px', color: '#666' }}>{notif.time}</span>
              </div>
              <div style={{ fontSize: '14px', marginBottom: '5px' }}>{notif.message}</div>
              <div style={{ fontSize: '11px', color: '#4caf50' }}>
                ✓ Delivered via WhatsApp
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666', textAlign: 'center' }}>
        <p>💡 Tip: Enable WhatsApp notifications to get real-time alerts about weather, claims, and payouts!</p>
      </div>
    </div>
  );
};

export default WhatsAppIntegration;