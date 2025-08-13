import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;

    const handleLoad = () => {
      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        onComplete?.(); // delay sedikit agar user lihat 100%
      }, 300);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + Math.floor(Math.random() * 5) + 1, 95);
        return next;
      });
    }, 150);

    return () => {
      clearInterval(interval);
      window.removeEventListener('load', handleLoad);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <img src="./vite.svg" alt="Loading" className="w-40 mb-6 animate-pulse" />
      <div className="w-64 h-4 bg-gray-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber-900 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-gray-700">{progress}%</p>
    </div>
  );
};

export default LoadingScreen;
