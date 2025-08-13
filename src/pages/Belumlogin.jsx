import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { back, rectangle, tombollogin } from '../assets'; // pastikan path benar

const Belumlogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const preventZoom = (e) => {
      if (e.touches.length > 1) e.preventDefault();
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
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=')) {
        e.preventDefault();
      }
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

  return (
    <div className="app-container2 relative min-h-screen flex justify-center items-center bg-gray-100">
      <div className="absolute top-2 left-8 z-30">
        <img
          src={back}
          alt="back"
          onClick={() => navigate('/')}
          className="cursor-pointer w-30 h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
      </div>

      <div className="relative w-[200px] h-auto">
        <img src={rectangle} alt="warning" className="w-full h-auto" />
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-white px-4">
          <h2 className="text-2xl font-bold mb-2 text-black">WHOPS!</h2>
          <p className="text-md text-center mb-4">Anda belum login.</p>

          <div
            className="relative cursor-pointer"
            onClick={() => navigate('/Login')}
          >
            <img src={tombollogin} alt="login" className="w-[150px]" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold">
              Login Sekarang
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Belumlogin;
