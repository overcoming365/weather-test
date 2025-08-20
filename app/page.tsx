'use client';

import { useState } from 'react';
import WeatherCard from './components/WeatherCard';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 头部 */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🌍 全球天气探索
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            随机探索世界各地的实时天气情况，发现不同城市的天气魅力
          </p>
        </div>

        {/* 天气卡片 */}
        <div className="flex justify-center">
          <WeatherCard key={refreshKey} onRefresh={handleRefresh} />
        </div>

        {/* 底部信息 */}
        <div className="text-center mt-12 text-gray-500">
          <p className="text-sm">
            数据来源：Open-Meteo API | 实时更新 | 全球覆盖
          </p>
        </div>
      </div>
    </main>
  );
}
