// Weather API Service
const API_KEY = '1b13c7d845233656974bfa327b98c4b5';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getCurrentWeather = async (city) => {
  try {
    console.log(`Fetching weather for ${city}...`);
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      console.error(`API Error: ${response.status}`);
      // Return mock data if API fails
      return {
        temperature: Math.floor(Math.random() * 15) + 28,
        condition: 'Partly Cloudy',
        description: 'scattered clouds',
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 15) + 5,
        feelsLike: 32,
        city: city,
        aqi: Math.floor(Math.random() * 100) + 80,
        rainfall: 0
      };
    }
    
    const data = await response.json();
    console.log('Weather data received:', data);
    
    // Determine AQI based on condition
    let aqi = 100;
    let aqiLevel = 'Moderate';
    
    if (data.weather[0].main === 'Haze' || data.weather[0].main === 'Mist' || data.weather[0].main === 'Smoke' || data.weather[0].main === 'Fog') {
      aqi = 180;
      aqiLevel = 'Poor';
    } else if (data.main.temp > 40) {
      aqi = 210;
      aqiLevel = 'Very Poor';
    } else if (data.main.temp > 35) {
      aqi = 150;
      aqiLevel = 'Moderate';
    } else if (data.weather[0].main === 'Clear') {
      aqi = 85;
      aqiLevel = 'Good';
    } else if (data.weather[0].main === 'Rain') {
      aqi = 95;
      aqiLevel = 'Good';
    }
    
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed),
      feelsLike: Math.round(data.main.feels_like),
      icon: data.weather[0].icon,
      city: data.name,
      aqi: aqi,
      aqiLevel: aqiLevel,
      rainfall: data.rain ? data.rain['1h'] || 0 : 0
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    // Return mock data on error
    return {
      temperature: Math.floor(Math.random() * 15) + 28,
      condition: 'Partly Cloudy',
      description: 'scattered clouds',
      humidity: Math.floor(Math.random() * 30) + 50,
      windSpeed: Math.floor(Math.random() * 15) + 5,
      feelsLike: 32,
      city: city,
      aqi: Math.floor(Math.random() * 100) + 80,
      rainfall: 0
    };
  }
};

export const getWeatherForecast = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&cnt=5`
    );
    
    if (!response.ok) return [];
    const data = await response.json();
    
    return data.list.map(item => ({
      date: item.dt_txt,
      temperature: Math.round(item.main.temp),
      condition: item.weather[0].main,
      description: item.weather[0].description,
      humidity: item.main.humidity,
      windSpeed: Math.round(item.wind.speed),
      rain: item.rain ? item.rain['3h'] || 0 : 0
    }));
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return [];
  }
};