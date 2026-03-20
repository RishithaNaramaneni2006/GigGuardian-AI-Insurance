import React, { useState, useEffect, useCallback } from 'react';
import './GigInsuranceDashboard.css';
import WorkerOnboarding from './WorkerOnboarding';
import RiskAssessment from './RiskAssessment';
import PolicyManagement from './PolicyManagement';
import ClaimTriggers from './ClaimManagement';
import AnalyticsDashboard from './AnalyticDashboard';
import FraudDetection from './FraudDetection';
import ClaimHistoryChart from './ClaimHistoryChart';
import AIRecommendations from './AIRecommendations';
import ProfileDropdown from './ProfileDropdown';
import { getCurrentWeather } from '../services/weatherService';

// New Components
import EarningsCalculator from './EarningsCalculator';
import WeatherForecast from './WeatherForecast';
import EmergencySOS from './EmergencySOS';

const GigInsuranceDashboard = () => {
  const [activeTab, setActiveTab] = useState('onboarding');
  const [workerData, setWorkerData] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [weatherData, setWeatherData] = useState({
    temperature: '--',
    condition: 'Loading...',
    rainfall: 0,
    aqi: 0,
    alert: 'Fetching weather data...',
    humidity: 0,
    windSpeed: 0,
    location: 'Vijayawada'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState('Vijayawada');

  // Load user data on mount
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  // Fetch weather when component mounts and when location changes
  const fetchWeatherData = useCallback(async () => {
    setIsLoading(true);
    try {
      const weather = await getCurrentWeather(location);
      
      if (weather) {
        let alert = 'Normal conditions';
        if (weather.temperature > 45) {
          alert = '⚠️ Extreme Heatwave! Temperature above 45°C. Avoid outdoor work today!';
        } else if (weather.temperature > 40) {
          alert = '⚠️ Very Hot! Temperature above 40°C. Work before 11 AM or after 5 PM';
        } else if (weather.temperature > 35) {
          alert = '☀️ Hot Weather! Temperature above 35°C. Stay hydrated, take breaks';
        } else if (weather.condition === 'Rain' || weather.condition === 'Heavy Rain') {
          alert = '🌧️ Rain alert! Coverage active for today. Drive carefully';
        } else if (weather.aqi > 200) {
          alert = '😷 Poor air quality! Wear N95 mask while working';
        }
        
        setWeatherData({
          temperature: weather.temperature,
          condition: weather.condition,
          rainfall: weather.rainfall || 0,
          aqi: weather.aqi,
          alert: alert,
          humidity: weather.humidity,
          windSpeed: weather.windSpeed,
          feelsLike: weather.feelsLike,
          location: weather.city
        });
      } else {
        setWeatherData({
          temperature: '--',
          condition: 'API Error',
          rainfall: 0,
          aqi: 0,
          alert: 'Unable to fetch weather data',
          humidity: 0,
          windSpeed: 0,
          location: location
        });
      }
    } catch (error) {
      console.error('Error:', error);
      setWeatherData({
        temperature: '--',
        condition: 'Error',
        rainfall: 0,
        aqi: 0,
        alert: 'Weather service unavailable',
        humidity: 0,
        windSpeed: 0,
        location: location
      });
    } finally {
      setIsLoading(false);
    }
  }, [location]);

  useEffect(() => {
    fetchWeatherData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tabs = [
    { id: 'onboarding', label: 'Onboarding', icon: '👤' },
    { id: 'risk', label: 'Risk Assessment', icon: '📊' },
    { id: 'policy', label: 'Policy', icon: '📋' },
    { id: 'claims', label: 'Claims', icon: '⚡' },
    { id: 'fraud', label: 'Fraud', icon: '🛡️' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'claimHistory', label: 'Claim History', icon: '📊' },
    { id: 'ai', label: 'AI Recs', icon: '🤖' },
    { id: 'earnings', label: 'Calculator', icon: '💰' },
    { id: 'forecast', label: 'Forecast', icon: '📅' },
    { id: 'sos', label: 'SOS', icon: '🆘' }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'onboarding':
        return <WorkerOnboarding setWorkerData={setWorkerData} />;
      case 'risk':
        return <RiskAssessment workerData={workerData} weatherData={weatherData} />;
      case 'policy':
        return <PolicyManagement workerData={workerData} />;
      case 'claims':
        return <ClaimTriggers weatherData={weatherData} fetchWeatherData={fetchWeatherData} workerData={workerData} />;
      case 'fraud':
        return <FraudDetection />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'claimHistory':
        return <ClaimHistoryChart />;
      case 'ai':
        return <AIRecommendations workerData={workerData} weatherData={weatherData} />;
      case 'earnings':
        return <EarningsCalculator workerData={workerData} weatherData={weatherData} />;
      case 'forecast':
        return <WeatherForecast location={location} weatherData={weatherData} />;
      case 'sos':
        return <EmergencySOS workerData={workerData} />;
      default:
        return <WorkerOnboarding setWorkerData={setWorkerData} />;
    }
  };

  const getWeatherIcon = () => {
    if (isLoading) return '⏳';
    if (weatherData.temperature === '--') return '🌐';
    if (weatherData.temperature > 45) return '🔥🔥';
    if (weatherData.temperature > 40) return '🔥';
    if (weatherData.temperature > 35) return '🌡️';
    if (weatherData.condition === 'Rain') return '🌧️';
    if (weatherData.condition === 'Haze' || weatherData.condition === 'Mist') return '🌫️';
    if (weatherData.condition === 'Clear') return '☀️';
    if (weatherData.condition === 'Clouds') return '☁️';
    return '🌤️';
  };

  const getHumidityDescription = (humidity) => {
    if (humidity > 80) return 'Very Humid - Feels hotter';
    if (humidity > 60) return 'Humid - May feel sticky';
    if (humidity > 40) return 'Comfortable';
    return 'Dry - Good for outdoor work';
  };

  const getWindDescription = (speed) => {
    if (speed > 40) return 'Strong Wind - Caution advised';
    if (speed > 20) return 'Moderate Wind - Safe for delivery';
    return 'Light Breeze - Ideal conditions';
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {/* Professional Logo SVG */}
            <div style={{ position: 'relative' }}>
              <svg width="52" height="52" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background Shield */}
                <path d="M50 10 L85 25 L85 55 C85 75 70 88 50 95 C30 88 15 75 15 55 L15 25 L50 10Z" 
                      fill="url(#shieldGradient)" 
                      stroke="url(#borderGradient)" 
                      strokeWidth="2"/>
                
                {/* Umbrella - Protection from Rain */}
                <path d="M50 38 L50 55 M35 48 L65 48" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M50 38 C60 38 68 42 68 48" stroke="white" strokeWidth="2" fill="none" opacity="0.9"/>
                <path d="M50 38 C40 38 32 42 32 48" stroke="white" strokeWidth="2" fill="none" opacity="0.9"/>
                
                {/* Sun - Protection from Heat */}
                <circle cx="50" cy="43" r="5" fill="white" opacity="0.95"/>
                <line x1="50" y1="34" x2="50" y2="30" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <line x1="60" y1="37" x2="64" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <line x1="40" y1="37" x2="36" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <line x1="66" y1="47" x2="70" y2="47" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <line x1="34" y1="47" x2="30" y2="47" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                
                {/* Lightning Bolt - Quick Protection */}
                <path d="M62 57 L52 67 L56 71 L48 81 L58 71 L54 67 L62 57Z" 
                      fill="white" 
                      opacity="0.9"
                      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}/>
                
                {/* AI Dot - Representing AI Technology */}
                <circle cx="72" cy="22" r="3" fill="white" opacity="0.8">
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="28" cy="22" r="3" fill="white" opacity="0.8">
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
                </circle>
                
                {/* Gradients */}
                <defs>
                  <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#667eea"/>
                    <stop offset="100%" stopColor="#764ba2"/>
                  </linearGradient>
                  <linearGradient id="borderGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffd966"/>
                    <stop offset="100%" stopColor="#ffb347"/>
                  </linearGradient>
                </defs>
                
                {/* Pulsing glow effect */}
                <circle cx="50" cy="50" r="48" fill="none" stroke="url(#shieldGradient)" strokeWidth="1" opacity="0.3">
                  <animate attributeName="r" values="48;52;48" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>
            
            {/* Text with Gradient */}
            <div>
              <h1 style={{ 
                fontSize: '26px', 
                marginBottom: '2px',
                background: 'linear-gradient(135deg, #1a237e, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.5px'
              }}>
                GigGuardian AI
              </h1>
              <p className="subtitle" style={{ fontSize: '12px', color: '#666' }}>
                🛡️ AI-Powered Insurance | ⚡ Instant Protection
              </p>
            </div>
          </div>
        </div>
        <div className="header-right">
          {/* City Selector */}
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="location-select"
          >
            <optgroup label="📍 Andhra Pradesh">
              <option value="Vijayawada">📍 Vijayawada</option>
              <option value="Guntur">📍 Guntur</option>
              <option value="Visakhapatnam">📍 Visakhapatnam (Vizag)</option>
              <option value="Tirupati">📍 Tirupati</option>
              <option value="Kakinada">📍 Kakinada</option>
              <option value="Rajahmundry">📍 Rajahmundry</option>
              <option value="Nellore">📍 Nellore</option>
              <option value="Eluru">📍 Eluru</option>
              <option value="Ongole">📍 Ongole</option>
              <option value="Anantapur">📍 Anantapur</option>
              <option value="Kurnool">📍 Kurnool</option>
              <option value="Chittoor">📍 Chittoor</option>
              <option value="Kadapa">📍 Kadapa</option>
              <option value="Srikakulam">📍 Srikakulam</option>
              <option value="Vizianagaram">📍 Vizianagaram</option>
              <option value="Machilipatnam">📍 Machilipatnam</option>
              <option value="Tenali">📍 Tenali</option>
              <option value="Proddatur">📍 Proddatur</option>
              <option value="Hindupur">📍 Hindupur</option>
              <option value="Madanapalle">📍 Madanapalle</option>
            </optgroup>
            <optgroup label="📍 Telangana">
              <option value="Hyderabad">📍 Hyderabad</option>
              <option value="Warangal">📍 Warangal</option>
              <option value="Nizamabad">📍 Nizamabad</option>
              <option value="Karimnagar">📍 Karimnagar</option>
              <option value="Khammam">📍 Khammam</option>
              <option value="Mahbubnagar">📍 Mahbubnagar</option>
              <option value="Mancherial">📍 Mancherial</option>
              <option value="Adilabad">📍 Adilabad</option>
              <option value="Suryapet">📍 Suryapet</option>
              <option value="Siddipet">📍 Siddipet</option>
              <option value="Nalgonda">📍 Nalgonda</option>
              <option value="Jagtial">📍 Jagtial</option>
            </optgroup>
            <optgroup label="📍 Major Cities">
              <option value="Mumbai">📍 Mumbai</option>
              <option value="Delhi">📍 Delhi</option>
              <option value="Bangalore">📍 Bangalore</option>
              <option value="Chennai">📍 Chennai</option>
              <option value="Kolkata">📍 Kolkata</option>
              <option value="Pune">📍 Pune</option>
              <option value="Ahmedabad">📍 Ahmedabad</option>
              <option value="Jaipur">📍 Jaipur</option>
              <option value="Lucknow">📍 Lucknow</option>
              <option value="Nagpur">📍 Nagpur</option>
              <option value="Indore">📍 Indore</option>
              <option value="Bhopal">📍 Bhopal</option>
              <option value="Surat">📍 Surat</option>
              <option value="Vadodara">📍 Vadodara</option>
              <option value="Coimbatore">📍 Coimbatore</option>
              <option value="Madurai">📍 Madurai</option>
              <option value="Mysore">📍 Mysore</option>
              <option value="Kochi">📍 Kochi</option>
              <option value="Thiruvananthapuram">📍 Thiruvananthapuram</option>
            </optgroup>
          </select>

          {/* Weather Widget */}
          <div className="weather-widget">
            <span className="weather-icon">{getWeatherIcon()}</span>
            <span className="weather-temp">{weatherData.temperature}°C</span>
            <span className="weather-condition">{weatherData.condition}</span>
            <div className="weather-details-container">
              {weatherData.humidity > 0 && (
                <div className="weather-detail-item">
                  <span className="weather-details">💧 {weatherData.humidity}%</span>
                  <span className="weather-desc">{getHumidityDescription(weatherData.humidity)}</span>
                </div>
              )}
              {weatherData.windSpeed > 0 && (
                <div className="weather-detail-item">
                  <span className="weather-details">💨 {weatherData.windSpeed} km/h</span>
                  <span className="weather-desc">{getWindDescription(weatherData.windSpeed)}</span>
                </div>
              )}
              {weatherData.aqi > 150 && (
                <span className="aqi-warning">😷 AQI: {weatherData.aqi}</span>
              )}
            </div>
          </div>
          
          {/* Refresh Button */}
          <button 
            className="refresh-btn" 
            onClick={fetchWeatherData}
            disabled={isLoading}
          >
            🔄 {isLoading ? 'Updating...' : 'Refresh'}
          </button>

          {/* Profile Dropdown */}
          <ProfileDropdown user={currentUser} onLogout={handleLogout} />
        </div>
      </header>

      {weatherData.alert !== 'Normal conditions' && weatherData.alert !== 'Fetching weather data...' && (
        <div className="alert-banner" style={{
          background: weatherData.temperature > 45 ? '#d32f2f' : 
                     weatherData.temperature > 40 ? '#f44336' : 
                     weatherData.temperature > 35 ? '#ff9800' : '#2196f3',
          padding: '10px 20px',
          borderRadius: '8px',
          marginBottom: '20px',
          textAlign: 'center',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold'
        }}>
          {weatherData.alert}
        </div>
      )}

      <nav className="dashboard-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="dashboard-main">
        {renderContent()}
      </main>

      <footer className="dashboard-footer">
        <p>© 2026 GigGuardian AI - Protecting India's Gig Economy</p>
        <p className="disclaimer">*Covers income loss only. Excludes health, life, accidents, and vehicle repairs</p>
        <p className="disclaimer">
          🌡️ Live weather from OpenWeatherMap | 💧 Humidity: {weatherData.humidity > 0 ? getHumidityDescription(weatherData.humidity) : '--'} | 
          💨 Wind: {weatherData.windSpeed > 0 ? getWindDescription(weatherData.windSpeed) : '--'} | 
          😷 AQI > 150 triggers health alert
        </p>
      </footer>
    </div>
  );
};

export default GigInsuranceDashboard;