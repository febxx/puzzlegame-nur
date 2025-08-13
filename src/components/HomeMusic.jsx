import React, { useEffect, useRef } from 'react';
import { homemusic } from '../assets';

function HomeMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const isMuted = localStorage.getItem('isMuted') === 'true';
    
    audio.loop = true;
    audio.volume = isMuted ? 0 : 1;
    audio.play().catch(() => {
      console.warn('Audio playback failed, possibly due to browser restrictions.');
    });

    return () => {
      audio.pause();
    };
  }, []);

  return <audio ref={audioRef} src={homemusic} hidden />;
}

export default HomeMusic;