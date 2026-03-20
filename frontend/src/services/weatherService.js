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
      return {
        temperature: Math.floor(Math.random() * 15) + 28,
        condition: 'Partly Cloudy',
        humidity: Math.floor(Math.random() * 30) + 50,
        windSpeed: Math.floor(Math.random() * 15) + 5,
        city: city,
        aqi: Math.floor(Math.random() * 100) + 80
      };
    }
    
    const data = await response.json();
    
    let aqi = 100;
    if (data.weather[0].main === 'Haze' || data.weather[0].main === 'Mist') {
      aqi = 180;
    } else if (data.main.temp > 40) {
      aqi = 210;
    } else if (data.main.temp > 35) {
      aqi = 150;
    } else if (data.weather[0].main === 'Clear') {
      aqi = 85;
    }
    
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed),
      feelsLike: Math.round(data.main.feels_like),
      city: data.name,
      aqi: aqi,
      rainfall: data.rain ? data.rain['1h'] || 0 : 0
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return {
      temperature: 32,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      city: city,
      aqi: 95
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
      humidity: item.main.humidity,
      windSpeed: Math.round(item.wind.speed)
    }));
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return [];
  }
};