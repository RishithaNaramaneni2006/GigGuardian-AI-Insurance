import React, { useState } from 'react';

const EarningsCalculator = ({ workerData, weatherData }) => {
  const [weeklyEarnings, setWeeklyEarnings] = useState(8000);
  const [selectedPlan, setSelectedPlan] = useState('Premium Protect');

  const plans = {
    'Basic Shield': { 
      premium: 299, 
      coverage: 5000, 
      payoutMultiplier: 1.0, // 100% of loss
      payoutSpeed: '3-5 days', 
      color: '#4caf50', 
      icon: '🛡️',
      tagline: 'Essential coverage - 100% payout'
    },
    'Safe Rider': { 
      premium: 499, 
      coverage: 8000, 
      payoutMultiplier: 1.5, // 150% of loss
      payoutSpeed: '24 hours', 
      color: '#2196f3', 
      icon: '🏍️',
      tagline: 'Popular choice - 150% payout + 24hr'
    },
    'Premium Protect': { 
      premium: 699, 
      coverage: 12000, 
      payoutMultiplier: 2.0, // 200% of loss - DOUBLE!
      payoutSpeed: 'Instant', 
      color: '#9c27b0', 
      icon: '💎',
      tagline: 'Best value - 200% payout + Instant'
    }
  };

  // Calculate weather impact based on current weather
  const calculateWeatherImpact = () => {
    let impact = 10; // base impact 10%
    if (weatherData?.temperature > 40) impact = 35;
    else if (weatherData?.temperature > 35) impact = 25;
    else if (weatherData?.condition === 'Rain' || weatherData?.condition === 'Heavy Rain') impact = 30;
    else if (weatherData?.aqi > 200) impact = 20;
    else if (weatherData?.temperature < 15) impact = 15;
    return impact;
  };

  const weatherImpact = calculateWeatherImpact();
  const lostAmount = (weeklyEarnings * weatherImpact) / 100;

  const calculateWithInsurance = () => {
    const plan = plans[selectedPlan];
    if (!plan) return { lostToWeather: 0, recovered: 0, premiumCost: 0, protectedAmount: 0 };
    
    // Calculate payout with multiplier (up to coverage limit)
    let payout = lostAmount * plan.payoutMultiplier;
    payout = Math.min(payout, plan.coverage);
    
    const premiumCost = plan.premium;
    const protectedAmount = payout - premiumCost;
    
    return { lostToWeather: lostAmount, recovered: payout, premiumCost, protectedAmount };
  };

  const calculateWithoutInsurance = () => {
    return { lostToWeather: lostAmount, finalEarnings: weeklyEarnings - lostAmount };
  };

  const withInsurance = calculateWithInsurance();
  const withoutInsurance = calculateWithoutInsurance();

  const currentPlan = plans[selectedPlan];

  // Format number with commas
  const formatNumber = (num) => {
    return Math.round(num).toLocaleString('en-IN');
  };

  // Calculate extra benefit percentage
  const getExtraBenefit = () => {
    const basePayout = lostAmount;
    const actualPayout = withInsurance.recovered;
    const extra = actualPayout - basePayout;
    const extraPercent = Math.round((actualPayout / basePayout) * 100);
    return { extra, extraPercent };
  };

  const extra = getExtraBenefit();

  // Calculate net benefit for each plan
  const getPlanBenefit = (planKey) => {
    const plan = plans[planKey];
    const payout = Math.min(lostAmount * plan.payoutMultiplier, plan.coverage);
    return payout - plan.premium;
  };

  const getBestPlan = () => {
    const benefits = {
      'Basic Shield': getPlanBenefit('Basic Shield'),
      'Safe Rider': getPlanBenefit('Safe Rider'),
      'Premium Protect': getPlanBenefit('Premium Protect')
    };
    return Object.keys(benefits).reduce((a, b) => benefits[a] > benefits[b] ? a : b);
  };

  const bestPlan = getBestPlan();

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>💰 Earnings Protection Calculator</h3>
      
      {/* Input Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Weekly Earnings (₹)</label>
          <input
            type="number"
            value={weeklyEarnings === 0 ? '' : weeklyEarnings}
            onChange={(e) => {
              const value = e.target.value;
              if (value === '') {
                setWeeklyEarnings(0);
              } else {
                const numValue = Number(value);
                if (!isNaN(numValue) && numValue >= 0) {
                  setWeeklyEarnings(numValue);
                }
              }
            }}
            onBlur={() => {
              if (weeklyEarnings <= 0 || isNaN(weeklyEarnings)) {
                setWeeklyEarnings(8000);
              }
            }}
            min="0"
            step="500"
            placeholder="Enter weekly earnings"
            style={{
              width: '100%',
              padding: '10px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#555' }}>Select Insurance Plan</label>
          <select
            value={selectedPlan}
            onChange={(e) => setSelectedPlan(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            <option value="Basic Shield">🛡️ Basic Shield - ₹299/week (100% payout)</option>
            <option value="Safe Rider">🏍️ Safe Rider - ₹499/week (150% payout + 24hr)</option>
            <option value="Premium Protect">💎 Premium Protect - ₹699/week (200% payout + Instant)</option>
          </select>
        </div>
      </div>

      {/* Weather Impact Display */}
      <div style={{
        background: weatherImpact > 25 ? '#ffebee' : '#e8f5e9',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <span style={{ fontSize: '14px' }}>
          {weatherImpact > 25 ? '⚠️' : '✅'} Current weather impact: <strong>{weatherImpact}%</strong> of earnings at risk (₹{formatNumber(lostAmount)})
          {weatherData?.temperature > 40 && ' (Heatwave alert!)'}
          {weatherData?.condition === 'Rain' && ' (Heavy rain alert!)'}
        </span>
      </div>

      {/* Comparison Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Without Insurance */}
        <div style={{
          background: '#ffebee',
          padding: '15px',
          borderRadius: '10px',
          borderLeft: '4px solid #f44336'
        }}>
          <h4 style={{ marginBottom: '10px', color: '#f44336' }}>❌ Without Insurance</h4>
          <p>Weekly Earnings: <strong>₹{formatNumber(weeklyEarnings)}</strong></p>
          <p>Lost to Weather: <strong style={{ color: '#f44336' }}>-₹{formatNumber(withoutInsurance.lostToWeather)}</strong></p>
          <hr style={{ margin: '10px 0' }} />
          <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
            Final Earnings: <span style={{ color: '#f44336' }}>₹{formatNumber(withoutInsurance.finalEarnings)}</span>
          </p>
        </div>

        {/* With Insurance */}
        <div style={{
          background: '#e8f5e9',
          padding: '15px',
          borderRadius: '10px',
          borderLeft: `4px solid ${currentPlan?.color || '#4caf50'}`
        }}>
          <h4 style={{ marginBottom: '10px', color: '#4caf50' }}>
            ✅ With {currentPlan?.icon} {selectedPlan}
          </h4>
          <p style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>{currentPlan?.tagline}</p>
          <p>Weekly Earnings: <strong>₹{formatNumber(weeklyEarnings)}</strong></p>
          <p>Lost to Weather: <strong>-₹{formatNumber(withInsurance.lostToWeather)}</strong></p>
          <p>Insurance Payout: <strong style={{ color: '#4caf50' }}>+₹{formatNumber(withInsurance.recovered)}</strong></p>
          {extra.extra > 0 && (
            <p style={{ fontSize: '11px', color: '#ff9800' }}>
              ✨ Extra benefit: +{formatNumber(extra.extra)} ({extra.extraPercent}% of your loss)
            </p>
          )}
          <p>Premium Cost: <strong>-₹{formatNumber(withInsurance.premiumCost)}</strong></p>
          <hr style={{ margin: '10px 0' }} />
          <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
            Protected Amount: <span style={{ color: '#4caf50' }}>+₹{formatNumber(withInsurance.protectedAmount)}</span>
          </p>
          <p style={{ fontSize: '11px', color: '#666', marginTop: '5px' }}>
            ⚡ Payout Speed: {currentPlan?.payoutSpeed}
          </p>
        </div>
      </div>

      {/* Yearly Projection */}
      <div style={{
        background: '#e3f2fd',
        padding: '15px',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <h4 style={{ marginBottom: '10px', color: '#1a237e' }}>📊 Yearly Projection (52 weeks)</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', textAlign: 'center' }}>
          <div>
            <p style={{ fontSize: '12px', color: '#666' }}>Without Insurance</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#f44336' }}>₹{formatNumber(withoutInsurance.finalEarnings * 52)}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#666' }}>With Insurance</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#4caf50' }}>₹{formatNumber((weeklyEarnings - withInsurance.premiumCost) * 52)}</p>
          </div>
          <div>
            <p style={{ fontSize: '12px', color: '#666' }}>Yearly Savings</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2196f3' }}>+₹{formatNumber(withInsurance.protectedAmount * 52)}</p>
          </div>
        </div>
      </div>

      {/* Plan Comparison Table */}
      <div>
        <h4 style={{ marginBottom: '10px' }}>📋 Plan Comparison (Based on ₹{formatNumber(lostAmount)} loss)</h4>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr style={{ background: '#f5f7fb' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>Plan</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Premium</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Payout</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Net Benefit</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Speed</th>
              <th style={{ padding: '10px', textAlign: 'center' }}>Extra</th>
              </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
              <td style={{ padding: '8px' }}>🛡️ Basic Shield</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>₹299</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>₹{formatNumber(Math.min(lostAmount * 1.0, 5000))}</td>
              <td style={{ padding: '8px', textAlign: 'center', color: '#4caf50' }}>+₹{formatNumber(Math.min(lostAmount * 1.0, 5000) - 299)}</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>3-5 days</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>0%</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #e0e0e0', background: '#e3f2fd' }}>
              <td style={{ padding: '8px' }}>🏍️ Safe Rider</td>
              <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', color: '#2196f3' }}>₹499</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>₹{formatNumber(Math.min(lostAmount * 1.5, 8000))}</td>
              <td style={{ padding: '8px', textAlign: 'center', color: '#4caf50' }}>+₹{formatNumber(Math.min(lostAmount * 1.5, 8000) - 499)}</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>24 hours</td>
              <td style={{ padding: '8px', textAlign: 'center', color: '#ff9800' }}>+50%</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #e0e0e0', background: '#f3e5f5' }}>
              <td style={{ padding: '8px', fontWeight: 'bold', color: '#9c27b0' }}>💎 Premium Protect</td>
              <td style={{ padding: '8px', textAlign: 'center' }}>₹699</td>
              <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', color: '#9c27b0' }}>₹{formatNumber(Math.min(lostAmount * 2.0, 12000))}</td>
              <td style={{ padding: '8px', textAlign: 'center', color: '#4caf50', fontWeight: 'bold' }}>+₹{formatNumber(Math.min(lostAmount * 2.0, 12000) - 699)} 🏆</td>
              <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', color: '#9c27b0' }}>Instant</td>
              <td style={{ padding: '8px', textAlign: 'center', color: '#ff9800', fontWeight: 'bold' }}>+100%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Recommendation */}
      <div style={{
        marginTop: '20px',
        padding: '12px',
        background: bestPlan === selectedPlan ? '#c8e6c9' : '#fff3e0',
        borderRadius: '8px',
        fontSize: '12px',
        textAlign: 'center',
        border: bestPlan === selectedPlan ? '1px solid #4caf50' : '1px solid #ff9800'
      }}>
        {bestPlan === selectedPlan ? (
          <span>✅ <strong>Excellent choice!</strong> {selectedPlan} gives you the highest protection!</span>
        ) : (
          <span>💡 <strong>Recommendation:</strong> For maximum benefit, choose <strong>{bestPlan}</strong>! 
          {bestPlan === 'Premium Protect' ? ' Get DOUBLE payout + instant money!' : 
           bestPlan === 'Safe Rider' ? ' Get 150% payout + 24hr delivery!' : 
           ' Get 100% coverage at lowest cost!'}</span>
        )}
      </div>

      {/* Premium Benefit Highlight */}
      <div style={{
        marginTop: '15px',
        padding: '12px',
        background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
        borderRadius: '8px',
        fontSize: '12px',
        textAlign: 'center',
        border: '1px solid #9c27b0'
      }}>
        💎 <strong>Premium Protect Advantage:</strong> Get <strong>DOUBLE payout</strong> (₹{formatNumber(lostAmount)} extra) + <strong>Instant settlement</strong>! 
        For ₹{formatNumber(lostAmount)} loss, you get ₹{formatNumber(lostAmount * 2)} - that's <strong>₹{formatNumber(lostAmount)} extra</strong> in your pocket!
      </div>

      {/* Plan Benefits Summary */}
      <div style={{
        marginTop: '15px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px'
      }}>
        <div style={{ padding: '10px', background: '#f5f7fb', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '20px' }}>🛡️</div>
          <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Basic Shield</div>
          <div style={{ fontSize: '10px', color: '#666' }}>100% payout</div>
          <div style={{ fontSize: '10px', color: '#4caf50' }}>₹299/week</div>
        </div>
        <div style={{ padding: '10px', background: '#e3f2fd', borderRadius: '8px', textAlign: 'center', border: '1px solid #2196f3' }}>
          <div style={{ fontSize: '20px' }}>🏍️</div>
          <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Safe Rider</div>
          <div style={{ fontSize: '10px', color: '#666' }}>150% payout</div>
          <div style={{ fontSize: '10px', color: '#2196f3' }}>₹499/week</div>
        </div>
        <div style={{ padding: '10px', background: '#f3e5f5', borderRadius: '8px', textAlign: 'center', border: '2px solid #9c27b0' }}>
          <div style={{ fontSize: '20px' }}>💎</div>
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#9c27b0' }}>Premium Protect</div>
          <div style={{ fontSize: '10px', color: '#666' }}>200% payout</div>
          <div style={{ fontSize: '10px', color: '#9c27b0', fontWeight: 'bold' }}>₹699/week</div>
        </div>
      </div>
    </div>
  );
};

export default EarningsCalculator;