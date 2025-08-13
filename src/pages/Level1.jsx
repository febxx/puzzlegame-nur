import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { back, waktu, papan3d, balok } from '../assets';

const Level1 = ({ isStaticBackground = false, staticSeconds = null }) => {
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const [angkaTiles, setAngkaTiles] = useState([2, 8, 3, 6, 1, 5, 4, 7, ""]);
  const [seconds, setSeconds] = useState(0);

  // Timer hanya berjalan kalau bukan static background
  useEffect(() => {
    if (isStaticBackground) return;

    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isStaticBackground]);

  const formatTime = (totalSeconds) => {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const isPuzzleSelesai = (tiles) => {
    const target = [1, 2, 3, 4, 5, 6, 7, 8, ""];
    return JSON.stringify(tiles) === JSON.stringify(target);
  };

  const handleTileClick = (index) => {
    if (isStaticBackground) return;

    const kosongIndex = angkaTiles.indexOf("");

    const isValid = () => {
      const barisKlik = Math.floor(index / 3);
      const barisKosong = Math.floor(kosongIndex / 3);
      const beda = Math.abs(index - kosongIndex);
      return (beda === 1 && barisKlik === barisKosong) || beda === 3;
    };

    if (isValid()) {
      const newTiles = [...angkaTiles];
      [newTiles[index], newTiles[kosongIndex]] = [newTiles[kosongIndex], newTiles[index]];
      setAngkaTiles(newTiles);

      if (isPuzzleSelesai(newTiles)) {
        clearInterval(timerRef.current); // stop timer

        const nickname = localStorage.getItem('nickname') || 'Anonim';
        const waktu = formatTime(seconds);

        // Delay agar tile terakhir terlihat bergerak
        setTimeout(() => {
          navigate('/Finish', {
            state: {
              time: seconds,
              nickname,
              level: 'level1',
            },
          });
        }, 500);
      }
    }
  };

  const displaySeconds =
    isStaticBackground && staticSeconds !== null ? staticSeconds : seconds;

  return (
    <div className="app-container2 relative min-h-screen flex flex-col items-center justify-center bg-[#deb887]">
      
      <div className="absolute top-2 left-8 z-30">
        <img
          src={back}
          alt="back"
          onClick={() => navigate('/Ingame')}
          className="cursor-pointer w-20 h-20 md:w-30 md:h-30"
        />
      </div>

      <div className="relative mt-0 mb-10 md:mb-0 xl:mt-20">
        <img src={waktu} alt="3x3" className="w-[160px] h-[60px]" />
        <span className="absolute text-center font-bold text-black text-[18px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          3x3
        </span>
      </div>
      <div className="relative -mt-2 md:mt-4 mb-10 md:mb-0 xl:mt-20 block xl:hidden">
        <img src={waktu} alt="waktu" className="w-[160px] h-[60px]" />
        <span className="absolute text-black text-[18px] font-semibold top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {formatTime(displaySeconds)}
        </span>
      </div>

      <div className="absolute top-50 md:top-50 md:left-50 hidden xl:block">
        <img src={waktu} alt="waktu" className="w-[160px] h-[60px]" />
        <span className="absolute text-black text-[18px] font-semibold top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {formatTime(displaySeconds)}
        </span>
      </div>

      <div className="relative w-[400px] h-[440px] md:w-[460px] md:h-[500px] mt-10 md:mt-10 xl:mt-1">
        <img src={papan3d} alt="papan" className="w-full h-full absolute top-0 z-0" />

        <div
          className="absolute z-10 grid grid-cols-3 grid-rows-3 gap-[2px] top-[44px] md:top-[50px] left-[27px] md:left-[30px] h-[350px] md:h-[394px] w-[354px] md:w-[400px]"
        >
          {angkaTiles.map((angka, index) => (
            <div
              key={index}
              onClick={() => handleTileClick(index)}
              className="relative w-full h-full cursor-pointer"
            >
              {angka !== "" && (
                <div className="w-full h-full relative">
                  <img
                    src={balok}
                    alt={`balok-${angka}`}
                    className="w-full h-full object-cover rounded-xl border-2 border-black"
                  />
                  <span className="absolute inset-0 flex items-center justify-center font-bold text-black text-[36px] text-[42px]">
                    {angka}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Level1;
