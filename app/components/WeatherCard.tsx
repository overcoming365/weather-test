'use client';

import { useState, useEffect } from 'react';

interface WeatherData {
  location: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

interface WeatherCardProps {
  onRefresh: () => void;
}

export default function WeatherCard({ onRefresh }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('clear')) return '☀️';
    if (desc.includes('sunny')) return '☀️';
    if (desc.includes('partly')) return '⛅';
    if (desc.includes('overcast')) return '☁️';
    if (desc.includes('fog')) return '🌫️';
    if (desc.includes('mist')) return '🌫️';
    return '🌤️';
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // 随机选择一个城市
        const cities = [
          { name: '北京', lat: 39.9042, lon: 116.4074 },
          { name: '上海', lat: 31.2304, lon: 121.4737 },
          { name: '广州', lat: 23.1291, lon: 113.2644 },
          { name: '深圳', lat: 22.3193, lon: 114.1694 },
          { name: '杭州', lat: 30.2741, lon: 120.1551 },
          { name: '成都', lat: 30.5728, lon: 104.0668 },
          { name: '西安', lat: 34.3416, lon: 108.9398 },
          { name: '南京', lat: 32.0603, lon: 118.7969 },
          { name: '武汉', lat: 30.5928, lon: 114.3055 },
          { name: '重庆', lat: 29.4316, lon: 106.9123 },
          { name: '纽约', lat: 40.7128, lon: -74.0060 },
          { name: '伦敦', lat: 51.5074, lon: -0.1278 },
          { name: '巴黎', lat: 48.8566, lon: 2.3522 },
          { name: '东京', lat: 35.6762, lon: 139.6503 },
          { name: '悉尼', lat: -33.8688, lon: 151.2093 }
        ];
        
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${randomCity.lat}&longitude=${randomCity.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`
        );
        
        if (!response.ok) {
          throw new Error('天气数据获取失败');
        }
        
        const data = await response.json();
        
        // 转换天气代码为描述
        const weatherDescriptions: { [key: number]: string } = {
          0: '晴天',
          1: '大部分晴天',
          2: '部分多云',
          3: '阴天',
          45: '雾天',
          48: '结霜雾天',
          51: '小雨',
          53: '中雨',
          55: '大雨',
          56: '小雨夹雪',
          57: '中雨夹雪',
          61: '小雨',
          63: '中雨',
          65: '大雨',
          66: '小雨夹雪',
          67: '中雨夹雪',
          71: '小雪',
          73: '中雪',
          75: '大雪',
          77: '雪粒',
          80: '小雨',
          81: '中雨',
          82: '大雨',
          85: '小雪',
          86: '大雪',
          95: '雷暴',
          96: '雷暴伴小雪',
          99: '雷暴伴大雪'
        };
        
        const weatherCode = data.current.weather_code;
        const description = weatherDescriptions[weatherCode] || '未知天气';
        
        const weatherData: WeatherData = {
          location: randomCity.name,
          temperature: Math.round(data.current.temperature_2m),
          description: description,
          humidity: data.current.relative_humidity_2m,
          windSpeed: Math.round(data.current.wind_speed_10m),
          icon: getWeatherIcon(description)
        };
        
        setWeather(weatherData);
      } catch (err) {
        setError(err instanceof Error ? err.message : '未知错误');
      } finally {
        setLoading(false);
      }
    };
    
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="text-red-600 text-xl mb-2">⚠️</div>
        <p className="text-red-800">{error}</p>
        <button
          onClick={onRefresh}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          重试
        </button>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200 rounded-xl p-8 shadow-lg">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">{weather.location}</h2>
        <p className="text-gray-600">当前天气</p>
      </div>
      
      <div className="flex items-center justify-center mb-6">
        <div className="text-6xl mr-4">{weather.icon}</div>
        <div>
          <div className="text-5xl font-bold text-gray-800">{weather.temperature}°C</div>
          <div className="text-xl text-gray-600">{weather.description}</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/50 rounded-lg p-4 text-center">
          <div className="text-2xl mb-1">💧</div>
          <div className="text-sm text-gray-600">湿度</div>
          <div className="text-lg font-semibold text-gray-800">{weather.humidity}%</div>
        </div>
        <div className="bg-white/50 rounded-lg p-4 text-center">
          <div className="text-2xl mb-1">💨</div>
          <div className="text-sm text-gray-600">风速</div>
          <div className="text-lg font-semibold text-gray-800">{weather.windSpeed} km/h</div>
        </div>
      </div>
      
      <button
        onClick={onRefresh}
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
      >
        🔄 随机查看其他城市天气
      </button>
    </div>
  );
}
