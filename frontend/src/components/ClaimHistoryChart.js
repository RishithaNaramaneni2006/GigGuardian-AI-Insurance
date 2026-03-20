import React, { useState } from 'react';

const ClaimHistoryChart = ({ claimHistory = [] }) => {
  const [timeRange, setTimeRange] = useState('year');
  const [selectedChart, setSelectedChart] = useState('trend');

  // Mock data with realistic summer and monsoon impacts
  const mockData = {
    monthly: [
      { month: 'Jan', claims: 12, amount: 8500, weather: 'Cold Wave', icon: '❄️', description: 'Fog delays' },
      { month: 'Feb', claims: 8, amount: 6200, weather: 'Low Impact', icon: '🌤️', description: 'Normal conditions' },
      { month: 'Mar', claims: 15, amount: 11200, weather: 'Heat Start', icon: '🌡️', description: 'Temperatures rising' },
      { month: 'Apr', claims: 22, amount: 16800, weather: 'Heatwave', icon: '🔥', description: 'First heatwave' },
      { month: 'May', claims: 32, amount: 24000, weather: 'Extreme Heat', icon: '🔥🔥', description: 'Peak heatwave 45°C' },
      { month: 'Jun', claims: 28, amount: 21000, weather: 'Heavy Rain', icon: '🌧️', description: 'Monsoon begins, storms' },
      { month: 'Jul', claims: 35, amount: 26250, weather: 'Storms/Floods', icon: '⛈️', description: 'Heavy rainfall, flooding' },
      { month: 'Aug', claims: 30, amount: 22500, weather: 'Heavy Rain', icon: '🌧️', description: 'Continued rain' },
      { month: 'Sep', claims: 18, amount: 13500, weather: 'Post-Monsoon', icon: '🌦️', description: 'Rain decreasing' },
      { month: 'Oct', claims: 10, amount: 7500, weather: 'Clear', icon: '☀️', description: 'Weather improving' },
      { month: 'Nov', claims: 7, amount: 5250, weather: 'Good', icon: '☀️', description: 'Ideal conditions' },
      { month: 'Dec', claims: 9, amount: 6750, weather: 'Cold', icon: '❄️', description: 'Winter fog' }
    ],
    byType: [
      { type: 'Extreme Heat', count: 69, amount: 51750, color: '#f44336', icon: '🔥', percentage: 31 },
      { type: 'Heavy Rain/Storms', count: 93, amount: 69750, color: '#2196f3', icon: '⛈️', percentage: 41 },
      { type: 'Poor AQI/Fog', count: 32, amount: 24000, color: '#ff9800', icon: '🌫️', percentage: 14 },
      { type: 'Curfew/Strike', count: 18, amount: 13500, color: '#9c27b0', icon: '🚫', percentage: 8 },
      { type: 'Cold Wave', count: 14, amount: 10500, color: '#00bcd4', icon: '❄️', percentage: 6 }
    ],
    hotspots: [
      // Andhra Pradesh
      { area: 'Vijayawada (AP)', claims: 42, amount: 31500, risk: 'High', reason: 'Krishna River flooding during monsoon', state: 'AP', icon: '🌊', season: 'Jun-Sep' },
      { area: 'Guntur (AP)', claims: 28, amount: 21000, risk: 'High', reason: 'Extreme heat waves (45°C+) in summer', state: 'AP', icon: '🔥', season: 'Mar-May' },
      { area: 'Visakhapatnam (AP)', claims: 35, amount: 26250, risk: 'High', reason: 'Cyclones from Bay of Bengal', state: 'AP', icon: '🌀', season: 'Oct-Dec' },
      { area: 'Tirupati (AP)', claims: 18, amount: 13500, risk: 'Medium', reason: 'Traffic congestion near temples', state: 'AP', icon: '🚗', season: 'Year-round' },
      { area: 'Kakinada (AP)', claims: 22, amount: 16500, risk: 'Medium', reason: 'Coastal flooding during cyclones', state: 'AP', icon: '🌊', season: 'Oct-Dec' },
      { area: 'Rajahmundry (AP)', claims: 20, amount: 15000, risk: 'Medium', reason: 'Godavari river flooding', state: 'AP', icon: '🌊', season: 'Jul-Sep' },
      { area: 'Nellore (AP)', claims: 16, amount: 12000, risk: 'Medium', reason: 'Coastal erosion, storms', state: 'AP', icon: '🌊', season: 'Oct-Dec' },
      { area: 'Anantapur (AP)', claims: 14, amount: 10500, risk: 'Low', reason: 'Drought-like conditions', state: 'AP', icon: '🏜️', season: 'Mar-Jun' },
      
      // Telangana
      { area: 'Hyderabad (TG)', claims: 45, amount: 33750, risk: 'High', reason: 'Urban flooding in IT corridor', state: 'TG', icon: '🌧️', season: 'Jul-Sep' },
      { area: 'Warangal (TG)', claims: 25, amount: 18750, risk: 'High', reason: 'Extreme summer temperatures (44°C)', state: 'TG', icon: '🔥', season: 'Apr-Jun' },
      { area: 'Karimnagar (TG)', claims: 18, amount: 13500, risk: 'Medium', reason: 'Heat waves affecting outdoor work', state: 'TG', icon: '🌡️', season: 'Mar-May' },
      { area: 'Nizamabad (TG)', claims: 15, amount: 11250, risk: 'Medium', reason: 'Poor road conditions during rains', state: 'TG', icon: '🛣️', season: 'Jul-Sep' },
      { area: 'Khammam (TG)', claims: 20, amount: 15000, risk: 'Medium', reason: 'Flooding from Godavari', state: 'TG', icon: '🌊', season: 'Aug-Oct' },
      
      // Karnataka
      { area: 'Bangalore (KA)', claims: 38, amount: 28500, risk: 'High', reason: 'Heavy traffic, IT corridor delays', state: 'KA', icon: '🚦', season: 'Year-round' },
      { area: 'Mysore (KA)', claims: 20, amount: 15000, risk: 'Medium', reason: 'Heavy rainfall (monsoon)', state: 'KA', icon: '🌧️', season: 'Jun-Sep' },
      { area: 'Mangalore (KA)', claims: 32, amount: 24000, risk: 'High', reason: 'Coastal storms, heavy rainfall', state: 'KA', icon: '⛈️', season: 'Jun-Sep' },
      { area: 'Hubli (KA)', claims: 14, amount: 10500, risk: 'Low', reason: 'Moderate weather', state: 'KA', icon: '🌤️', season: 'Year-round' },
      
      // Tamil Nadu
      { area: 'Chennai (TN)', claims: 48, amount: 36000, risk: 'High', reason: 'Cyclones, urban flooding', state: 'TN', icon: '🌀', season: 'Oct-Dec' },
      { area: 'Coimbatore (TN)', claims: 22, amount: 16500, risk: 'Medium', reason: 'Heavy monsoon rains', state: 'TN', icon: '🌧️', season: 'Oct-Nov' },
      { area: 'Madurai (TN)', claims: 18, amount: 13500, risk: 'Medium', reason: 'Extreme summer heat (40°C)', state: 'TN', icon: '🔥', season: 'Apr-Jun' },
      { area: 'Salem (TN)', claims: 12, amount: 9000, risk: 'Low', reason: 'Moderate climate', state: 'TN', icon: '🌤️', season: 'Year-round' },
      
      // Kerala
      { area: 'Kochi (KL)', claims: 40, amount: 30000, risk: 'High', reason: 'Floods, water logging', state: 'KL', icon: '🌊', season: 'Jun-Aug' },
      { area: 'Thiruvananthapuram (KL)', claims: 28, amount: 21000, risk: 'High', reason: 'Heavy rainfall, landslides', state: 'KL', icon: '⛈️', season: 'Jun-Sep' },
      { area: 'Kozhikode (KL)', claims: 25, amount: 18750, risk: 'High', reason: 'Monsoon disruptions', state: 'KL', icon: '🌧️', season: 'Jun-Sep' },
      
      // Puducherry
      { area: 'Puducherry (PY)', claims: 15, amount: 11250, risk: 'Medium', reason: 'Cyclone prone coastal area', state: 'PY', icon: '🌀', season: 'Oct-Dec' }
    ]
  };

  const data = claimHistory.length > 0 ? processRealData(claimHistory) : mockData;

  const totalClaims = data.monthly.reduce((sum, m) => sum + m.claims, 0);
  const totalPayouts = data.monthly.reduce((sum, m) => sum + m.amount, 0);
  const avgClaims = Math.round(totalClaims / data.monthly.length);
  const topDisruption = data.byType.reduce((max, item) => item.count > max.count ? item : max, data.byType[0]);
  const maxClaims = Math.max(...data.monthly.map(d => d.claims));

  // Filter data based on time range
  const getFilteredData = () => {
    if (timeRange === 'quarter') return data.monthly.slice(-3);
    if (timeRange === 'half') return data.monthly.slice(-6);
    return data.monthly;
  };

  const filteredData = getFilteredData();

  // Get season insights
  const getSeasonInsights = () => {
    const summerClaims = data.monthly.filter(m => ['Mar', 'Apr', 'May'].includes(m.month)).reduce((sum, m) => sum + m.claims, 0);
    const monsoonClaims = data.monthly.filter(m => ['Jun', 'Jul', 'Aug', 'Sep'].includes(m.month)).reduce((sum, m) => sum + m.claims, 0);
    const winterClaims = data.monthly.filter(m => ['Jan', 'Feb', 'Nov', 'Dec'].includes(m.month)).reduce((sum, m) => sum + m.claims, 0);
    
    return { summerClaims, monsoonClaims, winterClaims };
  };

  const insights = getSeasonInsights();

  // Group hotspots by state
  const hotspotsByState = {
    'Andhra Pradesh': data.hotspots.filter(h => h.state === 'AP'),
    'Telangana': data.hotspots.filter(h => h.state === 'TG'),
    'Karnataka': data.hotspots.filter(h => h.state === 'KA'),
    'Tamil Nadu': data.hotspots.filter(h => h.state === 'TN'),
    'Kerala': data.hotspots.filter(h => h.state === 'KL'),
    'Puducherry': data.hotspots.filter(h => h.state === 'PY')
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        📊 Claim Analytics Dashboard - South India
        <span style={{ fontSize: '12px', background: '#e3f2fd', padding: '4px 12px', borderRadius: '20px', color: '#1a237e' }}>
          📈 {totalClaims} Total Claims | 💰 ₹{totalPayouts.toLocaleString()} Total Payouts
        </span>
      </h3>

      {/* Season Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, #f44336, #ff5722)', padding: '12px', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
          <div style={{ fontSize: '24px' }}>🔥</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{insights.summerClaims}</div>
          <div style={{ fontSize: '12px' }}>Summer Claims (Mar-May)</div>
        </div>
        <div style={{ background: 'linear-gradient(135deg, #2196f3, #03a9f4)', padding: '12px', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
          <div style={{ fontSize: '24px' }}>⛈️</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{insights.monsoonClaims}</div>
          <div style={{ fontSize: '12px' }}>Monsoon Claims (Jun-Sep)</div>
        </div>
        <div style={{ background: 'linear-gradient(135deg, #00bcd4, #009688)', padding: '12px', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
          <div style={{ fontSize: '24px' }}>❄️</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{insights.winterClaims}</div>
          <div style={{ fontSize: '12px' }}>Winter Claims (Oct-Feb)</div>
        </div>
      </div>

      {/* Time Range Selector */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #e0e0e0', paddingBottom: '10px', flexWrap: 'wrap' }}>
        <button onClick={() => setTimeRange('year')} style={{ padding: '6px 16px', background: timeRange === 'year' ? '#1a237e' : '#f0f0f0', color: timeRange === 'year' ? 'white' : '#666', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '12px' }}>Full Year</button>
        <button onClick={() => setTimeRange('half')} style={{ padding: '6px 16px', background: timeRange === 'half' ? '#1a237e' : '#f0f0f0', color: timeRange === 'half' ? 'white' : '#666', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '12px' }}>Last 6 Months</button>
        <button onClick={() => setTimeRange('quarter')} style={{ padding: '6px 16px', background: timeRange === 'quarter' ? '#1a237e' : '#f0f0f0', color: timeRange === 'quarter' ? 'white' : '#666', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '12px' }}>Last 3 Months</button>
      </div>

      {/* Chart Type Selector */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button onClick={() => setSelectedChart('trend')} style={{ padding: '6px 14px', background: selectedChart === 'trend' ? '#1a237e' : '#f0f0f0', color: selectedChart === 'trend' ? 'white' : '#666', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }}>📈 Claims Trend</button>
        <button onClick={() => setSelectedChart('type')} style={{ padding: '6px 14px', background: selectedChart === 'type' ? '#1a237e' : '#f0f0f0', color: selectedChart === 'type' ? 'white' : '#666', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }}>🥧 By Disruption Type</button>
        <button onClick={() => setSelectedChart('hotspot')} style={{ padding: '6px 14px', background: selectedChart === 'hotspot' ? '#1a237e' : '#f0f0f0', color: selectedChart === 'hotspot' ? 'white' : '#666', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }}>📍 Claim Hotspots (South India)</button>
      </div>

      {/* Claims Trend Chart */}
      {selectedChart === 'trend' && (
        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ marginBottom: '15px', color: '#555' }}>📈 Monthly Claims Trend (All South India)</h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '280px', padding: '10px 0', overflowX: 'auto' }}>
            {filteredData.map((item, idx) => (
              <div key={idx} style={{ flex: 1, minWidth: '55px', textAlign: 'center' }}>
                <div style={{ position: 'relative', marginBottom: '8px' }}>
                  <div style={{ height: `${(item.claims / maxClaims) * 200}px`, background: item.month === 'May' ? '#f44336' : item.month === 'Jul' ? '#2196f3' : 'linear-gradient(to top, #667eea, #764ba2)', borderRadius: '8px 8px 0 0', transition: 'height 0.3s', cursor: 'pointer' }} title={`${item.month}: ${item.claims} claims, ₹${item.amount} | ${item.weather}`}>
                    <span style={{ position: 'absolute', top: '-22px', left: '50%', transform: 'translateX(-50%)', fontSize: '10px', fontWeight: 'bold', color: '#1a237e' }}>{item.claims}</span>
                  </div>
                  <div style={{ fontSize: '10px', marginTop: '2px' }}>{item.icon}</div>
                </div>
                <div style={{ fontSize: '11px', fontWeight: '500' }}>{item.month}</div>
                <div style={{ fontSize: '9px', color: '#666' }}>₹{item.amount}</div>
                <div style={{ fontSize: '8px', color: '#999' }}>{item.weather}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '10px', fontSize: '11px', color: '#666', flexWrap: 'wrap' }}>
            <span>📊 Bar height = Number of claims</span>
            <span>💰 Amount = Claim payout (₹)</span>
            <span>🔴 May = Summer peak</span>
            <span>🔵 July = Monsoon peak</span>
          </div>
        </div>
      )}

      {/* Claims by Type */}
      {selectedChart === 'type' && (
        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ marginBottom: '15px', color: '#555' }}>📊 Claims by Disruption Type</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              {data.byType.map((item, idx) => (
                <div key={idx} style={{ marginBottom: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ fontSize: '18px' }}>{item.icon}</span><span style={{ fontWeight: '500' }}>{item.type}</span></span>
                    <span style={{ fontWeight: 'bold', color: item.color }}>{item.percentage}%</span>
                  </div>
                  <div style={{ height: '10px', background: '#e0e0e0', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.percentage}%`, height: '100%', background: item.color, transition: 'width 0.5s' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px', fontSize: '11px', color: '#666' }}>
                    <span>{item.count} claims</span><span>₹{item.amount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: 'linear-gradient(135deg, #f5f7fb, #fff)', borderRadius: '12px', padding: '15px', textAlign: 'center', border: '1px solid #e0e0e0' }}>
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>{topDisruption.icon}</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: topDisruption.color }}>{topDisruption.count}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>Claims from {topDisruption.type}</div>
              <div style={{ fontSize: '12px', color: '#4caf50', marginTop: '5px' }}>{topDisruption.percentage}% of total claims</div>
            </div>
          </div>
        </div>
      )}

      {/* Claim Hotspots - South India */}
      {selectedChart === 'hotspot' && (
        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ marginBottom: '15px', color: '#555' }}>📍 High-Risk Areas & Claim Hotspots - South India</h4>
          
          {Object.entries(hotspotsByState).map(([state, locations]) => locations.length > 0 && (
            <div key={state} style={{ marginBottom: '20px' }}>
              <h5 style={{ marginBottom: '10px', color: '#1a237e', borderLeft: `4px solid #1a237e`, paddingLeft: '10px' }}>{state}</h5>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '10px' }}>
                {locations.map((spot, idx) => (
                  <div key={idx} style={{ padding: '12px', background: spot.risk === 'High' ? '#ffebee' : spot.risk === 'Medium' ? '#fff3e0' : '#e8f5e9', borderRadius: '10px', borderLeft: `4px solid ${spot.risk === 'High' ? '#f44336' : spot.risk === 'Medium' ? '#ff9800' : '#4caf50'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{spot.area}</div>
                      <span style={{ background: spot.risk === 'High' ? '#f44336' : spot.risk === 'Medium' ? '#ff9800' : '#4caf50', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '10px' }}>{spot.risk}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#666' }}>📊 {spot.claims} claims · ₹{spot.amount.toLocaleString()}</div>
                    <div style={{ fontSize: '11px', color: spot.risk === 'High' ? '#f44336' : '#ff9800', marginTop: '5px' }}>⚠️ {spot.reason}</div>
                    <div style={{ fontSize: '10px', color: '#999', marginTop: '3px' }}>🌦️ Season: {spot.season}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ background: '#e3f2fd', padding: '12px', borderRadius: '10px', fontSize: '12px', marginTop: '15px' }}>
            <strong>⚠️ Safety Tips for South India:</strong><br />
            • 🌊 Coastal areas (Chennai, Vizag, Kochi) - Prepare for cyclones (Oct-Dec)<br />
            • 🔥 Interior regions (Guntur, Warangal, Madurai) - Stay hydrated during summer (Mar-May)<br />
            • 🌧️ Urban areas (Hyderabad, Bangalore, Vijayawada) - Avoid water-logged routes during monsoon<br />
            • 📍 High-risk zones account for 65% of all claims - Consider adjusting routes during peak seasons
          </div>
        </div>
      )}

      {/* Key Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginTop: '20px' }}>
        <div style={{ textAlign: 'center', padding: '12px', background: '#f5f7fb', borderRadius: '10px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>{totalClaims}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>Total Claims</div>
        </div>
        <div style={{ textAlign: 'center', padding: '12px', background: '#f5f7fb', borderRadius: '10px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>₹{totalPayouts.toLocaleString()}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>Total Payouts</div>
        </div>
        <div style={{ textAlign: 'center', padding: '12px', background: '#f5f7fb', borderRadius: '10px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>{avgClaims}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>Avg Monthly Claims</div>
        </div>
        <div style={{ textAlign: 'center', padding: '12px', background: '#f5f7fb', borderRadius: '10px' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a237e' }}>{topDisruption.icon}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>Top Disruption</div>
          <div style={{ fontSize: '9px', color: '#999' }}>{topDisruption.type}</div>
        </div>
      </div>

      {/* Footer Note */}
      <div style={{ marginTop: '20px', padding: '12px', background: '#fafafa', borderRadius: '8px', fontSize: '11px', color: '#666', textAlign: 'center', border: '1px solid #e0e0e0' }}>
        📈 <strong>Seasonal Impact - South India:</strong> 🔥 Summer (Mar-May): {insights.summerClaims} claims | ⛈️ Monsoon (Jun-Sep): {insights.monsoonClaims} claims | ❄️ Winter (Oct-Feb): {insights.winterClaims} claims
        <br />
        🌊 <strong>Rainy season accounts for {Math.round((insights.monsoonClaims / totalClaims) * 100)}% of total claims</strong> due to storms, heavy rains, and flooding across Andhra Pradesh, Telangana, Karnataka, Tamil Nadu, and Kerala!
      </div>
    </div>
  );
};

const processRealData = (history) => {
  // Process real claim history data from your database
  // For now, returning mock data structure
  return {
    monthly: [
      { month: 'Jan', claims: 12, amount: 8500, weather: 'Cold Wave', icon: '❄️' },
      { month: 'Feb', claims: 8, amount: 6200, weather: 'Low Impact', icon: '🌤️' },
      { month: 'Mar', claims: 15, amount: 11200, weather: 'Heat Start', icon: '🌡️' },
      { month: 'Apr', claims: 22, amount: 16800, weather: 'Heatwave', icon: '🔥' },
      { month: 'May', claims: 32, amount: 24000, weather: 'Extreme Heat', icon: '🔥🔥' },
      { month: 'Jun', claims: 28, amount: 21000, weather: 'Heavy Rain', icon: '🌧️' },
      { month: 'Jul', claims: 35, amount: 26250, weather: 'Storms/Floods', icon: '⛈️' },
      { month: 'Aug', claims: 30, amount: 22500, weather: 'Heavy Rain', icon: '🌧️' },
      { month: 'Sep', claims: 18, amount: 13500, weather: 'Post-Monsoon', icon: '🌦️' },
      { month: 'Oct', claims: 10, amount: 7500, weather: 'Clear', icon: '☀️' },
      { month: 'Nov', claims: 7, amount: 5250, weather: 'Good', icon: '☀️' },
      { month: 'Dec', claims: 9, amount: 6750, weather: 'Cold', icon: '❄️' }
    ],
    byType: [
      { type: 'Extreme Heat', count: 69, amount: 51750, color: '#f44336', icon: '🔥', percentage: 31 },
      { type: 'Heavy Rain/Storms', count: 93, amount: 69750, color: '#2196f3', icon: '⛈️', percentage: 41 },
      { type: 'Poor AQI/Fog', count: 32, amount: 24000, color: '#ff9800', icon: '🌫️', percentage: 14 },
      { type: 'Curfew/Strike', count: 18, amount: 13500, color: '#9c27b0', icon: '🚫', percentage: 8 },
      { type: 'Cold Wave', count: 14, amount: 10500, color: '#00bcd4', icon: '❄️', percentage: 6 }
    ],
    hotspots: [] // Will use mock hotspots
  };
};

export default ClaimHistoryChart;