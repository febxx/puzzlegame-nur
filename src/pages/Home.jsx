import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { button, puzzle, ingame } from '../assets';
import SettingsOverlay from '../components/SettingsOverlay';

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    let meta = document.querySelector('meta[name=viewport]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.appendChild(meta);
    }
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';

    const preventZoom = (e) => {
      if (e.touches && e.touches.length > 1) e.preventDefault();
    };

    let lastTouchEnd = 0;
    const preventDoubleTapZoom = (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) e.preventDefault();
      lastTouchEnd = now;
    };

    const preventWheelZoom = (e) => {
      if (e.ctrlKey) e.preventDefault();
    };

    const preventKeyboardZoom = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['+', '-', '='].includes(e.key)) e.preventDefault();
    };

    document.addEventListener('touchstart', preventZoom, { passive: false });
    document.addEventListener('touchend', preventDoubleTapZoom);
    window.addEventListener('wheel', preventWheelZoom, { passive: false });
    window.addEventListener('keydown', preventKeyboardZoom);

    return () => {
      document.removeEventListener('touchstart', preventZoom);
      document.removeEventListener('touchend', preventDoubleTapZoom);
      window.removeEventListener('wheel', preventWheelZoom);
      window.removeEventListener('keydown', preventKeyboardZoom);
    };
  }, []);

  const userEmail = localStorage.getItem('userEmail');
  const buttons = [
    { label: 'LOGIN', path: '/Login' },
    { label: 'BERMAIN', path: userEmail ? '/Bermain' : '/BelumLogin' },
    { label: 'PERINGKAT', path: userEmail ? '/Peringkat' : '/BelumLogin' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="app-container relative min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <SettingsOverlay />
      {/* Gambar puzzle kanan atas agak ke tengah */}
      <img
        src={puzzle}
        alt="Puzzle"
        className="absolute top-[100px] xl:top-[1px] xl:right-89 w-50 md:w-160 lg:w-160"
        draggable={false}
      />

      {/* Tombol kanan bawah */}
      <div className="max-w-sm flex flex-col gap-4 w-30 md:w-56 md:gap-6 xl:ms-120 md:mt-40">
        {buttons.map((item, index) => (
          <button
            key={index}
            onClick={() => handleNavigate(item.path)}
            className="relative w-full cursor-pointer rounded-lg transition-transform duration-200 hover:scale-105 outline-none focus:outline-none"
            aria-label={item.label}
            draggable={false}
          >
            <img
              src={button}
              alt={`Button ${item.label}`}
              className="w-full rounded-lg"
              draggable={false}
            />
            <span className="absolute inset-0 flex items-center justify-center text-lg md:text-4xl font-bold text-black select-none pointer-events-none">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
