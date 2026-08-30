import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Play, Pause } from 'lucide-react';
import { config } from '../data/config';

export const AudioPlayer = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Attempt auto play when user clicks "Open Our Story"
    if (autoPlayTrigger && audioRef.current && !isPlaying && !hasError) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay blocked by browser policy or error - graceful fallback
          setIsPlaying(false);
        });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (!audioRef.current || hasError) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <audio
        ref={audioRef}
        src={config.musicUrl}
        loop
        preload="auto"
        onError={() => setHasError(true)}
      />

      <button
        onClick={togglePlay}
        aria-label="Toggle Music"
        title={isPlaying ? 'Tắt nhạc' : 'Bật nhạc'}
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-md border shadow-md flex items-center justify-center transition-all duration-300 group cursor-pointer ${
          isPlaying
            ? 'bg-[#FFFDF9]/80 border-[#F7C5D9] text-[#E56B6F] opacity-70 hover:opacity-100 hover:scale-110'
            : 'bg-[#FFFDF9]/60 border-[#F5EBE0] text-[#A08276] opacity-50 hover:opacity-100 hover:scale-110'
        }`}
      >
        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <Music size={18} className="animate-spin text-[#E56B6F]" style={{ animationDuration: '4s' }} />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E56B6F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E56B6F]"></span>
            </span>
          </div>
        ) : (
          <VolumeX size={16} />
        )}
      </button>
    </div>
  );
};
