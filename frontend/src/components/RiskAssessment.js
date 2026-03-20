import React, { useState, useEffect } from 'react';

const RiskAssessment = ({ workerData, weatherData }) => {
  const [riskScore, setRiskScore] = useState(null);
  const [premium, setPremium] = useState(null);
  const [riskFactors, setRiskFactors] = useState([]);

  useEffect(() => {
    if (workerData) {
      calculateRisk();
    }
  }, [workerData, weatherData]);

  const calculateRisk = () => {
    const baseRisk = 50;
    let score = baseRisk;
    const factors = [];

    // Weather impact - Indian temperature thresholds
    if (weatherData?.temperature > 45) {
      score += 35;
      factors.push({ factor: 'Extreme Heatwave', impact: '+35%', severity: 'critical', icon: '🔥', desc: 'Temperature above 45°C - Severe health risk' });
    } else if (weatherData?.temperature > 40) {
      score += 25;
      factors.push({ factor: 'Very Hot', impact: '+25%', severity: 'high', icon: '🌡️', desc: 'Temperature 40-45°C - Avoid peak hours' });
    } else if (weatherData?.temperature > 35) {
      score += 15;
      factors.push({ factor: 'Hot Weather', impact: '+15%', severity: 'medium', icon: '☀️', desc: 'Temperature 35-40°C - Stay hydrated' });
    }
    
    if (weatherData?.rainfall > 50) {
      score += 15;
      factors.push({ factor: 'Heavy Rainfall', impact: '+15%', severity: 'high', icon: '🌧️', desc: 'Roads may be flooded' });
    } else if (weatherData?.rainfall > 20) {
      score += 8;
      factors.push({ factor: 'Moderate Rain', impact: '+8%', severity: 'medium', icon: '☔', desc: 'Reduced visibility' });
    }
    
    if (weatherData?.aqi > 200) {
      score += 25;
      factors.push({ factor: 'Severe Pollution', impact: '+25%', severity: 'critical', icon: '😷', desc: 'Health hazard' });
    } else if (weatherData?.aqi > 150) {
      score += 15;
      factors.push({ factor: 'Poor Air Quality', impact: '+15%', severity: 'high', icon: '🌫️', desc: 'Affects breathing' });
    }

    // Indian metro cities risk
    const highRiskCities = ['Mumbai', 'Delhi', 'Chennai', 'Kolkata', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Pune'];
    if (workerData?.city && highRiskCities.includes(workerData.city)) {
      score += 10;
      factors.push({ factor: 'Metro City Risk', impact: '+10%', severity: 'medium', icon: '🏙️', desc: 'High traffic & congestion' });
    }

    // Indian delivery platforms
    const highRiskPlatforms = ['zomato', 'swiggy', 'zepto', 'blinkit', 'amazon'];
    if (workerData?.platform && highRiskPlatforms.includes(workerData.platform)) {
      score += 5;
      factors.push({ factor: 'High Demand Platform', impact: '+5%', severity: 'low', icon: '📱', desc: 'More exposure to weather' });
    }

    const weeklyEarnings = parseFloat(workerData?.weeklyEarnings) || 8000;
    const premiumPercentage = (score / 500) + 0.05;
    const calculatedPremium = Math.round(weeklyEarnings * premiumPercentage);

    setRiskScore(Math.min(score, 100));
    setPremium(calculatedPremium);
    setRiskFactors(factors);
  };

  const getRiskColor = () => {
    if (riskScore > 70) return { color: '#f44336', bg: '#ffebee', text: 'High Risk', icon: '⚠️', border: '#f44336' };
    if (riskScore > 40) return { color: '#ff9800', bg: '#fff3e0', text: 'Medium Risk', icon: '📊', border: '#ff9800' };
    return { color: '#4caf50', bg: '#e8f5e9', text: 'Low Risk', icon: '✅', border: '#4caf50' };
  };

  const riskLevel = getRiskColor();

  if (!workerData) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', background: '#f8f9fa', borderRadius: '24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>🤖</div>
        <h3 style={{ color: '#666', marginBottom: '10px' }}>Complete Onboarding First</h3>
        <p style={{ color: '#999' }}>Please complete your worker registration to see AI risk assessment.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>🤖 AI Risk Assessment</h2>
        <p style={{ color: '#666' }}>Real-time analysis based on Indian weather conditions</p>
      </div>

      <div style={{
        background: 'linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%)',
        borderRadius: '28px',
        padding: '35px',
        marginBottom: '30px',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
      }}>
        <div style={{ position: 'absolute', top: -50, right: -30, width: '200px', height: '200px', background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: '180px', height: '180px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center' }}>
            <svg width="140" height="140" viewBox="0 0 120 120">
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
          </div>

          <div style={{ flex: 1 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: riskLevel.bg,
              padding: '6px 18px',
              borderRadius: '40px',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '18px' }}>{riskLevel.icon}</span>
              <span style={{ fontWeight: 'bold', color: riskLevel.color }}>{riskLevel.text}</span>
            </div>
            <h3 style={{ fontSize: '26px', marginBottom: '15px' }}>Your Risk Profile</h3>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '5px' }}>Weekly Premium</div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>₹{premium}</div>
              </div>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '5px' }}>Coverage Amount</div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>₹{Math.round(workerData.weeklyEarnings * 0.7)}/week</div>
              </div>
            </div>
            <div style={{
              marginTop: '15px',
              padding: '10px 15px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '12px',
              display: 'inline-block'
            }}>
              <span style={{ fontSize: '12px' }}>🤖 AI Recommends: </span>
              <strong>{riskScore > 70 ? '💎 Premium Protect' : riskScore > 40 ? '🏍️ Safe Rider' : '🛡️ Basic Shield'}</strong>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '25px',
        marginBottom: '25px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        border: '1px solid #f0f0f0'
      }}>
        <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>⚠️</span> Risk Factors
          <span style={{ fontSize: '12px', color: '#999', fontWeight: 'normal' }}>({riskFactors.length} factors)</span>
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {riskFactors.length > 0 ? riskFactors.map((factor, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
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
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{factor.factor}</div>
                  <div style={{ fontSize: '10px', color: '#666' }}>{factor.desc}</div>
                </div>
              </div>
              <span style={{
                fontWeight: 'bold',
                fontSize: '18px',
                color: factor.severity === 'critical' ? '#d32f2f' : 
                       factor.severity === 'high' ? '#f44336' : 
                       factor.severity === 'medium' ? '#ff9800' : '#4caf50'
              }}>
                {factor.impact}
              </span>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '30px', color: '#999', gridColumn: '1/-1' }}>
              <span style={{ fontSize: '40px' }}>✅</span>
              <p>No significant risk factors detected</p>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '25px' }}>
        <div style={{ background: 'linear-gradient(135deg, #fff, #fafafa)', borderRadius: '20px', padding: '20px', textAlign: 'center', border: '1px solid #f0f0f0' }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>🌤️</div>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Weather Impact</div>
          <div style={{ fontSize: '13px', color: '#666' }}>
            {weatherData?.temperature > 45 ? 'Extreme Heatwave - Critical' : 
             weatherData?.temperature > 40 ? 'Very Hot - High risk' : 
             weatherData?.temperature > 35 ? 'Hot conditions' : 
             weatherData?.condition === 'Rain' ? 'Rainy conditions' : 'Normal weather'}
          </div>
          <div style={{ marginTop: '10px', fontSize: '11px', color: '#999' }}>
            {weatherData?.temperature}°C | {weatherData?.condition}
          </div>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #fff, #fafafa)', borderRadius: '20px', padding: '20px', textAlign: 'center', border: '1px solid #f0f0f0' }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>⏰</div>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Best Working Hours</div>
          <div style={{ fontSize: '13px', color: '#666' }}>
            {weatherData?.temperature > 45 ? '🚫 Avoid work today' : 
             weatherData?.temperature > 40 ? '🌙 Before 11 AM or after 5 PM' : 
             weatherData?.temperature > 35 ? '☀️ 7 AM - 11 AM & 4 PM - 7 PM' : '☀️ 9 AM - 7 PM'}
          </div>
          <div style={{ marginTop: '10px', fontSize: '11px', color: '#999' }}>
            {weatherData?.temperature > 40 ? 'Avoid peak heat hours' : 'Optimal conditions'}
          </div>
        </div>

        <div style={{ background: 'linear-gradient(135deg, #fff, #fafafa)', borderRadius: '20px', padding: '20px', textAlign: 'center', border: '1px solid #f0f0f0' }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>💰</div>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Premium Breakdown</div>
          <div style={{ fontSize: '13px', color: '#666' }}>
            Base: ₹{Math.round(premium * 0.7)} | Risk Adj: +₹{Math.round(premium * 0.3)}
          </div>
          <div style={{ marginTop: '10px', fontSize: '11px', color: '#999' }}>
            {riskScore > 50 ? 'Higher due to heat risk' : 'Standard rate'}
          </div>
        </div>
      </div>

      <div style={{
        background: '#f0f7ff',
        borderRadius: '20px',
        padding: '20px 25px',
        border: '1px solid #d0e3ff'
      }}>
        <h4 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px' }}>
          <span>💡</span> Recommended Actions for Indian Weather
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {riskScore > 70 && (
            <span style={{ padding: '6px 14px', background: '#ffebee', borderRadius: '30px', fontSize: '12px' }}>🛡️ Upgrade to Premium Protect</span>
          )}
          {weatherData?.temperature > 45 && (
            <span style={{ padding: '6px 14px', background: '#ffebee', borderRadius: '30px', fontSize: '12px' }}>🚫 Avoid outdoor work - Extreme heatwave</span>
          )}
          {weatherData?.temperature > 40 && (
            <span style={{ padding: '6px 14px', background: '#ffebee', borderRadius: '30px', fontSize: '12px' }}>💧 Stay hydrated, work before 11 AM</span>
          )}
          {weatherData?.temperature > 35 && (
            <span style={{ padding: '6px 14px', background: '#fff3e0', borderRadius: '30px', fontSize: '12px' }}>☀️ Take regular breaks, drink water</span>
          )}
          {weatherData?.aqi > 150 && (
            <span style={{ padding: '6px 14px', background: '#ffebee', borderRadius: '30px', fontSize: '12px' }}>😷 Wear N95 mask for air quality</span>
          )}
          {weatherData?.condition === 'Rain' && (
            <span style={{ padding: '6px 14px', background: '#e3f2fd', borderRadius: '30px', fontSize: '12px' }}>🌧️ Use rain gear, drive slow</span>
          )}
          <span style={{ padding: '6px 14px', background: '#e8f5e9', borderRadius: '30px', fontSize: '12px' }}>📊 Check claim triggers daily</span>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;