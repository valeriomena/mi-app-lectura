import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const TrackingContext = createContext();

export function TrackingProvider({ children }) {
  const [timeTracking, setTimeTracking] = useState({
    1: { startTime: null, endTime: null, duration: 0 },
    2: { startTime: null, endTime: null, duration: 0 },
    3: { startTime: null, endTime: null, duration: 0 },
    4: { startTime: null, endTime: null, duration: 0 },
    5: { startTime: null, endTime: null, duration: 0 },
    6: { startTime: null, endTime: null, duration: 0 }
  });

  const [responses, setResponses] = useState({
    1: null, 2: null, 3: null, 4: null, 5: null, 6: null
  });

  const [scores, setScores] = useState({
    1: null, 2: null, 3: null, 4: null, 5: null, 6: null
  });

  const timerRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);

  const startLevelTimer = useCallback((level) => {
    const startTime = Date.now();
    setTimeTracking(prev => ({
      ...prev,
      [level]: { ...prev[level], startTime, endTime: null, duration: 0 }
    }));
    setCurrentTime(0);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentTime(prev => prev + 1);
    }, 1000);
  }, []);

  const stopLevelTimer = useCallback((level) => {
    const endTime = Date.now();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setTimeTracking(prev => {
      const startTime = prev[level]?.startTime || endTime;
      const duration = Math.floor((endTime - startTime) / 1000);
      return {
        ...prev,
        [level]: { ...prev[level], endTime, duration }
      };
    });
    setCurrentTime(0);
  }, []);

  const saveResponse = useCallback((level, data) => {
    setResponses(prev => ({ ...prev, [level]: data }));
  }, []);

  const saveScore = useCallback((level, score) => {
    setScores(prev => ({ ...prev, [level]: score }));
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getAllData = useCallback(() => {
    return {
      timeTracking,
      responses,
      scores,
      completedLevels: Object.keys(scores).filter(k => scores[k] !== null).map(Number)
    };
  }, [timeTracking, responses, scores]);

  const value = {
    timeTracking,
    responses,
    scores,
    currentTime,
    startLevelTimer,
    stopLevelTimer,
    saveResponse,
    saveScore,
    formatTime,
    getAllData
  };

  return (
    <TrackingContext.Provider value={value}>
      {children}
    </TrackingContext.Provider>
  );
}

export function useTracking() {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking debe usarse dentro de TrackingProvider');
  }
  return context;
}