import React, { useState } from 'react';

const AnalyticsDashboard = () => {
  const [timeRange, setTimeRange] = useState('month');

  const stats = {
    totalWorkers: 1542,
    activePolicies: 1287,
    totalClaims: 342,
    totalPayouts: 284500,
    avgPremium: 425,
    fraudRate: 2.3,
    growthRate: 12.5,
    satisfaction: 94
  };

  const weeklyData = [
    { week: 'Week 1', claims: 45, payouts: 37500, target: 40 },
    { week: 'Week 2', claims: 52, payouts: 43200, target: 45 },
    { week: 'Week 3', claims: 38, payouts: 31600, target: 42 },
    { week: 'Week 4', claims: 67, payouts: 55800, target: 48 },
    { week: 'Week 5', claims: 41, payouts: 34100, target: 44 },
    { week: 'Week 6', claims: 55, payouts: 45800, target: 46 }
  ];

  const weatherImpacts = [
    { type: 'Extreme Heat', percentage: 45, amount: 128025, color: '#f44336', icon: '🔥' },
    { type: 'Heavy Rain', percentage: 30, amount: 85350, color: '#2196f3', icon: '🌧️' },
    { type: 'Poor AQI', percentage: 15, amount: 42675, color: '#ff9800', icon: '😷' },
    { type: 'Curfew/Strike', percentage: 10, amount: 28450, color: '#9c27b0', icon: '🚫' }
  ];

  const monthlyTrend = [
    { month: 'Jan', claims: 45, revenue: 28500 },
    { month: 'Feb', claims: 52, revenue: 31200 },
    { month: 'Mar', claims: 48, revenue: 29800 },
    { month: 'Apr', claims: 67, revenue: 42500 },
    { month: 'May', claims: 82, revenue: 51200 },
    { month: 'Jun', claims: 71, revenue: 44500 }
  ];

  const topCities = [
    { city: 'Mumbai', claims: 89, payout: 66750, risk: 'High' },
    { city: 'Delhi', claims: 76, payout: 57000, risk: 'High' },
    { city: 'Bangalore', claims: 54, payout: 40500, risk: 'Medium' },
    { city: 'Chennai', claims: 48, payout: 36000, risk: 'Medium' },
    { city: 'Kolkata', claims: 42, payout: 31500, risk: 'Low' }
  ];

  const maxClaims = Math.max(...weeklyData.map(d => d.claims));
  const maxPayout = Math.max(...weeklyData.map(d => d.payouts));

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>📊 Analytics Dashboard</h2>
        <p style={{ color: '#666' }}>Real-time insights and performance metrics</p>
      </div>

      {/* Time Range Selector */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '8px', background: '#f5f7fb', padding: '4px', borderRadius: '40px' }}>
          {['week', 'month', 'quarter', 'year'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              style={{
                padding: '8px 20px',
                borderRadius: '30px',
                border: 'none',
                background: timeRange === range ? '#1a237e' : 'transparent',
                color: timeRange === range ? 'white' : '#666',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: timeRange === range ? 'bold' : 'normal',
                transition: 'all 0.2s'
              }}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, fontSize: '80px', opacity: 0.1 }}>👥</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Total Workers</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.totalWorkers.toLocaleString()}</div>
          <div style={{ fontSize: '11px', marginTop: '8px' }}>↑ {stats.growthRate}% from last month</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #2196f3, #1976d2)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, fontSize: '80px', opacity: 0.1 }}>📋</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Active Policies</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.activePolicies.toLocaleString()}</div>
          <div style={{ fontSize: '11px', marginTop: '8px' }}>{Math.round((stats.activePolicies / stats.totalWorkers) * 100)}% coverage rate</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #ff9800, #f57c00)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, fontSize: '80px', opacity: 0.1 }}>⚡</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Total Claims</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold' }}>{stats.totalClaims.toLocaleString()}</div>
          <div style={{ fontSize: '11px', marginTop: '8px' }}>Avg {Math.round(stats.totalClaims / 6)} per week</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #4caf50, #388e3c)',
          borderRadius: '20px',
          padding: '20px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', right: -20, top: -20, fontSize: '80px', opacity: 0.1 }}>💰</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Total Payouts</div>
          <div style={{ fontSize: '36px', fontWeight: 'bold' }}>₹{stats.totalPayouts.toLocaleString()}</div>
          <div style={{ fontSize: '11px', marginTop: '8px' }}>₹{Math.round(stats.totalPayouts / stats.totalClaims)} per claim avg</div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px', marginBottom: '30px' }}>
        {/* Weekly Claims Chart */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', color: '#333' }}>Weekly Claims & Payouts</h3>
            <span style={{ fontSize: '11px', color: '#999' }}>Last 6 weeks</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '220px', marginBottom: '15px' }}>
            {weeklyData.map((item, idx) => (
              <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ position: 'relative', marginBottom: '8px' }}>
                  <div
                    style={{
                      height: `${(item.payouts / maxPayout) * 150}px`,
                      background: '#2196f3',
                      borderRadius: '8px 8px 0 0',
                      marginBottom: '4px',
                      transition: 'height 0.3s',
                      position: 'relative'
                    }}
                  >
                    <span style={{
                      position: 'absolute',
                      top: '-20px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      color: '#2196f3'
                    }}>
                      ₹{Math.round(item.payouts / 1000)}k
                    </span>
                  </div>
                  <div
                    style={{
                      height: `${(item.claims / maxClaims) * 100}px`,
                      background: '#ff9800',
                      borderRadius: '8px 8px 0 0',
                      transition: 'height 0.3s'
                    }}
                  >
                    <span style={{
                      position: 'absolute',
                      top: '-20px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      color: '#ff9800'
                    }}>
                      {item.claims}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: '10px', color: '#666' }}>{item.week}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '11px' }}>
            <span><span style={{ background: '#2196f3', width: '12px', height: '12px', display: 'inline-block', borderRadius: '2px', marginRight: '4px' }}></span> Payouts (₹)</span>
            <span><span style={{ background: '#ff9800', width: '12px', height: '12px', display: 'inline-block', borderRadius: '2px', marginRight: '4px' }}></span> Claims</span>
          </div>
        </div>

        {/* Disruption Types Chart */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Claims by Disruption Type</h3>
          <div style={{ marginBottom: '20px' }}>
            {weatherImpacts.map((item, idx) => (
              <div key={idx} style={{ marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>{item.icon}</span> {item.type}
                  </span>
                  <span style={{ fontWeight: 'bold', color: item.color }}>{item.percentage}%</span>
                </div>
                <div style={{ height: '8px', background: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.percentage}%`, height: '100%', background: item.color, transition: 'width 0.5s' }} />
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '3px' }}>₹{item.amount.toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div style={{
            background: '#f5f7fb',
            borderRadius: '12px',
            padding: '12px',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '12px', color: '#666' }}>Most common: </span>
            <strong style={{ color: '#f44336' }}>Extreme Heat</strong> accounts for 45% of all claims
          </div>
        </div>
      </div>

      {/* Monthly Trend Chart */}
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '20px',
        marginBottom: '30px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px' }}>📈 Monthly Claims Trend</h3>
          <span style={{ fontSize: '11px', color: '#4caf50' }}>↑ 82% increase from Jan to May</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '15px', height: '200px' }}>
          {monthlyTrend.map((item, idx) => (
            <div key={idx} style={{ flex: 1, textAlign: 'center' }}>
              <div
                style={{
                  height: `${(item.claims / 100) * 150}px`,
                  background: 'linear-gradient(to top, #667eea, #764ba2)',
                  borderRadius: '8px 8px 0 0',
                  transition: 'height 0.3s',
                  marginBottom: '8px',
                  position: 'relative'
                }}
              >
                <span style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  color: '#667eea'
                }}>
                  {item.claims}
                </span>
              </div>
              <div style={{ fontSize: '11px', fontWeight: '500' }}>{item.month}</div>
              <div style={{ fontSize: '9px', color: '#999' }}>₹{Math.round(item.revenue / 1000)}k</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Cities & Insights */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '25px', marginBottom: '30px' }}>
        {/* Top Cities */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>🏙️ Top Cities by Claims</h3>
          {topCities.map((city, idx) => (
            <div key={idx} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: idx < topCities.length - 1 ? '1px solid #f0f0f0' : 'none'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: city.risk === 'High' ? '#ffebee' : city.risk === 'Medium' ? '#fff3e0' : '#e8f5e9',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  color: city.risk === 'High' ? '#f44336' : city.risk === 'Medium' ? '#ff9800' : '#4caf50'
                }}>
                  {idx + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{city.city}</div>
                  <div style={{ fontSize: '11px', color: '#666' }}>{city.claims} claims</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold', color: '#1a237e' }}>₹{city.payout.toLocaleString()}</div>
                <div style={{ fontSize: '10px', color: city.risk === 'High' ? '#f44336' : city.risk === 'Medium' ? '#ff9800' : '#4caf50' }}>
                  {city.risk} Risk
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Insights */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>💡 Key Insights</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            <div style={{ background: '#e8eaf6', borderRadius: '16px', padding: '15px' }}>
              <div style={{ fontSize: '28px', marginBottom: '5px' }}>📊</div>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Average Premium</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>₹{stats.avgPremium}<span style={{ fontSize: '12px' }}>/week</span></div>
              <div style={{ fontSize: '11px', color: '#666' }}>Higher than industry average by 8%</div>
            </div>
            <div style={{ background: '#ffebee', borderRadius: '16px', padding: '15px' }}>
              <div style={{ fontSize: '28px', marginBottom: '5px' }}>🛡️</div>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Fraud Rate</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f44336' }}>{stats.fraudRate}%</div>
              <div style={{ fontSize: '11px', color: '#666' }}>↓ 0.5% from last month - AI working effectively</div>
            </div>
            <div style={{ background: '#e8f5e9', borderRadius: '16px', padding: '15px' }}>
              <div style={{ fontSize: '28px', marginBottom: '5px' }}>😊</div>
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Customer Satisfaction</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4caf50' }}>{stats.satisfaction}%</div>
              <div style={{ fontSize: '11px', color: '#666' }}>Based on 1,200+ reviews</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Summary */}
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #283593)',
        borderRadius: '20px',
        padding: '20px',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{Math.round(stats.totalPayouts / stats.totalClaims)}</div>
            <div style={{ fontSize: '11px', opacity: 0.8 }}>Avg Claim Amount</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{Math.round((stats.activePolicies / stats.totalWorkers) * 100)}%</div>
            <div style={{ fontSize: '11px', opacity: 0.8 }}>Active Coverage Rate</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{Math.round(stats.totalPayouts / 6).toLocaleString()}</div>
            <div style={{ fontSize: '11px', opacity: 0.8 }}>Weekly Avg Payout</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;