import React, { useState } from 'react';

const FraudDetection = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'Location Mismatch',
      worker: 'Rahul K.',
      risk: 'High',
      details: 'Claim location 50km from work area',
      timestamp: '5 min ago',
      icon: '📍',
      confidence: 92,
      suggestedAction: 'Block Claim'
    },
    {
      id: 2,
      type: 'Duplicate Claim',
      worker: 'Priya S.',
      risk: 'Medium',
      details: 'Multiple claims for same time period',
      timestamp: '15 min ago',
      icon: '🔄',
      confidence: 78,
      suggestedAction: 'Review Carefully'
    },
    {
      id: 3,
      type: 'Unusual Pattern',
      worker: 'Amit M.',
      risk: 'Low',
      details: 'Claim frequency above normal',
      timestamp: '1 hour ago',
      icon: '📊',
      confidence: 45,
      suggestedAction: 'Monitor Only'
    }
  ]);

  const [fraudMetrics, setFraudMetrics] = useState({
    totalFlagged: 24,
    pendingReview: 8,
    confirmedFraud: 6,
    preventedLoss: 15000,
    accuracy: 94.5,
    avgResponseTime: '2.3 min'
  });

  const resolveAlert = (id) => {
    const alertToResolve = alerts.find(alert => alert.id === id);
    setAlerts(alerts.filter(alert => alert.id !== id));
    if (alertToResolve) {
      setFraudMetrics(prev => ({
        ...prev,
        pendingReview: Math.max(0, prev.pendingReview - 1),
        confirmedFraud: prev.confirmedFraud + 1
      }));
    }
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'High': 
        return { bg: '#ffebee', color: '#c62828', border: '#f44336', icon: '🔴' };
      case 'Medium': 
        return { bg: '#fff3e0', color: '#e65100', border: '#ff9800', icon: '🟠' };
      default: 
        return { bg: '#e8f5e9', color: '#2e7d32', border: '#4caf50', icon: '🟢' };
    }
  };

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>🛡️ AI Fraud Detection System</h2>
        <p style={{ color: '#666' }}>Real-time anomaly detection powered by machine learning</p>
      </div>

      {/* Metrics Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>🚨</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{fraudMetrics.totalFlagged}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Total Flagged</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #ff9800, #f57c00)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>⏳</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{fraudMetrics.pendingReview}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Pending Review</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #f44336, #d32f2f)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>⚠️</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{fraudMetrics.confirmedFraud}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Confirmed Fraud</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #4caf50, #388e3c)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '8px' }}>💰</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>₹{fraudMetrics.preventedLoss.toLocaleString()}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Loss Prevented</div>
        </div>
      </div>

      {/* AI Performance Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '12px', color: '#999' }}>AI Detection Accuracy</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a237e' }}>{fraudMetrics.accuracy}%</div>
            <div style={{ fontSize: '11px', color: '#4caf50' }}>↑ 2.3% from last week</div>
          </div>
          <div style={{ fontSize: '48px' }}>🎯</div>
        </div>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '20px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '12px', color: '#999' }}>Avg Response Time</div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a237e' }}>{fraudMetrics.avgResponseTime}</div>
            <div style={{ fontSize: '11px', color: '#4caf50' }}>Industry best</div>
          </div>
          <div style={{ fontSize: '48px' }}>⚡</div>
        </div>
      </div>

      {/* Fraud Alerts Section */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🚨</span> Real-time Fraud Alerts
            <span style={{ fontSize: '12px', background: '#ffebee', padding: '2px 8px', borderRadius: '20px', color: '#f44336' }}>
              {alerts.length} New
            </span>
          </h3>
          <button style={{
            background: 'none',
            border: 'none',
            color: '#667eea',
            cursor: 'pointer',
            fontSize: '12px'
          }}>
            View All →
          </button>
        </div>

        <div style={{ display: 'grid', gap: '15px' }}>
          {alerts.map(alert => {
            const riskStyle = getRiskColor(alert.risk);
            return (
              <div
                key={alert.id}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '20px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                  borderLeft: `6px solid ${riskStyle.border}`,
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(4px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: riskStyle.bg,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px'
                    }}>
                      {alert.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '18px', marginBottom: '4px' }}>{alert.type}</h4>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{
                          background: riskStyle.bg,
                          color: riskStyle.color,
                          padding: '2px 10px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          fontWeight: 'bold'
                        }}>
                          {riskStyle.icon} {alert.risk} Risk
                        </span>
                        <span style={{ fontSize: '11px', color: '#999' }}>{alert.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: '#666' }}>AI Confidence</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: riskStyle.color }}>{alert.confidence}%</div>
                  </div>
                </div>

                <div style={{
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  padding: '12px',
                  marginBottom: '15px'
                }}>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '13px' }}>
                    <span><strong>Worker:</strong> {alert.worker}</span>
                    <span><strong>Details:</strong> {alert.details}</span>
                    <span><strong>Suggested:</strong> {alert.suggestedAction}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: '#2196f3',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    🔍 Investigate
                  </button>
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: '#4caf50',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    ✓ Resolve & Flag
                  </button>
                  <button
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: '#f44336',
                      color: 'white',
                      border: 'none',
                      borderRadius: '40px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    🚫 Block Claim
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights Section */}
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #283593)',
        borderRadius: '24px',
        padding: '25px',
        color: 'white'
      }}>
        <h3 style={{ fontSize: '18px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🤖</span> AI Fraud Intelligence
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>📍</div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Location Anomaly</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>3 claims from Andheri East show location mismatch pattern</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>⏰</div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Timing Pattern</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Unusual claim patterns detected during night shifts (10 PM - 4 AM)</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🔄</div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Duplicate Detection</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>2 workers showing suspicious claim frequency (avg 3.2x normal)</div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>💡</div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Recommendation</div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Implement biometric verification for high-risk claims (&gt;80% confidence)</div>
          </div>
        </div>
      </div>

      {/* Prevention Tips */}
      <div style={{
        marginTop: '25px',
        padding: '15px 20px',
        background: '#fff8e7',
        borderRadius: '16px',
        border: '1px solid #ffe0b2',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        flexWrap: 'wrap'
      }}>
        <span style={{ fontSize: '28px' }}>🛡️</span>
        <div>
          <strong style={{ color: '#e65100' }}>Fraud Prevention Tips:</strong>
          <span style={{ fontSize: '12px', color: '#666', marginLeft: '8px' }}>
            Enable GPS tracking | Use biometric verification | Monitor claim patterns weekly
          </span>
        </div>
      </div>
    </div>
  );
};

export default FraudDetection;