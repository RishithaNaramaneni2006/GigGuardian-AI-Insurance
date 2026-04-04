import React, { useState, useEffect } from 'react';
import RealMLService from '../services/RealMLService';

const PolicyManagement = ({ workerData }) => {
  const [activePolicy, setActivePolicy] = useState(null);
  const [showPurchase, setShowPurchase] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState({
    terrorism: false,
    pandemic: false,
    cyber: false,
    war: false
  });
  const [mlRiskScore, setMlRiskScore] = useState(null);
  const [mlLoading, setMlLoading] = useState(false);

  // Base policy tiers (without add-ons)
  const policyTiers = [
    {
      name: 'Basic Shield',
      basePremium: 299,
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
      basePremium: 499,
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
      basePremium: 699,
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

  // Calculate premium with ML risk score and add-ons - FIXED for NaN
  const calculatePremiumWithAddOns = (tier) => {
    if (!tier) return { totalPremium: 0, breakdown: [], basePremium: 0 };
    
    let finalPremium = tier.basePremium;
    const addOnBreakdown = [];

    // ML Risk Adjustment (if available and valid)
    if (mlRiskScore && mlRiskScore.riskScore && !isNaN(mlRiskScore.riskScore)) {
      const mlAdjustment = (mlRiskScore.riskScore / 100) * tier.basePremium;
      finalPremium += mlAdjustment;
      addOnBreakdown.push({
        name: '🤖 ML Risk Adjustment',
        amount: Math.round(mlAdjustment),
        reason: `Based on neural network prediction (Score: ${mlRiskScore.riskScore}/100)`
      });
    }

    // Terrorism Add-on (+15%)
    if (selectedAddOns.terrorism) {
      const terrorismCost = tier.basePremium * 0.15;
      finalPremium += terrorismCost;
      addOnBreakdown.push({
        name: '🛡️ Terrorism Coverage',
        amount: Math.round(terrorismCost),
        reason: 'Covers loss of income from terrorist attacks (Optional add-on)'
      });
    }

    // Pandemic Add-on (+25%)
    if (selectedAddOns.pandemic) {
      const pandemicCost = tier.basePremium * 0.25;
      finalPremium += pandemicCost;
      addOnBreakdown.push({
        name: '🦠 Pandemic/Epidemic Coverage',
        amount: Math.round(pandemicCost),
        reason: 'Covers income loss during declared pandemics'
      });
    }

    // Cyber Attack Add-on (+10%)
    if (selectedAddOns.cyber) {
      const cyberCost = tier.basePremium * 0.10;
      finalPremium += cyberCost;
      addOnBreakdown.push({
        name: '💻 Cyber Attack Coverage',
        amount: Math.round(cyberCost),
        reason: 'Covers digital income loss from cyber attacks'
      });
    }

    return {
      totalPremium: Math.round(finalPremium),
      breakdown: addOnBreakdown,
      basePremium: tier.basePremium
    };
  };

  // Fetch ML risk score when worker data changes - FIXED for NaN
  useEffect(() => {
    if (workerData) {
      fetchMLRiskScore();
    }
  }, [workerData]);

  const fetchMLRiskScore = async () => {
    setMlLoading(true);
    try {
      const locationData = {
        waterLoggingRisk: 0.4,
        crimeRate: 0.3,
        populationDensity: 5000,
        weatherRisk: 0.5
      };
      
      const threatData = {
        terroristActivity: selectedAddOns.terrorism ? 'medium' : 'low',
        recentTerroristIncidents: 0,
        cyberThreatLevel: 0.3
      };

      const features = RealMLService.prepareFeatures(
        { ...workerData, claimCount: 0, age: workerData?.age || 30 },
        locationData,
        threatData
      );
      
      const riskScore = await RealMLService.predictRiskScore(features);
      
      // Validate the response - FIX for NaN
      if (riskScore && typeof riskScore.riskScore === 'number' && !isNaN(riskScore.riskScore)) {
        setMlRiskScore(riskScore);
      } else {
        // Fallback values
        setMlRiskScore({ 
          riskScore: 35, 
          confidence: 'low', 
          modelUsed: 'Fallback' 
        });
      }
    } catch (error) {
      console.error('ML prediction failed:', error);
      setMlRiskScore({ riskScore: 35, confidence: 'low', modelUsed: 'Fallback' });
    }
    setMlLoading(false);
  };

  const handlePurchase = (tier) => {
    setSelectedTier(tier);
    setSelectedAddOns({
      terrorism: false,
      pandemic: false,
      cyber: false,
      war: false
    });
    setShowPurchase(true);
  };

  const confirmPurchase = () => {
    if (selectedTier) {
      const premiumCalculation = calculatePremiumWithAddOns(selectedTier);
      
      setActivePolicy({
        ...selectedTier,
        finalPremium: premiumCalculation.totalPremium,
        basePremium: selectedTier.basePremium,
        addOns: { ...selectedAddOns },
        premiumBreakdown: premiumCalculation.breakdown,
        mlRiskScore: mlRiskScore || { riskScore: 35, confidence: 'low' },
        startDate: new Date().toLocaleDateString(),
        status: 'active',
        workerId: workerData?.phone || 'Guest',
        exclusions: [
          '⚔️ War & Military Actions (Statutory Exclusion)',
          '☢️ Nuclear Risks (Statutory Exclusion)',
          ...(selectedAddOns.terrorism ? [] : ['💣 Terrorism (Not selected - Add-on required)']),
          ...(selectedAddOns.pandemic ? [] : ['🦠 Pandemic/Epidemic (Not selected - Add-on required)'])
        ]
      });
      setShowPurchase(false);
      setSelectedTier(null);
    }
  };

  const cancelPurchase = () => {
    setShowPurchase(false);
    setSelectedTier(null);
  };

  const toggleAddOn = (addOnName) => {
    setSelectedAddOns(prev => ({
      ...prev,
      [addOnName]: !prev[addOnName]
    }));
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
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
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
              <span style={{ color: '#666' }}>Base Premium</span>
              <span style={{ fontWeight: 'bold' }}>₹{activePolicy.basePremium}</span>
            </div>
            {activePolicy.premiumBreakdown.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
                <span style={{ color: '#666', fontSize: '14px' }}>{item.name}</span>
                <span style={{ fontWeight: '500', color: '#ff9800' }}>+₹{item.amount}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '2px solid #1a237e' }}>
              <span style={{ fontWeight: 'bold' }}>Total Weekly Premium</span>
              <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#4caf50' }}>₹{activePolicy.finalPremium}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid #e0e0e0' }}>
              <span style={{ color: '#666' }}>🤖 ML Risk Score</span>
              <span style={{ fontWeight: 'bold', color: activePolicy.mlRiskScore?.riskScore > 70 ? '#f44336' : '#4caf50' }}>
                {!isNaN(activePolicy.mlRiskScore?.riskScore) ? activePolicy.mlRiskScore?.riskScore : 35}/100 ({activePolicy.mlRiskScore?.confidence || 'low'})
              </span>
            </div>
          </div>

          {/* EXCLUSIONS SECTION */}
          <div style={{
            background: '#ffebee',
            borderRadius: '12px',
            padding: '15px',
            marginBottom: '20px',
            border: '1px solid #ffcdd2'
          }}>
            <h4 style={{ color: '#c62828', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🚫</span> IMPORTANT: What's NOT Covered
            </h4>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              {activePolicy.exclusions.map((exclusion, idx) => (
                <li key={idx} style={{ marginBottom: '5px', fontSize: '13px', color: '#d32f2f' }}>
                  {exclusion}
                </li>
              ))}
              <li style={{ marginBottom: '5px', fontSize: '13px', color: '#d32f2f' }}>
                ⚠️ Willful Misconduct or Criminal Acts
              </li>
            </ul>
            <p style={{ fontSize: '11px', marginTop: '10px', color: '#666' }}>
              *As per IRDAI regulations, war and nuclear risks are statutory exclusions in all policies
            </p>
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
        
        {/* ML Risk Score Banner - FIXED for NaN */}
        {mlRiskScore && !isNaN(mlRiskScore.riskScore) ? (
          <div style={{
            display: 'inline-block',
            background: mlRiskScore.riskScore > 70 ? '#ffebee' : '#e8f5e9',
            padding: '8px 20px',
            borderRadius: '40px',
            marginTop: '10px'
          }}>
            <span style={{ fontSize: '14px' }}>
              🤖 ML Risk Assessment: 
              <strong style={{ color: mlRiskScore.riskScore > 70 ? '#f44336' : '#4caf50' }}>
                {' '}{mlRiskScore.riskScore}/100
              </strong>
              {' '}({mlRiskScore.confidence || 'low'} confidence)
            </span>
          </div>
        ) : (
          <div style={{
            display: 'inline-block',
            background: '#e8f5e9',
            padding: '8px 20px',
            borderRadius: '40px',
            marginTop: '10px'
          }}>
            <span style={{ fontSize: '14px' }}>
              🤖 ML Risk Assessment: <strong>35/100</strong> (calculating...)
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
        {policyTiers.map((tier, index) => {
          const premiumCalc = calculatePremiumWithAddOns(tier);
          return (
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
                    <span style={{ fontSize: '28px', fontWeight: 'bold', color: tier.color }}>₹{tier.basePremium}</span>
                    <span style={{ fontSize: '14px', color: '#666' }}>/week</span>
                  </div>
                  {mlRiskScore && mlRiskScore.riskScore && !isNaN(mlRiskScore.riskScore) && (
                    <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                      + ML adjustment: ₹{Math.round((mlRiskScore.riskScore / 100) * tier.basePremium)}
                    </div>
                  )}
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
          );
        })}
      </div>

      {/* Purchase Modal with Add-ons - WITH TICK MARKS */}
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
            maxWidth: '500px',
            width: '90%',
            padding: '30px',
            textAlign: 'center',
            animation: 'slideUp 0.3s ease-out',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>{selectedTier.icon}</div>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Customize Your Coverage</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              Add optional coverage for complete protection
            </p>

            {/* STATUTORY EXCLUSIONS WARNING */}
            <div style={{
              background: '#fff3e0',
              borderRadius: '12px',
              padding: '12px',
              marginBottom: '20px',
              borderLeft: '4px solid #ff9800',
              textAlign: 'left'
            }}>
              <p style={{ fontSize: '12px', margin: 0, color: '#e65100' }}>
                <strong>⚠️ Important:</strong> By default, this policy DOES NOT cover War, Nuclear Risks, 
                or Willful Misconduct as per IRDAI regulations. Terrorism and Pandemic require add-ons below.
              </p>
            </div>

            {/* ML Risk Display - FIXED for NaN */}
            {mlRiskScore && !isNaN(mlRiskScore.riskScore) ? (
              <div style={{
                background: '#e3f2fd',
                borderRadius: '12px',
                padding: '12px',
                marginBottom: '20px',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px' }}>🤖 ML Risk Score</span>
                  <span style={{ fontWeight: 'bold', color: mlRiskScore.riskScore > 70 ? '#f44336' : '#4caf50' }}>
                    {mlRiskScore.riskScore}/100
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '5px' }}>
                  Neural network prediction • {mlRiskScore.confidence || 'low'} confidence
                </div>
              </div>
            ) : (
              <div style={{
                background: '#e3f2fd',
                borderRadius: '12px',
                padding: '12px',
                marginBottom: '20px',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px' }}>🤖 ML Risk Score</span>
                  <span style={{ fontWeight: 'bold', color: '#4caf50' }}>35/100</span>
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '5px' }}>
                  Calculating risk profile...
                </div>
              </div>
            )}

            {/* ADD-ON OPTIONS WITH TICK MARKS */}
            <div style={{ marginBottom: '25px', textAlign: 'left' }}>
              <h4 style={{ fontSize: '16px', marginBottom: '15px' }}>➕ Optional Add-ons</h4>
              
              {/* Terrorism Add-on with Tick Mark */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: selectedAddOns.terrorism ? '#e8f5e9' : '#f5f5f5',
                  borderRadius: '12px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  border: selectedAddOns.terrorism ? '2px solid #4caf50' : '1px solid #e0e0e0',
                  transition: 'all 0.2s'
                }}
                onClick={() => toggleAddOn('terrorism')}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '24px' }}>💣</span>
                    <strong>Terrorism Coverage</strong>
                  </div>
                  <p style={{ fontSize: '12px', margin: '5px 0 0 0', color: '#666' }}>
                    Covers loss of income from terrorist attacks
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontWeight: 'bold', color: '#ff9800' }}>+15%</span>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '4px',
                    border: '2px solid #4caf50',
                    background: selectedAddOns.terrorism ? '#4caf50' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s'
                  }}>
                    {selectedAddOns.terrorism && <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>✓</span>}
                  </div>
                </div>
              </div>

              {/* Pandemic Add-on with Tick Mark */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: selectedAddOns.pandemic ? '#e8f5e9' : '#f5f5f5',
                  borderRadius: '12px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  border: selectedAddOns.pandemic ? '2px solid #4caf50' : '1px solid #e0e0e0',
                  transition: 'all 0.2s'
                }}
                onClick={() => toggleAddOn('pandemic')}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '24px' }}>🦠</span>
                    <strong>Pandemic/Epidemic Coverage</strong>
                  </div>
                  <p style={{ fontSize: '12px', margin: '5px 0 0 0', color: '#666' }}>
                    Covers income loss during declared pandemics
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontWeight: 'bold', color: '#ff9800' }}>+25%</span>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '4px',
                    border: '2px solid #4caf50',
                    background: selectedAddOns.pandemic ? '#4caf50' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {selectedAddOns.pandemic && <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>✓</span>}
                  </div>
                </div>
              </div>

              {/* Cyber Add-on with Tick Mark */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '15px',
                  background: selectedAddOns.cyber ? '#e8f5e9' : '#f5f5f5',
                  borderRadius: '12px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  border: selectedAddOns.cyber ? '2px solid #4caf50' : '1px solid #e0e0e0',
                  transition: 'all 0.2s'
                }}
                onClick={() => toggleAddOn('cyber')}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '24px' }}>💻</span>
                    <strong>Cyber Attack Coverage</strong>
                  </div>
                  <p style={{ fontSize: '12px', margin: '5px 0 0 0', color: '#666' }}>
                    Covers digital income loss from cyber attacks
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontWeight: 'bold', color: '#ff9800' }}>+10%</span>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '4px',
                    border: '2px solid #4caf50',
                    background: selectedAddOns.cyber ? '#4caf50' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {selectedAddOns.cyber && <span style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>✓</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Summary */}
            <div style={{
              background: '#f5f7fb',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '25px',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: '#666' }}>Base Premium</span>
                <span>₹{selectedTier.basePremium}</span>
              </div>
              {mlRiskScore && mlRiskScore.riskScore && !isNaN(mlRiskScore.riskScore) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#666' }}>ML Risk Adjustment</span>
                  <span>+₹{Math.round((mlRiskScore.riskScore / 100) * selectedTier.basePremium)}</span>
                </div>
              )}
              {selectedAddOns.terrorism && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#666' }}>Terrorism Add-on (+15%)</span>
                  <span>+₹{Math.round(selectedTier.basePremium * 0.15)}</span>
                </div>
              )}
              {selectedAddOns.pandemic && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#666' }}>Pandemic Add-on (+25%)</span>
                  <span>+₹{Math.round(selectedTier.basePremium * 0.25)}</span>
                </div>
              )}
              {selectedAddOns.cyber && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#666' }}>Cyber Add-on (+10%)</span>
                  <span>+₹{Math.round(selectedTier.basePremium * 0.10)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', paddingTop: '12px', borderTop: '2px solid #e0e0e0' }}>
                <span style={{ fontWeight: 'bold' }}>Total Weekly Premium</span>
                <span style={{ fontWeight: 'bold', fontSize: '20px', color: '#4caf50' }}>
                  ₹{calculatePremiumWithAddOns(selectedTier).totalPremium}
                </span>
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
                Confirm & Pay ₹{calculatePremiumWithAddOns(selectedTier).totalPremium}
              </button>
            </div>

            <p style={{ fontSize: '10px', color: '#999', marginTop: '15px' }}>
              *War, Nuclear Risks, and Willful Misconduct are statutory exclusions under IRDAI regulations.
              Terrorism and Pandemic coverage available as optional add-ons only.
            </p>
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