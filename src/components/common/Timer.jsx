import React from 'react';
import { useTracking } from '../../context/TrackingContext';

export function Timer({ level }) {
  const { currentTime, formatTime } = useTracking();

  const getLevelColor = () => {
    const colors = {
      1: 'bg-blue-600',
      2: 'bg-green-600',
      3: 'bg-purple-600',
      4: 'bg-orange-600',
      5: 'bg-yellow-600',
      6: 'bg-pink-600'
    };
    return colors[level] || 'bg-gray-600';
  };

  return (
    <div className={`flex items-center gap-2 ${getLevelColor()} text-white rounded-full px-4 py-1.5 text-sm font-mono shadow-md`}>
      <span>⏱️</span>
      <span className="font-bold">{formatTime(currentTime)}</span>
    </div>
  );
}