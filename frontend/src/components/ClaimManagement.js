import React, { useState, useEffect } from 'react';
import PayoutModal from './PayoutModal';

const ClaimManagement = ({ weatherData, fetchWeatherData, workerData }) => {
  const [activeClaims, setActiveClaims] = useState([]);
  const [claimHistory, setClaimHistory] = useState([]);
  const [isChecking, setIsChecking] = useState(false);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [autoMonitoring, setAutoMonitoring] = useState(true);

  const checkTriggers = () => {
    setIsChecking(true);
    const newClaims = [];
    
    // Get today's date for duplicate check
    const today = new Date().toDateString();
    
    // Check if claim already exists for today
    const alreadyClaimedToday = (claimType) => {
      return activeClaims.some(claim => claim.date === today && claim.type === claimType) ||
             claimHistory.some(claim => claim.date === today && claim.type === claimType);
    };
    
    // Indian heat thresholds - 35°C, 40°C, 45°C
    if (weatherData.temperature > 45 && !alreadyClaimedToday('Extreme Heatwave')) {
      newClaims.push({
        id: Date.now(),
        type: 'Extreme Heatwave',
        severity: 'Critical',
        amount: 800,
        status: 'Processing',
        timestamp: new Date().toLocaleString(),
        date: today,
        icon: '🔥',
        color: '#d32f2f',
        description: 'Temperature exceeded 45°C - Extreme heatwave conditions'
      });
    } else if (weatherData.temperature > 40 && !alreadyClaimedToday('Very Hot')) {
      newClaims.push({
        id: Date.now(),
        type: 'Very Hot',
        severity: 'High',
        amount: 500,
        status: 'Processing',
        timestamp: new Date().toLocaleString(),
        date: today,
        icon: '🌡️',
        color: '#f44336',
        description: 'Temperature above 40°C - Work not recommended'
      });
    } else if (weatherData.temperature > 35 && !alreadyClaimedToday('Hot Weather')) {
      newClaims.push({
        id: Date.now(),
        type: 'Hot Weather',
        severity: 'Medium',
        amount: 300,
        status: 'Processing',
        timestamp: new Date().toLocaleString(),
        date: today,
        icon: '☀️',
        color: '#ff9800',
        description: 'Temperature above 35°C - Reduced working capacity'
      });
    }

    // Check for heavy rain (above 50mm)
    if (weatherData.rainfall > 50 && !alreadyClaimedToday('Heavy Rainfall')) {
      newClaims.push({
        id: Date.now() + 1,
        type: 'Heavy Rainfall',
        severity: 'Medium',
        amount: 350,
        status: 'Processing',
        timestamp: new Date().toLocaleString(),
        date: today,
        icon: '🌧️',
        color: '#2196f3',
        description: 'Rainfall exceeded 50mm - Roads flooded'
      });
    }

    // Check for poor AQI (above 200)
    if (weatherData.aqi > 200 && !alreadyClaimedToday('Poor Air Quality')) {
      newClaims.push({
        id: Date.now() + 2,
        type: 'Poor Air Quality',
        severity: 'Critical',
        amount: 650,
        status: 'Processing',
        timestamp: new Date().toLocaleString(),
        date: today,
        icon: '😷',
        color: '#9c27b0',
        description: 'AQI above 200 - Health hazard'
      });
    }

    if (newClaims.length > 0) {
      setActiveClaims(prev => [...prev, ...newClaims]);
      // Show notification for auto-generated claims
      newClaims.forEach(claim => {
        alert(`⚡ AUTO-CLAIM GENERATED!\n\n${claim.type}\nPayout: ₹${claim.amount}\n${claim.description}`);
      });
    }
    
    setTimeout(() => setIsChecking(false), 500);
  };

  // AUTO-MONITORING: Check triggers every 60 seconds
  useEffect(() => {
    if (!autoMonitoring) return;
    
    // Initial check when component loads
    if (weatherData && weatherData.temperature) {
      checkTriggers();
    }
    
    // Auto-check every 60 seconds
    const interval = setInterval(() => {
      if (weatherData && weatherData.temperature) {
        checkTriggers();
      }
    }, 60000); // 60,000 ms = 1 minute
    
    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [weatherData, autoMonitoring]);

  const openPayoutModal = (claim) => {
    setSelectedClaim(claim);
    setShowPayoutModal(true);
  };

  const handlePayoutSuccess = (result) => {
    // Move claim from active to history with payment details
    if (selectedClaim) {
      const processedClaim = {
        ...selectedClaim,
        status: 'Paid',
        paidTime: result.timestamp,
        transactionId: result.transactionId,
        paymentMethod: result.paymentMethod
      };
      setActiveClaims(activeClaims.filter(c => c.id !== selectedClaim.id));
      setClaimHistory([processedClaim, ...claimHistory]);
      
      // Show success notification
      alert(`✅ PAYMENT SUCCESSFUL!\n\n₹${selectedClaim.amount} credited to ${result.paymentMethod}\nTransaction ID: ${result.transactionId}`);
    }
    setShowPayoutModal(false);
    setSelectedClaim(null);
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'Critical': return { bg: '#ffebee', color: '#c62828', border: '#d32f2f' };
      case 'High': return { bg: '#ffebee', color: '#e65100', border: '#f44336' };
      case 'Medium': return { bg: '#fff3e0', color: '#f57c00', border: '#ff9800' };
      default: return { bg: '#e8f5e9', color: '#2e7d32', border: '#4caf50' };
    }
  };

  const getTriggerStatus = () => {
    const triggers = [];
    if (weatherData?.temperature > 45) triggers.push('Extreme Heat');
    else if (weatherData?.temperature > 40) triggers.push('Very Hot');
    else if (weatherData?.temperature > 35) triggers.push('Hot');
    if (weatherData?.rainfall > 50) triggers.push('Rain');
    if (weatherData?.aqi > 200) triggers.push('AQI');
    return triggers;
  };

  const activeTriggers = getTriggerStatus();

  // Loading state - show when weather data is not available
  if (!weatherData || !weatherData.temperature) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
        <div style={{ padding: '60px', background: '#f5f5f5', borderRadius: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>🌤️</div>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>Loading Weather Data...</h3>
          <p style={{ color: '#999', marginBottom: '20px' }}>Please click "Refresh Weather Data" to fetch current conditions.</p>
          <button 
            onClick={fetchWeatherData}
            style={{
              padding: '12px 28px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '40px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            🔄 Refresh Weather Data
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>⚡ Parametric Claim Triggers</h2>
        <p style={{ color: '#666' }}>Automatic claim generation based on Indian weather conditions</p>
        {autoMonitoring && (
          <div style={{ 
            display: 'inline-block', 
            background: '#e8f5e9', 
            padding: '4px 12px', 
            borderRadius: '20px',
            fontSize: '12px',
            marginTop: '8px'
          }}>
            🤖 Auto-Monitoring Active (checks every 60 seconds)
          </div>
        )}
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%)',
        borderRadius: '28px',
        padding: '30px',
        marginBottom: '30px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🌡️</span> Current Weather Conditions - {weatherData.city || 'Delhi'}
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '25px' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌡️</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Temperature</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>{weatherData.temperature}°C</div>
            <div style={{ fontSize: '11px', marginTop: '5px' }}>
              {weatherData.temperature > 45 ? '🔥 Extreme Heatwave' : 
               weatherData.temperature > 40 ? '⚠️ Very Hot' : 
               weatherData.temperature > 35 ? '☀️ Hot' : 'Normal'}
            </div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>🌧️</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Rainfall</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>{weatherData.rainfall || 0}mm</div>
            <div style={{ fontSize: '11px', marginTop: '5px' }}>
              {weatherData.rainfall > 50 ? '⚠️ Heavy Rain Alert' : 'Normal'}
            </div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>😷</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Air Quality (AQI)</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>{weatherData.aqi || 95}</div>
            <div style={{ fontSize: '11px', marginTop: '5px' }}>
              {weatherData.aqi > 200 ? '⚠️ Hazardous' : weatherData.aqi > 100 ? 'Unhealthy' : 'Moderate'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={checkTriggers} 
            disabled={isChecking} 
            style={{
              padding: '12px 28px', 
              background: 'white', 
              color: '#1a237e', 
              border: 'none', 
              borderRadius: '40px',
              fontSize: '14px', 
              fontWeight: 'bold', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              transition: 'transform 0.2s',
              opacity: isChecking ? 0.7 : 1
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            🔍 {isChecking ? 'Checking...' : 'Check for Triggers'}
          </button>
          <button 
            onClick={fetchWeatherData} 
            style={{
              padding: '12px 28px', 
              background: 'rgba(255,255,255,0.2)', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '40px', 
              fontSize: '14px', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            🔄 Refresh Weather Data
          </button>
        </div>

        {activeTriggers.length > 0 && (
          <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(255,193,7,0.2)', borderRadius: '12px', textAlign: 'center' }}>
            ⚠️ Active Triggers: {activeTriggers.join(', ')} - Claim eligible!
          </div>
        )}
      </div>

      {activeClaims.length > 0 && (
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '15px' }}>📋 Active Claims ({activeClaims.length})</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {activeClaims.map(claim => {
              const severityStyle = getSeverityColor(claim.severity);
              return (
                <div key={claim.id} style={{
                  background: 'white', 
                  borderRadius: '20px', 
                  padding: '20px', 
                  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                  borderLeft: `6px solid ${severityStyle.border}`,
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '32px' }}>{claim.icon}</span>
                      <div>
                        <h4 style={{ fontSize: '18px', marginBottom: '4px' }}>{claim.type}</h4>
                        <span style={{ background: severityStyle.bg, color: severityStyle.color, padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
                          {claim.severity} Risk
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>₹{claim.amount}</div>
                      <div style={{ fontSize: '11px', color: '#999' }}>Estimated Payout</div>
                    </div>
                  </div>
                  
                  <div style={{ background: '#f5f7fb', borderRadius: '12px', padding: '12px', marginBottom: '15px' }}>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '13px' }}>
                      <span>📅 {claim.timestamp}</span>
                      <span>⚡ Status: {claim.status}</span>
                      <span>📝 {claim.description}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => openPayoutModal(claim)} 
                    style={{
                      width: '100%', 
                      padding: '12px', 
                      background: 'linear-gradient(135deg, #4caf50, #45a049)',
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '40px', 
                      fontSize: '14px', 
                      fontWeight: 'bold', 
                      cursor: 'pointer',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    💰 Get Paid Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {claimHistory.length > 0 && (
        <div>
          <h3 style={{ fontSize: '20px', marginBottom: '15px' }}>📜 Claim History ({claimHistory.length})</h3>
          <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f5f7fb', borderBottom: '1px solid #e0e0e0' }}>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Type</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Amount</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Transaction ID</th>
                  <th style={{ padding: '15px', textAlign: 'left' }}>Paid On</th>
                </tr>
              </thead>
              <tbody>
                {claimHistory.map((claim, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px 15px', fontSize: '13px' }}>{claim.timestamp}</td>
                    <td style={{ padding: '12px 15px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{claim.icon}</span> {claim.type}
                      </span>
                    </td>
                    <td style={{ padding: '12px 15px', fontWeight: 'bold', color: '#4caf50' }}>₹{claim.amount}</td>
                    <td style={{ padding: '12px 15px' }}>
                      <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>
                        ✅ {claim.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 15px', fontSize: '11px', color: '#666' }}>
                      {claim.transactionId || '-'}
                    </td>
                    <td style={{ padding: '12px 15px', fontSize: '12px', color: '#666' }}>{claim.paidTime || claim.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeClaims.length === 0 && claimHistory.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#f8f9fa', borderRadius: '24px', marginTop: '20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>⚡</div>
          <h3 style={{ color: '#666', marginBottom: '8px' }}>No Active Claims</h3>
          <p style={{ color: '#999', marginBottom: '20px' }}>Click "Check for Triggers" to see if weather conditions qualify for a claim</p>
          <button 
            onClick={checkTriggers} 
            style={{ 
              padding: '10px 24px', 
              background: 'linear-gradient(135deg, #667eea, #764ba2)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '30px', 
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            🔍 Check Now
          </button>
        </div>
      )}

      <div style={{ marginTop: '25px', padding: '15px', background: '#e3f2fd', borderRadius: '12px', fontSize: '12px', color: '#1565c0', textAlign: 'center' }}>
        💡 <strong>Parametric Triggers for India:</strong> Heat &gt;35°C (₹300), &gt;40°C (₹500), &gt;45°C (₹800) | Rain &gt;50mm (₹350) | AQI &gt;200 (₹650)
      </div>

      {/* Payout Modal */}
      {showPayoutModal && selectedClaim && (
        <PayoutModal
          claim={selectedClaim}
          workerData={workerData}
          onClose={() => {
            setShowPayoutModal(false);
            setSelectedClaim(null);
          }}
          onSuccess={handlePayoutSuccess}
        />
      )}
    </div>
  );
};

export default ClaimManagement;