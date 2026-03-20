import React, { useState, useEffect } from 'react';

const WeatherMap = ({ location = 'Mumbai' }) => {
  const [weatherData, setWeatherData] = useState({
    temperature: 42,
    condition: 'Extreme Heat',
    rainfall: 0,
    aqi: 185,
    humidity: 65,
    windSpeed: 12
  });

  const [forecast, setForecast] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Simulate real-time weather data
    const interval = setInterval(() => {
      updateWeatherData();
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const updateWeatherData = () => {
    const mockWeather = {
      temperature: Math.floor(Math.random() * 20) + 35,
      condition: ['Extreme Heat', 'Heavy Rain', 'Flood Warning', 'Poor AQI', 'Thunderstorm'][Math.floor(Math.random() * 5)],
      rainfall: Math.floor(Math.random() * 100),
      aqi: Math.floor(Math.random() * 200) + 100,
      humidity: Math.floor(Math.random() * 50) + 40,
      windSpeed: Math.floor(Math.random() * 30) + 5
    };
    setWeatherData(mockWeather);

    // Check for alerts
    if (mockWeather.temperature > 42) {
      setAlerts(prev => [...prev, { type: 'Heatwave', message: 'Extreme heat warning! Avoid outdoor work between 12-4 PM', severity: 'high' }]);
    }
    if (mockWeather.rainfall > 50) {
      setAlerts(prev => [...prev, { type: 'Heavy Rain', message: 'Heavy rainfall alert! Risk of flooding', severity: 'high' }]);
    }
    if (mockWeather.aqi > 200) {
      setAlerts(prev => [...prev, { type: 'Poor AQI', message: 'Air quality is hazardous! Wear mask', severity: 'medium' }]);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      'Extreme Heat': '🔥',
      'Heavy Rain': '🌧️',
      'Flood Warning': '🌊',
      'Poor AQI': '😷',
      'Thunderstorm': '⛈️'
    };
    return icons[condition] || '🌤️';
  };

  const getRiskLevel = () => {
    let risk = 0;
    if (weatherData.temperature > 40) risk += 30;
    if (weatherData.rainfall > 50) risk += 30;
    if (weatherData.aqi > 200) risk += 40;
    
    if (risk > 70) return { level: 'Extreme', color: '#d32f2f', bg: '#ffebee' };
    if (risk > 40) return { level: 'High', color: '#f57c00', bg: '#fff3e0' };
    if (risk > 20) return { level: 'Medium', color: '#fbc02d', bg: '#fff9c4' };
    return { level: 'Low', color: '#4caf50', bg: '#e8f5e9' };
  };

  const risk = getRiskLevel();

  return (
    <div className="weather-map-container" style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>🌍 Real-Time Weather Map - {location}</h3>
      
      {/* Map Visualization */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        position: 'relative',
        minHeight: '200px'
      }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h4 style={{ color: 'white', marginBottom: '15px' }}>📍 Your Location: {location}</h4>
          
          {/* Weather Overlay */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px' }}>{getWeatherIcon(weatherData.condition)}</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>{weatherData.temperature}°C</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>{weatherData.condition}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px' }}>💧</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>{weatherData.humidity}%</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>Humidity</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px' }}>💨</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>{weatherData.windSpeed} km/h</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>Wind Speed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Level Indicator */}
      <div style={{
        background: risk.bg,
        padding: '15px',
        borderRadius: '10px',
        marginBottom: '20px',
        borderLeft: `4px solid ${risk.color}`
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: risk.color }}>⚠️ Risk Level: {risk.level}</span>
          <span style={{ color: risk.color }}>AQI: {weatherData.aqi} | Rain: {weatherData.rainfall}mm</span>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px', color: '#f44336' }}>🚨 Active Alerts</h4>
          {alerts.slice(-3).map((alert, idx) => (
            <div key={idx} style={{
              background: '#ffebee',
              padding: '10px',
              borderRadius: '8px',
              marginBottom: '8px',
              borderLeft: `4px solid ${alert.severity === 'high' ? '#f44336' : '#ff9800'}`
            }}>
              <strong>{alert.type}:</strong> {alert.message}
            </div>
          ))}
        </div>
      )}

      {/* Map Legend */}
      <div style={{
        display: 'flex',
        gap: '20px',
        padding: '10px',
        background: '#f5f7fb',
        borderRadius: '8px',
        fontSize: '12px'
      }}>
        <span>🔴 High Risk Zone</span>
        <span>🟡 Medium Risk Zone</span>
        <span>🟢 Low Risk Zone</span>
        <span>🌧️ Heavy Rainfall</span>
        <span>🔥 Extreme Heat</span>
        <span>😷 Poor AQI</span>
      </div>
    </div>
  );
};

export default WeatherMap;