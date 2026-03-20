import React, { useState } from 'react';

const PolicyManagement = ({ workerData }) => {
  const [activePolicy, setActivePolicy] = useState(null);
  const [showPurchase, setShowPurchase] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);

  const policyTiers = [
    {
      name: 'Basic Shield',
      premium: 299,
      coverage: 5000,
      multiplier: 1.0,
      speed: '3-5 days',
      features: [
        '🌤️ Weather coverage (Heat, Rain, AQI)',
        '💰 Basic income protection',
        '📋 Manual claims process',
        '📱 24/7 Customer Support'
      ],
      color: '#4caf50',
      gradient: 'linear-gradient(135deg, #4caf50, #45a049)',
      icon: '🛡️',
      bgLight: '#e8f5e9',
      popular: false
    },
    {
      name: 'Safe Rider',
      premium: 499,
      coverage: 8000,
      multiplier: 1.5,
      speed: '24 hours',
      features: [
        '🌤️ Weather + Pollution coverage',
        '⚡ Auto claims processing',
        '🛡️ AI Fraud protection',
        '🎯 150% payout on loss',
        '💬 Priority WhatsApp support'
      ],
      color: '#2196f3',
      gradient: 'linear-gradient(135deg, #2196f3, #1976d2)',
      icon: '🏍️',
      bgLight: '#e3f2fd',
      popular: true
    },
    {
      name: 'Premium Protect',
      premium: 699,
      coverage: 12000,
      multiplier: 2.0,
      speed: 'Instant',
      features: [
        '🌪️ All weather events + Curfew',
        '⚡ Instant automatic payouts',
        '🛡️ Advanced fraud detection',
        '🎯 200% payout on loss',
        '👑 Priority 24/7 support',
        '📱 Real-time tracking',
        '🎁 Double coverage on festivals'
      ],
      color: '#9c27b0',
      gradient: 'linear-gradient(135deg, #9c27b0, #7b1fa2)',
      icon: '💎',
      bgLight: '#f3e5f5',
      popular: false
    }
  ];

  const handlePurchase = (tier) => {
    setSelectedTier(tier);
    setShowPurchase(true);
  };

  const confirmPurchase = () => {
    if (selectedTier) {
      setActivePolicy({
        ...selectedTier,
        startDate: new Date().toLocaleDateString(),
        status: 'active',
        workerId: workerData?.phone || 'Guest'
      });
      setShowPurchase(false);
      setSelectedTier(null);
    }
  };

  const cancelPurchase = () => {
    setShowPurchase(false);
    setSelectedTier(null);
  };

  if (!workerData) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: '#f8f9fa',
        borderRadius: '16px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>📋</div>
        <h3 style={{ color: '#666', marginBottom: '10px' }}>Complete Onboarding First</h3>
        <p style={{ color: '#999' }}>Please complete your worker registration to view insurance plans.</p>
      </div>
    );
  }

  if (activePolicy) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '24px',
          padding: '30px',
          color: 'white',
          textAlign: 'center',
          marginBottom: '20px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '10px' }}>✅</div>
          <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Your Policy is Active!</h2>
          <p>You're now protected with {activePolicy.name}</p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '25px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>
          <h3 style={{ color: '#1a237e', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>{activePolicy.icon}</span> {activePolicy.name}
          </h3>
          
          <div style={{ display: 'grid', gap: '15px', marginBottom: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
              <span style={{ color: '#666' }}>Weekly Premium</span>
              <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#1a237e' }}>₹{activePolicy.premium}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
              <span style={{ color: '#666' }}>Coverage Amount</span>
              <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#4caf50' }}>₹{activePolicy.coverage}/week</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
              <span style={{ color: '#666' }}>Payout Speed</span>
              <span style={{ fontWeight: 'bold', color: '#ff9800' }}>⚡ {activePolicy.speed}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
              <span style={{ color: '#666' }}>Start Date</span>
              <span style={{ fontWeight: '500' }}>{activePolicy.startDate}</span>
            </div>
          </div>

          <div style={{ background: '#f5f7fb', borderRadius: '12px', padding: '15px', marginBottom: '20px' }}>
            <h4 style={{ marginBottom: '10px', color: '#333' }}>✨ Your Benefits</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {activePolicy.features.map((feature, idx) => (
                <li key={idx} style={{ padding: '5px 0', paddingLeft: '25px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> {feature}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              onClick={() => setActivePolicy(null)}
              style={{
                padding: '12px 30px',
                background: 'white',
                border: '2px solid #667eea',
                borderRadius: '30px',
                color: '#667eea',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              View All Plans
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>💎 Weekly Insurance Plans</h2>
        <p style={{ color: '#666' }}>Choose the plan that best protects your income</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
        {policyTiers.map((tier, index) => (
          <div
            key={index}
            style={{
              position: 'relative',
              background: 'white',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: tier.popular ? '0 20px 40px rgba(33, 150, 243, 0.2)' : '0 4px 20px rgba(0,0,0,0.08)',
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'pointer',
              transform: tier.popular ? 'scale(1.02)' : 'scale(1)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = tier.popular ? 'scale(1.02)' : 'scale(1)'}
          >
            {tier.popular && (
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#ff9800',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                zIndex: 1
              }}>
                🔥 Most Popular
              </div>
            )}
            
            <div style={{
              background: tier.gradient,
              padding: '25px',
              textAlign: 'center',
              color: 'white'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>{tier.icon}</div>
              <h3 style={{ fontSize: '24px', marginBottom: '5px' }}>{tier.name}</h3>
              <div style={{ fontSize: '12px', opacity: 0.9 }}>Weekly Plan</div>
            </div>

            <div style={{ padding: '25px' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>Starting at</span>
                <div>
                  <span style={{ fontSize: '36px', fontWeight: 'bold', color: tier.color }}>₹{tier.premium}</span>
                  <span style={{ fontSize: '14px', color: '#666' }}>/week</span>
                </div>
                <div style={{ marginTop: '8px', padding: '4px 12px', background: tier.bgLight, borderRadius: '20px', display: 'inline-block' }}>
                  <span style={{ fontSize: '12px', color: tier.color, fontWeight: '500' }}>
                    Covers ₹{tier.coverage}/week
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>Payout Speed</span>
                  <span style={{ fontSize: '12px', fontWeight: '500', color: tier.color }}>⚡ {tier.speed}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>Payout Multiplier</span>
                  <span style={{ fontSize: '12px', fontWeight: '500', color: tier.color }}>{tier.multiplier * 100}% of loss</span>
                </div>
              </div>

              <div style={{ marginBottom: '25px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#333' }}>✨ What's Included:</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {tier.features.slice(0, 4).map((feature, idx) => (
                    <li key={idx} style={{ padding: '6px 0', fontSize: '12px', color: '#666', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#4caf50' }}>✓</span> {feature}
                    </li>
                  ))}
                  {tier.features.length > 4 && (
                    <li style={{ padding: '6px 0', fontSize: '11px', color: '#999' }}>
                      +{tier.features.length - 4} more benefits
                    </li>
                  )}
                </ul>
              </div>

              <button
                onClick={() => handlePurchase(tier)}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: tier.gradient,
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 5px 15px ${tier.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Get Covered 🚀
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Purchase Modal */}
      {showPurchase && selectedTier && (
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
          zIndex: 1000,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '24px',
            maxWidth: '450px',
            width: '90%',
            padding: '30px',
            textAlign: 'center',
            animation: 'slideUp 0.3s ease-out'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>{selectedTier.icon}</div>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Confirm Purchase</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              You're about to activate <strong>{selectedTier.name}</strong> plan
            </p>

            <div style={{
              background: '#f5f7fb',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '25px',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#666' }}>Weekly Premium</span>
                <span style={{ fontWeight: 'bold', fontSize: '18px', color: selectedTier.color }}>₹{selectedTier.premium}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#666' }}>Coverage Amount</span>
                <span style={{ fontWeight: 'bold' }}>₹{selectedTier.coverage}/week</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Payout Speed</span>
                <span style={{ fontWeight: 'bold', color: '#ff9800' }}>⚡ {selectedTier.speed}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={cancelPurchase}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#f0f0f0',
                  border: 'none',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: selectedTier.gradient,
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
              >
                Confirm Purchase
              </button>
            </div>
          </div>
        </div>
      )}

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

export default PolicyManagement;