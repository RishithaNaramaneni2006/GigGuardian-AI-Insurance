import React, { useState, useEffect } from 'react';

const AIRecommendations = ({ workerData, weatherData }) => {
  const [recommendation, setRecommendation] = useState(null);
  const [riskScore, setRiskScore] = useState(0);
  const [factors, setFactors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (workerData) {
      generateRecommendation();
    }
  }, [workerData, weatherData]);

  const generateRecommendation = () => {
    setLoading(true);
    
    // AI Algorithm to calculate risk score
    let score = 0;
    const riskFactors = [];

    // Weather risk calculation
    if (weatherData?.temperature > 40) {
      score += 25;
      riskFactors.push({ 
        factor: 'Extreme Heat', 
        impact: '+25%', 
        severity: 'high', 
        icon: '🔥',
        description: 'Temperature exceeds 40°C - High risk of heatstroke'
      });
    } else if (weatherData?.temperature > 35) {
      score += 15;
      riskFactors.push({ 
        factor: 'High Temperature', 
        impact: '+15%', 
        severity: 'medium', 
        icon: '🌡️',
        description: 'Temperature above 35°C - Reduced working capacity'
      });
    }

    if (weatherData?.rainfall > 50) {
      score += 20;
      riskFactors.push({ 
        factor: 'Heavy Rainfall', 
        impact: '+20%', 
        severity: 'high', 
        icon: '🌧️',
        description: 'Flooding risk - Deliveries may be delayed'
      });
    } else if (weatherData?.rainfall > 20) {
      score += 10;
      riskFactors.push({ 
        factor: 'Moderate Rain', 
        impact: '+10%', 
        severity: 'medium', 
        icon: '☔',
        description: 'Wet roads - Drive carefully'
      });
    }

    if (weatherData?.aqi > 200) {
      score += 25;
      riskFactors.push({ 
        factor: 'Severe Pollution', 
        impact: '+25%', 
        severity: 'critical', 
        icon: '😷',
        description: 'Hazardous air quality - Health risk'
      });
    } else if (weatherData?.aqi > 150) {
      score += 15;
      riskFactors.push({ 
        factor: 'Poor Air Quality', 
        impact: '+15%', 
        severity: 'medium', 
        icon: '🌫️',
        description: 'Unhealthy for sensitive groups'
      });
    }

    // Location-based risk
    const highRiskCities = ['Mumbai', 'Delhi', 'Chennai', 'Kolkata', 'Bangalore', 'Hyderabad'];
    if (workerData?.city && highRiskCities.includes(workerData.city)) {
      score += 10;
      riskFactors.push({ 
        factor: 'Metro City Risk', 
        impact: '+10%', 
        severity: 'medium', 
        icon: '🏙️',
        description: 'High traffic density - More exposure to delays'
      });
    }

    // Platform risk
    const highRiskPlatforms = ['zomato', 'swiggy', 'zepto', 'blinkit'];
    if (workerData?.platform && highRiskPlatforms.includes(workerData.platform)) {
      score += 5;
      riskFactors.push({ 
        factor: 'High Demand Platform', 
        impact: '+5%', 
        severity: 'low', 
        icon: '📱',
        description: 'More deliveries = Higher weather exposure'
      });
    }

    // Earnings factor
    const weeklyEarnings = parseFloat(workerData?.weeklyEarnings) || 8000;
    if (weeklyEarnings > 10000) {
      score += 10;
      riskFactors.push({ 
        factor: 'High Earnings', 
        impact: '+10%', 
        severity: 'medium', 
        icon: '💰',
        description: 'Higher income needs better protection'
      });
    }

    // Working hours factor
    if (workerData?.workingDays && workerData.workingDays > 6) {
      score += 8;
      riskFactors.push({ 
        factor: 'Frequent Work', 
        impact: '+8%', 
        severity: 'medium', 
        icon: '⏰',
        description: 'Working 6-7 days/week increases risk exposure'
      });
    }

    const finalScore = Math.min(score, 100);
    setRiskScore(finalScore);
    setFactors(riskFactors);

    // Generate policy recommendation
    let recommendedPlan = {};
    if (finalScore > 70) {
      recommendedPlan = {
        name: 'Premium Protect',
        premium: 699,
        coverage: 12000,
        multiplier: 2.0,
        payoutSpeed: 'Instant',
        color: '#9c27b0',
        icon: '💎',
        reason: 'High risk profile detected. Maximum coverage recommended for your safety.',
        features: [
          '⚡ 200% payout on loss',
          'Instant settlement',
          'Priority 24/7 support',
          'All weather events covered',
          'Double coverage on festivals'
        ]
      };
    } else if (finalScore > 40) {
      recommendedPlan = {
        name: 'Safe Rider',
        premium: 499,
        coverage: 8000,
        multiplier: 1.5,
        payoutSpeed: '24 hours',
        color: '#2196f3',
        icon: '🏍️',
        reason: 'Medium risk profile. Balanced protection with fast payouts.',
        features: [
          '⚡ 150% payout on loss',
          '24-hour settlement',
          'Weather + Pollution coverage',
          'Auto claims processing',
          'AI fraud protection'
        ]
      };
    } else {
      recommendedPlan = {
        name: 'Basic Shield',
        premium: 299,
        coverage: 5000,
        multiplier: 1.0,
        payoutSpeed: '3-5 days',
        color: '#4caf50',
        icon: '🛡️',
        reason: 'Low risk profile. Essential coverage at lowest cost.',
        features: [
          '100% payout on loss',
          '3-5 day settlement',
          'Weather coverage',
          'Basic income protection',
          '24/7 support'
        ]
      };
    }

    setRecommendation(recommendedPlan);
    setLoading(false);
  };

  const getRiskColor = () => {
    if (riskScore > 70) return { bg: '#ffebee', color: '#c62828', text: 'High Risk', icon: '⚠️' };
    if (riskScore > 40) return { bg: '#fff3e0', color: '#e65100', text: 'Medium Risk', icon: '📊' };
    return { bg: '#e8f5e9', color: '#2e7d32', text: 'Low Risk', icon: '✅' };
  };

  const riskLevel = getRiskColor();

  if (!workerData) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        background: '#f8f9fa',
        borderRadius: '24px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>🤖</div>
        <h3 style={{ color: '#666', marginBottom: '10px' }}>Complete Onboarding First</h3>
        <p style={{ color: '#999' }}>Please complete worker registration to get AI-powered policy recommendations.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>🤖 AI Policy Recommendations</h2>
        <p style={{ color: '#666' }}>Intelligent analysis based on your profile and current conditions</p>
      </div>

      {/* Loading State */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div style={{ fontSize: '40px', animation: 'pulse 1s infinite' }}>🤖</div>
          <p>Analyzing your profile...</p>
        </div>
      )}

      {/* Main Content */}
      {!loading && (
        <>
          {/* Risk Score Card */}
          <div style={{
            background: 'linear-gradient(135deg, #1a237e, #283593)',
            borderRadius: '24px',
            padding: '25px',
            marginBottom: '25px',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
              {/* Risk Score Circle */}
              <div style={{ textAlign: 'center' }}>
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke={riskLevel.color}
                    strokeWidth="8"
                    strokeDasharray={`${(riskScore / 100) * 339.3} 339.3`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                    style={{ transition: 'stroke-dasharray 0.5s' }}
                  />
                  <text x="60" y="70" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">{riskScore}%</text>
                  <text x="60" y="85" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">RISK</text>
                </svg>
                <div style={{ marginTop: '8px', display: 'inline-flex', alignItems: 'center', gap: '5px', background: riskLevel.bg, padding: '4px 12px', borderRadius: '20px' }}>
                  <span>{riskLevel.icon}</span>
                  <span style={{ color: riskLevel.color, fontSize: '12px', fontWeight: 'bold' }}>{riskLevel.text}</span>
                </div>
              </div>

              {/* Risk Summary */}
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Your Risk Profile</h3>
                <p style={{ fontSize: '13px', opacity: 0.9, marginBottom: '15px' }}>
                  Based on {factors.length} factors analyzed, including weather, location, and work patterns.
                </p>
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '11px', opacity: 0.7 }}>Weekly Earnings</div>
                    <div style={{ fontSize: '20px', fontWeight: 'bold' }}>₹{workerData?.weeklyEarnings || 8000}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', opacity: 0.7 }}>City</div>
                    <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{workerData?.city || 'N/A'}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', opacity: 0.7 }}>Platform</div>
                    <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{workerData?.platform || 'N/A'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Factors Section */}
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '25px',
            marginBottom: '25px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid #f0f0f0'
          }}>
            <h3 style={{ fontSize: '18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>⚠️</span> Risk Factors Analyzed
              <span style={{ fontSize: '11px', color: '#999', fontWeight: 'normal' }}>({factors.length} factors)</span>
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {factors.map((factor, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    background: factor.severity === 'critical' ? '#ffebee' : 
                               factor.severity === 'high' ? '#ffebee' : 
                               factor.severity === 'medium' ? '#fff3e0' : '#e8f5e9',
                    borderRadius: '16px',
                    borderLeft: `4px solid ${factor.severity === 'critical' ? '#d32f2f' : 
                                             factor.severity === 'high' ? '#f44336' : 
                                             factor.severity === 'medium' ? '#ff9800' : '#4caf50'}`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ fontSize: '24px' }}>{factor.icon}</div>
                    <div>
                      <div style={{ fontWeight: 'bold', fontSize: '13px' }}>{factor.factor}</div>
                      <div style={{ fontSize: '10px', color: '#666' }}>{factor.description}</div>
                    </div>
                  </div>
                  <span style={{
                    fontWeight: 'bold',
                    fontSize: '16px',
                    color: factor.severity === 'critical' ? '#d32f2f' : 
                           factor.severity === 'high' ? '#f44336' : 
                           factor.severity === 'medium' ? '#ff9800' : '#4caf50'
                  }}>
                    {factor.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Plan Card */}
          {recommendation && (
            <div style={{
              background: `linear-gradient(135deg, ${recommendation.color}20, ${recommendation.color}10)`,
              borderRadius: '24px',
              padding: '25px',
              marginBottom: '25px',
              border: `2px solid ${recommendation.color}`,
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: -20, right: -20, fontSize: '100px', opacity: 0.1 }}>{recommendation.icon}</div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: `linear-gradient(135deg, ${recommendation.color}, ${recommendation.color}80)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px'
                }}>
                  {recommendation.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '24px', marginBottom: '5px', color: recommendation.color }}>{recommendation.name}</h3>
                  <p style={{ color: '#666', fontSize: '13px' }}>{recommendation.reason}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '20px' }}>
                <div style={{ textAlign: 'center', padding: '12px', background: 'white', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#666' }}>Premium</div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: recommendation.color }}>₹{recommendation.premium}<span style={{ fontSize: '12px' }}>/week</span></div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', background: 'white', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#666' }}>Coverage</div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: recommendation.color }}>₹{recommendation.coverage}<span style={{ fontSize: '12px' }}>/week</span></div>
                </div>
                <div style={{ textAlign: 'center', padding: '12px', background: 'white', borderRadius: '12px' }}>
                  <div style={{ fontSize: '11px', color: '#666' }}>Payout Speed</div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: recommendation.color }}>⚡ {recommendation.payoutSpeed}</div>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '10px' }}>✨ Key Benefits</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '8px' }}>
                  {recommendation.features.map((feature, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
                      <span style={{ color: '#4caf50' }}>✓</span> {feature}
                    </div>
                  ))}
                </div>
              </div>

              <button
                style={{
                  width: '100%',
                  padding: '14px',
                  background: recommendation.color,
                  color: 'white',
                  border: 'none',
                  borderRadius: '40px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                🚀 Get {recommendation.name} Now
              </button>
            </div>
          )}

          {/* Comparison Table */}
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ fontSize: '16px', marginBottom: '15px' }}>📋 Plan Comparison</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: '#f5f7fb' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Feature</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Basic Shield</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Safe Rider</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Premium Protect</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '10px' }}>Premium</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹299</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹499</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹699</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '10px' }}>Coverage</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹5,000</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹8,000</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>₹12,000</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '10px' }}>Payout Multiplier</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>100%</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>150%</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>200%</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '10px' }}>Payout Speed</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>3-5 days</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>24 hours</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>Instant</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px' }}>Fraud Protection</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>❌</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>✅</td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>✅</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insight Note */}
          <div style={{
            marginTop: '20px',
            padding: '15px',
            background: '#e8eaf6',
            borderRadius: '16px',
            fontSize: '12px',
            color: '#1a237e',
            textAlign: 'center'
          }}>
            🤖 <strong>AI Insight:</strong> Based on your risk profile, {recommendation?.name} is the optimal choice. 
            {riskScore > 70 ? ' Your high-risk score suggests maximum protection is essential.' : 
             riskScore > 40 ? ' Medium risk profile - balanced plan recommended.' : 
             ' Low risk profile - basic coverage is sufficient.'}
          </div>
        </>
      )}

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AIRecommendations;