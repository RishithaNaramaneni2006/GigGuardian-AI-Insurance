import React, { useState, useEffect } from 'react';

const WeatherForecast = ({ location, weatherData }) => {
  const [forecast, setForecast] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [view, setView] = useState('daily');
  const [alerts, setAlerts] = useState([]);
  const [earningsPrediction, setEarningsPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateForecast();
  }, [location, weatherData]);

  const generateForecast = () => {
    setLoading(true);
    const days = ['Today', 'Tomorrow', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const mockForecast = days.map((day, idx) => {
      const baseTemp = weatherData?.temperature || 32;
      const tempVariation = Math.floor(Math.random() * 10) - 3;
      const temp = Math.min(45, Math.max(20, baseTemp + tempVariation));
      
      const conditions = [
        { name: '☀️ Clear Sky', risk: 'Low', icon: '☀️', color: '#ff9800' },
        { name: '🌤️ Partly Cloudy', risk: 'Low', icon: '🌤️', color: '#ffc107' },
        { name: '☁️ Cloudy', risk: 'Medium', icon: '☁️', color: '#9e9e9e' },
        { name: '🌧️ Light Rain', risk: 'Medium', icon: '🌧️', color: '#2196f3' },
        { name: '⛈️ Heavy Rain', risk: 'High', icon: '⛈️', color: '#0d47a1' },
        { name: '🔥 Extreme Heat', risk: 'High', icon: '🔥', color: '#f44336' },
        { name: '🌫️ Foggy', risk: 'Medium', icon: '🌫️', color: '#bdbdbd' },
        { name: '💨 Strong Wind', risk: 'High', icon: '💨', color: '#607d8b' }
      ];
      
      const condition = conditions[Math.floor(Math.random() * conditions.length)];
      const rainChance = condition.name.includes('Rain') ? Math.floor(Math.random() * 70) + 30 : Math.floor(Math.random() * 40);
      const windSpeed = Math.floor(Math.random() * 30) + 5;
      const humidity = Math.floor(Math.random() * 50) + 40;
      const aqi = Math.floor(Math.random() * 150) + 50;
      
      return {
        day,
        date: new Date(Date.now() + idx * 86400000).toLocaleDateString(),
        temp,
        condition: condition.name,
        icon: condition.icon,
        color: condition.color,
        risk: condition.risk,
        rainChance,
        windSpeed,
        humidity,
        aqi,
        recommendation: getRecommendation(temp, condition.name, rainChance, windSpeed),
        estimatedEarnings: calculateDayEarnings(temp, condition.name, rainChance, windSpeed),
        bestHours: getBestHours(temp, condition.name)
      };
    });
    setForecast(mockForecast);
    generateAlerts(mockForecast);
    calculateEarningsImpact(mockForecast);
    setLoading(false);
  };

  const generateAlerts = (forecastData) => {
    const newAlerts = [];
    const today = forecastData[0];
    
    if (today?.temp > 40) {
      newAlerts.push({
        type: 'Heatwave',
        severity: 'High',
        message: 'Extreme heat warning! Avoid outdoor work 12-4 PM',
        icon: '🔥',
        color: '#f44336'
      });
    }
    if (today?.rainChance > 70) {
      newAlerts.push({
        type: 'Heavy Rain',
        severity: 'High',
        message: 'Heavy rainfall expected! Coverage active for today',
        icon: '🌧️',
        color: '#2196f3'
      });
    }
    if (today?.windSpeed > 30) {
      newAlerts.push({
        type: 'Strong Wind',
        severity: 'Medium',
        message: 'Strong winds may affect deliveries',
        icon: '💨',
        color: '#ff9800'
      });
    }
    if (today?.aqi > 150) {
      newAlerts.push({
        type: 'Poor Air Quality',
        severity: 'Medium',
        message: 'Air quality is poor. Wear mask while working',
        icon: '😷',
        color: '#9c27b0'
      });
    }
    
    setAlerts(newAlerts);
  };

  const calculateEarningsImpact = (forecastData) => {
    if (!forecastData || forecastData.length === 0) return;
    
    const todayEarnings = forecastData[0]?.estimatedEarnings || 800;
    const validEarnings = forecastData.filter(day => day.estimatedEarnings > 0);
    const avgEarnings = validEarnings.reduce((sum, day) => sum + day.estimatedEarnings, 0) / validEarnings.length;
    const impact = ((avgEarnings - todayEarnings) / avgEarnings) * 100;
    
    const bestDay = forecastData.reduce((best, day) => 
      day.estimatedEarnings > (best?.estimatedEarnings || 0) ? day : best, forecastData[0]);
    
    setEarningsPrediction({
      today: todayEarnings,
      average: Math.round(avgEarnings) || 0,
      impact: Math.round(impact) || 0,
      bestDay: bestDay || forecastData[0]
    });
  };

  const getRecommendation = (temp, condition, rainChance, windSpeed) => {
    if (temp > 40) return '🚫 Avoid outdoor work, take breaks indoors';
    if (temp > 35) return '⏰ Work early morning or evening hours';
    if (condition.includes('Rain') && rainChance > 50) return '🌂 Carry rain gear, drive carefully';
    if (windSpeed > 25) return '⚠️ Be cautious on two-wheeler deliveries';
    if (condition.includes('Fog')) return '🚗 Reduce speed, use fog lights';
    return '✅ Good conditions for deliveries';
  };

  const calculateDayEarnings = (temp, condition, rainChance, windSpeed) => {
    let baseEarnings = 1000;
    let multiplier = 1;
    
    if (temp > 40) multiplier *= 0.6;
    else if (temp > 35) multiplier *= 0.8;
    else if (temp < 15) multiplier *= 0.9;
    
    if (condition.includes('Rain')) {
      if (rainChance > 70) multiplier *= 0.7;
      else if (rainChance > 40) multiplier *= 0.85;
    }
    
    if (windSpeed > 30) multiplier *= 0.8;
    else if (windSpeed > 20) multiplier *= 0.9;
    
    return Math.round(baseEarnings * multiplier);
  };

  const getBestHours = (temp, condition) => {
    if (temp > 40) return '6 AM - 11 AM & 4 PM - 8 PM';
    if (temp > 35) return '7 AM - 12 PM & 3 PM - 7 PM';
    if (condition.includes('Rain')) return 'Avoid peak rain hours (2 PM - 5 PM)';
    return 'Normal hours (9 AM - 7 PM)';
  };

  const hourlyData = [
    { hour: '6 AM', temp: 28, condition: '☀️', risk: 'Low' },
    { hour: '8 AM', temp: 31, condition: '☀️', risk: 'Low' },
    { hour: '10 AM', temp: 35, condition: '☀️', risk: 'Medium' },
    { hour: '12 PM', temp: 38, condition: '🔥', risk: 'High' },
    { hour: '2 PM', temp: 39, condition: '🔥', risk: 'High' },
    { hour: '4 PM', temp: 37, condition: '☀️', risk: 'Medium' },
    { hour: '6 PM', temp: 34, condition: '🌤️', risk: 'Low' },
    { hour: '8 PM', temp: 31, condition: '🌤️', risk: 'Low' }
  ];

  const weeklyAlerts = [
    { day: 'Monday', alert: 'Heatwave expected', icon: '🔥' },
    { day: 'Tuesday', alert: 'High temperature', icon: '🌡️' },
    { day: 'Wednesday', alert: 'Possible rain', icon: '🌧️' },
    { day: 'Thursday', alert: 'Moderate conditions', icon: '🌤️' },
    { day: 'Friday', alert: 'Strong winds', icon: '💨' },
    { day: 'Weekend', alert: 'Weather improving', icon: '☀️' }
  ];

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'High': return { bg: '#ffebee', color: '#c62828', text: '⚠️ High Risk' };
      case 'Medium': return { bg: '#fff3e0', color: '#e65100', text: '📊 Medium Risk' };
      default: return { bg: '#e8f5e9', color: '#2e7d32', text: '✅ Low Risk' };
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <p>Loading weather forecast...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>📅 Weather Forecast - {location}</h2>
        <p style={{ color: '#666' }}>Plan your deliveries with AI-powered weather insights</p>
      </div>

      {/* View Selector */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '25px' }}>
        {['daily', 'hourly', 'weekly'].map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              padding: '8px 24px',
              borderRadius: '30px',
              border: 'none',
              background: view === v ? '#1a237e' : '#f0f0f0',
              color: view === v ? 'white' : '#666',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: view === v ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <div style={{ marginBottom: '25px' }}>
          {alerts.map((alert, idx) => (
            <div
              key={idx}
              style={{
                background: alert.color + '20',
                borderLeft: `4px solid ${alert.color}`,
                padding: '12px 20px',
                borderRadius: '12px',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <span style={{ fontSize: '24px' }}>{alert.icon}</span>
              <div>
                <strong style={{ color: alert.color }}>{alert.type}</strong>
                <span style={{ fontSize: '13px', marginLeft: '8px', color: '#666' }}>{alert.message}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Earnings Prediction Card */}
      {earningsPrediction && (
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '25px',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>Predicted Earnings Today</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold' }}>₹{earningsPrediction.today}</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>
                {earningsPrediction.impact > 0 ? '↑' : '↓'} {Math.abs(earningsPrediction.impact)}% vs weekly average
              </div>
            </div>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>Best Day This Week</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{earningsPrediction.bestDay?.day || 'N/A'}</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>₹{earningsPrediction.bestDay?.estimatedEarnings || 0} estimated</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>Weekly Average</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{earningsPrediction.average}</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>per day</div>
            </div>
          </div>
        </div>
      )}

      {/* Daily Forecast */}
      {view === 'daily' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px', marginBottom: '25px' }}>
          {forecast.map((day, idx) => {
            const riskStyle = getRiskColor(day.risk);
            return (
              <div
                key={idx}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '20px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  border: selectedDay === idx ? `2px solid ${day.color}` : '1px solid #f0f0f0'
                }}
                onClick={() => setSelectedDay(selectedDay === idx ? null : idx)}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{day.day}</h3>
                    <div style={{ fontSize: '11px', color: '#999' }}>{day.date}</div>
                  </div>
                  <div style={{ fontSize: '36px' }}>{day.icon}</div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '28px', fontWeight: 'bold' }}>{day.temp}°C</span>
                  <span style={{ color: day.color, fontSize: '14px' }}>{day.condition}</span>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '12px', fontSize: '12px', color: '#666' }}>
                  <span>🌧️ Rain: {day.rainChance}%</span>
                  <span>💨 Wind: {day.windSpeed} km/h</span>
                  <span>💧 Humidity: {day.humidity}%</span>
                  <span>😷 AQI: {day.aqi}</span>
                </div>
                
                <div style={{
                  background: riskStyle.bg,
                  padding: '6px 10px',
                  borderRadius: '12px',
                  marginBottom: '10px',
                  textAlign: 'center'
                }}>
                  <span style={{ color: riskStyle.color, fontSize: '11px', fontWeight: 'bold' }}>{riskStyle.text}</span>
                </div>
                
                <div style={{ fontSize: '12px', color: '#4caf50', marginBottom: '8px' }}>
                  💰 Est. Earnings: ₹{day.estimatedEarnings}
                </div>
                
                {selectedDay === idx && (
                  <div style={{
                    marginTop: '12px',
                    padding: '12px',
                    background: '#f8f9fa',
                    borderRadius: '12px',
                    borderTop: '1px solid #e0e0e0'
                  }}>
                    <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '8px' }}>📋 Details</div>
                    <div style={{ fontSize: '12px', marginBottom: '5px' }}>⏰ Best Hours: {day.bestHours}</div>
                    <div style={{ fontSize: '12px', marginBottom: '5px' }}>💡 Tip: {day.recommendation}</div>
                    <div style={{ fontSize: '11px', color: '#ff9800', marginTop: '8px' }}>
                      {day.risk === 'High' ? '⚠️ Consider adjusting your schedule' : '✅ Good day for deliveries'}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Hourly Forecast */}
      {view === 'hourly' && (
        <div style={{ overflowX: 'auto', marginBottom: '25px' }}>
          <div style={{ display: 'flex', gap: '12px', minWidth: '800px' }}>
            {hourlyData.map((hour, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  background: 'white',
                  borderRadius: '16px',
                  padding: '15px',
                  textAlign: 'center',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  borderTop: `3px solid ${hour.risk === 'High' ? '#f44336' : hour.risk === 'Medium' ? '#ff9800' : '#4caf50'}`
                }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{hour.hour}</div>
                <div style={{ fontSize: '28px', marginBottom: '5px' }}>{hour.condition}</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{hour.temp}°C</div>
                <div style={{
                  fontSize: '10px',
                  marginTop: '8px',
                  color: hour.risk === 'High' ? '#f44336' : hour.risk === 'Medium' ? '#ff9800' : '#4caf50'
                }}>
                  {hour.risk === 'High' ? '⚠️ Risky' : hour.risk === 'Medium' ? '📊 Moderate' : '✅ Safe'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weekly Summary */}
      {view === 'weekly' && (
        <div style={{ marginBottom: '25px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #1a237e, #283593)',
            borderRadius: '20px',
            padding: '20px',
            color: 'white',
            marginBottom: '20px'
          }}>
            <h3 style={{ marginBottom: '15px' }}>📊 Weekly Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              <div>
                <div style={{ fontSize: '11px', opacity: 0.8 }}>Avg Temperature</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                  {Math.round(forecast.reduce((sum, d) => sum + d.temp, 0) / forecast.length)}°C
                </div>
              </div>
              <div>
                <div style={{ fontSize: '11px', opacity: 0.8 }}>Best Day</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                  {earningsPrediction?.bestDay?.day || 'N/A'}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '11px', opacity: 0.8 }}>Total Risk Days</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                  {forecast.filter(d => d.risk === 'High').length}
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '20px', padding: '20px' }}>
            <h4 style={{ marginBottom: '15px' }}>📅 Weekly Alerts</h4>
            {weeklyAlerts.map((alert, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 0',
                  borderBottom: idx < weeklyAlerts.length - 1 ? '1px solid #e0e0e0' : 'none'
                }}
              >
                <span style={{ fontSize: '20px' }}>{alert.icon}</span>
                <div style={{ flex: 1 }}>
                  <strong>{alert.day}</strong>
                  <span style={{ marginLeft: '8px', fontSize: '12px', color: '#666' }}>{alert.alert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendation Footer */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: '#e3f2fd',
        borderRadius: '16px',
        textAlign: 'center',
        fontSize: '13px'
      }}>
        💡 <strong>Pro Tip:</strong> Check the forecast daily to maximize your earnings. 
        {forecast[0]?.risk === 'High' ? ' High-risk days may trigger automatic claims - stay safe!' : ' Good weather expected - great for deliveries!'}
      </div>
    </div>
  );
};

export default WeatherForecast;